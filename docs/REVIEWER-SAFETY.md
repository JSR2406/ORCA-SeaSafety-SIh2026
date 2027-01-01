# ORCA SeaSafety reviewer safety gate

## Observed problems
- The old dashboard used fallback climatology/sample values and a green “safe to set sail” verdict; its update label could imply a current observation when no timestamp was available.
- The chat timeout fallback could fabricate a “live snapshot” from constants and permit operations. Static alert samples were described as active official bulletins. Risk briefing and route handlers gave safety/clearance assertions without a validated source.
- The old SOS modal used fallback coordinates after location denial, and auto-dispatched SMS. The API had no verified operator-to-recipient authorization; configured provider keys enabled actual delivery. Offline outbox could queue a distress message for later sync, and SMS logs contained phone and message payloads. A displayed role is not authentication.
- API health reported “database connected” without a probe. API connection is not evidence of individual feed observation age, coverage or validity.

## Implemented P0 quarantine
The application and backend are separately safe by default:
- Every Next public route renders an offline reviewer console, not legacy live views, sensors, stateful fallbacks or alert effects. The old views and marine/ML/agent architecture remain in source (the original API client/server/SMS adapters remain recoverable at parent commit f8c7afca592154901449f23b6ca82c2ea9c31816). This is an intentional temporary loss of operational functionality, not a production launch.
- The reviewer tests four fictional cases (synthetic, stale, unavailable, unknown age). Only reviewed synthetic values display; even a payload with live/safe/dispatch claims or unrecognized provenance is withheld. Actual observed_at is null in every case; stale fixture carries a separate example timestamp. No alerts, source authority, live feed, safe label, risk index or recommendation is asserted.
- Backend mounts only process liveness and the fixture API; old paths return 503, including with a pretend authorization header. The legacy router itself also requires the disabled gate if included elsewhere. No graph/workflow/live-feed or provider imports are needed by the reviewer.
- SMS helpers cannot send, trigger, log or persist phone/message values, regardless of configuration. Legacy UI API helpers refuse requests, never queue/sync outboxes, never create/acknowledge an alert locally, and return no fake delivery confirmation. No identity, GPS or phone is requested by the reviewer.
- Next backend rewrite removed, CSP limits connections to self and camera/geolocation/microphone permissions are denied. No public map key is injected, no remote fonts or marine feeds loaded.

## Test evidence
Run from orca-backend: `python -m pytest tests/test_reviewer_safety.py tests/test_sms_dispatch.py -q`. 28 synthetic contracts passed on Python 3.12.16 with FastAPI 0.160.0. Tests cover fixture/provenance, no actual timestamps, health truth, legacy endpoint failure with pretend auth, and fake credential configuration with HTTP sender functions patched to throw. No live provider/client calls. From orca-frontend: `npm test`. 8 contracts passed on Node 24.24.0; tests cover explicit fixture states, hostile real/safe/dispatch claims, failed auth and notification side effects, no proxy or sensor permission, and all 18 public entrypoints mounting the reviewer. Locked npm install and Next production build succeeded; all 18 generated HTML pages were inspected and contain the demonstration-only/operational-safety-unknown warning and disabled alert button (no legacy 'CERTIFIED SAFE'/'safe to set sail' text). Old operational/integration tests and model accuracy evaluations are not run for this intentionally quarantined branch. No production deployment or independent browser integration test has been performed.

## Release gates before any real-world use
P0: verified feed provenance and observation-age metadata per metric (not retrieval time), coverage/units/location, validated advisory authority, stale/unavailable handling and explicit no-decision policy. No live navigation or safe-to-operate assertion until independently qualified and reviewed.
P0: separately authenticated, authorized and audited operator role; scoped recipient, consent, genuine verified event, explicit approval, deduplicated delivery and honest delivery receipts. No retries from old/browser outbox. Confidential data retention/logging controls. Real notification delivery remains disabled until these are independently tested and authorized.
P1: real integration/coverage and quality validation, secure configuration, review of every legacy visual/data fallback, provider quotas and resource caps, staged failure/recovery/load tests, rollback and approved release. For agentic advice, test grounded answers and abstention against labeled cases before any future pilot. No production readiness inferred from the synthetic contracts.

No merge/deploy, actual advisories, live maritime feeds, real learner/vessel/phone data or notification provider requests were made.


## Dependency and credential follow-up (reviewer only)
Fresh unsuppressed npm audit identified Next.js critical, sharp and source-map-js high, semver moderate. Exact patched lock: Next 16.5.3, sharp 0.35.6, source-map-js 1.3.0, semver 7.8.6. The final audit found zero known vulnerabilities. On Node 24, 8 source contracts and 18 rendered HTML checks passed; Next build passed. 28 Python reviewer/SMS tests passed again. A pinned reviewer CI workflow repeats the gates. This is not deployment or operator authorization.

A historical demo credential document with unmasked password/token-like material was removed from the proposed current source and its reference replaced. Do not use, test or disclose these values. The owner must rotate/revoke any active demo password or token at the corresponding provider; repository history still contains the original and requires owner-led exposure review and, only if authorized, coordinated history remediation. No credentials were validated; a simple source-pattern scan is not proof of absence of other secrets.
