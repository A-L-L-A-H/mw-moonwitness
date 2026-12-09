# Orchestrator Devendor Brief

**Target repository:** `z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api` (branch `dev`)
**Pre-change commit SHA:** `6a888e526a6ba68ce14e7eb48d5cb0968a069c9b`
**Plan:** `mw-ecosystem-phase2` / W5_02

## Scope

De-vendor the 26 directories under `mw-orchestrator-api/packages/` and make
`apps/api` consume the published npm releases instead. `apps/api` declares
**24** consumed `@moonwitness/*` packages: 21 published from `mw-orm`
(`ai-routing`, `auth`, `jobs`, `knowledge`, `orm`, `orm-ai-gateway`,
`orm-ai-routing`, `orm-ai-usage`, `orm-base`, `orm-corpus`, `orm-integration`,
`orm-knowledge`, `orm-notification`, `orm-organization`, `orm-paas`,
`orm-project`, `orm-request`, `orm-storage`, `orm-workflow`, `research`,
`types`) plus `@moonwitness/local-ai`, `@moonwitness/logger` and
`@moonwitness/client` (devDependency).

npm packages are the source of truth per
`.plan/mw-ecosystem-phase2/ADR-001-mw-ecosystem-phase2.md`. The owner
authorized publishing; the token is the npm auth entry in `C:\Users\bjo16\.npmrc`
(`NPM_TOKEN` is not exported in this shell and the `npm` CLI is broken here, so
publishing used `bun publish --tag next` per package).

## Corpus rename

`@moonwitness/corpus` is already claimed on npm by the separate `mw-corpus`
repository, so the vendored corpus package was renamed to
`@moonwitness/orm-corpus` across manifests, sources (`apps/api/src/routes/*`,
`apps/api/src/commands/seed-knowledge-e2e.ts`) and the ordered build/test
scripts. It is published from `mw-orm/packages/corpus`.

## Published versions

| Packages                                                                        | Version      |
| ------------------------------------------------------------------------------- | ------------ |
| `@moonwitness/knowledge`, `@moonwitness/research`, `@moonwitness/orm-knowledge` | `2.1.0-rc.5` |
| remaining 21 consumed packages                                                  | `2.1.0-rc.2` |

`2.1.0-rc.3` and `2.1.0-rc.4` of `@moonwitness/knowledge` are permanently
unusable: each attempt left the version staged-but-unpublished
(`409 Cannot publish over previously staged version`). Do not retry them.

### Why rc.5 (the asset fix)

`research@2.1.0-rc.2` and `orm-knowledge@2.1.0-rc.2` were uninstallable in
practice: their emitted `dist` imported schemas from _outside_ the package
(`'../../../ontology/core/assertion.schema.json'`,
`'../../../research/profiles/quran-primary-v1.json'`), which resolves to the
nonexistent `node_modules/ontology/...`. Result: 30 test files failed at import
time with `Cannot find module ... node_modules/ontology/core/assertion.schema.json`.

Fix, in `mw-orm`:

- `git mv` of `ontology/{core,domains,mappings,versions}` →
  `packages/knowledge/ontology/…` and `research/profiles/quran-primary-v1.json`
  → `packages/knowledge/ontology/profiles/quran-primary-v1.json`.
- `packages/knowledge/package.json`: `files` gains `ontology`, `exports` gains
  `"./*": "./*"` so `@moonwitness/knowledge/ontology/...` resolves from npm.
- The 10 sources that read those assets now import the bare specifier
  `@moonwitness/knowledge/ontology/...` (`packages/research/src/{assertion,
concept-profile,identity-reconciliation,persona-canon,relation,review,
semantics,asma}.ts`, `packages/orm-knowledge/src/{story-episode-store,
story-version-store}.ts`), with matching test-path updates.
- `bun pm pack` for knowledge ships 61 files / 40.22 KB including
  `package/ontology/core/assertion.schema.json`, confirming the assets travel.

A separate `@moonwitness/ontology` package was attempted and abandoned:
`mw-orm/scripts/build.mjs` enumerates only `packages/*/package.json`, so a
root-level workspace package cannot build.

## Exact ordered procedure (as executed)

1. **Publish** the asset fix from `mw-orm`, dependency order first
   (`knowledge`, then `research`, `orm-knowledge`):

   ```powershell
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orm\packages\knowledge
   bun publish --tag next
   ```

   `bun publish` rewrites `workspace:*` to the workspace package's exact
   version, so `research`/`orm-knowledge` must be published _after_
   `knowledge` at the same version.

2. **Rewrite** — replace every `workspace:*` dependency in
   `apps/api/package.json` with the npm versions above, and narrow the root
   `workspaces` array to `["apps/*"]`:

   ```powershell
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
   bun scripts/devendor-orchestrator.mjs --target=z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
   ```

3. **Install** — must run after the registry serves the new versions
   (propagation lags minutes; `Invoke-RestMethod https://registry.npmjs.org/@moonwitness%2F<name>`
   confirms `2.1.0-rc.5` before installing):

   ```powershell
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
   bun install
   ```

4. **Build and test** against the published packages:

   ```powershell
   bun run build
   bun run test:unit:ci
   ```

5. **Delete** the now-redundant vendored tree, and relocate the one test
   fixture it held:

   ```powershell
   Remove-Item -Recurse -Force packages
   ```

   `packages/ai-routing/tests/fixtures/test.magpie-backup` is restored
   byte-exact (blob `e149c3c997589de0dc7542c7389baf0de9519c7b`) to
   `apps/api/tests/fixtures/test.magpie-backup`
   (`cmd /c "git show 6a888e5:packages/ai-routing/tests/fixtures/test.magpie-backup" > ...`),
   and `apps/api/tests/magpie-import.test.ts` points at `./fixtures/...`.

## Rollback

```powershell
cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
git checkout 6a888e526a6ba68ce14e7eb48d5cb0968a069c9b -- packages/
git checkout 6a888e526a6ba68ce14e7eb48d5cb0968a069c9b -- apps/api/package.json package.json apps/api/tests/magpie-import.test.ts
```

npm versions are additive and cannot be unpublished, so rollback is a
repository-only operation.
