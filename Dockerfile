FROM oven/bun:1.4.5-debian AS build

WORKDIR /workspace
COPY package.json bun.lock bunfig.toml ./
COPY apps/board/package.json ./apps/board/package.json
RUN --mount=type=cache,id=moonwitness-bun-install-cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile
COPY apps/board ./apps/board
COPY scripts/copy-board-public-assets.mjs ./scripts/copy-board-public-assets.mjs
COPY scripts/prepare-board-standalone.mjs ./scripts/prepare-board-standalone.mjs
COPY scripts/start-board.mjs ./scripts/start-board.mjs
RUN bun --filter @moonwitness/board build

FROM oven/bun:1.4.5-debian AS runtime
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=8080
WORKDIR /workspace
COPY --from=build --chown=bun:bun /workspace /workspace
USER bun
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD bun -e "fetch('http://127.0.0.1:8080/').then((response) => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["bun", "scripts/start-board.mjs"]
