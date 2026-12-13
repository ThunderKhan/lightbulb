# syntax=docker/dockerfile:1
# Local-only candidate. Pin tested image digests and patch dependencies before release.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install --global pnpm@10.29.3
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts

FROM deps AS build
COPY next.config.ts tsconfig.json eslint.config.mjs postcss.config.mjs ./
COPY app ./app
COPY runtime ./runtime
RUN pnpm check && pnpm build

FROM deps AS migration
COPY --chown=node:node runtime/migrate.mjs runtime/cleanup.mjs ./runtime/
COPY --chown=node:node runtime/migrations ./runtime/migrations
USER node
CMD ["node", "runtime/migrate.mjs"]

FROM node:22-bookworm-slim AS app
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
