# LB-004 — Original identity and landing experience

**Status:** BLOCKED  
**Blocked by:** LB-000 clearance or independent baseline; LB-001; LB-002; LB-003 for integrated runtime acceptance (design can proceed independently)  
**Work package:** W02 + landing portion of W07 | **Requirements / tests:** LB-01, LB-04, LB-11 / T01,T04,T11  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

Learner sees a distinctive Lightbulb landing page and can navigate to a real supported start route or an explicitly labelled unavailable state until classroom lands.

## Acceptance criteria

- [ ] Use exact DESIGN palette/fonts/layout.
- [ ] create original symbol and wordmark.
- [ ] selectively reuse only cleared generic components or independently recreate patterns.
- [ ] no third-party logos/media/copy.
- [ ] original product demo grounded in real simulation or labelled concept.
- [ ] purposeful state-driven microinteractions, reduced motion, 320/390/768/1024/1440 screenshots and keyboard checks.
- [ ] one Next app and root lockfile.
- [ ] do not duplicate frontend runtime.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [design-md](../../.agents/skills/01-design/design-md/SKILL.md)
- [landing-page-design](../../.agents/skills/01-design/landing-page-design/SKILL.md)
- [impeccable](../../.agents/skills/02-anti-slop/impeccable/SKILL.md)
- [hallmark](../../.agents/skills/02-anti-slop/hallmark/SKILL.md)
- [better-typography](../../.agents/skills/03-typography-color/better-typography/SKILL.md)
- [better-colors](../../.agents/skills/03-typography-color/better-colors/SKILL.md)
- [animation-performance](../../.agents/skills/04-motion/animation-performance/SKILL.md)
- [tailwind-design-system](../../.agents/skills/06-frontend/tailwind-design-system/SKILL.md)
- [accessibility-compliance](../../.agents/skills/16-accessibility/accessibility-compliance/SKILL.md)
- [playwright](../../.agents/skills/10-testing/playwright/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Not started. Record branch, exact commit, command outputs and actual pass/fail/blocked/not-run results here or link a concise evidence file. Update STATE only after verification.

## Next

See dependency frontier in [ticket index](README.md). Do not claim downstream tickets automatically complete.
