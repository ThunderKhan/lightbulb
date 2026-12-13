# LIGHTBULB — TICKET TRACKER

Canonical local Markdown tracker. One file per ticket, stable LB identifiers. GitHub issues are not created by this workflow; use the repository files and STATE.md.

## Lifecycle

BACKLOG = defined, not ready; BLOCKED = explicit unmet gate; READY = all hard prerequisites met; IN_PROGRESS = actual work started on a named branch; IN_REVIEW = deliverable authored, evidence/review or gate outstanding; DONE = acceptance verified and approved where required. No ticket becomes DONE simply because a commit exists. Never fabricate evidence. The owner records actual verification and blocker before advancing. Design exploration and documentation may proceed while provenance/runtime clearance is pending; shipping or incorporating unlicensed source may not.

| Ticket | Status | Dependencies |
| --- | --- | --- |
| [LB-000 — Repository and provenance audit](LB-000-repository-audit.md) | IN_REVIEW | None |
| [LB-001 — Lightbulb agent and engineering instructions](LB-001-agent-engineering-foundation.md) | DONE | LB-000 inventory (not full clearance) |
| [LB-002 — Establish ticket system and dependency gates](LB-002-ticket-system.md) | DONE | LB-001 |
| [LB-003 — Safe Docker and runtime foundation](LB-003-docker-runtime.md) | IN_REVIEW | Docker CI, security and rights gates |
| [LB-004 — Original identity and landing experience](LB-004-brand-landing.md) | IN_REVIEW | Browser review, fonts and rights gate |
| [LB-005 — Private guest session and database](LB-005-guest-session.md) | IN_REVIEW | LB-003 integrated runtime and cross-owner smoke |
| [LB-006 — Deterministic Living Canvas vertical slice](LB-006-living-canvas.md) | IN_REVIEW | LB-003 runtime, visual and browser checks |
| [LB-007 — Real text tutor and typed streaming](LB-007-ai-tutor.md) | IN_REVIEW | Free provider account/model, live smoke, error evaluation |
| [LB-008 — Mind Debugger and integrated classroom](LB-008-learning-loop.md) | IN_REVIEW | LB-004–007 acceptance and browser test |
| [LB-009 — Browser voice and reactive bulb](LB-009-voice-bulb.md) | IN_REVIEW | Real browser STT/TTS and interruption tests |
| [LB-010 — Knowledge DNA lite and saved recap](LB-010-knowledge-recap.md) | IN_REVIEW | Database and browser verification |
| [LB-011 — Integrated validation and release readiness](LB-011-release-verification.md) | IN_PROGRESS | LB-000, LB-003–010 acceptance |
| [LB-012 — Optional meeting, image and Hindi integrations](LB-012-optional-integrations.md) | BACKLOG | LB-011; independent capability and consent gates |
| [LB-013 — Final evidence and submission materials](LB-013-submission.md) | BLOCKED | LB-000 and LB-011 |

## Integration checkpoint

The maintainer authorized moving across the MVP slices in one pass; instead of merging unverified tickets, the independent lb/mvp-integration branch contains the candidate. The original LB-003 branch and main are unchanged. Implementation authored does not mean acceptance completed. All gates are tracked in [integration evidence](../evidence/MVP-INTEGRATION.md). P1 and submission remain excluded until their explicit gates pass.

## Working rules

Stable ticket IDs, one focused change per slice where practical, no destructive history, no unauthorized deployment. Keep this tracker and STATE consistent, record exact revision and evidence, and only mark DONE once all acceptance criteria are verified. Source provenance and distribution eligibility remain separate from independent implementation. Independent review pending.
