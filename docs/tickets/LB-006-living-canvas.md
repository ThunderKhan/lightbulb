# LB-006 — Deterministic Living Canvas vertical slice

**Status:** BLOCKED  
**Blocked by:** LB-003  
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

Not started. Record branch, exact commit, command outputs and actual pass/fail/blocked/not-run results here or link a concise evidence file. Update STATE only after verification.

## Next

See dependency frontier in [ticket index](README.md). Do not claim downstream tickets automatically complete.
