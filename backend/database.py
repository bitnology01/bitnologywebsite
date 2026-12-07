import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "bitnology.db"


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            client TEXT NOT NULL,
            category TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Active',
            progress INTEGER NOT NULL DEFAULT 100,
            summary TEXT NOT NULL,
            tech_stack TEXT NOT NULL,
            live_url TEXT DEFAULT '',
            post_url TEXT DEFAULT '',
            featured INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            company TEXT DEFAULT '',
            service TEXT NOT NULL,
            budget TEXT DEFAULT 'Flexible',
            message TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'New',
            created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )
        """
    )

    existing_projects = cur.execute("SELECT COUNT(*) FROM projects").fetchone()[0]
    if existing_projects == 0:
        seed_projects = [
            (
                "Official Walchand Institute of Technology (WIT) Website",
                "Walchand Institute of Technology, Solapur",
                "Institutional Portal",
                "Delivered",
                100,
                "Engineered and contributed to the official institutional web presence for Walchand Institute of Technology (WIT), Solapur—modernizing academic discovery, department navigation, admissions access, and mobile responsiveness for thousands of students, faculty, and prospective applicants.",
                "React, Modern Web Architecture, Responsive UI, SEO Optimization",
                "https://witsolapur.org/",
                "https://lnkd.in/p/drWi594Y",
                1,
            ),
            (
                "FinPulse Analytics & Treasury Dashboard",
                "Vanguard FinTech Pvt. Ltd.",
                "Enterprise Dashboard",
                "Active",
                84,
                "Real-time financial telemetry and automated reconciliation dashboard processing 120k+ daily transactions with role-based access control.",
                "React, Python FastAPI, PostgreSQL, WebSockets",
                "",
                "",
                0,
            ),
            (
                "SmartCampus Attendance & Academic ERP",
                "Deccan Education Trust",
                "EdTech Platform",
                "Active",
                68,
                "Unified student lifecycle, timetable automation, and faculty analytics portal designed for multi-department engineering campuses.",
                "React, Python, REST APIs, Tailwind CSS",
                "",
                "",
                0,
            ),
            (
                "MedTrack Patient Intake & Triage API",
                "Sahyadri Diagnostics",
                "Cloud & API",
                "Delivered",
                100,
                "High-availability Python backend and clinician dashboard reducing diagnostic report turnaround time by 42%.",
                "Python FastAPI, React, SQLite, Docker",
                "",
                "",
                0,
            ),
        ]
        cur.executemany(
            """
            INSERT INTO projects (
                title, client, category, status, progress, summary,
                tech_stack, live_url, post_url, featured
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            seed_projects,
        )

    existing_inquiries = cur.execute("SELECT COUNT(*) FROM inquiries").fetchone()[0]
    if existing_inquiries == 0:
        seed_inquiries = [
            (
                "Dr. Rajesh Kulkarni",
                "rkulkarni@edu-inst.org",
                "Solapur Academic Consortium",
                "Institutional & EdTech Portal",
                "$10k - $25k",
                "Impressed by Bitnology Solutions' work on the WIT Solapur website. Looking to modernize our multi-college admissions portal.",
                "In Review",
            ),
            (
                "Ananya Deshmukh",
                "ananya@nexalogistics.in",
                "Nexa Logistics",
                "Custom Dashboard & Analytics",
                "$5k - $10k",
                "We need a Python + React fleet operations dashboard with live shipment status tracking.",
                "Proposal Sent",
            ),
            (
                "Vikram Joshi",
                "vjoshi@quantretail.io",
                "QuantRetail",
                "Full-Stack Web Application",
                "$25k+",
                "Seeking an engineering partner to build our B2B merchant portal and automated billing API.",
                "New",
            ),
        ]
        cur.executemany(
            """
            INSERT INTO inquiries (
                name, email, company, service, budget, message, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            seed_inquiries,
        )

    conn.commit()
    conn.close()
