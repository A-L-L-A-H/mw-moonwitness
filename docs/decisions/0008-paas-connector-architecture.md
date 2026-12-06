---
title: 'ADR 0008: Pluggable PaaS connector architecture and Coolify v4 adapter'
description: 'MoonWitness integrates external PaaS platforms through a pluggable PaaSConnectorDriver registry backed by an ORM catalog (@moonwitness/orm-paas). Coolify v4 handles application, Compose service, and database PaaS workloads without overlapping with M13 Go ISP cloud-agent duties.'
audience: 'developer'
status: 'active'
owner: 'decisions'
lastVerified: '2026-12-06'
tags: ['decisions', '0008', 'paas', 'coolify', 'connectors', 'orm', 'egress', 'security']
generated: false
---

# ADR 0008: Pluggable PaaS connector architecture and Coolify v4 adapter

- Status: accepted
- Date: 2026-12-06
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-06)
- Related ADR: extends [ADR 0005](0005-ai-provider-catalog-and-egress.md) and
  [ADR 0007](0007-magpie-backup-import.md) credential and egress rules
- Related packages: `packages/orm-paas`, `apps/api/src/paas/`, `apps/api/src/routes/paas.routes.ts`,
  `apps/board/src/board-pages/paas-page.tsx`

## Context

MoonWitness needs to connect to external PaaS controllers such as Coolify v4 (starting from a user-supplied host or IP address and API credential) so operators can discover services, trigger deployments, inspect redacted logs, manage env vars, and delegate company-scoped service controls cleanly inside MoonWitness.

At the same time, M12/M13 introduces a Go `cloud-agent` designed for ISP data-plane infrastructure (RADIUS/AAA, ACS/TR-069, Flow Telemetry). Letting both MoonWitness and `cloud-agent` run independent Docker/Nginx/ACME lifecycle engines on the same host would cause port conflicts, configuration drift, and split-brain state.

## Decision

1. **ORM-first catalog with pluggable drivers (`packages/orm-paas` + `PaasDriverRegistry`).**
   - `paas.connector` stores separated endpoint fields (`driver`, `scheme`, `endpoint_host`, `endpoint_port`, `endpoint_path`, `retention`), keeping credentials out of Postgres (`secret_ref` or `secret_vault_path`).
   - `paas.workload` stores discovered external resources (`server`, `project`, `application`, `service`, `database`), optional `company_id` ownership, and `protected_self` anti-lockout flags while preserving runtime truth on the upstream PaaS.
   - `paas.action_log` records idempotent `command_id` audit entries for every probe, sync, deploy, lifecycle action, log fetch, and env write.
2. **Clear domain boundary (zero overlap).**
   - `coolify` driver (`Coolify v4` REST `/api/v1`) owns general app, Compose service, and database PaaS workloads.
   - `cloud_agent` driver is registered in `PaasDriverRegistry` for M13 Go ISP agents (RADIUS, ACS/TR-069, Flow Telemetry) so future connectors (`dokploy`, `portainer`, `cloud_agent`) share one control plane without re-implementing Coolify.
3. **Fail-closed security invariants.**
   - Outbound calls default to `PAAS_EGRESS=loopback`; connecting to private IPs or public hosts requires `PAAS_EGRESS=allowlist` with `PAAS_ALLOW_PRIVATE_NETWORK=true` or `PAAS_ALLOWED_HOSTS`.
   - Operator actions against `protected_self=true` workloads reject `stop` requests with `409 Conflict` to avoid locking MoonWitness out of its own host.
   - Upstream logs and error messages redact `Bearer` tokens and secret-like assignments.

## Consequences

- Operators register Coolify or future PaaS servers directly from Board (`/board/paas`) or `/api/paas/connectors`.
- Adding a new connector backend requires implementing `PaasConnectorDriver` and registering it in `createDefaultPaasDriverRegistry()`, with zero schema migration when using existing `driver` enum slots.
