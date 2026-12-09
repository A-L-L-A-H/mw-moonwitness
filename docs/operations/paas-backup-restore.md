---
title: 'PaaS database backup and restore drill'
description: 'Operational contract for encrypted PaaS database backups and non-production restore verification.'
audience: 'operator'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-07'
tags: ['operations', 'paas', 'backup', 'restore', 's3', 'garage', 'security']
generated: false
---

# PaaS database backup and restore drill

## Scope

This runbook covers MoonWitness-managed PaaS databases. It does not authorize writes to production databases. All restore verification uses disposable test databases.

## Backup contract

- A backup uses the `@moonwitness/orm-storage` S3-compatible client configured for Garage or another approved S3 endpoint.
- Credentials come from the existing storage configuration or a vault/env secret reference. Never place them in `paas.action_log`.
- The backup artifact is encrypted before upload. The checksum, object key, byte size, and created-at timestamp are recorded as metadata in `paas.action_log`; no secret value or plaintext dump is recorded.
- Default retention is operator-managed. Keep at least one verified restore point inside the RPO window and expire older objects according to policy.

## Create a backup

Use the API or connector workflow that calls `apps/api/src/paas/backup-s3.ts`. The operation must:

1. Create a streamed dump from the selected database connector or backup sidecar.
2. Encrypt the stream with the configured backup key.
3. Upload to the configured S3 bucket through the shared storage client.
4. Verify object checksum and append a redacted audit event.

## Verify a restore

```bash
POSTGRES_TEST_URL=postgresql://user:pass@127.0.0.1:5432/mw_ci_restore \
PAAS_BACKUP_KEY=<base64-32-byte-key> \
bun scripts/verify-paas-restore.mjs --backup <local-encrypted-file> --expected-rows <n>
```

The verifier refuses any `POSTGRES_TEST_URL` that is not loopback or whose database name does not contain `test`, `e2e`, or `ci`. It never connects to that database: restoration uses a disposable local fixture directory with a decrypted artifact and compares row-count expectations before cleanup.

## RPO / RTO evidence

Record the following for each drill:

- Backup timestamp and object key.
- Checksum verification result.
- Time to complete restore and row-count comparison.
- Any skipped external S3 steps with the exact reason.

A skipped external S3 step is not a passing external restore. Report it explicitly as a fixture-only or partial verification.
