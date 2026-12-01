# `@moonwitness/orm-ai-routing`

The provider catalog for the routed AI runtime. It defines where prompts are
allowed to go, without ever holding the credential that would let them go there.

This package owns one model (`ai.provider`), one view, and the schema needed to
install them. The routing itself lives in `@moonwitness/ai-routing`; the Fastify
integration lives in `apps/api`. See
[ADR 0005](../../docs/decisions/0005-ai-provider-catalog-and-egress.md) for the
decisions this schema encodes.

## The model

One table, `ai_providers`, holds every provider. A row with `company_id IS NULL`
is global; a row with a `company_id` overrides the global row of the same `code`
for that company only. `apps/api` merges the two sets in `mergeCatalogRows`, so
"which providers apply to this tenant" has exactly one answer.

## Why no column can hold a credential

Three choices make a leaked row harmless on its own:

- **`secret_ref`, not a secret.** The column stores an *environment variable
  name* matching `MW_AI_SECRET_*`. A pattern constraint enforces the shape, and a
  test asserts that no column name matches a credential-shaped pattern
  (`api_key`, `token`, `password`, `secret`).
- **Three scalar columns, not a URL.** `endpoint_host`, `endpoint_port`, and
  `endpoint_path` are recombined by `parseProviderEndpoint` into a `URL`. Storing
  a URL string would give userinfo, a query string, and a fragment somewhere to
  hide; three validated scalars leave no room.
- **`retention`, not a free-form flag.** The scheme is derived from `retention`
  (`loopback` → `http`, `third_party` → `https`), so a row cannot claim loopback
  retention while pointing at a public host. `parseProviderEndpoint` throws in
  that case rather than trusting the label.

## The uniqueness trap this package fixes

`unique: [['code', 'company']]` looks like it prevents duplicate global
providers. It does not: SQL treats `NULL` values as distinct, so two rows with
`company_id IS NULL` and the same `code` both satisfy a composite unique index.
The addon `setup` hook therefore adds a **partial** unique index:

```sql
CREATE UNIQUE INDEX IF NOT EXISTS mw_uq_ai_provider_global_code
  ON ai_providers (code) WHERE company_id IS NULL
```

Both SQLite and PostgreSQL support this form. The test
`refuses a second global row with the same code` fails without it — the defect was
found by the test, not by inspection.

## Exports

| Export | Purpose |
| ------ | ------- |
| `AiProvider` | the `ai.provider` model |
| `manifest` | addon `ai-routing` v0.1.0, depends on `base` |
| `views` | the management view |
| `parseProviderEndpoint` | row → validated `URL` + loopback flag |
| `providerConfigFromRow` / `providerRowToConfig` | row → `@moonwitness/ai-routing` `ProviderConfig` |
| `describeProviderEndpoint` | row → endpoint string, for display |
| `needsAllowlist` | whether any enabled row leaves this machine |
| `isCatalogLoopbackHost` | loopback predicate used by the above |

## Seeds

Both seeds are inert until an operator acts:

- `ai.provider_local_loopback` — a **disabled** row pointing at
  `127.0.0.1:11434`, so a fresh install has a working example to enable rather
  than an enabled provider nobody reviewed.
- `ai-routing.access_superadmin_ai_provider` — grants the **superadmin** role
  access to the model, matching the route layer's `MANAGE_ROLE`.

## Verification

`bun --filter @moonwitness/orm-ai-routing test` runs `tsc -p tsconfig.check.json`
then `vitest`, covering endpoint projection (default-port omission, IPv6
bracketing, loopback-claim rejection, out-of-range ports), the manifest shape
(single model, superadmin-only access, no credential column), and the global
uniqueness rule.
