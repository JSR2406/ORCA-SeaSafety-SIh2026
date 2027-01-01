"""Safe reviewer fixtures; no live marine data, operational verdicts or notifications."""
from typing import Literal

from fastapi import APIRouter, HTTPException

router = APIRouter()
Fixture = Literal["synthetic", "stale", "unavailable", "unknown_age"]

# Every scenario is a fictional reviewer condition. The source identifier
# never represents a real observation, agency advisory, vessel or location.
def telemetry_fixture(case: Fixture = "synthetic") -> dict:
    examples = {
        "synthetic": {"data_state": "synthetic", "freshness": "not_applicable",
                      "observed_at": None, "metrics": {"wave_height_m": 1.4,
                      "wind_speed_kts": 9.7, "surface_temperature_c": 28.7}},
        "stale": {"data_state": "stale", "freshness": "stale_fixture",
                  "observed_at": None, "simulated_observed_at": "2020-01-01T00:00:00Z", "metrics": None},
        "unavailable": {"data_state": "unavailable", "freshness": "not_available",
                        "observed_at": None, "metrics": None},
        "unknown_age": {"data_state": "unknown_age", "freshness": "unknown",
                        "observed_at": None, "metrics": None},
    }
    return {
        "schema_version": 1,
        "simulated_observed_at": None,
        **examples[case],
        "source_kind": "synthetic_fixture",
        "source": "ORCA reviewer fixture (fictional)",
        "is_live": False,
        "operational_safety": "unknown",
        "operational_use_allowed": False,
        "alerts_dispatch_enabled": False,
        "alerts": [],
        "notice": "Illustrative demo only. Not an operational assessment or a live advisory."
    }


def operational_disabled():
    # No owner-scoped authenticated operator mapping or verified provenance.
    # Remains blocked even when legacy environment provider keys are configured.
    raise HTTPException(status_code=503, detail={
        "status": "operational_unavailable",
        "source": None, "observed_at": None,
        "operational_safety": "unknown", "operational_use_allowed": False,
        "alerts_dispatch_enabled": False, "is_live": False, "sent": False,
        "message": "Legacy operational functions are disabled pending data and authorization validation."
    }, headers={"Cache-Control": "no-store"})


@router.get("/demo/telemetry")
def demo_telemetry(case: Fixture = "synthetic"):
    return telemetry_fixture(case)


@router.api_route("/{legacy_path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"], include_in_schema=False)
def legacy_endpoint_disabled(legacy_path: str):
    # Explicit compatibility response for old clients; never executes legacy
    # engines, data fetches, route planning, LLM, user-supplied phone or GPS.
    operational_disabled()
