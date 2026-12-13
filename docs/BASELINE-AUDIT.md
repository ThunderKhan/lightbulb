# LIGHTBULB — INITIAL BASELINE AUDIT (LB-000)

**Date:** 2026-12-13 | **Revision:** 65ab6228e270ea09c393605de77ce16a320c0a5f | **Method:** read-only GitHub connector source inspection; not an executed security audit. Status IN_REVIEW.

## Inventory and observed facts

- Recursive Git tree returned 5,971 entries, not truncated; 4,450 tracked root .agents blob entries, 219 root skill SKILL.md entrypoints across 22 categories; 203 tracked frontend blobs. 55 matching skill LICENSE/NOTICE paths found; this is not a rights audit.
- Root contains Next.js application, pnpm lock, Drizzle, historical Minerva specs, old root instructions, public avatar video/logo. Frontend is the imported ChampionEffect reconstruction, has its own package-lock.json, Node >=24, Next.js 16.4.6 / React 19.3.1 per manifest, Dockerfiles, tests and its own agents. Root uses Next 16.1.6 / React 19.2.3, TypeScript ^5.9.3, pnpm 10.29.3; see TRD. Root has no Dockerfile or compose.yaml yet. Do not blindly copy frontend's Docker or npm manifest.
- No tracked path matching .env or .env.*, node_modules, .next, id_rsa or credentials.json in this tree. This is a filename screen only; secret content/history scan NOT RUN.
- Root tsconfig includes **/*.ts, **/*.tsx, **/*.mts and excludes only node_modules; root eslint global ignores omit frontend/ and .agents/. Imported examples/tests can enter root compilation or lint. Actual failure not reproduced. Next build tracing and Docker context must exclude references; validate at LB-003.
- Root ENGINEERING and STATE previously described unrelated VSPH CRM; root CLAUDE referred to historical Minerva plans. Active instructions replaced by this preparation. Keep historical sources attributed; do not treat them as current scope.

## Security and route triage

The 12 API route paths were enumerated; selected source bodies inspected. No root middleware/proxy file found in recursive tree. No claim of exploit execution.

| Route | Source evidence / risk | Required disposition |
| --- | --- | --- |
| /api/children | GET selects all child fields; POST accepts name/age/grade/PIN; no route-level owner check; schema stores PIN. | Disable; no child records in MVP. |
| /api/session | GET by supplied child_id; POST accepts child_id; PATCH by arbitrary id with status/recording_url; no owner check in inspected handler. | Disable until scoped guest replacement. |
| /api/progress | GET/POST use supplied child_id and score; no owner check; arbitrary mastery value. | Disable; replace evidence-based rubric. |
| /api/heygen/token | POST issues provider session token with server key, no visible owner/rate gate. | Disable paid path. |
| /api/zoom/token | Caller supplies topic and role for signed JWT; no visible owner/role restriction. | Disable. |
| /api/recall/webhook | Accepts JSON transcript event with metadata session_id; no signature validation in inspected handler. | Disable recording. |
| /api/tutor/respond | Historical AI SDK streaming + model-driven tools; untrusted sandbox path and server progress call; review entire trust boundary. | Replace with bounded validated tools; no paid defaults. |
| /api/learning-plans, /api/session/summary, /api/tutor/plan, /api/search, /api/recall/bot | Enumerated; full route-level security review pending. | Default deny/disable until explicit review and scoped replacement. |

Sandbox template interpolates model-generated HTML into document containing remote Twind script; ContentMode renders SandboxPanel, and source tutor hook accepts showSandbox. This is an execution/untrusted output risk; exact iframe isolation not assessed here. Remove arbitrary-code path from target application and test invalid tool rejection. Legacy parent/student routes, query PIN, avatar/recording and default paid model require retirement or safe independent replacements. Do not expose root app publicly for a baseline smoke.

## Provenance and supply chain

Original Minerva reference source: https://github.com/anton-3/minerva; no root license in inspected Lightbulb snapshot; reuse authorization not established. ChampionEffect frontend README explicitly reserves third-party artwork rights; its MIT license from JCodesMore applies to licensed software, not all source marketing assets. Imported skill library includes thousands of files (scripts, images, examples and provenance metadata); verify actual licenses, upstream versions and redistribution rights, not just count notices. Treat scripts as untrusted. Public repository currently contains reference material; recommend restricting repository access while resolving rights and removing unauthorized material from distributable source; never conceal provenance. Do not submit an originality declaration unless accurate and contest rules permit the reuse. No permission/eligibility check completed. Independent implementation with documented architecture and original assets is default if permission cannot be established.

## Local baseline steps (not run)

On a reviewed disposable local checkout without real credentials, inspect package scripts, package lock, dependency install lifecycle, and network destinations first. Run from root after rights/isolated-baseline decision:
- git status; git log -1 --oneline; inspect git ls-files and review history for sensitive content with an approved secret scanner (redact values, rotate exposed secrets).
- Review licenses/asset inventory and dependency advisories with approved scanner. Inspect frontend/package-lock.json separately; do not install both projects indiscriminately.
- node --version; pnpm --version; docker version; docker compose version.
- pnpm install --frozen-lockfile; pnpm check; pnpm build, in an isolated environment after reviewing scripts/permissions. Record exact inherited failures; do not start exposed legacy routes or use real provider keys.
- Implement isolation and Docker in LB-003; prove health/readiness and migrations with isolated empty PG. Don't run database migrations against existing data.

## Verification matrix

| Check | Result |
| --- | --- |
| Remote tree, root manifest/config and selected source bodies | PASS (static inspection only) |
| Reference/skill inventory and filename screen | PASS (inventory only) |
| Complete code, license, secret/history, dependency security scan | NOT RUN |
| Local install, lint, typecheck, build, Docker | NOT RUN |
| Provider access and free quota | NOT RUN |
| Rights, asset permissions, contest eligibility | BLOCKED / unverified |
| Independent reviewer | NOT RUN |

LB-000 remains IN_REVIEW until permissions/independent baseline and relevant baseline evidence resolved; do not mark implementation ready merely because planning exists. Documentation preparation is allowed without shipping code.
