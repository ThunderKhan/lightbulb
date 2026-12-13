# LIGHTBULB — DOCKER, DEVELOPMENT AND DEPLOYMENT

**Status:** LB-003 candidate authored on dedicated branch; runtime NOT RUN. This document includes future targets, not shipped capabilities.
**Sources:** [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying), [standalone Docker example](https://github.com/vercel/next.js/blob/canary/examples/with-docker/README.md), [Compose example](https://github.com/vercel/next.js/blob/canary/examples/with-docker-compose/README.md).

## Baseline

Next.js 16.1.6, React 19.2.3, TypeScript ^5.9.3, pnpm 10.29.3, Drizzle + node-postgres from manifest. Node 22 LTS and PostgreSQL 16 are proposed compatible base versions (verify patches and pin exact tags/digests). Do not assume old Next patch is secure; check advisories and upgrade minimally if required. Target local Windows PowerShell/WSL2 with Docker Compose v2, constrained hardware. No GPU.

## Required repository deliverables (candidate and later targets)

| File | Purpose |
| --- | --- |
| Dockerfile | Multi-stage deps/build/runtime using pnpm frozen lockfile, Next output standalone, nonroot runtime, port 3000 |
| compose.yaml | app + db + one-shot migration service; health dependencies and named DB volume |
| .dockerignore | Exclude node_modules, .next, .git, local env, test artifacts, secrets |
| .env.example | Placeholder names and safe defaults only |
| next.config.ts | Enable output standalone; preserve required config |
| runtime/migrations/ | Independent Drizzle bootstrap migration only; old drizzle/ is excluded. |
| README.md | Exact setup, capabilities and limitations, Docker/non-Docker instructions |

Docker build: dependencies from package.json + pnpm-lock.yaml (frozen); install dev deps for build; copy needed sources only; run next build; runtime copy .next/standalone, .next/static, public; run server.js as nonroot, HOSTNAME=0.0.0.0, PORT=3000. Do not bake secrets via ARG/ENV. Build must not contact AI or require real DB credentials; prevent database connection at module evaluation/build where needed, use dynamic runtime routes. Static assets/fonts bundled locally where permitted. Migration runner uses dependencies it actually needs, not assumed available in standalone output. Separate target or one-shot service with reviewed drizzle migrations. No migration per app replica. Health checks use available runtime command and safe endpoint. Database waits healthy (pg_isready), migration exits zero, app readiness checks DB/migration; avoid crash loops and unlimited retry.

Compose: app exposes 127.0.0.1:3000 for local; db internal only, named volume; local dev override optional, no exposed pg unless needed. Profile optional meeting bridge only after P1. Avoid GPU, multiple browser containers and Manim service by default. Do not run Docker build and heavy dev tasks concurrently on low memory; if constrained, use DB-only container + host pnpm dev and CI for full image build. Test this fallback explicitly.

## Environment contract

Names below are target names. Baseline uses DATABASE_URL, NEXT_PUBLIC_MANIM_URL, RECALL_API_KEY and NEXT_PUBLIC_URL; provider wrappers may discover default SDK env names. Normalize migration and document exact final names. Use local .env ignored by git; production runtime secret injection.

| Variable | Required | Notes |
| --- | --- | --- |
| DATABASE_URL | Yes | postgres connection for app and migrations; use db hostname inside Compose, localhost for host dev |
| POSTGRES_DB / POSTGRES_USER / POSTGRES_PASSWORD | Local DB | Local secret placeholders; unique values, no production default |
| GOOGLE_GENERATIVE_AI_API_KEY | For text | AI SDK Google provider server only; actual free account gate |
| LIGHTBULB_TEXT_MODEL | For text | Explicit tested free model ID, no default paid Claude |
| LIGHTBULB_LIVE_ENABLED | No | false until tested |
| LIGHTBULB_LIVE_MODEL | Conditional | Explicit model verified with account and function calls |
| APP_ORIGIN | Yes | Expected origin for cookies/CSRF; localhost dev or actual HTTPS origin |
| SESSION_TOKEN_SECRET | If signing | High-entropy server secret; no hardcoded value |
| SESSION_RETENTION_DAYS | No | 7 demo default, deletion and cleanup policy |
| MAX_TURNS_PER_SESSION / MAX_SESSION_MINUTES | No | Proposed initial 20 turns / 10 minutes; enforce server-side and explain limits |
| ATTENDEE_API_KEY / ATTENDEE_BASE_URL | P1 only | Never needed for default startup; exact provider config tested before enable |
| MEETING_ENABLED | No | false by default |

Never commit actual API keys, tokens or recordings. Run secret scan and inspect Git history before publication. If credential exposure detected, rotate/revoke, then remediate history as appropriate without concealing provenance.

## Commands (candidate; not executed)

```powershell
Copy-Item .env.example .env
# Set POSTGRES_PASSWORD in .env to a unique random hex string. No API key needed.
docker compose config --quiet
docker compose up --build -d
docker compose ps -a
docker compose logs --tail 100 app
Invoke-RestMethod http://localhost:3000/api/health
Invoke-RestMethod http://localhost:3000/api/ready
node runtime/smoke.mjs
# after test
docker compose down
```

Named volume persists across down; do not use down -v except explicit disposable reset. Do not output compose expanded secrets to logs. For host dev: install Node/pnpm, use local DB-only service and localhost connection URL, run pnpm install --frozen-lockfile, pnpm db:migrate (after migration audit), pnpm dev. Candidate manifest defines pnpm check, build, db:migrate, test:runtime and test:smoke. Schema generation is deferred to LB-005. Optional compose.dev.yaml exposes the database only at 127.0.0.1:5432. Never claim commands work until executed.

## CI/release

Install frozen dependencies; lint and typecheck; deterministic tests; build; Docker build; Compose smoke and migrations in isolated DB; Playwright against running app with mocked provider; separate consented free-provider integration smoke with explicit quota; secret scan and dependency audit. No external keys needed for ordinary CI. Keep actual logs and commit SHA. Deployment can be Docker host or compatible managed Node platform (Vercel is historical baseline), but no free-host guarantee. Do not choose Cloudflare static hosting for server routes/DB without proving compatibility. HTTPS required for microphone except localhost; set cookies/origin and DB TLS as appropriate. Validate actual hosted voice and reconnect. Rollback to prior image SHA, compatible migration; backup before schema changes, not destructive reset. Stop providers/bots after demo. Cost target ₹0, no paid subscription; hosting/provider quotas remain unverified.

## LB-003 independent entrypoint

Root app/ and runtime/ only; src/, frontend/, .agents/, legacy drizzle/ and original public assets are not in the Docker context. Root app/ takes precedence over src/app per [Next.js src convention](https://nextjs.org/docs/app/api-reference/file-conventions/src-folder). The initial migration creates one runtime metadata row; no children, learner records or provider tokens. Migration uses Drizzle's node-postgres migrator in a one-shot service; the app starts only after success. Readiness checks exact version 1 and returns 503 without details if missing/unavailable; liveness never touches DB. The only active API routes are health and ready. Use the local-only branch until runtime, dependency and rights/eligibility gates are resolved.

Verify persistence: after ready, record created_at using docker compose exec -T db psql -U lightbulb -d lightbulb -Atc "SELECT created_at FROM lightbulb_runtime WHERE id=1"; down (not -v), up -d, verify same value and smoke. For failure recovery: docker compose stop db; node runtime/smoke.mjs --expect-not-ready; docker compose start db; wait for healthy and rerun smoke. Run only on isolated disposable local project. Exact image digests and security updates pending before release. No production deployment.


## Integrated MVP override (lb/mvp-integration)

The preceding LB-003 description is historical. Current readiness expects schema version 2 and new independent lesson migration. Active routes are health/ready, scoped session creation/read/update/delete and opt-in tutor respond only. Use APP_ORIGIN=http://127.0.0.1:3000 and matching browser URL; local provider flag defaults false. Read current root README for exact startup, optional AI environment and smoke. `node runtime/smoke-lessons.mjs` uses two isolated guest sessions. Explicit expiry cleanup: `docker compose run --rm migrate node runtime/cleanup.mjs`; expires_at denies access before physical cleanup. No continuous data deletion job configured; public release needs a retention mechanism. [Evidence](evidence/MVP-INTEGRATION.md) records actual source and observed checks.
