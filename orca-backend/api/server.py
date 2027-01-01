"""ORCA reviewer API. Legacy operational routes remain quarantined."""
from fastapi import FastAPI
from api.reviewer import router

app = FastAPI(
    title="ORCA SeaSafety — reviewer prototype",
    description="Fictional fixtures only. Operational assessment and notifications disabled.",
    version="1.0.0-reviewer",
)


@app.get("/health")
@app.get("/api/v1/health")
def health_check():
    # Process liveness cannot imply provider connectivity or operational safety.
    return {"status": "healthy", "scope": "process_only", "database": "not_checked",
            "telemetry": "unavailable", "operational_safety": "unknown",
            "operational_use_allowed": False, "alerts_dispatch_enabled": False}


@app.get("/")
def root():
    return {"system": "ORCA SeaSafety reviewer", "operational_safety": "unknown",
            "operational_use_allowed": False, "alerts_dispatch_enabled": False,
            "docs": "/docs", "health": "/api/v1/health",
            "fixture": "/api/v1/demo/telemetry"}


# Do not even import legacy graph/LLM/data integrations in reviewer mode.
app.include_router(router, prefix="/api/v1")
