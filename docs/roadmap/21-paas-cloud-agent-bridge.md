---
title: 'M20 — PaaS Cloud-Agent Bridge (ISP Control)'
description: 'Connects driver cloud_agent to M12/M13 Go ISP cloud-agent over mTLS/gRPC for RADIUS/AAA, ACS/TR-069, and Flow Telemetry with strict Coolify boundary separation.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'paas', 'cloud-agent', 'isp', 'grpc', 'radius', 'acs', 'telemetry']
generated: false
---

# M20 — PaaS Cloud-Agent Bridge (ISP Control)

Milestone M20 turns the `cloud_agent` driver slot created in M18.02 into a live mTLS/gRPC bridge to the M12/M13 Go `cloud-agent` runtime (`RadiusControlService`, `AcsControlService`, `TelemetryQueryService`), preserving zero overlap between Coolify (application/Compose/database PaaS) and `cloud-agent` (ISP data-plane).

**Architecture Decisions:**

- [ADR 0011: ISP cloud_agent bridge and multi-tenant PaaS quota ledger](../decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md)
- [ADR 0008: Pluggable PaaS connector architecture and Coolify v4 adapter](../decisions/0008-paas-connector-architecture.md)

**Cross-AI Continuation Protocol:** [PAAS-AI-HANDOFF.md](PAAS-AI-HANDOFF.md)

## Execution Rules

1. **Contract-first boundary:** All RPC calls across the `cloud_agent` bridge must carry `NodeIdentity`, `TenantContext`, `Revision`, `FencingToken`, and `CommandId` per M12 protobuf contracts.
2. **Zero overlap with Coolify:** Do not re-implement Docker/Nginx/ACME app orchestration inside `cloud_agent`, and do not route ISP RADIUS/TR-069/NetFlow traffic through Coolify.
3. **Secret references only:** Never transmit or persist plaintext RADIUS shared secrets or mTLS private keys in Postgres or audit logs (`SecretRef` / `CertificateRef` only).

## Microtasks

## M20.01 — cloud_agent mTLS/gRPC transport contract with FencingToken & Revision

- **Depends on:** M12.22, M18.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/cloud-agent-transport.ts`, `apps/api/tests/cloud-agent-transport.test.ts`

### Acceptance Criteria

- [ ] Defines typed mTLS/gRPC client wrapper honoring `PAAS_EGRESS` allowlist and loading client cert/CA refs without logging key material.
- [ ] Enforces `TenantContext`, monotonic `Revision`, `FencingToken`, and idempotent `CommandId` metadata on every outbound command.
- [ ] Unit tests validate stale-fencing-token rejection, deadline timeouts, and circuit-breaker fallback.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/cloud-agent-transport.test.ts
bun run typecheck
```

### AI Handoff Note

Align field names and envelope shapes directly with `contracts/proto/moonwitness/base/v1/base.proto` and generated M12 contract types.

## M20.02 — Implement live cloud_agent testConnection & ISP edge workload discovery

- **Depends on:** M20.01
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/cloud-agent-driver.ts`, `apps/api/tests/cloud-agent-driver.test.ts`

### Acceptance Criteria

- [ ] Replaces M18.02 `cloud_agent` stub behavior with live `testConnection()` handshake and `discoverWorkloads()` mapping ISP node agents and services (`radius`, `acs`, `telemetry`) into `paas.workload`.
- [ ] Preserves `protected_self` safety and enforces fail-closed transport errors without exposing raw TLS errors or cert paths.
- [ ] Offline tests with mocked gRPC transport verify handshake, workload mapping, and stale revision detection.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/cloud-agent-driver.test.ts
bun run typecheck
```

### AI Handoff Note

Keep `cloud_agent` registered under `'cloud_agent'` in `createDefaultPaasDriverRegistry()` so existing `paas.connector` records require zero schema changes.

## M20.03 — RADIUS/AAA control bridge mapping M12 RadiusControlService contracts

- **Depends on:** M20.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/isp-radius-bridge.ts`, `apps/api/src/routes/paas-isp.routes.ts`, `apps/api/tests/paas-isp-radius.test.ts`

### Acceptance Criteria

- [ ] Bridges desired/observed RADIUS state, client registration, and CoA/Disconnect commands (`CommandId` + `FencingToken`) to `RadiusControlService`.
- [ ] Fastify routes under `/api/paas/isp/radius/*` enforce tenant/company scope, RBAC, `readPagination`, and `paas.action_log` audit entries.
- [ ] Never returns or logs plaintext RADIUS shared secrets (`SecretRef` only); unit tests verify CoA/Disconnect and cross-tenant rejection.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-isp-radius.test.ts
bun run typecheck
```

### AI Handoff Note

Check `contracts/proto/moonwitness/isp/radius/v1/radius.proto` for exact RPC names and attribute enums before writing the mapper.

## M20.04 — ACS/TR-069 CWMP bridge mapping M12 AcsControlService contracts

- **Depends on:** M20.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/isp-acs-bridge.ts`, `apps/api/src/routes/paas-isp.routes.ts`, `apps/api/tests/paas-isp-acs.test.ts`

### Acceptance Criteria

- [ ] Bridges CPE device inventory, parameter get/set, firmware push metadata, and reboot commands to `AcsControlService` with `CommandId` idempotency.
- [ ] Exposes paginated `/api/paas/isp/acs/*` endpoints using `readPagination` and records operator actions in `paas.action_log`.
- [ ] Unit tests verify device scoping per company, idempotent command replay, and CWMP error mapping.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-isp-acs.test.ts
bun run typecheck
```

### AI Handoff Note

Share route registration and auth/company guard helpers cleanly inside `apps/api/src/routes/paas-isp.routes.ts` across M20.03–M20.05.

## M20.05 — Flow Telemetry query bridge mapping M12 TelemetryQueryService

- **Depends on:** M20.02
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/isp-telemetry-bridge.ts`, `apps/api/src/routes/paas-isp.routes.ts`, `apps/api/tests/paas-isp-telemetry.test.ts`

### Acceptance Criteria

- [ ] Bridges time-bounded NetFlow/IPFIX/sFlow, RADIUS accounting, and syslog/SNMP queries to `TelemetryQueryService` with strict tenant filtering and bounded result limits.
- [ ] Exposes `/api/paas/isp/telemetry/*` endpoints with `readPagination` and query timeout guards.
- [ ] Unit tests verify tenant isolation, time-window bounds, and graceful degradation when edge collector is unreachable.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-isp-telemetry.test.ts
bun run typecheck
```

### AI Handoff Note

Bound query windows and row limits fail-closed at the API layer so telemetry queries cannot exhaust API memory.

## M20.06 — Unified /board/paas ISP Edge view alongside Coolify workloads

- **Depends on:** M20.03, M20.04, M20.05
- **Priority:** p1
- **Owned files / Output:** `apps/board/src/board-pages/paas-isp-panel.tsx`, `apps/board/src/board-pages/paas-page.tsx`

### Acceptance Criteria

- [ ] Adds an **ISP Edge** view/tab on `/board/paas` showing `cloud_agent` nodes, RADIUS sessions/health, ACS CPE status, and telemetry summaries alongside Coolify workloads.
- [ ] Clearly distinguishes ISP data-plane nodes (`cloud_agent`) from Coolify app/DB workloads with zero confusing overlap.
- [ ] Board typecheck, lint, build, and `ui:budget` pass.

### Verification Commands

```bash
bun --filter @moonwitness/board typecheck
bun --filter @moonwitness/board lint
bun --filter @moonwitness/board build
```

### AI Handoff Note

Keep `paas-isp-panel.tsx` lazily or modularly composed inside `paas-page.tsx` and confirm no secret refs or mTLS material render in UI state.

## M20.07 — End-to-end M12 conformance fixture suite for cloud_agent driver

- **Depends on:** M20.03, M20.04, M20.05
- **Priority:** p0
- **Owned files / Output:** `apps/api/tests/paas-cloud-agent-conformance.test.ts`

### Acceptance Criteria

- [ ] Replays M12 conformance fixtures through `PaasDriverRegistry` -> `CloudAgentDriver` -> RADIUS/ACS/Telemetry bridges against an in-process mock gRPC server.
- [ ] Verifies `TenantContext`, `Revision`, `FencingToken`, `CommandId` propagation, and absence of plaintext secrets in fixtures, logs, and responses.
- [ ] Suite passes deterministically offline in `bun run test:unit:ci`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-cloud-agent-conformance.test.ts
bun run test:unit:ci
```

### AI Handoff Note

Check `contracts/` conformance fixtures from M12 so tests validate real contract invariants rather than ad-hoc mocks.

## M20.08 — Coolify + Go cloud-agent fleet co-existence operations guide

- **Depends on:** M20.06, M20.07
- **Priority:** p1
- **Owned files / Output:** `docs/operations/paas-cloud-agent-coexistence.md`

### Acceptance Criteria

- [ ] Documents port allocation, mTLS PKI rotation, Docker network isolation, and responsibility split (Coolify for control-plane/apps vs Go `cloud-agent` for ISP data-plane).
- [ ] Includes split-brain troubleshooting, fencing-token recovery, and rollback steps.
- [ ] Passes `bun run docs:front-matter` and `bun run docs:links`.

### Verification Commands

```bash
bun run docs:front-matter
bun run docs:links
```

### AI Handoff Note

Use `owner: 'operations'` in front-matter and cross-link `docs/decisions/0008-paas-connector-architecture.md` and `docs/decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md`.
