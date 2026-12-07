from fastapi.testclient import TestClient

from app.main import app


def test_health_and_public_endpoints():
    with TestClient(app) as client:
        res = client.get("/api/v1/health")
        assert res.status_code == 200
        assert res.json()["status"] == "operational"

        cs = client.get("/api/v1/case-studies?published=true")
        assert cs.status_code == 200
        assert len(cs.json()) >= 1


def test_public_contact_and_honeypot():
    with TestClient(app) as client:
        spam = client.post(
            "/api/v1/contact",
            json={
                "name": "Bot",
                "email": "bot@example.com",
                "service": "Web",
                "budget_range": "Flexible",
                "message": "Automated spam message",
                "website_hp": "http://spam.example.com",
            },
        )
        assert spam.status_code == 400

        ok = client.post(
            "/api/v1/contact",
            json={
                "name": "Pytest Client",
                "email": "pytest@example.com",
                "phone": "+91 90000 00000",
                "service": "Web and Mobile Development",
                "budget_range": "$5k - $15k",
                "message": "Interested in building a React and Python web portal.",
                "website_hp": "",
            },
        )
        assert ok.status_code == 201
        assert ok.json()["id"] > 0


def test_auth_and_admin_crud():
    with TestClient(app) as client:
        unauth = client.get("/api/v1/leads")
        assert unauth.status_code == 401

        login = client.post(
            "/api/v1/auth/login",
            json={
                "email": "admin@bitnologysolutions.com",
                "password": "Bitnology@2026",
            },
        )
        assert login.status_code == 200
        token = login.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        leads = client.get("/api/v1/leads", headers=headers)
        assert leads.status_code == 200
        assert leads.json()["total"] >= 1

        proj = client.post(
            "/api/v1/projects",
            headers=headers,
            json={
                "title": "Pytest Project",
                "client": "Test Corp",
                "owner_name": "Admin",
                "due_date": "2026-12-31",
                "status": "Active",
                "progress": 40,
            },
        )
        assert proj.status_code == 201
        pid = proj.json()["id"]

        upd = client.patch(
            f"/api/v1/projects/{pid}",
            headers=headers,
            json={"status": "Delivered", "progress": 100},
        )
        assert upd.status_code == 200
        assert upd.json()["status"] == "Delivered"

        rem = client.delete(f"/api/v1/projects/{pid}", headers=headers)
        assert rem.status_code == 200
        assert rem.json()["deleted"] is True
