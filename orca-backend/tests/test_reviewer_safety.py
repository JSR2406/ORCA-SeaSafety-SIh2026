"""Offline, synthetic safety boundaries — no live API or provider calls."""
import pytest
from fastapi.testclient import TestClient
from api.server import app
from api.reviewer import telemetry_fixture

CLIENT = TestClient(app)

@pytest.mark.parametrize("case", ["synthetic", "stale", "unavailable", "unknown_age"])
def test_fixture_never_grants_operational_safety(case):
    response = CLIENT.get("/api/v1/demo/telemetry",params={"case":case})
    assert response.status_code == 200
    row = response.json()
    assert row == telemetry_fixture(case)
    assert row["data_state"] == case
    assert row["source_kind"] == "synthetic_fixture"
    assert row["is_live"] is False
    assert row["operational_safety"] == "unknown"
    assert row["operational_use_allowed"] is False
    assert row["alerts_dispatch_enabled"] is False and row["alerts"] == []
    assert row["observed_at"] is None
    if case == "synthetic":
        assert row["metrics"] is not None
    else:
        assert row["metrics"] is None
    assert bool(row["simulated_observed_at"]) == (case == "stale")


def test_liveness_does_not_imply_dataset_or_database_health():
    for url in ("/health","/api/v1/health"):
        row = CLIENT.get(url).json()
        assert row["scope"] == "process_only"
        assert row["database"] == "not_checked"
        assert row["telemetry"] == "unavailable"
        assert row["operational_safety"] == "unknown"


@pytest.mark.parametrize("method,path", [
    ("POST","chat"),("POST","query"),("GET","marine/ocean"),("GET","marine/latest"),
    ("GET","marine/weather-forecast"),("GET","marine/pfz"),("GET","marine/tides"),
    ("POST","risk/briefing"),("POST","risk/evaluate"),("POST","route/analyze"),
    ("POST","route/optimize"),("GET","geofence/check"),("GET","alerts"),
    ("POST","alerts"),("POST","alerts/id/acknowledge"),("POST","alerts/dispatch-sms"),
    ("GET","alerts/sms-log"),("POST","auth/login"),("POST","scenarios/create"),
    ("POST","ml/risk/predict"),("POST","ml/fishing/predict"),("POST","voice/synthesize"),
])
def test_old_endpoints_fail_closed_even_with_pretend_auth(method,path):
    response = CLIENT.request(method, f"/api/v1/{path}", headers={"Authorization":"Bearer pretend"}, json={"x":"synthetic"})
    assert response.status_code == 503
    body = response.json()["detail"]
    assert body["operational_safety"] == "unknown"
    assert not body["operational_use_allowed"] and not body["alerts_dispatch_enabled"]
    assert body["source"] is None and body["observed_at"] is None
    assert response.headers["cache-control"] == "no-store"
