# LIGHTBULB — DOCUMENTATION INDEX

**Baseline:** 2026-12-13 | Revision 0.1 | Planned, not implemented.

Read in this order before changing the application. Active agent entrypoint: [AGENTS.md](../AGENTS.md); [ENGINEERING.md](../ENGINEERING.md); [STATE.md](../STATE.md).

| File | Purpose / authority |
| --- | --- |
| [IDEA.md](IDEA.md) | Product vision and ideation history. |
| [MVP.md](MVP.md) | Release boundary, demo path and gates. |
| [PRD.md](PRD.md) | User needs, requirement IDs, success measures and acceptance. |
| [DESIGN.md](DESIGN.md) | Canonical visual identity and design tokens; unchanged v0.2. |
| [UI-UX.md](UI-UX.md) | Screens, flows, states, interaction behavior and accessibility. |
| [TRD.md](TRD.md) | Technical baseline, target architecture, stack, contracts, security and data. |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Docker, configuration, migration, local run and release procedures. |
| [EVALUATION.md](EVALUATION.md) | Test strategy, AI evaluation fixtures, evidence and release gates. |
| [IMPLEMENTATION.md](IMPLEMENTATION.md) | Dependency-ordered delivery work packages and risk register. |
| [SUBMISSION.md](SUBMISSION.md) | Organizer-required deliverables and evidence checklist. |
| [BASELINE-AUDIT.md](BASELINE-AUDIT.md) | Initial static audit, provenance, runtime and security blockers. |
| [tickets/README.md](tickets/README.md) | Active Markdown tracker, LB-000 through LB-007. |

## Rules of interpretation

MVP controls what is required now; PRD defines product behavior; TRD controls engineering boundaries; DESIGN controls visual values; UI-UX specifies interaction details. Deployment and evaluation make those requirements verifiable. If two documents disagree, stop and resolve the conflict in documentation before implementation. Ideas and legacy specifications are background, not promises of shipped capabilities. Use IDs from PRD and implementation work packages in changes and tests.

Preserve accurate provenance; the imported reference implementation and the competition's originality declaration require resolution before distribution or submission. No license or eligibility clearance is implied by these specifications. Implement independently or obtain permission and confirm organizer rules; do not remove notices or misrepresent origin.

## Evidence status

Repository inspection and documentation research completed for this planning revision. No code, assets, migrations, containers, tests or provider accounts were modified by this documentation task. All target metrics are targets, not results. Record actual model IDs, versions, test evidence, resource limits, deployment and unresolved risks as work progresses.

## Research basis

- [Atlassian PRD template](https://www.atlassian.com/software/confluence/templates/product-requirements): objectives, metrics, assumptions, priorities, UX and exclusions.
- [GOV.UK user needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs), [prototypes](https://www.gov.uk/service-manual/design/making-prototypes), [moderated usability](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing): test real tasks and explicit acceptance.
- [Lean Startup framework research](https://journals.sagepub.com/doi/10.1177/1042258719899415): narrow MVP to a learning hypothesis rather than a feature inventory.
- [C4 model](https://c4model.com/), [architecture decision records](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html): system boundaries and decision consequences.
- [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying), [Docker example](https://github.com/vercel/next.js/blob/canary/examples/with-docker/README.md), [Compose example](https://github.com/vercel/next.js/blob/canary/examples/with-docker-compose/README.md).
- [Gemini Live](https://ai.google.dev/gemini-api/docs/live), [ephemeral credentials](https://ai.google.dev/gemini-api/docs/ephemeral-tokens), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [Attendee audio](https://docs.attendee.dev/guides/realtimeaudio).
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [OWASP LLM input/output handling](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html), [Playwright best practices](https://playwright.dev/docs/best-practices).
- [SVC official submission page](https://www.svctechai.com/buildathon.html).

These are adapted methods, not copied templates. Technical baseline is anchored in the imported repository's actual manifest and source at commit d38f62044b1d07568f9f1964830997a510724d11; historical plans may be stale. See TRD for exact versions and discrepancies.
