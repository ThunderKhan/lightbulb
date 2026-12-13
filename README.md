# Lightbulb — Make it click.

Independent MVP candidate: two guided interactive STEM lessons, prediction → experiment → explanation → transfer, private guest recap, optional live Google AI text and browser speech. See [status](STATE.md), [design](docs/DESIGN.md) and [evidence](docs/evidence/MVP-INTEGRATION.md). Guided experiments do not require an AI key. Actual provider and browser acceptance pending. The historical imported src/ and frontend/ trees are isolated references, not active runtime dependencies; see [provenance audit](docs/BASELINE-AUDIT.md). No public deployment/submission until rights, dependency/security and release gates are met.

## Start locally (Docker Compose v2, Node 22 for smoke)

PowerShell from repository root. Preserve any existing .env; add POSTGRES_PASSWORD (unique URL-safe random hex) and use APP_ORIGIN=http://127.0.0.1:3000. Do not put actual credentials in Git.

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
# Edit .env and fill POSTGRES_PASSWORD; keep LIGHTBULB_AI_ENABLED=false initially.
docker compose config --quiet
docker compose up --build -d
docker compose ps -a
Invoke-RestMethod http://127.0.0.1:3000/api/ready
node runtime/smoke.mjs
node runtime/smoke-lessons.mjs
```

Open http://127.0.0.1:3000 (origin must match configuration). Wait for migration exit 0 and app healthy. Two lessons available, adult consent required. Session URL can be re-opened with same cookie. No media stored. Delete from classroom; expired rows inaccessible and cleaned on new lesson creation or explicitly via docker compose run --rm migrate node runtime/cleanup.mjs. Stop with docker compose down; named DB volume persists. Never use down -v on data you intend to retain. Use an isolated local DB.

## Optional live AI

Only after verifying free quota and provider privacy terms, set GOOGLE_GENERATIVE_AI_API_KEY, LIGHTBULB_TEXT_MODEL (actual account-tested model), LIGHTBULB_AI_ENABLED=true in .env; recreate app with docker compose up -d app. No paid fallback; per-session 20 turns and local 30/hour process cap; no guarantee that a billed account is free. Explicit learner consent; browser voice availability varies. No meetings/native Live. Without a key, guided experiment still works and AI endpoint explains unavailable state. Never commit the key.

## Verification

pnpm install --frozen-lockfile --ignore-scripts; pnpm check; pnpm test:runtime; pnpm build (host), plus Docker smoke commands above. [Corrective GitHub Actions](https://github.com/ThunderKhan/lightbulb/actions/runs/49118189808) tests local-only environment. Host fallback: docker compose -f compose.yaml -f compose.dev.yaml up -d db; run migration after DB healthy; configure DATABASE_URL in .env with loopback and same password; pnpm dev. Only use the independent runtime/migrations. See [deployment](docs/DEPLOYMENT.md).
