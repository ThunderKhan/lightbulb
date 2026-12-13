# LB-005 — Private guest session and database

**Status:** IN_REVIEW  
**Blocked by:** LB-003 integrated runtime and cross-owner smoke  
**Work package:** W03 | **Requirements / tests:** LB-01, LB-08, LB-09 / T01,T08,T09  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

A consenting adult can start, reopen and delete their own guest session without a PIN, and cannot access another guest's session.

## Acceptance criteria

- [ ] Fresh isolated PostgreSQL migration with Drizzle.
- [ ] hashed random guest token and HttpOnly cookie.
- [ ] owner-scoped read/write/delete, expiry and CSRF/origin/rate/size checks.
- [ ] deterministic recap placeholder only if clearly incomplete.
- [ ] two-cookie negative tests.
- [ ] no raw media, PIN, real student data or destructive shared migration.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [postgresql-table-design](../../.agents/skills/14-database/postgresql-table-design/SKILL.md)
- [database-migration](../../.agents/skills/14-database/database-migration/SKILL.md)
- [api-design-principles](../../.agents/skills/07-backend/api-design-principles/SKILL.md)
- [security-threat-model](../../.agents/skills/13-security/security-threat-model/SKILL.md)
- [test-driven-development](../../.agents/skills/10-testing/test-driven-development/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Independent migration, hashed opaque cookie, scoped queries, version CAS, expiry and explicit deletion authored. Runtime security smoke pending. Integration branch lb/mvp-integration, source revision f4c4bdf13587cd5c3286ae7539b17a135ba2cfec. See [integration evidence](../evidence/MVP-INTEGRATION.md). All unchecked criteria still require their own verification; no full ticket acceptance asserted.

## Next

See dependency frontier in [ticket index](README.md). Do not claim downstream tickets automatically complete.
