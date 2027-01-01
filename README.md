# ORCA SeaSafety — SIH reviewer prototype

Smart India Hackathon research project exploring marine-condition interfaces, data pipelines, potential fishing zones and risk workflows. [ORCA Analytics](https://github.com/JSR2406/ORCA-) is a separate repository.

## Current release: offline reviewer only

**Not an operational safety, navigation, fishing, alert or emergency-response system.** The prior prototype could present static or fallback values as live, infer safe-to-sail verdicts, and send SMS without verified operator authorization when provider keys were configured. The current reviewer branch disables those operational paths and preserves the original architecture and screens in source for future validation.

- Every public UI route shows a fictional fixture reviewer. Choose synthetic, stale, unavailable or unknown observation age.
- No actual observation timestamp or official data source is claimed; stale case carries a separate fictional timestamp. Only the synthetic example shows clearly labeled illustrative measurements.
- Safety status is always unknown; no route, fishing, AI copilot or distress recommendation is provided.
- Legacy API requests fail closed; SMS, auto-dispatch, GPS, login, alert writes and offline outbox are disabled. No external marine/LLM/notification provider is used.

See [Reviewer safety and release gates](docs/REVIEWER-SAFETY.md) for details, tests, and conditions for future reactivation.

## Local reviewer startup

Node.js 20.9+ (use Node 24 for the verified test path) and Python 3.11/3.12 recommended.

```bash
cd orca-frontend
npm ci
npm test
npm run dev
```

Open http://localhost:3000. The UI uses local fictional fixtures; no API keys or backend are required.

```bash
cd orca-backend
python -m venv .venv
# Activate the environment, then:
python -m pip install -r requirements-reviewer.txt
python -m pytest tests/test_reviewer_safety.py tests/test_sms_dispatch.py -q
python -m uvicorn api.server:app --reload
```

The separate reviewer API has `GET /api/v1/demo/telemetry?case=synthetic` (or `stale`, `unavailable`, `unknown_age`) and process-only health at `/api/v1/health`. No external keys are needed or used. Do not start legacy data-ingestion or notification workflows to test this reviewer.

## Historical research/architecture references

| Component | Where to start |
| --- | --- |
| Original UI concept | [Frontend guide](orca-frontend/README.md) |
| Original graph and API design | [Backend architecture](orca-backend/README.md) |
| Fishing data and model design | [Fishing dataset](docs/FISHING_DATASET.md) · [ML architecture audit](docs/ML_ARCHITECTURE_AUDIT.md) |
| Design walkthrough | [ORCA features guide](docs/ORCA_FEATURES_GUIDE.md) |

These historical guides describe experimental designs, not verified operational capability. Successful build or synthetic tests do not establish real-world accuracy, regulatory/authority approval, uptime or fitness for safety decisions.
