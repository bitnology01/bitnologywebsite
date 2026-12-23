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


def test_visitor_tracking_and_insights_auth():
    with TestClient(app) as client:
        # Unauthenticated insights request should fail
        unauth = client.get("/api/v1/visitor-insights")
        assert unauth.status_code == 401

        # Wrong password should fail
        bad_auth = client.post(
            "/api/v1/visitor-insights/auth",
            json={"password": "wrong-password-123"},
        )
        assert bad_auth.status_code == 401

        # Track visitor visits & attention time
        t1 = client.post(
            "/api/v1/visitors/track",
            json={
                "visitor_key": "test-visitor-001",
                "session_key": "test-session-001",
                "path": "/",
                "referrer": "https://google.com",
                "attention_delta_seconds": 12,
            },
        )
        assert t1.status_code == 200
        assert t1.json()["ok"] is True

        # Second session for same visitor increments visit_count and attention
        t2 = client.post(
            "/api/v1/visitors/track",
            json={
                "visitor_key": "test-visitor-001",
                "session_key": "test-session-002",
                "path": "/work",
                "referrer": "",
                "attention_delta_seconds": 30,
            },
        )
        assert t2.status_code == 200

        # Submit contact form with visitor_key to link name & email
        contact = client.post(
            "/api/v1/contact",
            json={
                "name": "Alice Visitor",
                "email": "alice@example.com",
                "service": "Automate manual work",
                "budget_range": "Flexible",
                "message": "Testing visitor name linking from contact form.",
                "website_hp": "",
                "visitor_key": "test-visitor-001",
            },
        )
        assert contact.status_code == 201

        # Unlock insights with env password
        from app.config import VISITOR_INSIGHTS_PASSWORD

        ok_auth = client.post(
            "/api/v1/visitor-insights/auth",
            json={"password": VISITOR_INSIGHTS_PASSWORD},
        )
        assert ok_auth.status_code == 200
        token = ok_auth.json()["access_token"]

        insights = client.get(
            "/api/v1/visitor-insights?q=Alice",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert insights.status_code == 200
        body = insights.json()
        assert body["summary"]["total_visitors"] >= 1
        matched = [v for v in body["visitors"] if v["visitor_key"] == "test-visitor-001"]
        assert len(matched) == 1
        v = matched[0]
        assert v["name"] == "Alice Visitor"
        assert v["email"] == "alice@example.com"
        assert v["visit_count"] >= 2
        assert v["total_attention_seconds"] >= 42
        assert "/work" in v["pages_visited"]

        matched_msgs = [m for m in body["messages"] if m["email"] == "alice@example.com"]
        assert len(matched_msgs) == 1
        assert matched_msgs[0]["name"] == "Alice Visitor"

        # Clear visitors & messages (requires insights token)
        assert client.delete("/api/v1/visitor-insights/visitors").status_code == 401
        assert client.delete("/api/v1/visitor-insights/messages").status_code == 401

        clr_v = client.delete(
            "/api/v1/visitor-insights/visitors",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert clr_v.status_code == 200
        assert clr_v.json()["ok"] is True

        clr_m = client.delete(
            "/api/v1/visitor-insights/messages",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert clr_m.status_code == 200
        assert clr_m.json()["ok"] is True

        after = client.get(
            "/api/v1/visitor-insights",
            headers={"Authorization": f"Bearer {token}"},
        ).json()
        assert after["summary"]["total_visitors"] == 0
        assert after["messages"] == []
