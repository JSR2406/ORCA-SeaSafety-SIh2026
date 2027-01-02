"""Reviewer cannot send, queue, log or auto-trigger a real notification."""
from fastapi.testclient import TestClient
from api.server import app
from api.sms import dispatch_sms, maybe_auto_sms, sms_log


def test_sms_disabled_even_with_configured_keys(monkeypatch, capsys):
    for name in ("FAST2SMS_API_KEY", "TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN",
                 "TWILIO_FROM", "EMERGENCY_SMS_NUMBER"):
        monkeypatch.setenv(name, "synthetic-test-value")
    # Any accidental outbound dispatch would fail the test immediately.
    import httpx
    def reject(*args, **kwargs):
        raise AssertionError("Provider must never be called")
    # TestClient subclasses httpx.Client, so patching Client.post blocks the
    # in-process ASGI request itself. Patch actual network transports instead;
    # TestClient uses a distinct _TestClientTransport for loopback-free ASGI.
    monkeypatch.setattr(httpx.HTTPTransport, "handle_request", reject)
    monkeypatch.setattr(httpx.AsyncHTTPTransport, "handle_async_request", reject)
    client = TestClient(app)
    payload = {"phone": "SYNTHETIC_PHONE", "message": "SYNTHETIC_MESSAGE",
               "severity": "HIGH", "wave_height_m": 3.0, "wave_threshold_m": 2.0}
    for headers in ({}, {"Authorization": "Bearer synthetic-pretend-operator"}):
        result = client.post("/api/v1/alerts/dispatch-sms", json=payload, headers=headers)
        assert result.status_code == 503
        assert result.json()["detail"]["sent"] is False
        assert result.json()["detail"]["alerts_dispatch_enabled"] is False
        assert "SYNTHETIC_PHONE" not in result.text and "SYNTHETIC_MESSAGE" not in result.text
    assert client.get("/api/v1/alerts/sms-log").status_code == 503
    assert dispatch_sms(payload["phone"], payload["message"])["sent"] is False
    assert maybe_auto_sms("HIGH", 3.0, 2.0, payload["message"])["sent"] is False
    assert sms_log() == []
    captured = capsys.readouterr()
    assert "SYNTHETIC_PHONE" not in captured.out and "SYNTHETIC_MESSAGE" not in captured.out


def test_network_guard_blocks_real_transport(monkeypatch):
    import httpx
    import pytest

    def reject(*args, **kwargs):
        raise AssertionError("Provider must never be called")

    monkeypatch.setattr(httpx.HTTPTransport, "handle_request", reject)
    # Prove the guard before using provider-shaped requests; the fake domain
    # is never resolved and no network operation takes place.
    with httpx.Client(trust_env=False) as client:
        with pytest.raises(AssertionError, match="Provider must never be called"):
            client.get("https://provider.invalid/")
