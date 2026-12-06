---
applyTo: 'packages/orm*/**,apps/api/**'
---

# ORM Addons & API Backend Instructions

When working with Objection.js/Knex models, addon packages, or Fastify API routes:

1. **Programmatic Schema & Seeds (No SQL Migrations)**:
   - Schema definitions, table creation, and seed data are defined programmatically in addon manifests (`src/manifest.ts`) and model classes (`src/models.ts`).
   - Do not create standalone `.sql` migration files.
2. **Strict Multi-Tenant Isolation**:
   - Every tenant-scoped query must enforce `company_id` / `tenant_id`.
   - Never allow cross-tenant data leakage. Include negative authorization tests in test suites.
3. **No Sensitive Field Leakage**:
   - Model `formatJson` and route serializers must strip hashed passwords, tokens, secret keys, and internal state before returning data.
4. **Verification**:
   - Run focused package tests:
     ```bash
     bun --filter @moonwitness/<package-name> test
     ```
   - If PostgreSQL schemas or transactions are touched, run:
     ```bash
     bun run test:integration
     ```

5. **Addon-First & Dynamic Discovery**:
   - All new data models live in `@moonwitness/orm-<name>` addons. Never add models directly to `packages/orm` or `apps/api/src/models`.
   - Register addons via `apps/api/src/addon-registry.ts` dynamic discovery. Never hardcode addon lists in routes or startup code.
   - Use `bun run addon:new --name <name> [--kind addon|plugin]` to scaffold a compliant addon with root version, `exports: { ".": ... }`, manifest, models, seed, and tests.
   - `--kind plugin` generates a WASM-ready plugin template.

6. **Layer Direction & Thin Code**:
   - `types` → `orm` → `orm-base` → `orm-*` → `apps/*`. Block `board` → `api/orm-*` direct deps.
   - Routes/pages/components must stay ≤1500 LOC. Current baseline: `whatsapp-page.tsx` (4606), `group.ts` (1580), `generic.routes.ts` (1526), `list-view.tsx` (1486).
   - Run `bun run arch:check` after adding new packages or routes.

7. **Automation Verification**:
   - Pre-push: `bun run verify:preflight` (action pins + tags + workflow trust + verify:fast).
   - Workspace audit: `bun run audit:workspace`.
