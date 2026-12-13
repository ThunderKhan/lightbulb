# LB-006 — Deterministic Living Canvas vertical slice

**Status:** IN_REVIEW  
**Blocked by:** LB-003 runtime, visual and browser checks  
**Work package:** W04 | **Requirements / tests:** LB-06, LB-11 / T06,T11  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

Learner manipulates two real experiments through an accessible local interface and sees numerically correct results, with or without AI.

## Acceptance criteria

- [ ] Pure TS free-fall and gradient descent registry.
- [ ] exact bounds/formulas and golden fixtures from TRD/EVALUATION.
- [ ] Zod discriminated commands, common reducer for tool and UI.
- [ ] labelled axes, units, assumptions, numeric/keyboard controls, reset, clipping indication, reject stale/invalid actions without mutation.
- [ ] no eval or generated HTML.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [typescript-advanced-types](../../.agents/skills/06-frontend/typescript-advanced-types/SKILL.md)
- [property-based-testing](../../.agents/skills/10-testing/property-based-testing/SKILL.md)
- [test-driven-development](../../.agents/skills/10-testing/test-driven-development/SKILL.md)
- [state-machine](../../.agents/skills/05-ui-ux/state-machine/SKILL.md)
- [accessibility-compliance](../../.agents/skills/16-accessibility/accessibility-compliance/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Both math engines and shared parameter bounds/controls authored; exact source golden fixtures pass. UI and tool integration await browser/live provider verification. Integration branch lb/mvp-integration, source revision f4c4bdf13587cd5c3286ae7539b17a135ba2cfec. See [integration evidence](../evidence/MVP-INTEGRATION.md). All unchecked criteria still require their own verification; no full ticket acceptance asserted.

## Next

See dependency frontier in [ticket index](README.md). Do not claim downstream tickets automatically complete.
