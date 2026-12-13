# QA report

Scope: 1 discovered marketing route, 1 implemented, 0 known outstanding routes. Authentication and external legal/calendar services are excluded. All homepage sections are implemented.

Source and local screenshot evidence covers 1920×1080,1440×900,1280×800,1024×768,768×1024,390×844,375×812,320×844. Initial local sweep reported zero page errors, horizontal overflow or broken images at every size (`docs/qa/championeffect/render-metrics.json`). At1440px the source founders section starts at4305.66px and the initial local version at4302.09px; matching overall geometry does not prove matching every visual state.

Initial lint/typecheck/production build passed before final test additions. Two schedule/filter unit tests passed. Final rerun results are appended below. An initial browser run passed three desktop overflow cases, but was interrupted by a dependency reinstall; it is not treated as a successful suite. Initial chat assertion used an exact text selector that also included a timestamp and has been corrected to assert the visible settled conversation.

Docker attempts: ordinary build failed because the managed proxy CA was not trusted. BuildKit CA secret resolved dependency installation. Next attempt exhausted the small filesystem while copying dependencies. Temporary cache was cleared and a fresh build is being attempted. No Docker success is asserted until a healthy container and browser run are recorded.

Limitations: source/local timed chat and role phases differ in independently captured screenshots; pixel differences include that drift. Full motion video comparison, reverse-scroll frame matching and exhaustive hover-state evidence remain unfinished. Booking intentionally uses a no-data educational dialog. Source artwork rights are retained by their owners.

## Verification update

- `npm ci --cache /workspace/work/championeffect-npm-cache --no-audit --no-fund`: passed, 552 packages. The explicit cache location accommodates this environment's restricted home directory.
- `npm run check`: passed lint, strict TypeScript and Next production build after excluding generated Playwright reports from linting.
- `npm run test:unit`: 2/2 passed.
- `npm test` against the production server on3100: 10/10 passed in59.2s (chat/platforms, booking/Escape, all filters, eight widths, reduced motion). A real-wheel coaching progression test has subsequently been added and is being verified.
- Refreshed full-page captures now wheel through the complete mobile document before returning to the top; early captures missed offscreen reveal states. The updated eight-size sweep again reports no page errors, overflow or broken images.
- Source/local coaching screenshots at0/8/18/30seconds and after reverse scrolling are in `docs/qa/championeffect/motion`. The18s captures both show the same fully typed account-research prompt, pointer and coach speech. Local geometry is approximately2px above source in this capture.
- CDP source/local screencasts and frame timestamps are retained in the same folder. Variable captured frames are encoded at5fps; these are inspection evidence, not synchronized frame-perfect measurements.

Visual comparison files are `diff-<viewport>.png` plus `pixel-differences.json`. Numeric mismatch percentages include unsynchronized timed chat/role content and should not be interpreted as whole-page fidelity scores. A final CSS specificity correction removes a global heading rule that overrode the measured hero line height and letter spacing.

Final production standalone run: **11/11 Playwright tests passed in1.5minutes**, including real-wheel coaching progression through list selection and the fully typed prompt, followed by reverse scrolling. Source and local coaching screencasts completed (97/101 sampled frames); frame timestamps explain variable sampling.

GitHub Actions could not start the quality job. The check annotation explicitly states: “The job was not started because recent account payments have failed or your spending limit needs to be increased.” No CI steps ran. This is an account blocker; local results are reported separately.

A separate comparison freezes both pages through their supported reduced-motion preference and captures settled sales chat at identical sizes. Pixelmatch threshold0.15 reports **0.487%** differing pixels at1440×900 and **0.809%** at390×844 (`paired-metrics.json`). These are top-viewport measurements only, not full-page or animation fidelity claims. `npm audit --omit=dev` reports0 production vulnerabilities at inspection time.

## Docker production result

The final two-stage Dockerfile combines installation and compilation in one builder layer to avoid excessive VFS snapshot duplication. Earlier certificate and disk failures are retained above as execution history; the final build **passed**.

Executed successfully:

```sh
docker compose -f docker-compose.yml -f /workspace/work/championeffect-docker-ca.yml build --build-arg HTTP_PROXY --build-arg HTTPS_PROXY app
PORT=3101 docker compose up -d app
```

The external override mounts the environment's proxy CA as the optional BuildKit secret `proxy_ca`; it is not included in the repository or runtime image. TLS verification stays enabled. Port3101 avoids an existing unrelated service on3000. Container port remains3000.

Image: `sha256:8af45d699173ebb4bb52947654a9324b2940f79ce155c9beb90f61eca6d166a4`,288,893,329bytes. Runtime user: `node`; health: `healthy`, exit0; HTTP GET returned200. No database, additional backend or runtime secret was needed. Docker-served Chromium test outcomes are appended when complete.

React quality review: stable server/client boundaries, typed static data, no client network waterfalls, cancellable timers/observers, GSAP timeline cleanup, reduced-motion alternatives and native dialog focus handling were checked using the Vercel React best-practices checklist. Native image tags intentionally retain exact source presentation; their dimensions and missing-image checks are explicit.

Docker-served validation completed: `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3101 npm test` — **11/11 passed in48.3seconds**, including the real-wheel coaching test. Container remained healthy. Desktop/mobile full-page Docker screenshots are `docker-1440x900-full.png` and `docker-390x844-full.png`.

Remaining work is verification depth rather than a known missing discovered route: exhaustive synchronized full-cycle motion comparison, every hover/intermediate state, and unlinked-page discovery are not claimed complete. External calendar/authentication/legal services remain intentionally outside the reconstruction. GitHub-hosted CI requires the repository owner's billing/spending issue to be resolved.
