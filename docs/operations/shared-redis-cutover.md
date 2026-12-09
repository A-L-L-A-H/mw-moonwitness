---
title: 'Shared Redis cutover runbook'
description: 'Operator procedure to migrate legacy repos from embedded Redis to the shared ecosystem-redis host with namespace isolation.'
audience: 'operator'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-08'
tags: ['operations', 'redis', 'cutover', 'shared-infra', 'coolify']
generated: false
---

# Shared Redis cutover runbook

Target: **ecosystem-redis** (contract image `redis:8-alpine`; Coolify UUID `nfaquulallqvctsiwdfqqivx`), contract policy `single-shared-host-prefix-isolation`.

## 1. Declared namespaces (from contract)

| Repo                | Redis DB |
| ------------------- | -------- |
| mw-webhook          | db0      |
| mw-identity         | db1      |
| mw-ai-gateway-stack | db2      |
| mw-orchestrator-api | db3      |

## 2. Allocated namespaces (gap)

The tool allocates the following namespaces because they are **absent from** `shared_infra.redis.namespaces` in the contract:

| Repo           | Allocated DB | NamespaceSource |
| -------------- | ------------ | --------------- |
| mw-pay         | db4          | allocated       |
| mw-moonwitness | db5          | allocated       |

**Gap:** `mw-pay` (db4) and `mw-moonwitness` (db5) are allocated by the tool but missing from the contract. A change in repo order can reassign them. The follow-up fix is adding `db4`/`db5` to `shared_infra.redis.namespaces` in the contract. **This document does not change the contract.**

## 3. Cutover step

Set `REDIS_URL=redis://ecosystem-redis:6379/<dbN>` via Coolify environment variables only, then `verify-health`, then `manual-legacy-teardown`.

Example for mw-pay:

```bash
REDIS_URL=redis://ecosystem-redis:6379/db4
```

## 4. Authorization gate

Live cutover, env mutation, and legacy teardown require **explicit operator authorization** per AGENTS.md. Deploys only through Coolify, never manual SSH.

## 5. Rollback

Revert the Coolify `REDIS_URL` env var to the legacy `REDIS_URL` and restart via Coolify. Legacy Redis stays until `verify-health` passes.

## 6. Security note

Redis DB indexes (`db0`–`db5`) are **not a security boundary**. Isolation is per-namespace convention, not ACL.
