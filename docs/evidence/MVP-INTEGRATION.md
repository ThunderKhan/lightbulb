# MVP integration — implementation and evidence

**Branch:** lb/mvp-integration | **Source:** f4c4bdf13587cd5c3286ae7539b17a135ba2cfec | **Date:** 2026-12-13

## Design and scope

Original root app/ and runtime/ only; no imports from historical src/ or frontend/, no proprietary media in active UI. User requested removal of unnecessary code while retaining behavior. One shared parameter specification drives UI controls, Zod validation and pure arithmetic; one learning reducer owns phase changes; one pool and one versioned lesson row per session; one guest route with scoped reads/mutations; one AI adapter; no new dependencies or new services beyond app/PostgreSQL/one-shot migrations. No arbitrary generated code, parent accounts, agent swarm, paid fallback or external meeting dependency. Keep the lockfile unchanged provisionally; dependency pruning and security review are not complete. No arbitrary half-code deletion or quantified performance claim.

Actual differences from the proposed TRD: compact JSONB lesson row stores bounded reasoning/prediction/explanation/current transfer, with opaque cookie hash and version; no separate graph/turn/evidence tables and no persisted full transcript. Assessment is curated, model-independent, single-question evidence (retry repeats the same transfer item; not a new independent assessment). Model proposals require explicit confirmation and matching session version. No automatic paid fallback; account/configuration must be verified before enable. P0 voice uses browser recognition and speech synthesis, actual event-driven lightbulb, not audio-amplitude or Gemini Live. Text fallback and guided offline experiment are not a substitute for live AI acceptance. System font fallback is temporary; no external fonts downloaded. Expired lessons become inaccessible after seven days; physical cleanup happens on next creation or explicit cleanup command, not guaranteed by an automatic scheduler. Browser speech service and AI provider disclosure/consent included. Rate cap is local-process only; public multi-instance release requires stronger limits. Local guided reasoning and transfer do not prove learning outcomes.

## Executed evidence

Container Node v22.16.0: Git SHA hashes matched exact source and test files:
- runtime/lesson.ts 8704953caf598e11423bac9d1bfe9b18af06422e
- runtime/stream.ts 094a84657e75ddc178abb9cd2c9bda3cee792a1b
- runtime/tests/lesson.test.mjs 8f366e9506834c0aabe0566dca08c3ae7b630733
- runtime/tests/stream.test.mjs 07a1ba77af617e3b67bc2075d48071051d559dd6

`node --experimental-strip-types --test runtime/tests/*.test.mjs` in isolated four-file mirror: 7/7 PASS, zero fail/skip, including math golden cases, invalid parameters, complete two-topic reducer, early end and SSE UTF-8 split/malformed frames. `tsc --noEmit --strict --target ES2022 --lib ES2022,DOM --module esnext --moduleResolution bundler runtime/lesson.ts runtime/stream.ts` exit 0. Not full checkout: GitHub clone DNS unavailable, Docker/pnpm missing locally. No full red-green cycle demonstrated.

[GitHub Actions run 49117847435](https://github.com/ThunderKhan/lightbulb/actions/runs/49117847435) on exact source revision: last observed frozen install SUCCESS, pnpm test:runtime SUCCESS, pnpm check SUCCESS; Docker build, migration and readiness SUCCESS. First smoke FAILED specifically because POST /api/session/summary returned 405 rather than the old 404 expectation: the new dynamic session route has no POST handler and rejects invalid UUIDs for supported methods. Corrected test asserts 404 on supported methods with a synthetic guest and same origin, and 405 on unsupported POST. No application authorization or assertions of access were weakened. Persistence was skipped. Corrective CI required; no overall success yet. Tests cover deterministic engine, static active route inventory and stream parsing, plus authored smoke for guest owner isolation, stale version, origin rejection, session completion, persistence/deletion and legacy routes. Inspect actual CI outcome and logs. No live provider credentials or test. No browser screenshot or real microphone playback evidence.

## Remaining gates

- Confirm Docker CI build, ready/health, migration, owner smoke, restart persistence and DB outage; investigate any failure before merge.
- Actual two browser rehearsals and live free model/voice smoke, adversarial tutor/tool tests, explicit API budget configuration; no model quality evidence yet.
- Verify fonts and assets, mobile/desktop screenshots, keyboard/zoom/focus/reduced motion, screen reader and automated accessibility, named device performance and consenting adult usability. Originality/rights and security review, dependency vulnerability/secret scans and organizer clearance remain release gates. Review all 219 skill contents only as relevant; this turn used actual code/docs and the previously inspected LB-003 skills, not exhaustive reads of every downstream skill.
- P1 meeting/vision/Hindi and final submission not implemented. No deployment, no false originality declaration, no merge to main.


## Corrective CI and security checkpoint

[Run 49118189808](https://github.com/ThunderKhan/lightbulb/actions/runs/49118189808) tests the corrective smoke commit 921d54c3396d234a581e1cd6e2a618caeb73b363. Observed successful steps: Set up job; Run actions/checkout@v4; Run actions/setup-node@v4; Frozen install; Run pnpm test:runtime; Run pnpm check. Overall conclusion: not yet available; pending steps are not passes. The correction also checks disabled AI and invalid experiment mutations on an owned session. Initial build/migration success is preserved as historical evidence, not a substitute for this run.

Public release is explicitly blocked by the inherited Next.js 16.1.6 dependency: [October 2026 critical advisories](https://github.com/advisories/GHSA-2464-fhr4-w9xw) and [November 2026 self-hosted advisory](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385) identify affected versions including 16.1.6; the latter lists 16.4.5 as its patched 16.x version. [React RSC advisory](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3) also requires patched bundled RSC packages. Select a currently supported patched compatible version, prune unused legacy dependencies and regenerate lockfile with pnpm in a network-enabled environment, then rerun all gates. Do not hand-edit integrity hashes. No claim that every published exploit applies to this exact route configuration. No public deployment of this candidate. No automatic paid provider use.