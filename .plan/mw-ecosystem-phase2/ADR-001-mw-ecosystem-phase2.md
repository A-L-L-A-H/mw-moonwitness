# ADR-001 — Ecosystem split phase 2: publish, de-duplicate, deploy

## Status

accepted

## Context

The MoonWitness ecosystem has grown to 50+ repositories with significant code duplication across packages. The current monorepo structure has workspace protocol dependencies that prevent independent publishing and cause CI/CD complexity. Key issues:

1. **Duplicate packages**: Multiple repos contain identical or near-identical code (e.g., `@moonwitness/orm`, `@moonwitness/contracts`, `@moonwitness/client`).
2. **Workspace coupling**: All packages use `workspace:*` protocol, blocking independent npm publish and creating tight coupling.
3. **CI parity gap**: Split repositories lack uniform CI configuration, causing drift in build/test/lint gates.
4. **Orchestrator API vendored**: The `mw-orchestrator-api` is vendored inside `mw-moonwitness` instead of being a standalone deployable service with its own npm dependencies.

This plan addresses these by:

- Verifying all 21 packages in `mw-orm` are publish-ready
- Emitting a dependency-ordered publish manifest
- Creating CI parity across all split repos
- De-vendoring the orchestrator API onto npm packages and deploying it independently

## Decision

1. **npm packages are the single source of truth** for all shared code. No workspace protocol dependencies remain after phase 2.
2. **Publishing to npm requires explicit owner authorization** before any publish command runs. The ADR records this as a mandatory gate.
3. **Publish order follows the dependency graph** emitted by `scripts/publish-manifest.mjs --check`.
4. **CI parity is enforced** via `scripts/ci-parity.mjs` which generates per-repo GitHub Actions matrices from declared scripts.
5. **Orchestrator API becomes a standalone service** at `./mw-orchestrator-api` (or equivalent root path) consuming published npm packages.
6. **All split repositories protect `dev` branch** with required status checks matching the CI parity matrix.

## Consequences

### Positive

- Independent versioning and publishing of each package
- Consumers install only what they need via npm
- CI/CD pipelines are uniform and auditable
- Orchestrator API can scale independently

### Negative

- Requires coordinated publish sequence (enforced by manifest)
- Migration effort for existing workspace consumers
- More repositories to manage (mitigated by CI parity automation)

## Implementation Notes

- `scripts/publish-manifest.mjs` reads local `package.json` files and emits topological order
- `scripts/ci-parity.mjs` generates `.github/workflows/ci.yml` targets per repo
- `scripts/devendor-orchestrator.mjs` rewrites workspace imports to npm versions
- All tasks record evidence in `.plan/mw-ecosystem-phase2/evidence/` for auditability
- No `git add .` or `git add -A` — only explicit file staging per AGENTS.md

## Verification

The plan validates via `plan-taskos lint mw-ecosystem-phase2` with zero errors, conflicts, or cycles.
