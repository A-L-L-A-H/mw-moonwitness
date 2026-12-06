---
title: 'M21 — Multi-Tenant PaaS Governance, Quotas & Billing'
description: 'Per-company PaaS quota policies, usage metering ledger, unified billing aggregation (AI + WhatsApp + S3 + PaaS), white-label tenant projection, and cross-tenant isolation tests.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'paas', 'multi-tenant', 'quota', 'billing', 'security', 'isolation']
generated: false
---

# M21 — Multi-Tenant PaaS Governance, Quotas & Billing

Milestone M21 turns MoonWitness's PaaS control plane into a governed, monetizable multi-tenant platform with per-company quotas, immutable usage metering (`paas.usage_event`), unified tenant billing summaries (AI + WhatsApp + S3 + PaaS), and a white-label tenant projection that hides upstream PaaS infrastructure details.

**Architecture Decisions:**

- [ADR 0011: ISP cloud_agent bridge and multi-tenant PaaS quota ledger](../decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md)
- [ADR 0008: Pluggable PaaS connector architecture and Coolify v4 adapter](../decisions/0008-paas-connector-architecture.md)

**Cross-AI Continuation Protocol:** [PAAS-AI-HANDOFF.md](PAAS-AI-HANDOFF.md)

## Execution Rules

1. **Zero upstream leakage to tenants:** Tenant-scoped API projections and Board portal views MUST omit upstream PaaS hostnames, IP addresses, ports, connector admin URLs, `secret_ref`, and `secret_vault_path`.
2. **Fail-closed tenant scoping:** Every tenant read or lifecycle mutation must verify `company_id` ownership server-side (`403`/`404` on mismatch); superadmin cross-company views require explicit admin capability checks.
3. **Immutable usage ledger:** `paas.usage_event` records append-only metered events with idempotency keys so retries never double-bill a tenant.

## Microtasks

## M21.01 — ORM paas.quota_policy & paas.usage_event ledger models

- **Depends on:** M18.06
- **Priority:** p0
- **Owned files / Output:** `packages/orm-paas/src/models.ts`, `packages/orm-paas/src/manifest.ts`, `packages/orm-paas/tests/quota-usage.test.ts`

### Acceptance Criteria

- [ ] `paas.quota_policy` defines per-company limits (`max_workloads`, `max_deploys_per_day`, `max_env_writes_per_day`, `max_storage_mb`, `is_active`).
- [ ] `paas.usage_event` defines append-only billing ledger (`company_id`, `workload_id`, `event_type`, `quantity`, `unit`, `idempotency_key`, `recorded_at`), mirroring `orm-ai-usage` conventions.
- [ ] Unit tests validate unique `company_id` policy constraints, idempotent usage key uniqueness, and non-negative numeric bounds.

### Verification Commands

```bash
bun --filter @moonwitness/orm-paas build
bun --filter @moonwitness/orm-paas test
bun run docs:generate
```

### AI Handoff Note

Inspect `packages/orm-ai-usage/src/models.ts` before adding `paas.usage_event` so column types, indexes, and company relations match monorepo conventions.

## M21.02 — Per-company PaaS quota enforcement & usage metering middleware

- **Depends on:** M21.01
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/quota-guard.ts`, `apps/api/src/paas/usage-meter.ts`, `apps/api/tests/paas-quota.test.ts`

### Acceptance Criteria

- [ ] `quota-guard.ts` enforces per-company limits before provisioning (`M18.09`), deploy triggers, and env updates, failing closed with `429 Too Many Requests` / `403` and structured quota details when exceeded.
- [ ] `usage-meter.ts` emits idempotent `paas.usage_event` rows for active workloads, deployments, and backup storage consumption.
- [ ] Unit tests verify quota allow/deny boundaries, missing-policy default behavior, and idempotent event recording under retries.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-quota.test.ts
bun run typecheck
```

### AI Handoff Note

Perform quota count checks and reservation/metering atomically where possible so concurrent requests cannot bypass `max_workloads` or `max_deploys_per_day`.

## M21.03 — Unified tenant usage & billing summary API (AI + WhatsApp + S3 + PaaS)

- **Depends on:** M21.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/routes/paas-billing.routes.ts`, `apps/api/src/paas/billing-aggregator.ts`, `apps/api/tests/paas-billing.test.ts`

### Acceptance Criteria

- [ ] `billing-aggregator.ts` aggregates tenant usage across `@moonwitness/orm-ai-usage`, WhatsApp messaging metrics, `@moonwitness/orm-storage` (S3 bytes/objects), and `paas.usage_event` for a requested billing window.
- [ ] `GET /api/paas/billing/summary` and `GET /api/paas/billing/events` use `readPagination`, enforce `company_id` scoping, and support deterministic CSV/JSON summary outputs.
- [ ] Unit tests cover multi-source aggregation, empty-period handling, and cross-tenant denial.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-billing.test.ts
bun run typecheck
```

### AI Handoff Note

Use `readPagination` from `apps/api/src/http/query.ts` and avoid N+1 ORM queries by aggregating per-period sums cleanly.

## M21.04 — White-label tenant API projection hiding upstream PaaS hosts & credentials

- **Depends on:** M21.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/tenant-projection.ts`, `apps/api/src/routes/paas.routes.ts`, `apps/api/tests/paas-tenant-projection.test.ts`

### Acceptance Criteria

- [ ] `tenant-projection.ts` defines strict allowlist DTOs for tenant-facing responses (`workload_id`, `name`, `status`, `public_url`, `updated_at`, masked env keys) stripping `endpoint_host`, `endpoint_port`, `endpoint_path`, `secret_ref`, `secret_vault_path`, and internal connector metadata.
- [ ] Tenant-scoped `/api/paas/*` routes apply the projection automatically for non-superadmin company operators.
- [ ] Unit tests assert deep absence of forbidden upstream keys across workload lists, detail responses, logs, and error objects.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-tenant-projection.test.ts
bun run typecheck
```

### AI Handoff Note

Always use an explicit positive-allowlist mapper in `tenant-projection.ts` rather than deleting fields from ORM objects (fail-closed against future schema additions).

## M21.05 — White-label tenant PaaS self-service portal UI in Board

- **Depends on:** M21.04
- **Priority:** p1
- **Owned files / Output:** `apps/board/src/board-pages/paas-tenant-portal.tsx`, `apps/board/src/board-pages/paas-page.tsx`

### Acceptance Criteria

- [ ] Renders a clean white-label **My Services & Usage** portal view for company-scoped users showing owned workloads, deploy/restart actions, redacted logs, quota bars, and monthly billing summary.
- [ ] Never displays upstream Coolify/Portainer/Dokploy hostnames, server IPs, or connector management controls to non-superadmin tenants.
- [ ] Passes Board typecheck, lint, build, and `ui:budget`.

### Verification Commands

```bash
bun --filter @moonwitness/board typecheck
bun --filter @moonwitness/board lint
bun --filter @moonwitness/board build
```

### AI Handoff Note

Gate connector-admin tabs strictly on superadmin capability in `paas-page.tsx` while ensuring API routes (`M21.04`, `M21.06`) remain the authoritative security boundary.

## M21.06 — Cross-tenant isolation & privilege-escalation negative security test suite

- **Depends on:** M21.04, M21.05
- **Priority:** p0
- **Owned files / Output:** `apps/api/tests/paas-tenant-isolation.test.ts`

### Acceptance Criteria

- [ ] Exhaustive negative security test suite verifies Company A cannot read, deploy, restart, stop, view logs, read/write envs, approve proposals, or query billing events for Company B workloads or connectors (`403`/`404`).
- [ ] Verifies non-superadmin tenants cannot register/edit/delete connectors, bypass `protected_self`, or observe upstream host/IP/`secret_ref`/`secret_vault_path` in any response payload.
- [ ] Passes offline in `bun run test:unit:ci`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-tenant-isolation.test.ts
bun run test:unit:ci
```

### AI Handoff Note

Test both IDOR via path parameters (`/workloads/:id`) and filter injection via query parameters (`?company_id=...`).

## M21.07 — Multi-tenant PaaS operations guide & WIP module hygiene disposition

- **Depends on:** M21.03, M21.06
- **Priority:** p1
- **Owned files / Output:** `docs/operations/paas-multi-tenant.md`

### Acceptance Criteria

- [ ] Documents tenant onboarding, quota policy sizing, billing reconciliation, white-label domain mapping, and incident escalation for multi-tenant PaaS operators.
- [ ] Explicitly documents WIP module disposition and clean separation boundaries for any experimental or parked modules in the repository.
- [ ] Passes `bun run docs:front-matter` and `bun run docs:links`.

### Verification Commands

```bash
bun run docs:front-matter
bun run docs:links
```

### AI Handoff Note

Use `owner: 'operations'` in front-matter and cross-link `docs/decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md` and `docs/roadmap/PAAS-AI-HANDOFF.md`.
