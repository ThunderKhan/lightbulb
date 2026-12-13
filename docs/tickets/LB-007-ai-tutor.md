# LB-007 — Real text tutor and typed streaming

**Status:** IN_REVIEW  
**Blocked by:** Free provider account/model, live smoke, error evaluation  
**Work package:** W05 | **Requirements / tests:** LB-02, LB-06, LB-10 / T02,T06,T10  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

Learner asks a typed question, gets a real configured free model answer and validated supported tool action; can interrupt/retry without losing valid work.

## Acceptance criteria

- [ ] Retain AI SDK Google provider boundary.
- [ ] explicitly account-test model/quota without paid fallback.
- [ ] server-only key, bounded typed SSE, chunk parser, turn IDs, sequence/abort and stale revision rejection, validated result, unknown tool negative test, rate-limit/timeout recovery.
- [ ] separate mocked tests from live evidence.
- [ ] no arbitrary code execution or model-written mastery.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [api-design-principles](../../.agents/skills/07-backend/api-design-principles/SKILL.md)
- [error-handling-patterns](../../.agents/skills/07-backend/error-handling-patterns/SKILL.md)
- [typescript-advanced-types](../../.agents/skills/06-frontend/typescript-advanced-types/SKILL.md)
- [security-best-practices](../../.agents/skills/13-security/security-best-practices/SKILL.md)
- [test-driven-development](../../.agents/skills/10-testing/test-driven-development/SKILL.md)
- [verification-before-completion](../../.agents/skills/09-engineering/verification-before-completion/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Server-only Google adapter, opt-in, capped turns, typed SSE and proposal validation authored. No live provider called. Proposal requires learner confirmation, not automatic mutation. Integration branch lb/mvp-integration, source revision f4c4bdf13587cd5c3286ae7539b17a135ba2cfec. See [integration evidence](../evidence/MVP-INTEGRATION.md). All unchecked criteria still require their own verification; no full ticket acceptance asserted.

## Next

See dependency frontier in [ticket index](README.md). Do not claim downstream tickets automatically complete.
