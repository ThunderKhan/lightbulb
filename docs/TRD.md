# LIGHTBULB — TECHNICAL REQUIREMENTS AND ARCHITECTURE

**Revision:** 0.1 | **Status:** Target specification, not deployed | **Date:** 2026-12-13
**Scope:** [MVP](MVP.md), [PRD](PRD.md). UI tokens: [DESIGN](DESIGN.md).

## 1. Evidence and source hierarchy

The original reference is Minerva, TreeHacks 2026 ([submission](https://devpost.com/software/minerva-3sj6z0), [source](https://github.com/anton-3/minerva)). The imported snapshot at commit d38f62044b1d07568f9f1964830997a510724d11 is the inspected engineering baseline. The following are derived from actual files in this repository: package.json, next.config.ts, specs/001-minerva-mvp/plan.md and spec.md, data-model and module contracts, src/lib/ai/client.ts, src/types/session.ts, src/hooks/useTutorBrain.ts, src/hooks/useSpeechRecognition.ts, src/lib/canvas/tools/manager.ts, src/lib/manim/client.ts, src/lib/recall/client.ts, src/app/api/tutor/respond/route.ts, src/app/api/session/route.ts, src/app/login/page.tsx, src/db/schema.ts and index.ts, drizzle.config.ts, student session page and sandbox template.

Do not treat old planning files as actual implementation: original plan proposed tldraw 4.3.1, direct Anthropic SDK, Supabase Auth/Realtime and seven tables; manifest and source instead use Vercel AI SDK with three provider packages, Desmos/Desmos3D/GeoGebra wrappers, Drizzle/node-postgres with six visible tables and a simplified demo PIN. Actual default model is Claude Sonnet 4.5 (not Haiku), per session.ts. Manim client calls an external REST service, not an included renderer. Recall wrapper records meetings; it is not a proven interactive cross-platform teacher. No application run or complete security audit occurred during documentation.

Reference source has not been established as licensed for derivative redistribution. Verify permission and contest rules; keep attribution and independently implement where required. Existing public visibility does not establish rights.

## 2. Exact baseline stack and disposition

Versions below are manifest declarations, not a claim that caret ranges resolve to these exact versions. Frozen lockfile is authoritative for installation. Do not upgrade wholesale; audit vulnerabilities and pin supported patched versions when needed, with a recorded change and regression test.

| Layer | Imported manifest / code | Lightbulb target |
| --- | --- | --- |
| Runtime | Node.js; @types/node ^20 | Node 22 LTS container candidate; verify compatibility and pin patch/digest at implementation. |
| Framework | next 16.1.6, App Router | Retain Next.js full-stack; check security advisories before deployment. |
| Language | typescript ^5.9.3 | Retain strict TypeScript and shared contracts. |
| UI | react / react-dom 19.2.3; react-is ^19.2.3 | Retain React; preserve matching versions. |
| Styling | tailwindcss ^4, @tailwindcss/postcss ^4, tailwind-merge ^3.4.0, postcss config | Retain Tailwind v4; generate semantic tokens from DESIGN.md. |
| Components | radix-ui ^1.4.3, shadcn ^3.8.4 dev, lucide-react ^0.564.0, class-variance-authority ^0.7.1, clsx ^2.1.1, tw-animate-css ^1.4.0 | Retain reusable primitives where permitted, rebuild product surfaces and original branding. |
| State | zustand ^5.0.11, react-rnd ^10.5.2 | Retain Zustand; react-rnd optional, no draggable avatar required. |
| AI SDK | ai ^6.0.86, @ai-sdk/google ^3.0.29, @ai-sdk/anthropic ^3.0.44, @ai-sdk/openai ^3.0.29 | Retain AI SDK streaming and Google adapter; disable/remove paid defaults; no paid fallback. |
| Model IDs | claude-sonnet-4-5-20250929 (default), claude-haiku-4-5-20251001, gemini-3-pro-preview, gemini-3-flash-preview, gpt-5-nano, gpt-5.2-chat-latest | Historical identifiers only; choose account-tested free model via server config; record exact ID after smoke test. |
| Validation | zod ^4.3.6 | Retain discriminated unions and validate tool input/result on every trust boundary. |
| Database | drizzle-orm ^0.45.1, drizzle-kit ^0.31.9, pg ^8.18.0, @types/pg ^8.16.0 | Retain PostgreSQL + Drizzle; Docker local PG; hosted PG optional. No extra database. |
| Auth/token | jsonwebtoken ^9.0.3, @types/jsonwebtoken ^9.0.10; demo PIN | Replace unsafe demo login with guest owner session, signed opaque cookie or random token hash; jwt only if justified. |
| Speech | Web Speech API hook; HeyGen output | Browser STT/TTS candidate fallback, typed text always; native Gemini Live optional after gate. |
| Avatar | @heygen/liveavatar-web-sdk ^0.0.10, @heygen/streaming-avatar ^2.1.0 | Remove paid avatar path; own SVG/CSS/Canvas/Web Audio lightbulb. |
| Conference | @zoom/videosdk ^2.3.14, Recall REST recorder | No P0 external meeting dependency. Attendee experimental P1 adapter; remove recorder/SDK from default path. |
| Math | Desmos and Desmos3D loaders, @types/desmos ^1.11.0, react-geogebra ^1.2.5 | Keep conceptual tool-wrapper boundary, implement deterministic registry with SVG/Canvas first; JSXGraph only if needed and licensed. |
| Chart | recharts ^3.7.0 | Retain for appropriate simple charts; SVG for physical diagrams; no unnecessary 3D. |
| Animation | external Manim REST client; NEXT_PUBLIC_MANIM_URL | P1 trusted pre-rendered assets only; no arbitrary generated Python or mandatory external service. |
| Knowledge | Perplexity Sonar client | Disable paid search; curated STEM reference facts/assumptions first. |
| Development | eslint ^9, eslint-config-next 16.1.6, tsx ^4.21.0, dotenv ^17.3.1, @types/react ^19, @types/react-dom ^19 | Retain; add Vitest + Playwright as new test dependencies after version compatibility. |
| Package manager | pnpm 10.29.3 (with integrity suffix), pnpm-lock.yaml | Retain frozen lockfile; use exact packageManager and reproducible install. |
| Deployment | original plan Vercel; next.config.ts only devIndicators false | **Docker required**: standalone Next.js + PostgreSQL Compose. See DEPLOYMENT. No paid deployment assumption. |

Other dependencies not required by the new scope should be removed only after reachability and build checks. Preserve license notices. The stack above is source-derived; Docker, voice adapter, simulation registry and tests are explicit Lightbulb engineering decisions, not claims about Minerva.

## 3. Architecture (C4-inspired)

```mermaid
flowchart LR
  L[Adult learner browser] -->|HTTPS, cookie, text / tools| W[Next.js application]
  L <-->|Optional Live ephemeral connection| V[Gemini Live]
  W -->|AI SDK, server credentials| G[Configured free text model]
  W -->|Drizzle / pg| D[(PostgreSQL)]
  W -->|Short-lived token if supported| V
  L --> S[Local deterministic simulation engine]
  W -. P1 control .-> A[Attendee meeting adapter]
  A -. Authorized audio / visuals .-> M[Consented meeting]
```

Single deployable full-stack Next.js application with clear module boundaries; database separate container. No Python service, message queue, vector DB or agent swarm required. If P1 meeting audio requires a persistent WebSocket bridge, isolate as optional process/container after feasibility; do not assume Next.js request handlers provide a long-lived upgrade endpoint.

### Target modules (paths proposed)

| Boundary | Location | Responsibility |
| --- | --- | --- |
| HTTP + server composition | src/app/api/ | Auth, validation, session ownership, orchestration, errors |
| Domain / contracts | src/types/, src/lib/learning/ | Shared schemas; diagnosis phases, evidence rules, state reducers |
| Tutor provider | src/lib/ai/ | AI SDK provider configuration, prompt, streamed response, bounded tools |
| Voice | src/lib/voice/, src/hooks/ | Browser capability detection, STT/TTS, optional Live, cancellation, audio meter |
| Simulations | src/lib/simulations/ | Pure deterministic calculations, typed parameter registry, result metadata |
| Canvas | src/lib/canvas/, src/components/session/ | Render validated state, keyboard/numeric controls, tool commands |
| Guest auth/data | src/lib/auth/, src/db/ | Owner cookie, migrations, scoped queries, deletion |
| Client state | src/stores/sessionStore.ts | Ephemeral UI state only; server is persisted evidence authority |
| Optional meeting | src/lib/meeting/ | Provider-isolated consent, join/leave, media bridge |
| Brand | src/components/ui/, src/app/globals.css | DESIGN tokens and reusable UI primitives |

The imported system already isolates provider clients and uses typed tool events; maintain this engineering pattern without relying on rights to its specific code. Review existing route/hook/component reachability before deleting legacy modules.

## 4. Conversation and learning state

Use SSE for turn-based AI SDK responses as in baseline. One in-flight turn per session; UUID turnId, monotonically increasing sequence, idempotent mutation; cancel old fetch and speech when new turn begins. Parse chunks correctly, validate each event, ignore stale turnId/revision, close streams on unmount. Never treat a tool event as successful before validation and execution. Cap tool count (initial maximum 4 per turn), request size, history (20 recent messages baseline), response tokens, timeout (initial 30s for turn, bounded by provider), retry (one explicit user retry for transient faults). No long-running animation blocks voice.

Learning phase state: ASK → REASON → PREDICT → EXPERIMENT → EXPLAIN → TRANSFER → REVIEW. Can branch back to REASON or PREDICT, or exit from any phase. A state transition must be tied to a user action, validated evidence or completed tool. Separate transport states (connecting/ready/listening/thinking/speaking/error/ended) and learning phase. No inferential emotional state.

Model receives minimal necessary current topic, sanitized learner text, validated canvas state and relevant session history; no raw credentials or unrelated users' data. Require hypothesis with source turn and uncertainty, not automatic truth. The curated concept registry defines expected relationships and supported interventions. Freeform explanations may be generated, but deterministic outcomes and transfer answers come from known rules or curated rubrics. If uncertain, ask clarification. No model-generated mastery score.

### Target tool contract (illustrative TypeScript; implement with Zod)

```ts
type SimulationId = "free-fall" | "gradient-descent";
type CanvasCommand =
 | { action: "open"; simulationId: SimulationId }
 | { action: "set-free-fall"; massA: number; massB: number; height: number }
 | { action: "set-gradient"; learningRate: number; initialX: number; steps: number }
 | { action: "run" } | { action: "reset" };
type ToolResult = { ok: true; revision: number; summary: string }
 | { ok: false; code: "INVALID_INPUT" | "UNSUPPORTED" | "STALE"; message: string };
```

Registry rejects unknown actions/fields, nonfinite numbers, out-of-range values and incompatible active simulation. Free fall masses 0.1–100 kg, height 0–100 m, g=9.81 m/s², start rest. Gradient learningRate 0–1.5, initialX −5..5, integer steps 1..20; clamp display only, never silently clamp computed values; stop and explain overflow if future ranges increase. Results: structured numeric state and units, assumptions and display limit indicators. Client controls and tools use same reducer, no eval, arbitrary HTML/JS, runtime Python, remote URL fetch or generated code execution. Disable imported showSandbox route/render path, validate all inputs and use safe React text rendering. Do not allow tools to write arbitrary database progress. Evidence service derives status from rubric and scoped session facts.

### Voice

Primary P0 fallback: browser SpeechRecognition capability check (may depend on browser service and network); browser speechSynthesis with available voice. Some voices do not expose audio samples: use real speaking/word events for honest state; amplitude-driven orb only where audio stream is actually available, otherwise explicitly use state pulse not fake waveform. Prefer Gemini Live when account-tested free model supports audio and function calls. Live client may use documented short-lived restricted token minted by authenticated server; never expose permanent key. Verify transcription, audio format/resampling, barge-in, queue flush, end/cleanup and API limits. Text SSE remains fallback. No assumption that AI Studio subscription is API entitlement. No automatic paid service.

## 5. Data and persistence

Existing schema has children (including demo PIN), learning_plans, sessions, session_summaries, progress and transcript_entries. No parent relationship in actual children table; old plan's auth claims are not current. Do not put PIN in URL or retain plain PIN as auth. Use fresh demo data and a reviewed migration; avoid destructive migration on existing DB. For P0 target minimal tables:

| Entity | Key fields / invariants |
| --- | --- |
| guest_owners | id UUID, token_hash unique, created_at, expires_at; random 256-bit token in HttpOnly cookie; only hash stored. |
| sessions | id, owner_id FK, topic, phase, status, version, created_at, ended_at; scoped owner, cascade delete. |
| turns | id, session_id FK, role, content (bounded text), created_at, turn_id, seq; unique session/turn/seq; optional retention, not raw audio. |
| evidence | id, session_id, concept_id, kind (prediction/experiment/transfer), source_turn_id, rubric_id, result, explanation, timestamp; only known concepts and server validation; unique evidence event. |
| summaries | session_id unique FK, supported concept evidence references, unresolved questions, next practice, created_at; derived from evidence, model phrasing optional. |

Static concept/prerequisite registry in TypeScript/JSON, versioned rubric and simulation fixtures; no graph DB. Persist turns/evidence only as consented; default retention 7 days for guest demo or earlier deletion, configurable and clearly disclosed; document deletion cleanup job and manual fallback before public use. No raw microphone, camera or meeting media stored. DB transactions for transition/evidence and idempotent operations. Use parameterized Drizzle queries, indexes on owner/session references, no arbitrary JSON from model without schema.

## 6. HTTP contracts (target; actual current endpoints differ)

Every mutating endpoint requires owner cookie (except creation), Origin/CSRF checks as appropriate, JSON content type and validation. Use server-generated IDs, no caller-supplied owner identifiers. Error envelope: { error: { code, message, requestId, retryable } }; no secrets/stack traces. 400 invalid, 401 invalid guest, 404 inaccessible/nonexistent (avoid existence leak), 409 stale version, 413 too large, 429 rate limit, 503 provider unavailable.

| Endpoint | Contract |
| --- | --- |
| POST /api/session | Create owner/session if needed; {topic}; returns session ID and phase, Set-Cookie. |
| GET /api/session/:id | Scoped session, validated canvas/evidence state; no other owner data. |
| POST /api/tutor/respond | {sessionId, turnId, text, expectedVersion, canvasRevision}; SSE typed events speech/text-delta, tool-call, tool-result, evidence, done/error; no duplicate turn writes. |
| POST /api/session/:id/prediction | Curated questionId, answer, expectedVersion; persist response, return revision. |
| POST /api/session/:id/transfer | Question ID, answer, expectedVersion; server rubric checks; return evidence and next phase. |
| POST /api/session/:id/end | Idempotent finish and summary; deterministic summary available if provider fails. |
| GET /api/session/:id/summary | Scoped persisted evidence, not generated intelligence score. |
| DELETE /api/session/:id | Delete owned session and children, verify cascade; no raw audio assets. |
| POST /api/voice/token (conditional) | Owner-scoped rate-limited ephemeral Live credential, restricted configuration; no long-lived key. |
| GET /api/health | Liveness without secrets. GET /api/ready checks DB/migrations, no quota-consuming provider call. |
| POST /api/meeting (P1) | Consent confirmation + supported meeting link; provider adapter validates host, prevents SSRF, tracks ownership; explicit leave. |

Prefer existing compatible route names and migrate callers together. Current imported API contracts must not be exposed unreviewed. Session version conflict returns current state and safe retry. Stop session aborts stream and disposes media; client must not claim bot left until verified.

## 7. Security, privacy and cost requirements

Secrets only server runtime env; no NEXT_PUBLIC keys, logs or commit. Validate provider outputs as untrusted, restrict tools, no privileged fetch or execution. Content Security Policy (test framework compatibility), secure headers, SameSite=Lax and HttpOnly guest cookie, Secure in HTTPS production, local-only exception on localhost. Hash owner token, expire and rotate; scoped DB reads/writes, CSRF protection on mutation, rate-limit token/turn/session endpoints, size/timeout/tool budgets, safe output escaping; no raw user text in production logs. Review imported APIs for unauthorized progress access, query PIN, recording and arbitrary sandbox content before release; disable unused endpoints including children/parent/recall/heygen/zoom if not redesigned. No public access to legacy demo DB. Consent and clear provider disclosure, minimize collected fields; verify free provider data terms, use synthetic/consented adult inputs. For P1 meetings, require host/participant consent, no recording, validate callback signatures, ownership and leave; allowlisted URL hosts, no arbitrary local network access. Stop immediately when quota or budget exhausted; no paid fallback. Hosted trial is finite and may require card; no account verification yet.

## 8. Nonfunctional targets

Build and tests reproducible; actual versions locked. Standalone text/voice path on modern Chromium desktop plus mobile responsive text; target <=5s median first useful response on measured live sample, <=100ms p95 deterministic local update, 3+ minute sustained session (historical reference target), graceful errors. UI responsiveness and 60fps goal conditional on hardware; measure rather than claim. No mandatory 3D or heavyweight local ML; keep Docker services limited to app/DB on constrained laptop. Log requestId, provider code, elapsed time, tool name, outcome and quota count; never secrets or raw speech. Use health, readiness and migrations; details in DEPLOYMENT and EVALUATION.

## 9. Architecture decisions (ADR summary)

| ID | Decision / alternative | Consequence |
| --- | --- | --- |
| ADR-01 | Full-stack Next.js + TypeScript, retain actual baseline over separate Python backend | Fewer deployables; use boundaries to avoid coupling. |
| ADR-02 | PostgreSQL/Drizzle + Docker instead of replacing storage with SQLite/Supabase Auth | Reproducible and stack-compatible; migrate unsafe demo schema, extra DB container. |
| ADR-03 | AI SDK Google text + conditional Live, not default paid Claude/HeyGen | Budget-friendly; provider/voice quota risk, reliable text path. |
| ADR-04 | Allowlisted deterministic simulations, not generated arbitrary sandbox or on-demand Manim | Correctness, safety and low latency; limited topic coverage. |
| ADR-05 | Standalone browser first, Attendee after gate, not mandatory Zoom SDK | Reliable demo; meeting support unproven. |
| ADR-06 | Guest session ownership and evidence rubric, not PIN or opaque model score | Minimal data and stronger correctness; migration effort. |
| ADR-07 | Docker multi-stage standalone and Compose; managed hosting optional | Reproducibility independent of provider; test real build and target platform. |

Revisit only with evidence; record context/alternatives/consequences. Provider prices/model IDs, original-code permissions, licensing, exact package patches, and account feasibility remain open. Source and methods in [README](README.md); additional references [AI SDK](https://ai-sdk.dev/docs/introduction), [Drizzle](https://orm.drizzle.team/docs/get-started-postgresql), [Google Live](https://ai.google.dev/gemini-api/docs/live), [OWASP output handling](https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/). No claim that future dependencies have been installed or tested.


## Integrated candidate decision update

For actual current implementation (not merely target), read [MVP integration evidence](evidence/MVP-INTEGRATION.md). Narrow independent runtime uses one versioned lesson row with JSONB state, owner hash and expiry, validated shared reducer, and server-only Google streaming adapter with explicit confirmation of tool proposals. No full transcript persistence, no graph database, no automatic tool mutation, no native Live or external meeting path. These are deliberate simplifications for P0 and must not be represented as completed original target acceptance. Full data/security/retention review and actual provider tests remain open.
