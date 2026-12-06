# GitHub Copilot instructions for MoonWitness

The repository-wide agent contract lives in [AGENTS.md](../AGENTS.md). Read it first; it defines branching, staging, ownership boundaries, security defaults, and the definition of done. Do not duplicate those rules here.

## Environment

- Runtime and package manager: Bun (see `package.json` `packageManager`). Use `bun`, never `npm`, `pnpm`, or `yarn`.
- Backend API: Fastify + TypeScript under `apps/api/`.
- Data layer: Objection.js / Knex under `packages/orm*`, with PostgreSQL. Schema and seeds are programmatic; no raw migration files.
- Frontend: Next.js App Router under `apps/board/`.
- Contracts and cloud agent: `contracts/` (Protobuf) and `services/cloud-agent/` (Go). Credentials use `SecretRef` / `CertificateRef` envelopes.

## Verification

Run focused checks for the surfaces you change; the mandatory gate list and command semantics are in [AGENTS.md](../AGENTS.md). Treat untrusted input as `unknown` and narrow it with schemas or type guards; `@typescript-eslint/no-explicit-any` is an error.

## Architecture

Package ownership, ORM boundaries, public-export rules, and the Board projection rule are defined in [AGENTS.md](../AGENTS.md) and the linked ADRs under `docs/decisions/`. Keep routes and pages thin, and follow the existing layering direction rather than introducing new cross-layer dependencies.
