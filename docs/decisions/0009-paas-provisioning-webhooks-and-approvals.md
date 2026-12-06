---
title: 'ADR 0009: PaaS v2 service blueprints, webhooks, approvals, and multi-backend drivers'
description: 'Extends ADR 0008 with an ORM service blueprint and provision-job catalog, HMAC-verified Coolify webhooks and scheduled sync alerts, approval gates for destructive or production mutations, multi-backend PaasConnectorDriver adapters, and production backup/restore hardening.'
audience: 'developer'
status: 'active'
owner: 'decisions'
lastVerified: '2026-12-06'
tags: ['decisions', '0009', 'paas', 'blueprints', 'webhooks', 'approvals', 'connectors', 'backup']
generated: false
---

# ADR 0009: PaaS v2 service blueprints, webhooks, approvals, and multi-backend drivers

- Status: accepted
- Date: 2026-12-06
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-06)
- Related ADR: extends [ADR 0008](0008-paas-connector-architecture.md) and
  [ADR 0005](0005-ai-provider-catalog-and-egress.md)
- Related packages: `packages/orm-paas`, `packages/orm-workflow`, `packages/orm-request`,
  `packages/orm-notification`, `packages/jobs`, `apps/api/src/paas/`, `apps/api/src/routes/paas.routes.ts`

## Context

[ADR 0008](0008-paas-connector-architecture.md) established the ORM-backed PaaS catalog (`@moonwitness/orm-paas`: `paas.connector`, `paas.workload`, `paas.action_log`), the pluggable `PaasDriverRegistry` (`apps/api/src/paas/driver.ts`), and the initial Coolify v4 adapter (`apps/api/src/paas/coolify-driver.ts`). Operators can register a Coolify server, discover workloads, trigger `deploy`/`start`/`stop`/`restart`, read redacted logs, and manage env vars.

Moving from Phase 1 discovery/control into repeatable production operations (M18.07–M18.18) surfaces five architectural gaps:

1. **Repeatable provisioning:** Operators need curated one-click service blueprints (e.g., GoWA WhatsApp, Garage S3, Next.js, Fastify + Postgres) with tracked provisioning jobs, without violating the zero-plaintext-secret rule in Postgres.
2. **Event-driven drift & alerting:** Manual polling leaves workload status stale between syncs and gives no automated alerting when deployments fail or containers go down.
3. **Mutation safety on production workloads:** Any authorized operator can currently trigger `stop` or env edits on non-`protected_self` workloads without a second-person approval workflow.
4. **Backend portability:** `PaasConnector.driver` already reserves `'dokploy'`, `'portainer'`, `'cloud_agent'`, and `'custom'` slots, yet only `'coolify'` is implemented, and teams also deploy via SSH-managed Docker Compose or expose services behind Cloudflare DNS/Tunnel.
5. **Production readiness & disaster recovery:** Live Coolify onboarding needs a repeatable anti-lockout runbook (`protected_self=true`), and managed PaaS databases/state require scheduled Garage/S3 backups plus an automated restore drill.

## Decision

1. **Service Blueprint & Provision-Job Catalog (`paas.blueprint`, `paas.provision_job`).**
   - Extend `@moonwitness/orm-paas` with `paas.blueprint` (slug, stack category, Compose/image template spec, required capability flags, default port/healthcheck metadata, and parameter schema) and `paas.provision_job` (connector, target project/environment, blueprint ref, idempotent `command_id`, state machine `queued -> running -> succeeded | failed | cancelled`, resulting `paas.workload` link, and redacted error summary).
   - Seed baseline blueprints for GoWA WhatsApp, Garage S3, Next.js, and Fastify + Postgres.
   - **Zero-secret database invariant:** Blueprint definitions and provision jobs NEVER store plaintext secrets or env values in Postgres. Any secret input supplied at provision time is sealed into the AES-256-GCM vault (`secret_vault_path`) or referenced via `secret_ref` (`MW_PAAS_SECRET_*`) before driver injection.

2. **HMAC-Signed Webhook Receiver, Scheduled Sync, and Alerting.**
   - Add an inbound Coolify webhook endpoint (`/api/paas/webhooks/coolify`) that verifies HMAC-SHA256 signatures using a connector-scoped `secret_ref` / vault secret, rejects replay/invalid signatures with `401`, and records delivery outcomes in `paas.action_log`.
   - Register a `@moonwitness/jobs` periodic reconciliation job that refreshes `paas.workload` runtime status across enabled connectors while preserving `company_id` and `protected_self`.
   - Emit deployment-failure and downtime transitions through `@moonwitness/orm-notification` and WhatsApp alerting (`@moonwitness/orm-whatsapp`) with redacted summaries only—never raw tokens, env values, or unredacted logs.

3. **Approval Gate (`@moonwitness/orm-workflow` / `@moonwitness/orm-request`) for High-Risk Mutations.**
   - Destructive mutations (`stop`, `delete`/decommission) and `production`-environment `deploy` or `env_upsert` requests pass through a policy check backed by `orm-workflow` and `orm-request`.
   - When policy requires approval, the API creates a pending request/approval record and returns `202 Accepted` with the approval reference instead of mutating upstream immediately; execution proceeds only after authorized sign-off and still enforces the `protected_self` `409 Conflict` guard on `stop`.

4. **Multi-Backend `PaasConnectorDriver` Expansion & Optional Cloudflare Ingress Hook.**
   - Implement `dokploy`, `portainer`, and a `docker_ssh` adapter (using existing `'custom'` or explicit driver capability descriptors without breaking existing `paas.connector` schema slots) behind `PaasConnectorDriver` and register them in `createDefaultPaasDriverRegistry()`.
   - Every new driver inherits `PAAS_EGRESS` allowlist enforcement, `MAX_CONCURRENT_REQUESTS` / circuit-breaker protection, and `redactSensitiveText` output scrubbing.
   - Add an optional post-provision Cloudflare DNS & Tunnel ingress hook triggered only when explicitly enabled on a connector/blueprint and allowlisted under `PAAS_EGRESS`.

5. **Production Hardening Runbook & Garage/S3 Backup + Restore Drill.**
   - Document live Coolify onboarding in operations docs with mandatory `protected_self=true` tagging for the MoonWitness host/API/Board workloads before enabling non-superadmin company delegation.
   - Implement automated PaaS database backup jobs targeting Garage/S3 (`@moonwitness/orm-storage`) and wire restore verification into `scripts/verify-application-restore.mjs` (`bun run test:restore-drill`).

## Consequences

- Operators gain repeatable blueprint provisioning, real-time webhook status updates, and approval-gated production changes without bypassing `PaasDriverRegistry` or ADR 0005 egress/vault guarantees.
- Multi-backend expansion reuses `paas.connector` and `paas.workload` tables with additive-only ORM addon upgrades for `paas.blueprint` and `paas.provision_job`.
- Production deployments must pass `verify-application-restore` and webhook signature verification checks before enabling unattended self-service provisioning.
