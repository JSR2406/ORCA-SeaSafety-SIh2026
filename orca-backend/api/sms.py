"""Legacy compatibility helpers: real and simulated dispatch are disabled.

A reviewer fixture must never cause real distress notifications or persist phone,
message, location, or provider errors. No SMS client imports or provider calls.
"""
from typing import Any, Dict, List, Optional


def dispatch_sms(phone: str, message: str, alert_id: Optional[str] = None,
                 severity: str = "INFO") -> Dict[str, Any]:
    return {"status": "disabled", "sent": False, "demo": True,
            "reason": "No verified operator authorization; notification delivery disabled"}


def maybe_auto_sms(severity: str, wave_h: Optional[float] = None,
                   wave_threshold: Optional[float] = None,
                   message: str = "", alert_id: Optional[str] = None) -> Optional[Dict[str, Any]]:
    return {"status": "disabled", "sent": False, "demo": True,
            "reason": "Automatic notification delivery disabled"}


def sms_log(limit: int = 50) -> List[Dict[str, Any]]:
    return []
