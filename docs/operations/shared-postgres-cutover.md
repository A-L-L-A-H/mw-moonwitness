---
title: 'Shared PostgreSQL cutover runbook'
description: 'Operator procedure to migrate 4 legacy repos from embedded Postgres to the shared moonwitness-db host with logical databases.'
audience: 'operator'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-08'
tags: ['operations', 'postgres', 'cutover', 'shared-infra', 'coolify']
generated: false
---

# Shared PostgreSQL cutover runbook

Target: **moonwitness-db** (Coolify UUID `zh9fvnuzruemhfwa3zlzdbzv`), contract policy `single-shared-host-logical-dbs`.

## 1. Legacy repos and their target logical database/role

| Repo                | Logical database | Role          |
| ------------------- | ---------------- | ------------- |
| mw-identity         | mw_identity      | mw_identity   |
| mw-pay              | mw_pay           | mw_pay        |
| mw-ai-gateway-stack | mw_ai_gateway    | mw_ai_gateway |
| mw-moonwitness      | moonwitness      | moonwitness   |

## 2. Ordered procedure (6 steps per repo)

All commands use parameterized env vars. **Never write a literal password.**

### Step 1 — backup-pg-dump

```bash
pg_dump --format=custom --no-owner --file="${BACKUP_DIR}/${REPO}-$(date -u +%Y%m%dT%H%M%SZ).dump" "$LEGACY_DATABASE_URL"
```

Back up the legacy embedded Postgres first. Verify the dump file before continuing.

### Step 2 — provision-shared-database

```sql
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${ROLE}') THEN
    CREATE ROLE "${ROLE}" LOGIN PASSWORD '${MW_SHARED_DB_PASSWORD}';
  END IF;
END
$$;
SELECT 'CREATE DATABASE "${DATABASE}" OWNER "${ROLE}"'
WHERE NOT EXISTS (SELECT 1 FROM pg_database WHERE datname = '${DATABASE}')\gexec
```

Idempotent role/database creation. Password is expanded from `${MW_SHARED_DB_PASSWORD}` at run time; never commit or hardcode it.

### Step 3 — restore-pg-dump

```bash
pg_restore --exit-on-error --no-owner --dbname="${SHARED_DATABASE_URL}" "${BACKUP_FILE}"
```

Restore into the newly provisioned logical database on moonwitness-db.

### Step 4 — update-coolify-env

Set `DATABASE_URL=${SHARED_DATABASE_URL}` via Coolify environment variables for the application (Coolify UUID per repo). **This step requires explicit operator authorization** per AGENTS.md. Deploys only through Coolify, never manual SSH.

### Step 5 — verify-health

```bash
curl --fail --silent --show-error "https://${DOMAIN}/health"
```

Confirm `/health` returns 2xx after cutover. Do not proceed to teardown on failure.

### Step 6 — manual-legacy-teardown

**MANUAL ONLY:** After `/health` passes, an operator removes the legacy DB compose services by hand. This tool emits no teardown command and executes nothing.

## 3. Authorization gate

Live cutover, env mutation, and legacy teardown require **explicit operator authorization** per AGENTS.md. Deploys only through Coolify, never manual SSH.

## 4. Rollback

Revert the Coolify `DATABASE_URL` env var to the legacy `DATABASE_URL` and restart via Coolify. Legacy DB stays until `verify-health` passes.

## 5. Verification

```bash
bun z:/RZ/repository/ecosystem/A-L-L-A-H/tools/consolidate-shared-infra.mjs --root z:/RZ/repository/ecosystem/A-L-L-A-H --json
```

Must exit 0 with `summary.repos == 4`.
