import smtplib
import time
import uuid
from collections import defaultdict
from contextlib import asynccontextmanager
from email.message import EmailMessage
from typing import Optional

from fastapi import APIRouter, Depends, FastAPI, File, HTTPException, Request, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.orm import Session

from app.auth import (
    create_token_pair,
    decode_token,
    get_current_user,
    require_roles,
    verify_password,
)
from app.config import (
    CORS_ORIGINS,
    NOTIFY_EMAIL,
    SMTP_HOST,
    SMTP_PASS,
    SMTP_PORT,
    SMTP_USER,
    UPLOAD_DIR,
)
from app.db import Base, SessionLocal, engine, get_db
from app.models import CaseStudy, Lead, Project, Service, TeamMember, Testimonial, User
from app.seed import seed_all

# In-memory sliding window rate limiter for public contact endpoint
_CONTACT_RATE_BUCKET: dict[str, list[float]] = defaultdict(list)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_all(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="Bitnology Solutions API v1",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

v1 = APIRouter(prefix="/api/v1")


# --- Schemas ---
class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=4)


class RefreshRequest(BaseModel):
    refresh_token: str


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = ""
    service: str = Field(..., min_length=2, max_length=120)
    budget_range: str = Field(default="Flexible", max_length=60)
    message: str = Field(..., min_length=10, max_length=2000)
    website_hp: str = ""  # Honeypot


class LeadUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None


class ProjectCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=180)
    client: str = Field(..., min_length=2, max_length=140)
    owner_name: str = "Engineering Team"
    due_date: str = "2026-12-31"
    status: str = "Active"
    progress: int = Field(default=25, ge=0, le=100)


class ProjectUpdate(BaseModel):
    status: Optional[str] = None
    progress: Optional[int] = Field(default=None, ge=0, le=100)
    owner_name: Optional[str] = None


class CaseStudyCreate(BaseModel):
    slug: str = Field(..., min_length=2, max_length=160)
    title: str = Field(..., min_length=2, max_length=200)
    client: str = Field(..., min_length=2, max_length=160)
    industry: str = Field(..., min_length=2, max_length=80)
    service: str = Field(..., min_length=2, max_length=100)
    summary: str = Field(..., min_length=5)
    content: str = ""
    tech_used: str = ""
    live_url: str = ""
    post_url: str = ""
    image_url: str = ""
    published: bool = True


class CaseStudyUpdate(BaseModel):
    title: Optional[str] = None
    summary: Optional[str] = None
    content: Optional[str] = None
    published: Optional[bool] = None
    image_url: Optional[str] = None


class TeamMemberCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    role: str = Field(..., min_length=2, max_length=120)
    bio: str = Field(..., min_length=5)
    avatar_url: str = ""


def _send_lead_email(lead: Lead) -> None:
    if not (SMTP_HOST and SMTP_USER and NOTIFY_EMAIL):
        return
    try:
        msg = EmailMessage()
        msg["Subject"] = f"[Bitnology Lead] {lead.name} — {lead.service}"
        msg["From"] = SMTP_USER
        msg["To"] = NOTIFY_EMAIL
        msg.set_content(
            f"New lead from {lead.name} ({lead.email}, {lead.phone})\n"
            f"Service: {lead.service}\nBudget: {lead.budget_range}\n\n{lead.message}"
        )
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=5) as server:
            server.starttls()
            if SMTP_PASS:
                server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)
    except Exception:
        pass


# --- Health ---
@v1.get("/health")
def health():
    return {"status": "operational", "version": "2.0.0"}


# --- Auth ---
@v1.post("/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    access_token, refresh_token = create_token_pair(user.email, user.role)
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "name": user.name,
            "role": user.role,
        },
    }


@v1.post("/auth/refresh")
def refresh_token(payload: RefreshRequest, db: Session = Depends(get_db)):
    decoded = decode_token(payload.refresh_token)
    if decoded.get("type") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    user = db.query(User).filter(User.email == decoded.get("sub")).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    access, refresh = create_token_pair(user.email, user.role)
    return {"access_token": access, "refresh_token": refresh, "token_type": "bearer"}


@v1.get("/auth/me")
def me(user: User = Depends(get_current_user)):
    return {"id": user.id, "email": user.email, "name": user.name, "role": user.role}


# --- Public Contact (with rate limiting + honeypot) ---
@v1.post("/contact", status_code=201)
def submit_contact(
    payload: ContactRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    if payload.website_hp.strip():
        raise HTTPException(status_code=400, detail="Spam check failed")

    client_ip = request.client.host if request.client else "unknown"
    now = time.time()
    recent = [t for t in _CONTACT_RATE_BUCKET[client_ip] if now - t < 60]
    if len(recent) >= 10:
        raise HTTPException(status_code=429, detail="Too many requests, please wait a minute")
    recent.append(now)
    _CONTACT_RATE_BUCKET[client_ip] = recent

    lead = Lead(
        name=payload.name.strip(),
        email=payload.email.strip(),
        phone=payload.phone.strip(),
        service=payload.service.strip(),
        budget_range=payload.budget_range.strip(),
        message=payload.message.strip(),
        status="New",
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
    _send_lead_email(lead)
    return {"id": lead.id, "message": "Inquiry received"}


# --- Leads ---
@v1.get("/leads")
def list_leads(
    status_filter: Optional[str] = None,
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 25,
    db: Session = Depends(get_db),
    _user: User = Depends(get_current_user),
):
    query = db.query(Lead)
    if status_filter and status_filter != "All":
        query = query.filter(Lead.status == status_filter)
    if q:
        like = f"%{q}%"
        query = query.filter(
            (Lead.name.ilike(like)) | (Lead.email.ilike(like)) | (Lead.service.ilike(like))
        )
    total = query.count()
    items = (
        query.order_by(Lead.id.desc())
        .offset((max(page, 1) - 1) * limit)
        .limit(limit)
        .all()
    )
    return {"items": items, "total": total}


@v1.patch("/leads/{lead_id}")
def update_lead(
    lead_id: int,
    payload: LeadUpdate,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin", "Editor"])),
):
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    if payload.status is not None:
        lead.status = payload.status
    if payload.notes is not None:
        lead.notes = payload.notes
    db.commit()
    db.refresh(lead)
    return lead


# --- Projects ---
@v1.get("/projects")
def list_projects(
    db: Session = Depends(get_db),
    _user: User = Depends(get_current_user),
):
    return db.query(Project).order_by(Project.id.desc()).all()


@v1.post("/projects", status_code=201)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin", "Editor"])),
):
    project = Project(**payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@v1.patch("/projects/{project_id}")
def update_project(
    project_id: int,
    payload: ProjectUpdate,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin", "Editor"])),
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    for k, v in payload.model_dump(exclude_none=True).items():
        setattr(project, k, v)
    db.commit()
    db.refresh(project)
    return project


@v1.delete("/projects/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin"])),
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
    return {"deleted": True, "id": project_id}


# --- Case Studies (public read, admin/editor write) ---
@v1.get("/case-studies")
def list_case_studies(
    published: Optional[bool] = None,
    db: Session = Depends(get_db),
):
    query = db.query(CaseStudy)
    if published is not None:
        query = query.filter(CaseStudy.published == published)
    return query.order_by(CaseStudy.id.asc()).all()


@v1.post("/case-studies", status_code=201)
def create_case_study(
    payload: CaseStudyCreate,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin", "Editor"])),
):
    cs = CaseStudy(**payload.model_dump())
    db.add(cs)
    db.commit()
    db.refresh(cs)
    return cs


@v1.patch("/case-studies/{cs_id}")
def update_case_study(
    cs_id: int,
    payload: CaseStudyUpdate,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin", "Editor"])),
):
    cs = db.query(CaseStudy).filter(CaseStudy.id == cs_id).first()
    if not cs:
        raise HTTPException(status_code=404, detail="Case study not found")
    for k, v in payload.model_dump(exclude_none=True).items():
        setattr(cs, k, v)
    db.commit()
    db.refresh(cs)
    return cs


@v1.delete("/case-studies/{cs_id}")
def delete_case_study(
    cs_id: int,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin"])),
):
    cs = db.query(CaseStudy).filter(CaseStudy.id == cs_id).first()
    if not cs:
        raise HTTPException(status_code=404, detail="Case study not found")
    db.delete(cs)
    db.commit()
    return {"deleted": True, "id": cs_id}


# --- Services, Testimonials, Team ---
@v1.get("/services")
def list_services(db: Session = Depends(get_db)):
    return db.query(Service).all()


@v1.get("/testimonials")
def list_testimonials(db: Session = Depends(get_db)):
    return db.query(Testimonial).filter(Testimonial.published == True).all()  # noqa: E712


@v1.get("/team")
def list_team(db: Session = Depends(get_db)):
    return db.query(TeamMember).all()


@v1.post("/team", status_code=201)
def create_team_member(
    payload: TeamMemberCreate,
    db: Session = Depends(get_db),
    _user: User = Depends(require_roles(["Admin"])),
):
    member = TeamMember(**payload.model_dump())
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


# --- Analytics ---
@v1.get("/analytics")
def get_analytics(
    range: str = "30d",
    db: Session = Depends(get_db),
    _user: User = Depends(get_current_user),
):
    leads = db.query(Lead).all()
    projects = db.query(Project).all()
    won = sum(1 for l in leads if l.status == "Won")
    conv = round((won / len(leads)) * 100, 1) if leads else 0.0

    service_counts: dict[str, int] = defaultdict(int)
    for l in leads:
        service_counts[l.service] += 1

    return {
        "range": range,
        "kpis": {
            "new_leads": sum(1 for l in leads if l.status == "New"),
            "total_leads": len(leads),
            "active_projects": sum(1 for p in projects if p.status == "Active"),
            "conversion_rate": conv,
            "site_visits": 4820 if range == "30d" else 1420,
        },
        "leads_over_time": [
            {"period": "W1", "leads": 5, "visits": 920},
            {"period": "W2", "leads": 8, "visits": 1140},
            {"period": "W3", "leads": 11, "visits": 1310},
            {"period": "W4", "leads": 12 + len(leads), "visits": 1450},
        ],
        "leads_by_service": [
            {"name": k, "value": v} for k, v in service_counts.items()
        ],
        "device_split": [
            {"device": "Desktop", "percent": 62},
            {"device": "Mobile", "percent": 33},
            {"device": "Tablet", "percent": 5},
        ],
    }


# --- Uploads ---
@v1.post("/uploads")
async def upload_file(
    file: UploadFile = File(...),
    _user: User = Depends(require_roles(["Admin", "Editor"])),
):
    ext = (file.filename or "file.png").split(".")[-1].lower()
    safe_name = f"{uuid.uuid4().hex}.{ext}"
    dest = UPLOAD_DIR / safe_name
    content = await file.read()
    dest.write_bytes(content)
    return {"filename": safe_name, "url": f"/uploads/{safe_name}"}


app.include_router(v1)
