# LIGHTBULB — IMPLEMENTATION PLAN

**Status:** Planned, no application code changed. Work packages describe the full roadmap. The [ticket tracker](tickets/README.md) now refines the first packages into LB-000–007; [STATE](../STATE.md) is current status. Later W06–W12 remain to be ticketed, except LB-004 covers the landing portion of W07. See [MVP](MVP.md), [PRD](PRD.md), [TRD](TRD.md), [UI-UX](UI-UX.md), [DEPLOYMENT](DEPLOYMENT.md), [EVALUATION](EVALUATION.md).

## Dependency order

```mermaid
flowchart TD
  A[LB-W00 provenance / audit] --> B[W01 Docker and baseline]
  A --> C[W02 brand primitives]
  B --> D[W03 guest auth and data]
  B --> E[W04 simulation registry]
  B --> F[W05 text tutor adapter]
  D --> G[W06 learning loop]
  E --> G
  F --> G
  C --> H[W07 classroom integration]
  G --> H
  F --> I[W08 voice and bulb]
  C --> I
  H --> J[W09 recap and evidence]
  I --> K[W10 release evaluation]
  J --> K
  K --> L[W11 optional meeting / extras]
  K --> M[W12 submission]
```

| Work ID | Output / acceptance | Depends |
| --- | --- | --- |
| LB-W00 | Establish rights/eligibility, audit manifest and actual code, secret scan, route inventory, dependency/asset licenses. Record build baseline or failure. If no permission, independent implementation using architecture only. | — |
| LB-W01 | Dockerfile, Compose, .env.example, Node/pnpm pin, app/db/migrate/health, frozen build/check. Disable unsafe legacy routes and paid defaults before exposure. T12. | W00 |
| LB-W02 | DESIGN.md tokens -> Tailwind v4, actual fonts/license, original logo/wordmark/favicon, minimal accessible UI components, no inherited branding presented as ours. Review screenshots. | W00 |
| LB-W03 | Guest ownership, PostgreSQL/Drizzle migrations, session/evidence scope, CSRF/rate limits/deletion, isolated DB tests. T08/09. | W01 |
| LB-W04 | Pure TS free-fall and gradient registry, Zod schema, fixtures G/D, SVG/Canvas renderer, numeric keyboard controls. T06. | W01 |
| LB-W05 | Free provider capability smoke, AI SDK Google text adapter, typed bounded SSE, error/retry/abort, no key client/paid default. T02/10. | W01 |
| LB-W06 | Curated concepts, learning phase state, hypothesis/prediction/transfer rubric, tool orchestration, evidence writes. T05/07. | W03/04/05 |
| LB-W07 | Landing/start/classroom from UI-UX, state-driven controls, responsive canvas and text path, actual flow. T01/06/11. | W02/06 |
| LB-W08 | Reactive orb, browser voice fallback, actual speech state/audio where available, text fallback and interruption; Live capability spike; no HeyGen/Zoom dependency. T03/04. | W02/05 |
| LB-W09 | Recap, deterministic evidence summary, revisit/delete, optional list view Knowledge DNA. T08. | W07 |
| LB-W10 | Integrate voice/classroom, regression, security, real provider rehearsals, Docker smoke, accessibility and measured performance. Fix P0 defects. | W07/08/09 |
| LB-W11 | Optional after core: Attendee/Meet feasibility and visual output, Teams/Zoom separately; optional image/Hindi, no scope creep. T13–15. | W10 |
| LB-W12 | Actual README, screenshots, evidence, required PDF/DOCX and originality check; final clean clone run. | W10 |

Parallelize W02 and W01, then W03/W04/W05 only if actual team capacity permits. Integrate frequently; work package = vertical tested slice, not a giant rewrite. Keep scope narrow, stop optional work on any core failure. No estimated remaining hours without confirmed deadline/team capacity.

## Working agreements

One logical PR/commit per work package as appropriate; link requirement/test IDs; inspect actual code and sources before changes; do not trust legacy docs over actual manifest. Update status only after evidence. Read IDEA, MVP, PRD, TRD, DESIGN and UI-UX, plus relevant skills/tools before implementation. Use existing stack deliberately, not unnecessary frameworks. Preserve provenance. Do not commit generated secrets, API keys, private records or copied assets without rights. For each change run applicable lint/typecheck/tests, document tests not run and why. No fake “100% passing” or performance claims. Keep branch history clear; no destructive changes without review.

## Risk register

| Risk | Impact | Mitigation / stop condition |
| --- | --- | --- |
| Reference implementation license / originality | Critical | Verify rights and organizer; separate reference / independent implementation; do not submit false declaration. |
| Free model unavailable / quota | High | Real text smoke early, bounded session, tested voice fallback, local deterministic controls; no paid automatic fallback. |
| Imported demo authentication or unsafe sandbox | Critical | Disable until owner-scoped/validated replacement, adversarial tests. |
| Meeting integration consumes build time | High | P1 only, separate capability gates, no promise of support. |
| Docker memory / build failure | High | Lean app+DB, host dev fallback, CI build, frozen lock. |
| Model hallucination or false mastery | High | Curated registry, deterministic facts, evidence-based rubric, test cases. |
| Voice/browser compatibility | High | Explicit support matrix, typed alternative, real state. |
| Unverified deadlines and team capacity | High | Verify official schedule now, reserve time for final deliverables, no speculative time commitments. |
| Visual redesign overreach | Medium | Use design tokens, core screens first, no decorative extras. |
| Font, dependency, API terms | High | Verify licences/security and free provider privacy before release. |

## Definition of done

Implemented behavior tied to PRD, reviewed and tested, no critical blockers, verified Docker/run path, accurate docs, actual screenshots and evidence. Do not mark W10/W12 complete unless rights/eligibility, actual live path and release gates pass. P1 failures don't block P0 but must be clearly disclosed. See EVALUATION and SUBMISSION.
