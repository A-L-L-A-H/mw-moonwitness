FROM oven/bun:1.4.5-debian AS build

USER root
RUN apt-get update \
    && apt-get install --yes --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /workspace
COPY package.json bun.lock bunfig.toml ./
COPY apps/api/package.json ./apps/api/package.json
COPY apps/docs/package.json ./apps/docs/package.json
COPY apps/board/package.json ./apps/board/package.json
COPY apps/ui-catalog/package.json ./apps/ui-catalog/package.json
COPY apps/web-avatar/package.json ./apps/web-avatar/package.json
COPY packages/ai-routing/package.json ./packages/ai-routing/package.json
COPY packages/auth/package.json ./packages/auth/package.json
COPY packages/avatar-db/package.json ./packages/avatar-db/package.json
COPY packages/avatar-ui/package.json ./packages/avatar-ui/package.json
COPY packages/client/package.json ./packages/client/package.json
COPY packages/cloud-contract/package.json ./packages/cloud-contract/package.json
COPY packages/corpus/package.json ./packages/corpus/package.json
COPY packages/eslint-config/package.json ./packages/eslint-config/package.json
COPY packages/jobs/package.json ./packages/jobs/package.json
COPY packages/knowledge/package.json ./packages/knowledge/package.json
COPY packages/local-ai/package.json ./packages/local-ai/package.json
COPY packages/logger/package.json ./packages/logger/package.json
COPY packages/orm-ai-routing/package.json ./packages/orm-ai-routing/package.json
COPY packages/orm-ai-gateway/package.json ./packages/orm-ai-gateway/package.json
COPY packages/orm-ai-usage/package.json ./packages/orm-ai-usage/package.json
COPY packages/orm-base/package.json ./packages/orm-base/package.json
COPY packages/orm-integration/package.json ./packages/orm-integration/package.json
COPY packages/orm-knowledge/package.json ./packages/orm-knowledge/package.json
COPY packages/orm-notification/package.json ./packages/orm-notification/package.json
COPY packages/orm-organization/package.json ./packages/orm-organization/package.json
COPY packages/orm-paas/package.json ./packages/orm-paas/package.json
COPY packages/orm-project/package.json ./packages/orm-project/package.json
COPY packages/orm/package.json ./packages/orm/package.json
COPY packages/orm-request/package.json ./packages/orm-request/package.json
COPY packages/orm-storage/package.json ./packages/orm-storage/package.json
COPY packages/research/package.json ./packages/research/package.json
COPY packages/types/package.json ./packages/types/package.json
COPY contracts/package.json ./contracts/package.json
COPY packages/orm-workflow/package.json ./packages/orm-workflow/package.json
RUN --mount=type=cache,id=moonwitness-bun-install-cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM oven/bun:1.4.5-debian AS runtime
USER root
ENV NODE_ENV=production \
    API_HOST=0.0.0.0 \
    API_PORT=3000 \
    LOG_TO_FILE=false \
    LOG_PRETTY=false
RUN apt-get update \
    && apt-get upgrade --yes \
    && apt-get install --yes --no-install-recommends ffmpeg \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /var/lib/moonwitness/attachments \
    && chown bun:bun /var/lib/moonwitness/attachments
WORKDIR /workspace
COPY --from=build --chown=bun:bun /workspace /workspace
ENV MOONWITNESS_CORPUS_ROOT=/workspace/corpus
USER bun
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD bun -e "fetch('http://127.0.0.1:3000/readyz').then((response) => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["bun", "apps/api/dist/server.js"]

FROM build AS board-build
ARG NEXT_PUBLIC_SITE_URL
ENV BOARD_API_TARGET=http://api:3000 \
    NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
RUN bun --filter @moonwitness/board build \
    && bun run board:budget

FROM oven/bun:1.4.5-debian AS board-runtime
USER root
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=8080
WORKDIR /app
COPY --from=board-build --chown=bun:bun /workspace/apps/board/.next/standalone ./
COPY --from=board-build --chown=bun:bun /workspace/apps/board/.next/static ./apps/board/.next/static
COPY --from=board-build --chown=bun:bun /workspace/apps/board/public ./apps/board/public
USER bun
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD bun -e "fetch('http://127.0.0.1:8080/').then((response) => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["bun", "apps/board/server.js"]

FROM runtime AS api
