---
title: 'MoonWitness Port Contract'
description: 'Single source of truth for every port used by MoonWitness apps, services, and infrastructure.'
audience: 'developer'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-06'
tags: ['operations', 'ports', 'infrastructure', 'contract', 'devops']
generated: false
---

# Port Contract

Single source of truth for every port used by MoonWitness apps, services, and infrastructure.

---

## Application Ports (Development)

| App                  | Dev Port | Preview Port | URL                   | Notes                                                                       |
| -------------------- | -------- | ------------ | --------------------- | --------------------------------------------------------------------------- |
| api (Fastify)        | 3000     | —            | http://localhost:3000 | Controlled by `API_PORT` env (default 3000 in `apps/api/src/config/env.ts`) |
| web-avatar (Next.js) | 3001     | —            | http://localhost:3001 | `package.json` scripts use `-p 3001`                                        |
| board (Next.js)      | 5173     | —            | http://localhost:5173 | `package.json` dev uses `-p 5173`; `BOARD_PORT=5173` in `.env.example`      |
| ui-catalog (Vite)    | 5174     | 5174         | http://localhost:5174 | `vite.config.ts` `server.port = 5174`, `preview.port = 5174`                |
| docs (Vite)          | 5175     | 5175         | http://localhost:5175 | `vite.config.ts` `server.port = 5175`, `preview.port = 5175`                |

---

## Infrastructure Ports (docker-compose.yml)

| Service   | Container Port | Host Port (loopback) | URL                                                          |
| --------- | -------------- | -------------------- | ------------------------------------------------------------ |
| postgres  | 5432           | 127.0.0.1:5432       | postgresql://postgres:postgres@127.0.0.1:5432/moonwitness_db |
| clamav    | 3310           | 127.0.0.1:3310       | tcp://127.0.0.1:3310                                         |
| omniroute | 20128          | 127.0.0.1:20128      | http://127.0.0.1:20128                                       |

All infra ports are loopback-bound; nothing is exposed to the network.

---

## Compose / Production Ports

- **docker-compose.development.yml**: `api 127.0.0.1:3000:3000`, `board 127.0.0.1:5173:5173` (matches dev contract)
- **docker-compose.production.yml**: Uses env var indirection (`${API_PORT:-3000}`, `${BOARD_PORT:-4174}` mapping to container port 8080). Production host ports may differ from dev; the env vars are the contract.
- **docker-compose.prd.yml**: Same pattern, board defaults to host port 8080.
- **docker-compose.smoke.yml**: Uses dynamic ports via env (`API_PORT`, `BOARD_PORT`) in CI; hardcoded `4174:8080` only for the smoke stack's board service.

> **Rule**: Dev ports are fixed by the contract above. Production/preview host ports are controlled by `API_PORT`, `BOARD_PORT` env vars in the respective compose files. Do not hardcode production host ports in the contract table.

---

## Environment Variables

### .env.example (development)

```bash
API_PORT=3000
BOARD_PORT=5173
# WEB_AVATAR_PORT=3001  (via package.json -p flag)
# UI_CATALOG_PORT=5174  (via vite.config.ts)
# DOCS_PORT=5175        (via vite.config.ts)
```

### .env.production.example

```bash
API_PORT=3000
# BOARD_PORT=4174      (host port in docker-compose.production.yml; 8080 in docker-compose.prd.yml)
# BOARD_CONTAINER_PORT=8080 (container port in both production compose files)
```

---

## How to Run Everything

### Full development stack (API + Board + workers + infra)

```bash
# Terminal 1: infrastructure (Postgres, ClamAV, Omniroute)
docker compose up -d

# Terminal 2: API + Board + workers (uses ports 3000, 5173)
bun run dev

# Or individually:
bun run dev:api        # API on 3000
bun run dev:board      # Board on 5173
bun run dev:avatar     # Web Avatar on 3001
bun run dev:ui-catalog # UI Catalog on 5174
bun run dev:docs       # Docs Portal on 5175
```

### UI Catalog (standalone)

```bash
bun --filter @moonwitness/ui-catalog dev   # 5174
```

### Docs Portal (standalone)

```bash
bun run docs:build
bun --filter @moonwitness/docs dev         # 5175
```

### Web Avatar (standalone)

```bash
bun --filter @moonwitness/web-avatar dev   # 3001
```

### Production stack

```bash
cp .env.production.example .env.production
# edit .env.production with real values
docker compose --env-file .env.production -f docker-compose.production.yml up -d --build
```

### Smoke test (CI)

```bash
bun test scripts/smoke-containers.test.mjs
# Uses dynamic ports via API_PORT/BOARD_PORT env vars
```

---

## Guard Script

```bash
bun run ports:check    # or: bun scripts/check-ports.mjs
```

Validates:

- No duplicate ports in the contract table
- No hard conflicts (two apps bound to same port in config files)
- Reports stale hardcoded references for review

## Runtime Verification

Verified on Windows (PowerShell) with all three frontends running simultaneously:

```powershell
Get-NetTCPConnection -LocalPort 3000,3001,5173,5174,5175 -State Listen
# 3000 free   (API not started)
# 3001 LISTEN (web-avatar, Next.js)
# 5173 free   (Board not started)
# 5174 LISTEN (ui-catalog, Vite)
# 5175 LISTEN (docs, Vite)

Invoke-WebRequest http://127.0.0.1:3001/id -UseBasicParsing   # 200
Invoke-WebRequest http://127.0.0.1:5174/   -UseBasicParsing   # 200
Invoke-WebRequest http://127.0.0.1:5175/   -UseBasicParsing   # 200
```

No port collisions: each app binds its contract port with the default `dev` script, so all
five can run at the same time.

### Preview (build-and-serve)

Preview binds the same contract ports as dev, with `strictPort: true` so it fails fast
instead of silently shifting ports:

- ui-catalog: `bun --filter @moonwitness/ui-catalog preview` → 5174 (HTTP 200 confirmed)
- docs: `bun --filter @moonwitness/docs preview` → 5175 (HTTP 200 confirmed)
- Preview exits with code 1 when the contract port is already in use (fail-fast verified).
