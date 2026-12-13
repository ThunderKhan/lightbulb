# LIGHTBULB — TICKET TRACKER

Canonical local Markdown tracker. One file per ticket, stable LB identifiers. GitHub issues are not created by this workflow; use the repository files and STATE.md.

## Lifecycle

BACKLOG = defined, not ready; BLOCKED = explicit unmet gate; READY = all hard prerequisites met; IN_PROGRESS = actual work started on a named branch; IN_REVIEW = deliverable authored, evidence/review or gate outstanding; DONE = acceptance verified and approved where required. No ticket becomes DONE simply because a commit exists. Never fabricate evidence. The owner records actual verification and blocker before advancing. Design exploration and documentation may proceed while provenance/runtime clearance is pending; shipping or incorporating unlicensed source may not.

| Ticket | Status | Dependencies |
| --- | --- | --- |
| [LB-000 — Repository and provenance audit](LB-000-repository-audit.md) | IN_REVIEW | None |
| [LB-001 — Lightbulb agent and engineering instructions](LB-001-agent-engineering-foundation.md) | DONE | LB-000 inventory (not full clearance) |
| [LB-002 — Establish ticket system and dependency gates](LB-002-ticket-system.md) | DONE | LB-001 |
| [LB-003 — Safe Docker and runtime foundation](LB-003-docker-runtime.md) | IN_PROGRESS | Independent runtime candidate; Docker, dependency and distribution gates open |
| [LB-004 — Original identity and landing experience](LB-004-brand-landing.md) | BLOCKED | LB-000 clearance or independent baseline; LB-001; LB-002; LB-003 for integrated runtime acceptance (design can proceed independently) |
| [LB-005 — Private guest session and database](LB-005-guest-session.md) | BLOCKED | LB-003 |
| [LB-006 — Deterministic Living Canvas vertical slice](LB-006-living-canvas.md) | BLOCKED | LB-003 |
| [LB-007 — Real text tutor and typed streaming](LB-007-ai-tutor.md) | BLOCKED | LB-003; LB-005 for authenticated session integration; LB-006 for canvas tool integration |

## Dependency frontier

- LB-000: finish rights/eligibility or choose independent implementation and record isolated baseline checks.
- LB-001/002: documentation preparation delivered; review actual readback and correct any discrepancy.
- LB-003: independent local runtime candidate authored on ticket branch; run actual checks before marking done. No release clearance.
- LB-004: independent brand exploration may begin; integrated acceptance waits for LB-003 and rights clearance.
- LB-005 and LB-006 can run in parallel after LB-003. LB-007 provider spike can happen after LB-003, integrated tool/session acceptance needs LB-005/006.

## Remaining work (not yet ticketed)

Keep [IMPLEMENTATION](../IMPLEMENTATION.md) authoritative for W06 learning phases, W07 full classroom, W08 reactive voice, W09 recap, W10 integration and verification, W11 optional integrations, W12 submission. Create LB-008 onward before implementing these, with vertical acceptance criteria. LB-004 covers landing only; LB-005/006/007 do not imply the full learning loop or voice is done.

## Working rules

Use one focused branch per ticket (e.g. lb/LB-003-docker-runtime). Confirm current main and clean status; avoid overwriting other work. No pre-claim of unrelated tickets, no destructive history, no deployment without authorization. Each PR/commit cites LB ID, requirement/test IDs, evidence and outstanding risks. If scope changes, amend ticket and dependency graph first. For substantial work, independent review is expected; if unavailable record it. Keep ticket and STATE consistent in the same change. Skills listed in tickets are relevant starting points, not evidence they were read or installed as active plugins.
