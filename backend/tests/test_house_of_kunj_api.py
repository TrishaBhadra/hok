"""Backend API tests for House of Kunj — root, status, inquiries."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://boutique-stories.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Root ----------------------------------------------------------------

class TestRoot:
    def test_root_returns_friendly_message(self, session):
        r = session.get(f"{API}/", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert isinstance(data["message"], str) and len(data["message"]) > 0


# --- Status (regression) -------------------------------------------------

class TestStatus:
    def test_create_and_list_status(self, session):
        name = f"TEST_{uuid.uuid4().hex[:8]}"
        r = session.post(f"{API}/status", json={"client_name": name}, timeout=20)
        assert r.status_code == 200, r.text
        body = r.json()
        assert body["client_name"] == name
        assert "id" in body and "timestamp" in body

        r2 = session.get(f"{API}/status", timeout=20)
        assert r2.status_code == 200
        items = r2.json()
        assert isinstance(items, list)
        assert any(it["client_name"] == name for it in items)


# --- Inquiries ------------------------------------------------------------

class TestInquiries:
    def test_create_inquiry_valid(self, session):
        unique = uuid.uuid4().hex[:8]
        payload = {
            "name": f"TEST_Aanya_{unique}",
            "email": f"test_{unique}@example.com",
            "property": "Boutique villa in Goa",
            "note": "We want a quiet, editorial brand for our coastal retreat.",
        }
        r = session.post(f"{API}/inquiries", json=payload, timeout=20)
        assert r.status_code == 201, r.text
        body = r.json()
        assert "id" in body and isinstance(body["id"], str) and len(body["id"]) > 0
        assert "created_at" in body
        assert body["name"] == payload["name"]
        assert body["email"] == payload["email"]
        assert body["property"] == payload["property"]
        assert body["note"] == payload["note"]

        # Verify persistence via GET
        r2 = session.get(f"{API}/inquiries", timeout=20)
        assert r2.status_code == 200
        items = r2.json()
        assert isinstance(items, list)
        assert any(it["id"] == body["id"] for it in items), "Created inquiry not found in list"

    def test_create_inquiry_invalid_email_returns_422(self, session):
        payload = {
            "name": "TEST_Bad",
            "email": "not-an-email",
            "property": "",
            "note": "hello",
        }
        r = session.post(f"{API}/inquiries", json=payload, timeout=20)
        assert r.status_code == 422, f"Expected 422, got {r.status_code}: {r.text}"

    def test_create_inquiry_missing_required_fields_returns_422(self, session):
        # Missing name and note
        payload = {"email": "test@example.com"}
        r = session.post(f"{API}/inquiries", json=payload, timeout=20)
        assert r.status_code == 422, f"Expected 422, got {r.status_code}: {r.text}"

    def test_create_inquiry_empty_note_returns_422(self, session):
        payload = {
            "name": "TEST_Empty",
            "email": "empty@example.com",
            "property": "",
            "note": "",
        }
        r = session.post(f"{API}/inquiries", json=payload, timeout=20)
        assert r.status_code == 422

    def test_list_inquiries_returns_list(self, session):
        r = session.get(f"{API}/inquiries", timeout=20)
        assert r.status_code == 200
        assert isinstance(r.json(), list)
