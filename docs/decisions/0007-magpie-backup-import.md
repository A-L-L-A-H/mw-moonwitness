---
title: 'ADR 0007: Import a Magpie backup into the provider catalog; keys live in an encrypted vault'
description: 'Magpie holds provider slots a user already trusts. ADR 0005 forbade credentials in the database, so importing a Magpie backup needed a place for the keys that is not the database. This ADR settles where those keys go, what an import may carry, and what it deliberately leaves behind.'
audience: 'developer'
status: 'active'
owner: 'decisions'
lastVerified: '2026-12-06'
tags: ['decisions', '0007', 'magpie', 'backup', 'import', 'vault', 'credentials', 'routing']
generated: false
---

# ADR 0007: Import a Magpie backup into the provider catalog; keys live in an encrypted vault

- Status: accepted
- Date: 2026-12-06
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-06)
- Related ADR: extends [ADR 0005](0005-ai-provider-catalog-and-egress.md) and
  [ADR 0006](0006-own-ai-gateway.md); amends neither
- Related packages: `packages/ai-routing`, `packages/orm-ai-routing`, `apps/api/src/ai/provider-vault.ts`,
  `apps/api/src/ai/magpie-import.ts`, `apps/api/src/routes/magpie-import.routes.ts`
- Plan: [AI gateway product plan](../engineering/ai-gateway-product-plan.md)

## Context

MoonWitness already has a router: `packages/ai-routing` orders providers, breaks their circuits, and
holds a budget ledger. It does not yet have the two things a user with an existing Magpie setup
actually asks for:

1. **The same routing shape.** Magpie models a routing pool as _seats_ weighed by _strategies_, with
   a registry so a new routing name is a registration rather than another branch. MoonWitness's
   router had three hardcoded branches.
2. **A way to bring their own providers across.** Magpie keeps provider slots in its own config and
   writes a sealed backup of them. A user who has spent an afternoon curating that list should not
   have to retype it.

ADR 0005 settled that no column may hold a credential: the catalog stores a `secret_ref` naming an
environment variable. That rule is the reason this ADR exists. A Magpie backup carries provider keys
as **plaintext** inside the sealed bundle, so importing one runs straight into the rule.

Three further questions had to be answered before the work could start, and each has a defensible
wrong answer:

- **B1** — where do imported keys go?
- **B2** — what happens to the parts of a Magpie backup that MoonWitness has no counterpart for?
- **B3** — does a Magpie provider become one catalog row, or one row per model it serves?

## Decision

### B1 — imported keys go to an encrypted vault file, never to the database

A per-deployment vault file holds the keys, encrypted with AES-256-GCM under a key derived from
`MW_VAULT_KEY`. The catalog row stores the **path** to that file in `ai_providers.secret_vault_path`;
the key itself is read at runtime, when the routing configuration is built, and never enters the
database, a log, a response, or the process environment.

The alternatives were rejected for stated reasons:

- _Keep the key in an environment variable, as ADR 0005 does today._ This keeps the database clean
  and needs no new machinery, but it moves the key into the process environment of a service that
  runs many tenants, and it asks the operator to paste a key into a `.env` by hand for every import.
  The import would still be a manual step for every provider, which is the thing the owner asked to
  remove.
- _Add a credential table with the key encrypted at rest._ A key in the database is what ADR 0005
  forbids; encrypting it inside the same database only moves the blast radius from a table read to a
  database dump plus a key. It also makes the catalog's export path a secret-export path.
- _Drop the key and require the operator to re-enter it._ Honest and simple, but then the import
  only carries endpoints and model names, and the owner still has to type every key.

The vault file is a plain file the operator owns. Losing the file loses the keys; losing
`MW_VAULT_KEY` makes the file unreadable. Both are stated rather than hidden, and neither is
recoverable by MoonWitness — which is the point.

### B2 — sign-ins, usage, memory, agent files, and the library are not imported, and every omission is named

Magpie backups can carry subscription sign-ins (cookies), usage history, agent memory, agent files,
and the user's library of instructions, MCP servers, skills, and subagents. None of these cross
over:

- **Sign-ins** are cookies for a subscription account. ADR 0006 settled that MoonWitness routes to
  providers it has been given credentials for; replaying another product's session cookie is both
  outside that boundary and a subscription-account violation.
- **Usage history** belongs to the old installation. Importing it would imply MoonWitness served
  those calls, which it did not.
- **Memory and agent files** are another product's private working state, not provider configuration.
- **The library** is Magpie's own agent-authoring surface, which MoonWitness does not have.

Each omission is reported to the operator by name, per section, in the import result. An import that
silently dropped a third of the user's backup would be worse than one that refused it, and an import
that refused it outright would be worse than one that says exactly what it left behind.

### B3 — one Magpie provider becomes one catalog row; its models do not multiply the row

The catalog's `ai_providers` row is one upstream endpoint with one model. A Magpie provider may list
many models, and the catalog can hold several rows for the same host with different `model` values.

One row per provider, carrying the first model, was chosen: it keeps the import a faithful picture
of the backup, keeps the review queue short, and keeps the routing order the user already had. One
row per model would multiply a ten-provider backup into a fifty-row review queue, and the operator
would have to enable each row separately to reproduce what one Magpie provider already did.

The cost of this choice is real and stated: a Magpie provider that served several models through one
slot becomes several MoonWitness rows, and only the first model is carried across in this release.
The remaining models are visible in the backup and can be added as rows by hand. The alternative —
carrying every model — was rejected because it would have made the import produce a catalog the
operator could not review in one sitting.

### B4 — the ADR 0006 constraint stands; the stale exporter files are removed

ADR 0006 removed a provider exporter that read a local Magpie installation, because a file in a home
directory must not be able to change a running deployment. This ADR does not reinstate it.

The difference is that the import is **explicit and reviewed**: an operator uploads a specific file
to a specific endpoint, sees exactly what would be written, and every row lands disabled. The
exporter ADR 0006 removed was ambient — it ran and acted. The import is a deliberate act by a
superadmin.

The stale exporter files that ADR 0006 referred to are removed as part of this work, so the tree does
not contain two ways to import Magpie providers with different safety properties.

### Routing shape — `Seat` and `Strategy` as Magpie has them, in the shape MoonWitness needs

`packages/ai-routing` now carries a `Seat` type (a subset of Magpie's: key, weight, used, resting,
spent, tokens, cost per request, priority, ttft, tps) and a `Strategy` type (`order` plus the flags
that say what the strategy weighs). A registry maps a routing name to the strategy serving it, and
`applyStrategy` checks the order it gets back: an order that is not a permutation of the seats'
indexes, or a strategy that throws, leaves the pool in its listed order, so failing open.

Magpie's full allowance model — windows, pace, credits, lapsing, renewal — is **not** ported.
MoonWitness routes by priority, cost, and rotation; the rest of Magpie's seat fields are present in
the type but carry no behaviour yet. The three strategies MoonWitness already had keep their exact
behaviour, and the `RoutedResult` contract does not change.

## Consequences

- An operator can import a Magpie backup from the Board at `/board/ai-gateway`, or from the command
  line with `bun run ai:import-magpie-backup <file> --vault <path> [--apply]`. Both are dry runs by
  default.
- Provider keys are in an encrypted file the operator owns. `MW_VAULT_KEY` must be set, and the file
  must be readable by the API process, or the request goes out unauthenticated with a warning in the
  log.
- Every imported row is disabled. Enabling one is a separate, deliberate act.
- The import is idempotent: a provider code already in the catalog is reported as already present,
  not inserted again.
- Magpie routing groups are carried in the import result as plan data and reported as a warning.
  MoonWitness has no group entity yet, so a group does not become a routing rule.

## Risks

- **A wrong passphrase is indistinguishable from a damaged file.** Both are reported as "the
  passphrase did not open this backup". Magpie's own sync uses that difference, so we cannot tell
  them apart either without a second source of truth.
- **The vault is a single file.** It is per-deployment, not per-tenant, and it is not backed up by
  MoonWitness. An operator who loses it must re-enter the keys.
- **`MW_VAULT_KEY` in an environment is still a secret in an environment.** The vault improves on a
  plaintext column; it does not introduce a secrets manager.
- **The import maps only the OpenAI-compatible endpoint.** A Magpie provider that serves only
  Anthropic or Gemini is staged with a warning that the endpoint may need changing.

## Verification

- `packages/ai-routing/tests/magpie-backup.test.ts` — opens a real Magpie v0.1.5747 backup with a
  known passphrase, rejects a wrong passphrase, refuses an unknown format version, and reads the
  gzipped usage log.
- `packages/ai-routing/tests/strategies.test.ts` — the built-in strategies order as they did before,
  a throwing strategy fails open, and the registry stacks and unwinds registrations.
- `apps/api/tests/provider-vault.test.ts` — a key written to the vault is not readable as plaintext
  on disk, an earlier key survives a second write, and a wrong or missing master key fails closed.
- `apps/api/tests/magpie-import.test.ts` — a non-superadmin is refused, a wrong passphrase writes
  nothing, the fixture backup becomes one disabled row with its key in the vault, and a second
  import inserts nothing new.
