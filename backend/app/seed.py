from sqlalchemy.orm import Session

from app.auth import hash_password
from app.db import Base, SessionLocal, engine
from app.models import (
    CaseStudy,
    Lead,
    Project,
    Service,
    TeamMember,
    Testimonial,
    User,
)


def seed_all(db: Session) -> None:
    if db.query(User).count() == 0:
        db.add_all(
            [
                User(
                    email="admin@bitnologysolutions.com",
                    name="Bitnology Admin",
                    password_hash=hash_password("Bitnology@2026"),
                    role="Admin",
                ),
                User(
                    email="editor@bitnologysolutions.com",
                    name="Content Editor",
                    password_hash=hash_password("Editor@2026"),
                    role="Editor",
                ),
                User(
                    email="viewer@bitnologysolutions.com",
                    name="Stakeholder Viewer",
                    password_hash=hash_password("Viewer@2026"),
                    role="Viewer",
                ),
            ]
        )

    if db.query(Lead).count() == 0:
        db.add_all(
            [
                Lead(
                    name="Dr. Rajesh Kulkarni",
                    email="rkulkarni@edu-inst.org",
                    phone="+91 98230 11223",
                    service="Web and Mobile Development",
                    budget_range="$15k - $35k",
                    message="Impressed by Bitnology Solutions' contribution to the WIT Solapur website. Looking to modernize our admissions portal.",
                    status="Qualified",
                    notes="Discovery call scheduled for next Tuesday.",
                ),
                Lead(
                    name="Ananya Deshmukh",
                    email="ananya@nexalogistics.in",
                    phone="+91 98901 44556",
                    service="AI and Data Solutions",
                    budget_range="$5k - $15k",
                    message="Need a React + Python fleet telemetry dashboard with live shipment status.",
                    status="Contacted",
                    notes="Sent initial architecture scope.",
                ),
                Lead(
                    name="Vikram Joshi",
                    email="vjoshi@quantretail.io",
                    phone="+91 97654 33221",
                    service="Custom Software and ERP",
                    budget_range="$35k+",
                    message="Seeking an engineering partner for a B2B merchant portal and automated billing API.",
                    status="New",
                    notes="",
                ),
            ]
        )

    if db.query(Project).count() == 0:
        db.add_all(
            [
                Project(
                    title="Walchand Institute of Technology (WIT) Website Contribution",
                    client="Walchand Institute of Technology, Solapur",
                    owner_name="Lead Architect",
                    due_date="2025-11-15",
                    status="Delivered",
                    progress=100,
                ),
                Project(
                    title="Padmashali Matrimony Platform",
                    client="Padmashali Community",
                    owner_name="Lead Architect",
                    due_date="2026-12-01",
                    status="Delivered",
                    progress=100,
                ),
            ]
        )

    if db.query(CaseStudy).count() == 0:
        db.add_all(
            [
                CaseStudy(
                    slug="wit-solapur-official-website",
                    title="Walchand Institute of Technology, Solapur — Official Website Contribution",
                    client="Walchand Institute of Technology, Solapur (SAPDJ Pathshala Trust)",
                    industry="Higher Education",
                    service="Web and Mobile Development",
                    summary="Contributing to the official web presence of an autonomous engineering institute established in 1983, presenting seven engineering programs and campus announcements.",
                    content="[WHAT_WE_BUILT] | [OUR_ROLE] | [RESULTS]",
                    tech_used="[TECH_USED_1], [TECH_USED_2], Responsive UI",
                    live_url="https://witsolapur.org/",
                    post_url="",
                    image_url="/assets/wit/preview-1.png",
                    published=True,
                ),
                CaseStudy(
                    slug="padmashali-matrimony",
                    title="Padmashali Matrimony — Community Matchmaking Platform",
                    client="Padmashali Community",
                    industry="Community & Matrimony",
                    service="Web and Mobile Development",
                    summary="Full-stack community matrimony platform comprising a member portal, an admin verification console, and a secure backend API for privacy-first matchmaking.",
                    content="Decoupled client, admin, and backend architecture with verified profiles, partner preference filters, and privacy controls.",
                    tech_used="React, TypeScript, Admin Dashboard, REST API, Responsive Web UI",
                    live_url="",
                    post_url="",
                    image_url="",
                    published=True,
                ),
            ]
        )

    if db.query(Service).count() == 0:
        db.add_all(
            [
                Service(
                    slug="web-and-mobile-development",
                    title="Web and Mobile Development",
                    short_desc="Fast, accessible React web apps and responsive mobile experiences.",
                    timeline="4 – 10 weeks",
                    tags="React, TypeScript, Vite, PWA",
                ),
                Service(
                    slug="custom-software-and-erp",
                    title="Custom Software and ERP",
                    short_desc="Tailored internal tools, academic portals, and workflow automation.",
                    timeline="6 – 14 weeks",
                    tags="Python, FastAPI, PostgreSQL, RBAC",
                ),
            ]
        )

    if db.query(Testimonial).count() == 0:
        db.add(
            Testimonial(
                quote="[TESTIMONIAL_1_QUOTE: Replace with a verified client quote.]",
                author="[CLIENT_1_NAME]",
                role="[CLIENT_1_ROLE]",
                company="[CLIENT_1_COMPANY]",
                published=True,
            )
        )

    if db.query(TeamMember).count() == 0:
        db.add_all(
            [
                TeamMember(
                    name="[FOUNDER_NAME]",
                    role="Founder & Lead Architect",
                    bio="[FOUNDER_BIO: Full-stack engineer specializing in React and Python FastAPI.]",
                ),
                TeamMember(
                    name="[DESIGN_LEAD_NAME]",
                    role="Product & UI/UX Designer",
                    bio="[DESIGN_LEAD_BIO: Focused on accessible design systems and purposeful motion.]",
                ),
            ]
        )

    db.commit()


if __name__ == "__main__":
    Base.metadata.create_all(bind=engine)
    session = SessionLocal()
    try:
        seed_all(session)
        print("Database seeded successfully.")
    finally:
        session.close()
