# ChampionEffect frontend study

Independent educational reconstruction of https://championeffect.com/. Not an official ChampionEffect application. No credentials, leads or payments are collected. Source artwork retains its owners’ rights; this project does not grant commercial reuse rights.

Built from JCodesMore/ai-website-cloner-template using Next.js 16, React 19, strict TypeScript, Tailwind CSS v4, CSS Modules, selective shadcn/Base UI, GSAP and Motion. Fonts and public visual assets are local. No database, application API or runtime secrets.

## Development

Node 24 required.

```sh
npm ci
npm run dev -- --port 3100
npm run check
npm run test:unit
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3100 npm test
```

Browser scripts default to `/usr/bin/chromium`; set `CHROMIUM_PATH` to another installed Chromium executable. `scripts/inspect-visual.mjs`, `inspect-content.mjs` and `inspect-motion.mjs` collect source evidence. `scripts/capture-qa.mjs` captures the local page at eight sizes; `node scripts/compare.mjs` produces pixel differences. Timing differences between live animations affect the numeric metric.

## Production Docker

```sh
docker compose build app
docker compose up -d app
# If port 3000 is occupied:
PORT=3101 docker compose up -d app
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3101 npm test
```

Multistage Node 24 standalone build, non-root runtime, port3000 and HTTP health check. A corporate proxy CA may optionally be passed as BuildKit secret `proxy_ca`; no certificate or key is required at runtime. Never disable TLS verification.

## Coverage and learning documentation

The only discovered in-scope public marketing route is `/`, implemented with hero, Slack/Teams chat, coaching demonstration, filtered use-case reels, strategy diagram, recognition, founders and footer. Sign-in and legal destinations remain external. Booking is an explicitly educational dialog linking to the real site.

Read [architecture](docs/ARCHITECTURE.md), [animation implementation](docs/ANIMATION_IMPLEMENTATION.md), [build walkthrough](docs/BUILD_WALKTHROUGH.md), [QA report](docs/QA_REPORT.md), [route inventory](docs/research/championeffect/page-inventory.md) and [motion forensics](docs/research/championeffect/MOTION_FORENSICS.md).

Verified: lint, strict TypeScript and production build pass;2unit tests and11production browser tests pass. Docker builds and runs healthy as `node`; see QA for environment-specific proxy arguments and Docker browser results. GitHub Actions is blocked by account billing/spending restrictions.

Known limitations: fully synchronized source/local motion video matching and exhaustive intermediate-frame comparison remain incomplete. The local booking dialog intentionally differs from the external Cal.com flow. No pixel-perfect claim is made. Actual command outcomes and Docker restrictions are recorded in QA.

Representative evidence: [desktop source](docs/design-references/championeffect/layout/home-1440x900-top.png), [desktop local](docs/qa/championeffect/home-1440x900-top.png), [mobile full page](docs/qa/championeffect/home-390x844-full.png), [source coaching](docs/qa/championeffect/motion/source-walk-18000ms.png), [local coaching](docs/qa/championeffect/motion/local-walk-18000ms.png).
