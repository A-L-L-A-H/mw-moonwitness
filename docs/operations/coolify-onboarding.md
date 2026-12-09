---
title: 'Coolify v4 operator onboarding'
description: 'Safe onboarding and smoke procedure for connecting MoonWitness to a Coolify v4 control plane.'
audience: 'operator'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-07'
tags: ['operations', 'paas', 'coolify', 'onboarding', 'egress', 'vault', 'protected-self']
generated: false
---

# Coolify v4 operator onboarding

Use this runbook to connect an existing MoonWitness deployment to a Coolify v4 control plane without exposing credentials or enabling arbitrary outbound network access.

## 1. Set the local environment contract

Set these values in the deployment environment or secret manager. Never commit real values.

```bash
MW_VAULT_KEY=<32-or-more-character-random-passphrase>
PAAS_EGRESS=allowlist
PAAS_ALLOW_PRIVATE_NETWORK=true
PAAS_ALLOWED_HOSTS=<coolify-host-or-ip>
MW_PAAS_SECRET_COOLIFY_REF=MW_PAAS_SECRET_COOLIFY_TOKEN
```

Rules:

- `PAAS_EGRESS=loopback` is the default and is sufficient only for a Coolify instance on `127.0.0.1`.
- For LAN or public Coolify hosts, use `allowlist` and enumerate only the required hosts.
- Prefer `PAAS_ALLOW_PRIVATE_NETWORK=false` unless the target is genuinely private infrastructure.
- API tokens are stored either via `secret_ref` environment lookup or in the encrypted vault written to `PAAS_VAULT_PATH`; never in `paas_connector` columns.

## 2. Create a least-privilege Coolify API token

In Coolify, create a dedicated API token for MoonWitness. Grant only the permissions needed for reads, service/application lifecycle actions, environment viewing/editing, and blueprint provisioning. Record the token only in the selected secret reference or vault.

## 3. Configure the connector

In `/board/paas`, create a `coolify` connector with:

- `scheme`, `endpoint_host`, `endpoint_port`, and `endpoint_path` matching the Coolify API base URL.
- `retention=private_network` for LAN targets, or `external` only when explicitly approved.
- `secret_ref=MW_PAAS_SECRET_COOLIFY_TOKEN` or a sealed vault credential.
- `enabled=true` only after the egress allowlist is correct.

Run **Test connection** and **Sync preview** before enabling lifecycle actions. The corresponding API probes are `POST /api/paas/connectors/:code/test` and `POST /api/paas/connectors/:code/sync`; the sync probe refreshes the workload catalog and should target an operator-approved connector.

## 4. Protect MoonWitness itself

Mark every MoonWitness container/application that powers the control plane with `protected_self=true` in the workload metadata. The API rejects `stop` on those workloads with HTTP `409`; the smoke probe verifies this behavior through `POST /api/paas/workloads/:id/actions` with `{ "action": "stop" }`. Record the internal workload id in `PAAS_SMOKE_PROTECTED_ID`.

## 5. Run the read-only smoke probe

```bash
bun scripts/paas-smoke.mjs --help
export PAAS_SMOKE_CONNECTOR_CODE=<connector-code>
export PAAS_SMOKE_PROTECTED_ID=<internal-workload-id>
bun scripts/paas-smoke.mjs --base-url http://127.0.0.1:3000 --token-env ADMIN_BEARER_TOKEN --dry-run
```

The probe performs:

1. `GET /api/paas/connectors`
2. `POST /api/paas/connectors/:code/test` and `POST /api/paas/connectors/:code/sync`
3. `POST /api/paas/workloads/:id/actions` with `action=stop` against a `protected_self` workload that must return `409`

`--dry-run` prints the planned requests without contacting the API. Without `--dry-run`, the probe only sends read-only requests plus the guarded stop check that the server must reject.

## 6. Rollback

Disable the connector in `/board/paas`, remove the allowlist entry, and rotate the Coolify API token if any log or audit entry exposed it. No MoonWitness workload is stopped by this runbook.
