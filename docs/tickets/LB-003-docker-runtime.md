# LB-003 — Safe Docker and runtime foundation

**Status:** IN_REVIEW  
**Blocked by:** Docker CI, security and rights gates  
**Work package:** W01 | **Requirements / tests:** LB-09, LB-10, LB-12 / T09,T10,T12  
**Owner:** Unassigned (preparation performed by assistant where noted)  
**Baseline:** 65ab622

## What to build

A teammate can build and run one safe Next.js application with PostgreSQL on localhost without any paid provider key.

## Acceptance criteria

- [ ] One root pnpm project.
- [ ] isolate frontend and .agents from tsconfig/ESLint/build/Docker context.
- [ ] .env.example, Dockerfile, compose.yaml, migration and health/readiness.
- [ ] frozen install, lint/typecheck/build, Compose smoke and volume persistence.
- [ ] disable all legacy public data/provider endpoints until replacement.
- [ ] no real provider call or secrets at build.

## Scope and non-goals

Follow [MVP](../MVP.md), [PRD](../PRD.md), [TRD](../TRD.md), [DESIGN](../DESIGN.md), [UI-UX](../UI-UX.md), [DEPLOYMENT](../DEPLOYMENT.md) and [EVALUATION](../EVALUATION.md). Read [AGENTS](../../AGENTS.md) and [ENGINEERING](../../ENGINEERING.md). Deliver only this slice; no unrelated upgrades, unapproved external deployment, paid integration, or claims of verified behavior without tests. Keep reference code/assets out of shipped application unless permission is established; preserve attribution.

## Relevant skills (read actual SKILL.md before implementation)

- [nextjs-app-router-patterns](../../.agents/skills/06-frontend/nextjs-app-router-patterns/SKILL.md)
- [deployment-pipeline-design](../../.agents/skills/18-devops/deployment-pipeline-design/SKILL.md)
- [security-best-practices](../../.agents/skills/13-security/security-best-practices/SKILL.md)
- [test-driven-development](../../.agents/skills/10-testing/test-driven-development/SKILL.md)
- [verification-before-completion](../../.agents/skills/09-engineering/verification-before-completion/SKILL.md)

Treat skills as guidance, not authorization. Inspect any scripts before running. Read only relevant references, and record what was actually read. Use verification-before-completion for final handoff.

## Evidence and handoff

Docker, independent entrypoint and two migrations authored. Frozen install, lint, full typecheck and runtime tests succeeded on integration CI; Docker smoke still pending. Integration branch lb/mvp-integration, source revision f4c4bdf13587cd5c3286ae7539b17a135ba2cfec. See [integration evidence](../evidence/MVP-INTEGRATION.md). All unchecked criteria still require their own verification; no full ticket acceptance asserted.

## Next

See dependency frontier in [ticket index](README.md). Do not claim downstream tickets automatically complete.
