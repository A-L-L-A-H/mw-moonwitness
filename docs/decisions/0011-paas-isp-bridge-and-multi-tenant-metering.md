---
title: 'ADR 0011: ISP cloud_agent bridge and multi-tenant PaaS quota ledger'
description: 'Defines Part A (bridging the cloud_agent PaasConnectorDriver to M12 ISP protobuf/gRPC contracts over mTLS with zero Coolify overlap) and Part B (multi-tenant PaaS quota policies, usage metering, unified tenant billing, and white-label Board/API projection).'
audience: 'developer'
status: 'active'
owner: 'decisions'
lastVerified: '2026-12-06'
tags: ['decisions', '0011', 'paas', 'cloud-agent', 'isp', 'multi-tenant', 'billing']
generated: false
---

# ADR 0011: ISP cloud_agent bridge and multi-tenant PaaS quota ledger

- Status: accepted
- Date: 2026-12-06
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-06)
- Related ADR: extends [ADR 0008](0008-paas-connector-architecture.md) and
  [ADR 0006](0006-own-ai-gateway.md)
- Related packages: `packages/orm-paas`, `packages/orm-ai-usage`, `packages/cloud-contract`,
  `apps/api/src/paas/cloud-agent-driver.ts`, `apps/api/src/routes/paas.routes.ts`

## Context

[ADR 0008](0008-paas-connector-architecture.md) established two forward-looking seams that must now be specified concretely:

1. **ISP Data-Plane Bridge (M20):** `apps/api/src/paas/cloud-agent-driver.ts` currently returns `501 DRIVER_NOT_IMPLEMENTED` for `driver: 'cloud_agent'`, waiting on the M12 protobuf contracts and M13 Go `cloud-agent` runtime for RADIUS/AAA, ACS/TR-069, and Flow Telemetry.
2. **Multi-Tenant Governance & Monetization (M21):** `paas.connector` and `paas.workload` already support `company_id` delegation, allowing company operators to control assigned workloads. Before offering PaaS hosting to external tenants, MoonWitness needs enforceable per-company quotas, metered usage events integrated with existing AI/WhatsApp/S3 billing, and a white-label tenant projection that hides internal upstream Coolify infrastructure details.

## Decision

### Part A: `cloud_agent` Bridge to M12 ISP Contracts (Zero Overlap)

1. **Strict Control-Plane Separation.**
   - Coolify (`driver: 'coolify'`) and peer container PaaS drivers own **only** application, Compose service, and database workloads.
   - Go `cloud-agent` (`driver: 'cloud_agent'`) owns **only** ISP data-plane functions: `RadiusControlService`, `AcsControlService`, and `TelemetryQueryService` defined in M12 protobuf contracts (`packages/cloud-contract`). MoonWitness never runs competing RADIUS/ACS/Docker lifecycle loops against the same ISP edge host.

2. **mTLS / gRPC Transport Envelope.**
   - Upgrade `apps/api/src/paas/cloud-agent-driver.ts` from a `501` stub to a `PaasConnectorDriver` implementation backed by a dedicated mTLS/gRPC transport module.
   - Every RPC call carries `TenantContext`, `Revision`, `FencingToken`, and an idempotent `CommandId` (mirrored to `paas.action_log.command_id`), preventing stale split-brain mutations across redundant control planes.
   - `PAAS_EGRESS` allowlist enforcement and client mTLS certificate/secret resolution via `secret_ref` / AES-256-GCM vault apply uniformly—never plaintext certificates or tokens in Postgres.

### Part B: Multi-Tenant PaaS Governance, Metering & White-Label Projection

1. **Quota & Usage ORM Models (`paas.quota_policy`, `paas.usage_event`).**
   - Mirror `@moonwitness/orm-ai-usage` patterns inside `@moonwitness/orm-paas`:
     - `paas.quota_policy`: per-`company` limits on active workloads (`max_workloads`), deployments per window (`max_deploys_per_day`), env writes (`max_env_writes_per_day`), and provisioning concurrency (`max_concurrent_provisions`).
     - `paas.usage_event`: immutable metered ledger rows (`company`, `connector`, `workload`, `event_kind`, `quantity`, `unit`, `unit_price_micros`, `command_id`, `recorded_at`).

2. **Fail-Closed Quota Guard & Unified Tenant Billing.**
   - API middleware evaluates `paas.quota_policy` before queueing `deploy`, `provision`, or `env_upsert` requests for tenant-scoped operators, returning `429 Too Many Requests` (rate limits) or `403 Forbidden` (capacity cap) with structured quota metadata.
   - Billing aggregation routes join `paas.usage_event` with AI Gateway usage (`orm-ai-usage`), WhatsApp messaging, and S3 storage (`orm-storage`) into one unified per-company tenant statement.

3. **White-Label Tenant API & Board Projection.**
   - Non-superadmin tenant routes (`/api/paas/workloads`, logs, actions, tenant portal) MUST strip and never expose upstream infrastructure internals: `endpoint_host`, `endpoint_port`, `endpoint_path`, `secret_ref`, `secret_vault_path`, upstream Coolify server UUIDs/IPs, or cross-tenant records.
   - Cross-tenant `company_id` mismatches fail closed with `403`/`404` and are covered by negative privilege-escalation tests.

## Consequences

- ISP operators manage both Coolify app stacks and Go `cloud-agent` RADIUS/ACS/Telemetry edge nodes from `/board/paas` with zero control-plane conflict.
- Tenant companies receive self-service PaaS operations and unified billing under strict quota caps without learning internal Coolify hostnames, IPs, or secret paths.
