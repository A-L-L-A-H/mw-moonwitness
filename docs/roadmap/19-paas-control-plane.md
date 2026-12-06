---
title: 'M18 — PaaS Control Plane & Connector Architecture'
description: 'Pluggable PaaS control plane (Coolify v4, Dokploy, Portainer, Docker SSH), 1-click service blueprints, HMAC webhooks, approval gates, and Garage/S3 backups.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'paas', 'coolify', 'blueprints', 'webhooks', 'approvals', 'backup']
generated: false
---

# M18 — PaaS Control Plane & Connector Architecture

Milestone M18 establishes MoonWitness as a unified, ORM-first PaaS control plane (`@moonwitness/orm-paas` + `PaasDriverRegistry`) starting with Coolify v4 and expanding into 1-click service blueprints, HMAC webhook synchronization, `orm-workflow`/`orm-request` production approval gates, multi-backend drivers (`dokploy`, `portainer`, `docker_ssh`), Cloudflare ingress hooks, and Garage/S3 backup verification.

**Architecture Decisions:**

- [ADR 0008: Pluggable PaaS connector architecture and Coolify v4 adapter](../decisions/0008-paas-connector-architecture.md)
- [ADR 0009: PaaS v2 service blueprints, webhooks, approvals, and multi-backend drivers](../decisions/0009-paas-provisioning-webhooks-and-approvals.md)

**Cross-AI Continuation Protocol:** [PAAS-AI-HANDOFF.md](PAAS-AI-HANDOFF.md)

## Execution Rules

1. **No plaintext credentials in Postgres:** Store endpoint host/port/path separately and keep API tokens or SSH keys out of DB columns (`secret_ref` env lookup or AES-256-GCM + scrypt `secret_vault_path`).
2. **Fail-closed egress:** All outbound connector HTTP calls must enforce `PAAS_EGRESS` (`loopback` default; `allowlist` + `PAAS_ALLOW_PRIVATE_NETWORK` / `PAAS_ALLOWED_HOSTS` for LAN/public targets).
3. **Anti-lockout invariant:** `protected_self=true` workloads reject `stop` operations with `409 Conflict`.
4. **Thin routes & shared pagination:** Use `readPagination` from `apps/api/src/http/query.ts` in Fastify list routes; keep driver logic inside `apps/api/src/paas/`.

## Microtasks

## M18.01 — ADR 0008 & @moonwitness/orm-paas ORM catalog

- **Depends on:** none
- **Priority:** p0
- **Owned files / Output:** `docs/decisions/0008-paas-connector-architecture.md`, `packages/orm-paas/`
- **Status:** Complete ([Evidence](evidence/M18.01.md))

### Acceptance Criteria

- [x] ADR 0008 documents pluggable `PaasDriverRegistry`, Coolify v4 scope vs M13 Go `cloud-agent` zero-overlap boundary, egress policy, and `protected_self` lock.
- [x] `@moonwitness/orm-paas` defines `paas.connector`, `paas.workload`, and `paas.action_log` models without plaintext credential columns.
- [x] Package exports manifest, views, endpoints, and passes unit tests (`7/7`) and `tsc` build.

### Verification Commands

```bash
bun --filter @moonwitness/orm-paas build
bun --filter @moonwitness/orm-paas test
```

### AI Handoff Note

Already completed in commit `6734463481e3a9d3adebbf83107db965cd6ae3da`. Read `packages/orm-paas/src/models.ts` before extending schemas in `M18.07`, `M19.01`, or `M21.01`.

## M18.02 — Pluggable PaasDriverRegistry, egress guard, AES-256-GCM vault & cloud_agent stub

- **Depends on:** M18.01
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/driver.ts`, `apps/api/src/paas/config.ts`, `apps/api/src/paas/service.ts`, `apps/api/src/paas/cloud-agent-driver.ts`
- **Status:** Complete ([Evidence](evidence/M18.02.md))

### Acceptance Criteria

- [x] `PaasConnectorDriver` interface and `PaasDriverRegistry` register drivers cleanly without ORM schema churn.
- [x] `config.ts` enforces `PAAS_EGRESS` fail-closed URL validation and AES-256-GCM + scrypt vault sealing (`secret_vault_path`).
- [x] `service.ts` records idempotent `command_id` entries in `paas.action_log` and enforces `protected_self` checks.
- [x] `cloud-agent-driver.ts` registers the `cloud_agent` stub slot for M20 ISP bridge integration.

### Verification Commands

```bash
bun --filter @moonwitness/api build
bun --filter @moonwitness/api test -- tests/paas.routes.test.ts
```

### AI Handoff Note

Already completed in commit `6734463481e3a9d3adebbf83107db965cd6ae3da`. New drivers (`M18.13`–`M18.15`) and `M20` must implement `PaasConnectorDriver` from `apps/api/src/paas/driver.ts`.

## M18.03 — Coolify v4 REST adapter with circuit breaker, log redaction & masked envs

- **Depends on:** M18.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/coolify-driver.ts`, `apps/api/src/paas/index.ts`
- **Status:** Complete ([Evidence](evidence/M18.03.md))

### Acceptance Criteria

- [x] `coolify-driver.ts` implements Coolify v4 `/api/v1` probe, resource discovery (`server`, `project`, `application`, `service`, `database`), deploy/start/stop/restart, log fetch, and env sync.
- [x] Adapter enforces request timeouts, concurrency cap, and circuit-breaker isolation.
- [x] Logs and error messages redact `Bearer` tokens and secret-like key-value assignments; env values are masked on read.

### Verification Commands

```bash
bun --filter @moonwitness/api build
bun --filter @moonwitness/api test -- tests/paas.routes.test.ts
```

### AI Handoff Note

Already completed in commit `6734463481e3a9d3adebbf83107db965cd6ae3da`. Extend this adapter in `M18.08` for provisioning APIs while keeping redaction and circuit-breaker guards intact.

## M18.04 — Fastify /api/paas/* control-plane routes, protected_self guard & offline tests

- **Depends on:** M18.03
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/routes/paas.routes.ts`, `apps/api/tests/paas.routes.test.ts`, `apps/api/src/addon-registry.ts`, `apps/api/src/app.ts`
- **Status:** Complete ([Evidence](evidence/M18.04.md))

### Acceptance Criteria

- [x] Fastify routes under `/api/paas/*` expose connector CRUD/test/sync and workload lifecycle/logs/env endpoints using `readPagination`.
- [x] Stopping a `protected_self=true` workload fails with HTTP `409 Conflict`.
- [x] Registered in `addon-registry.ts` and `app.ts`; offline route tests (`3/3`) pass with mocked `paasFetch`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas.routes.test.ts
```

### AI Handoff Note

Already completed in commit `6734463481e3a9d3adebbf83107db965cd6ae3da`. Keep route handlers thin and delegate orchestration to `apps/api/src/paas/service.ts` when adding routes in `M18.09`, `M18.10`, and `M18.12`.

## M18.05 — Board /board/paas UI (Connectors, Services, Audit Log) & navigation wiring

- **Depends on:** M18.04
- **Priority:** p0
- **Owned files / Output:** `apps/board/src/app/board/paas/page.tsx`, `apps/board/src/board-pages/paas-page.tsx`, `apps/board/src/components/layout/app-shell.tsx`, `apps/board/src/lib/models.ts`
- **Status:** Complete ([Evidence](evidence/M18.05.md))

### Acceptance Criteria

- [x] `/board/paas` renders Connectors, Services, and Audit Log tabs with redacted log viewer and env management.
- [x] Navigation entry wired in `app-shell.tsx` and model metadata registered in `models.ts`.
- [x] Board build, typecheck, lint, and shared UI budget checks pass with exit code `0`.

### Verification Commands

```bash
bun --filter @moonwitness/board typecheck
bun --filter @moonwitness/board lint
bun --filter @moonwitness/board build
```

### AI Handoff Note

Already completed in commit `6734463481e3a9d3adebbf83107db965cd6ae3da`. Future UI tasks (`M18.09`, `M19.06`, `M20.06`, `M21.05`) add modular panels into `paas-page.tsx` without breaking bundle budgets.

## M18.06 — Workspace CI, Dockerfile manifests, docs/diagrams & architecture boundary wiring

- **Depends on:** M18.05
- **Priority:** p0
- **Owned files / Output:** `Dockerfile`, `package.json`, `scripts/docs/generate-reference.mjs`, `scripts/architecture/generate-diagrams.mjs`, `scripts/check-architecture-boundaries.mjs`
- **Status:** Complete ([Evidence](evidence/M18.06.md))

### Acceptance Criteria

- [x] `@moonwitness/orm-paas` is included in `Dockerfile` workspace manifests, root `package.json` scripts, reference docs generator, and architecture diagrams.
- [x] Architecture boundary checks, addon conformance tests, `lint`, `format:check`, `typecheck`, and `test:unit:ci` pass with exit code `0`.

### Verification Commands

```bash
bun run test:unit:ci
bun run test:architecture
bun run lint
bun run typecheck
```

### AI Handoff Note

Already completed in commit `6734463481e3a9d3adebbf83107db965cd6ae3da`. Whenever `@moonwitness/orm-paas` models change (`M18.07`, `M19.01`, `M21.01`), re-run `bun run docs:generate` and `bun run architecture:generate`.

## M18.07 — ORM paas.blueprint & paas.provision_job models in @moonwitness/orm-paas

- **Depends on:** M18.06
- **Priority:** p0
- **Owned files / Output:** `packages/orm-paas/src/models.ts`, `packages/orm-paas/src/manifest.ts`, `packages/orm-paas/src/views.ts`, `packages/orm-paas/tests/blueprint.test.ts`

### Acceptance Criteria

- [ ] `paas.blueprint` model stores catalog slug, display name, category (`app`, `compose`, `database`, `messaging`, `storage`), driver compatibility, compose/template spec, and declared env schema (keys + `is_secret` flag only, zero secret values).
- [ ] `paas.provision_job` model tracks `connector_id`, `blueprint_id`, `company_id`, `requested_by`, `status` (`queued`, `running`, `succeeded`, `failed`, `rolled_back`), `command_id` (unique idempotency key), `workload_id`, and sanitized error summary.
- [ ] Manifest and Board views expose both models; unit tests cover schema constraints, tenant scoping, and rejection of plaintext secret fields.

### Verification Commands

```bash
bun --filter @moonwitness/orm-paas build
bun --filter @moonwitness/orm-paas test
bun run docs:generate
```

### AI Handoff Note

Mirror existing Objection model patterns in `packages/orm-paas/src/models.ts`. Never add columns that persist env secret values; store only vault/env reference keys per ADR 0009.

## M18.08 — Coolify v4 provisioning driver & 1-click service catalog recipes

- **Depends on:** M18.07
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/driver.ts`, `apps/api/src/paas/coolify-driver.ts`, `apps/api/src/paas/blueprints.ts`, `apps/api/tests/paas-blueprints.test.ts`

### Acceptance Criteria

- [ ] `PaasConnectorDriver` defines optional `provisionBlueprint(input)` capability with typed request/result contracts.
- [ ] `blueprints.ts` defines curated 1-click recipes (`gowa-whatsapp`, `garage-s3`, `nextjs-app`, `fastify-postgres`) with safe resource limits and healthcheck defaults.
- [ ] `coolify-driver.ts` provisions applications/services/databases via Coolify v4 REST endpoints and injects secrets solely from vault/env references.
- [ ] Offline unit tests verify recipe validation, Coolify payload mapping, and idempotent rollback on partial provision failure.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-blueprints.test.ts
bun run typecheck
```

### AI Handoff Note

Keep `provisionBlueprint` optional on `PaasConnectorDriver` so non-provisioning drivers (`cloud_agent` or read-only drivers) remain valid. Use mocked `paasFetch` in all unit tests.

## M18.09 — Provisioning API route & Board 1-click Service Catalog deploy wizard

- **Depends on:** M18.08
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/routes/paas.routes.ts`, `apps/board/src/board-pages/paas-page.tsx`, `apps/board/tests/paas-catalog.test.ts`

### Acceptance Criteria

- [ ] `GET /api/paas/blueprints` (paginated via `readPagination`) and `POST /api/paas/connectors/:id/provision` validate inputs, create `paas.provision_job`, and dispatch via `PaasService`.
- [ ] Board `/board/paas` adds a **Service Catalog** tab with a 1-click deploy wizard (target connector, blueprint card, non-secret params, secret inputs masked as password fields) and live job status feedback.
- [ ] API and Board tests verify RBAC enforcement, masked secret submission, and catalog rendering within UI bundle budgets.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas.routes.test.ts
bun --filter @moonwitness/board typecheck
bun --filter @moonwitness/board build
```

### AI Handoff Note

Check `apps/board/tests/` conventions before writing `paas-catalog.test.ts`, and verify `apps/board` bundle size remains within `ui:budget`.

## M18.10 — Coolify HMAC webhook receiver & real-time workload status sync

- **Depends on:** M18.04
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/routes/paas-webhooks.routes.ts`, `apps/api/src/paas/webhook-verify.ts`, `apps/api/tests/paas-webhooks.test.ts`

### Acceptance Criteria

- [ ] `POST /api/paas/webhooks/coolify/:connectorId` verifies HMAC-SHA256 signature over raw request body using constant-time comparison (`crypto.timingSafeEqual`) and fails closed when secret is unconfigured (`401`/`503`).
- [ ] Enforces payload size cap (<= 256 KiB) and replay/idempotency protection via delivery ID or event hash.
- [ ] Updates `paas.workload` status and appends redacted deployment events to `paas.action_log`.
- [ ] Unit tests cover missing/invalid signature (`401`), oversized payload (`413`), duplicate delivery idempotency, and valid status transition.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-webhooks.test.ts
bun run typecheck
```

### AI Handoff Note

Follow the WhatsApp GoWA webhook HMAC verification pattern in `apps/api/src/routes/whatsapp.routes.ts` for raw body parsing and constant-time signature checks.

## M18.11 — Scheduled PaaS sync job & WhatsApp/notification deploy-failure alerting

- **Depends on:** M18.10
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/jobs/paas-sync.job.ts`, `apps/api/src/paas/alerts.ts`, `apps/api/tests/paas-alerts.test.ts`

### Acceptance Criteria

- [ ] `@moonwitness/jobs` scheduled job periodically reconciles enabled `paas.connector` instances and detects state regressions (`running` -> `degraded`/`stopped`/`failed`).
- [ ] `alerts.ts` emits deduplicated alerts through `@moonwitness/orm-notification` and optional WhatsApp operator notification without leaking tokens, env values, or internal stack traces.
- [ ] Unit tests verify cooldown/deduplication window, secret redaction in alert payloads, and graceful handling of unreachable connectors.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-alerts.test.ts
bun run typecheck
```

### AI Handoff Note

Register the job cleanly with existing `@moonwitness/jobs` scheduler conventions (`apps/api/src/commands/jobs-scheduler.ts` if needed) and verify zero plaintext secrets appear in outbound notification payloads.

## M18.12 — Production Approval Gate integrating orm-workflow/orm-request

- **Depends on:** M18.04
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/approval-gate.ts`, `apps/api/src/routes/paas.routes.ts`, `apps/api/tests/paas-approvals.test.ts`

### Acceptance Criteria

- [ ] `approval-gate.ts` evaluates policy rules for `production`-scoped or destructive mutations (`stop`, `delete`, production `env` write, production `deploy`).
- [ ] When approval is required, mutating routes return `202 Accepted` with an `orm-request` / `orm-workflow` approval ID instead of executing immediately.
- [ ] Execution proceeds only after workflow approval completion, still enforcing `protected_self` `409 Conflict`.
- [ ] Tests verify unapproved block, approval creation, idempotent execution on approval callback, and non-production fast-path.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-approvals.test.ts
bun run typecheck
```

### AI Handoff Note

Inspect `packages/orm-workflow` and `packages/orm-request` public APIs first so `approval-gate.ts` reuses existing workflow state transitions cleanly.

## M18.13 — Dokploy REST connector driver registered in PaasDriverRegistry

- **Depends on:** M18.02
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/dokploy-driver.ts`, `apps/api/src/paas/index.ts`, `apps/api/tests/dokploy-driver.test.ts`

### Acceptance Criteria

- [ ] `DokployDriver` implements `PaasConnectorDriver` for Dokploy REST API (auth test, project/app/compose/db discovery, deploy/start/stop/restart, redacted logs, masked envs).
- [ ] Registered under `'dokploy'` in `createDefaultPaasDriverRegistry()` with egress guard and circuit breaker applied.
- [ ] Offline tests validate API mapping, error/log redaction, and private-network egress rejection when disabled.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/dokploy-driver.test.ts
bun run typecheck
```

### AI Handoff Note

Reuse shared HTTP/circuit-breaker/redaction helpers from `apps/api/src/paas/config.ts` or extract shared utilities instead of duplicating Coolify driver boilerplate.

## M18.14 — Portainer API connector driver for Docker/Swarm stacks

- **Depends on:** M18.02
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/portainer-driver.ts`, `apps/api/src/paas/index.ts`, `apps/api/tests/portainer-driver.test.ts`

### Acceptance Criteria

- [ ] `PortainerDriver` implements `PaasConnectorDriver` for Portainer CE/BE API (endpoints, stacks, containers, start/stop/restart, redacted container logs).
- [ ] Registered under `'portainer'` in `createDefaultPaasDriverRegistry()` respecting `PAAS_EGRESS` and `protected_self`.
- [ ] Offline mocked tests cover endpoint discovery, stack lifecycle actions, and log redaction.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/portainer-driver.test.ts
bun run typecheck
```

### AI Handoff Note

Handle Portainer `X-API-Key` header exclusively in-memory from vault/env secret lookup; never log header values or persist them to `paas.action_log`.

## M18.15 — Agentless docker_ssh connector driver for bare Linux VPS hosts

- **Depends on:** M18.02
- **Priority:** p2
- **Owned files / Output:** `apps/api/src/paas/docker-ssh-driver.ts`, `apps/api/src/paas/index.ts`, `apps/api/tests/docker-ssh-driver.test.ts`

### Acceptance Criteria

- [ ] `DockerSshDriver` implements `PaasConnectorDriver` over SSH (or injected transport runner in tests) using strict allowlisted `docker` / `docker compose` commands (no arbitrary shell interpolation).
- [ ] SSH private keys are resolved strictly via vault/env reference (`secret_vault_path` / `secret_ref`) and never written to temporary plain files on disk.
- [ ] Unit tests verify command-argument escaping/allowlist, host-key verification policy, and log redaction.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/docker-ssh-driver.test.ts
bun run typecheck
```

### AI Handoff Note

Treat every workload/container identifier as untrusted input; validate against `^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$` before constructing any remote command.

## M18.16 — Cloudflare DNS & Tunnel companion hook for automated service ingress

- **Depends on:** M18.08
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/cloudflare-ingress.ts`, `apps/api/tests/cloudflare-ingress.test.ts`

### Acceptance Criteria

- [ ] `cloudflare-ingress.ts` provides idempotent DNS CNAME/Tunnel ingress sync hook invoked optionally after `provisionBlueprint` succeeds.
- [ ] Cloudflare API token is retrieved via vault/env reference and gated by `PAAS_EGRESS` allowlist (`api.cloudflare.com`).
- [ ] Unit tests cover DNS/Tunnel upsert, rollback cleanup on failure, and safe no-op when Cloudflare ingress is disabled.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/cloudflare-ingress.test.ts
bun run typecheck
```

### AI Handoff Note

Keep Cloudflare ingress decoupled as a post-provision companion hook so Coolify/Dokploy drivers remain provider-agnostic.

## M18.17 — Live Coolify v4 operator onboarding runbook, smoke check & protected_self lock

- **Depends on:** M18.06
- **Priority:** p0
- **Owned files / Output:** `docs/operations/coolify-onboarding.md`, `scripts/paas-smoke.mjs`

### Acceptance Criteria

- [ ] `docs/operations/coolify-onboarding.md` documents step-by-step setup: `MW_VAULT_KEY`, `PAAS_EGRESS=allowlist`, `PAAS_ALLOW_PRIVATE_NETWORK` / `PAAS_ALLOWED_HOSTS`, Coolify read-write API token creation, and marking MoonWitness containers `protected_self=true`.
- [ ] `scripts/paas-smoke.mjs` performs a non-destructive read-only smoke probe (`/api/paas/connectors`, test connection, sync preview, and verifies `stop` on `protected_self` returns `409`).
- [ ] Document front-matter passes `bun run docs:front-matter` and links cleanly via `bun run docs:links`.

### Verification Commands

```bash
bun run docs:front-matter
bun run docs:links
bun scripts/paas-smoke.mjs --help
```

### AI Handoff Note

Ensure `docs/operations/coolify-onboarding.md` includes valid YAML front-matter (`owner: 'operations'`) matching `docs/schema/front-matter.schema.json`.

## M18.18 — Unified PaaS database backup to Garage/S3 & automated restore-drill

- **Depends on:** M18.11
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/backup-s3.ts`, `scripts/verify-paas-restore.mjs`, `docs/operations/paas-backup-restore.md`

### Acceptance Criteria

- [ ] `backup-s3.ts` triggers PostgreSQL/managed database dump via PaaS connector or backup sidecar, encrypts/streams artifact to `@moonwitness/orm-storage` (Garage/S3), and records checksum metadata in `paas.action_log`.
- [ ] `scripts/verify-paas-restore.mjs` performs a disposable restore-drill verifying backup integrity and schema/row count recovery without touching production databases.
- [ ] Operations runbook documents retention, encryption, and RPO/RTO verification steps; passes `docs:front-matter` and `docs:links`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-backup-s3.test.ts
bun run docs:front-matter
bun run docs:links
```

### AI Handoff Note

Reuse `@moonwitness/orm-storage` S3 client configuration and `scripts/verify-application-restore.mjs` patterns rather than creating a second S3 client wrapper.
