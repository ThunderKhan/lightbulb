# LB-001 — Lightbulb agent and engineering instructions

**Status:** DONE  
**Blocked by:** LB-000 inventory (not full clearance)  
**Work package:** W00 | **Requirements / tests:** LB-09, LB-12  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

Replace conflicting CRM-specific handbook/state and legacy active agent instructions; route agents to actual Lightbulb specifications and relevant skills.

## Acceptance criteria

- [x] Root AGENTS, ENGINEERING, STATE and CLAUDE refer to correct project/stack.
- [x] clear precedence, scope, security, verification, reference isolation.
- [x] links verified on main.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [writing-for-agents](../../.agents/skills/20-documentation/writing-for-agents/SKILL.md)
- [verification-before-completion](../../.agents/skills/09-engineering/verification-before-completion/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Documentation change: root AGENTS.md, ENGINEERING.md, STATE.md and CLAUDE.md. No application change; runtime not run. Verified by readback of the preparation commit.

## Next

LB-002.
