---
title: 'M13 — Cloud-Agent Runtime, API Control-Plane & Board UI'
description: 'Microtask index for cloud-agent server runtime, Fastify control-plane routes, ORM addon, and Board pages. Contracts (M12) are source of truth; runtime implements them.'
audience: 'developer'
status: 'draft'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'isp', 'cloud-agent', 'runtime', 'api', 'board', 'orm']
generated: false
---

# M13 — Cloud-Agent Runtime, API Control-Plane & Board UI

Milestone M13 implements the **cloud-agent runtime** (Go) and its **Fastify control-plane** + **Board UI** so operators can register agents, manage services (RADIUS/ACS/Telemetry), and observe state. All data models live in an ORM addon; contracts remain M12 protobuf source of truth.

## Execution rules (same as M12)

1. **Contract-first**: Do not change runtime before M12 contracts/conformance are green.
2. **Small bounded tasks**: One file or one file group per task.
3. **No secrets in fixtures**: Use `SecretRef` / `CertificateRef`.
4. **Identities on every boundary message**: `NodeIdentity`, `TenantContext`, `Revision`, `FencingToken`, `CommandId`.
5. **No plaintext secrets/keys**.
6. **Generated code deterministic**; don't hand-edit generated unless the task says so.
7. **Task done only if**: validator + conformance runner + tests + typecheck + lint pass.

## Microtasks (wave order)

### Wave 0 — ORM Addon (models + seed + access + views + menus)

| ID     | Title                                        | Depends | Output                                                                                                      | Detail                                   | Evidence                          |
| ------ | -------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------- | --------------------------------- |
| M13.01 | Cloud agent ORM addon manifest & models      | M12.21  | `packages/orm-isp-cloud/` addon with `CloudAgent`, `CloudService`, `CloudServiceSpec`, `CloudServiceStatus` | `docs/roadmap/14-cloud-agent-runtime.md` | `docs/roadmap/evidence/M13.01.md` |
| M13.02 | Register cloud addon in `addonRegistry`      | M13.01  | Import + entry in `apps/api/src/addon-registry.ts` (after `orm-organization`)                               | —                                        | `docs/roadmap/evidence/M13.02.md` |
| M13.03 | Access rules: superadmin CRUD, operator read | M13.01  | `ModelAccess` seed rows in addon `data`                                                                     | —                                        | `docs/roadmap/evidence/M13.03.md` |
| M13.04 | Views + menus for Board                      | M13.01  | `defineView` for each model; menu under "ISP / Cloud" group                                                 | —                                        | `docs/roadmap/evidence/M13.04.md` |

### Wave 1 — API Control-Plane Routes

| ID     | Title                                   | Depends | Output                                                       | Detail                                   | Evidence                          |
| ------ | --------------------------------------- | ------- | ------------------------------------------------------------ | ---------------------------------------- | --------------------------------- |
| M13.05 | Cloud agent routes (CRUD + handshake)   | M13.02  | `apps/api/src/routes/isp/cloud-agent.routes.ts`              | `docs/roadmap/14-cloud-agent-runtime.md` | `docs/roadmap/evidence/M13.05.md` |
| M13.06 | Cloud service routes (desired/observed) | M13.02  | `apps/api/src/routes/isp/cloud-service.routes.ts`            | —                                        | `docs/roadmap/evidence/M13.06.md` |
| M13.07 | ISP route group registration            | M13.05  | Mount under `/isp` prefix in `apps/api/src/app.ts`           | —                                        | `docs/roadmap/evidence/M13.07.md` |
| M13.08 | ConnectRPC client wrapper (TS → Go)     | M12.22  | `packages/cloud-client/` typed client for `cloud-agent` gRPC | —                                        | `docs/roadmap/evidence/M13.08.md` |

### Wave 2 — Board UI Pages

| ID     | Title                                     | Depends | Output                                                             | Detail                                   | Evidence                          |
| ------ | ----------------------------------------- | ------- | ------------------------------------------------------------------ | ---------------------------------------- | --------------------------------- |
| M13.09 | Board: Cloud Agents list page             | M13.04  | `apps/board/src/app/board/isp/cloud-agents/page.tsx`               | `docs/roadmap/14-cloud-agent-runtime.md` | `docs/roadmap/evidence/M13.09.md` |
| M13.10 | Board: Cloud Agent detail (services tabs) | M13.09  | `apps/board/src/app/board/isp/cloud-agents/[id]/page.tsx`          | —                                        | `docs/roadmap/evidence/M13.10.md` |
| M13.11 | Board: Service desired/observed forms     | M13.10  | Reuse `ModelPage` via `m/[model]` routes; add ISP-specific columns | —                                        | `docs/roadmap/evidence/M13.11.md` |

### Wave 3 — Go cloud-agent Runtime

| ID     | Title                                           | Depends | Output                                                                                                  | Detail                                   | Evidence                          |
| ------ | ----------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------- | --------------------------------- |
| M13.12 | Go module scaffold: cmd + internal layout       | M12.23  | `services/cloud-agent/{cmd,internal}/{connect,reconciler,runtime,secrets,certificates,telemetry,state}` | `docs/roadmap/14-cloud-agent-runtime.md` | `docs/roadmap/evidence/M13.12.md` |
| M13.13 | ConnectRPC server: Handshake / Watch / Report   | M13.12  | `internal/connect/control.go` implementing `CloudControl` service                                       | —                                        | `docs/roadmap/evidence/M13.13.md` |
| M13.14 | Reconciler: desired → observed state loop       | M13.12  | `internal/reconciler/reconciler.go` with per-service adapters                                           | —                                        | `docs/roadmap/evidence/M13.14.md` |
| M13.15 | Docker adapter (container lifecycle)            | M13.12  | `internal/runtime/docker/adapter.go`                                                                    | —                                        | `docs/roadmap/evidence/M13.15.md` |
| M13.16 | Systemd adapter (service units)                 | M13.12  | `internal/runtime/systemd/adapter.go`                                                                   | —                                        | `docs/roadmap/evidence/M13.16.md` |
| M13.17 | Nginx adapter (reverse proxy + ACME)            | M13.12  | `internal/runtime/nginx/adapter.go`                                                                     | —                                        | `docs/roadmap/evidence/M13.17.md` |
| M13.18 | RADIUS adapter skeleton (server/EAP/CoA)        | M13.12  | `internal/runtime/radius/adapter.go` + `server.go`                                                      | —                                        | `docs/roadmap/evidence/M13.18.md` |
| M13.19 | ACS adapter skeleton (CWMP server/provisioner)  | M13.12  | `internal/runtime/acs/adapter.go` + `server.go`                                                         | —                                        | `docs/roadmap/evidence/M13.19.md` |
| M13.20 | Telemetry adapter skeleton (collector/pipeline) | M13.12  | `internal/runtime/telemetry/adapter.go` + `collector.go`                                                | —                                        | `docs/roadmap/evidence/M13.20.md` |
| M13.21 | Secrets & Certificates managers (SecretRef)     | M13.12  | `internal/secrets/manager.go`, `internal/certificates/manager.go`                                       | —                                        | `docs/roadmap/evidence/M13.21.md` |
| M13.22 | Agent state persistence (SQLite + WAL)          | M13.12  | `internal/state/state.go`                                                                               | —                                        | `docs/roadmap/evidence/M13.22.md` |
| M13.23 | Conformance runner extension (runtime fixtures) | M12.23  | `conformance/runner.go` validates agent↔API messages                                                    | —                                        | `docs/roadmap/evidence/M13.23.md` |
| M13.24 | Dockerfile + compose for cloud-agent            | M13.12  | `services/cloud-agent/Dockerfile`, `docker-compose.isp.yml`                                             | —                                        | `docs/roadmap/evidence/M13.24.md` |
| M13.25 | E2E: agent registers, service desired→observed  | M13.24  | Playwright test via Board + real Go agent                                                               | —                                        | `docs/roadmap/evidence/M13.25.md` |

## Acceptance summary

- `bun run contract:check` ✅ (M12 unchanged)
- `bun --filter @moonwitness/orm-isp-cloud build && typecheck && test` ✅
- `bun --filter @moonwitness/api build && typecheck && test` ✅ (new routes)
- `bun --filter @moonwitness/board build && typecheck` ✅ (new pages)
- `cd services/cloud-agent && go test ./...` ✅
- `docker build -t moonwitness/cloud-agent:dev services/cloud-agent` ✅
- `docker-compose -f docker-compose.isp.yml up -d` → all services healthy ✅
- Board shows cloud agents, services, desired/observed state live ✅
- Conformance: `bun run conformance` + Go runner both exit 0 ✅
- Evidence files written for each task ✅
