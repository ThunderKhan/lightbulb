# LB-000 — Repository and provenance audit

**Status:** IN_REVIEW  
**Blocked by:** None  
**Work package:** W00 | **Requirements / tests:** All  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

Document actual baseline, source provenance, unsafe routes, dependency conflicts, skill inventory and runtime evidence gaps.

## Acceptance criteria

- [ ] Audit inventory and findings recorded.
- [ ] obtain reuse permission and contest clearance or establish an independent baseline.
- [ ] complete local secret/license/dependency scan and isolated baseline checks.
- [ ] no public deployment until resolved.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [verification-before-completion](../../.agents/skills/09-engineering/verification-before-completion/SKILL.md)
- [supply-chain-risk-auditor](../../.agents/skills/13-security/supply-chain-risk-auditor/SKILL.md)
- [security-best-practices](../../.agents/skills/13-security/security-best-practices/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Initial static audit: [BASELINE-AUDIT](../BASELINE-AUDIT.md). Inventory completed, runtime and legal gates open; do not mark DONE.

## Next

Resolve permissions or choose clean independent implementation, then finish local baseline verification; this blocks production code reuse.
