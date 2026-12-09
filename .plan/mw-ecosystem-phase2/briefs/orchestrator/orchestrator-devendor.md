# Orchestrator Devendor Brief

**Target Repository:** `z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api` (branch: dev)
**Pre-Change Commit SHA:** `6a888e526a6ba68ce14e7eb48d5cb0968a069c9b`

---

## Packages to Delete (26 packages in `packages/`)

- ai-routing
- auth
- client
- cloud-contract
- corpus
- eslint-config
- jobs
- knowledge
- local-ai
- logger
- orm
- orm-ai-gateway
- orm-ai-routing
- orm-ai-usage
- orm-base
- orm-integration
- orm-knowledge
- orm-notification
- orm-organization
- orm-paas
- orm-project
- orm-request
- orm-storage
- orm-workflow
- research
- types

---

## Workspace Dependencies to Rewrite (24 entries in `apps/api/package.json`)

| Package                             | Current     | Rewritten To |
| ----------------------------------- | ----------- | ------------ |
| @moonwitness/ai-routing             | workspace:* | 2.1.0-rc.2   |
| @moonwitness/auth                   | workspace:* | 2.1.0-rc.2   |
| @moonwitness/corpus                 | workspace:* | 2.1.0-rc.2   |
| @moonwitness/jobs                   | workspace:* | 2.1.0-rc.2   |
| @moonwitness/knowledge              | workspace:* | 2.1.0-rc.2   |
| @moonwitness/local-ai               | workspace:* | 2.1.0-rc.2   |
| @moonwitness/logger                 | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm                    | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-ai-gateway         | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-ai-routing         | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-ai-usage           | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-base               | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-integration        | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-knowledge          | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-notification       | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-organization       | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-paas               | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-project            | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-request            | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-storage            | workspace:* | 2.1.0-rc.2   |
| @moonwitness/orm-workflow           | workspace:* | 2.1.0-rc.2   |
| @moonwitness/research               | workspace:* | 2.1.0-rc.2   |
| @moonwitness/types                  | workspace:* | 2.1.0-rc.2   |
| @moonwitness/client (devDependency) | workspace:* | 2.1.0-rc.2   |

---

## Exact Ordered Procedure

The following steps MUST be executed in this exact order:

1. _*Rewrite workspace:* → npm versions_*  
   Run the devendor script to rewrite all `workspace:*` dependencies in `apps/api/package.json` to their npm versions (`2.1.0-rc.2`):

   ```bash
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
   bun scripts/devendor-orchestrator.mjs --target=z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
   ```

2. **Run `bun install`**  
   Install the rewritten npm dependencies in the target repository:

   ```bash
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
   bun install
   ```

3. **Run `bun run build`**  
   Build the project to verify the rewritten dependencies work correctly:

   ```bash
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
   bun run build
   ```

4. **Delete the vendored `packages/` directory**  
   Remove the now-unnecessary vendored packages:
   ```bash
   cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
   rm -rf packages
   ```

---

## Rollback Procedure

If any step fails, restore the vendored packages from git at the recorded pre-change commit SHA:

```bash
cd z:\RZ\repository\ecosystem\A-L-L-A-H\mw-orchestrator-api
git checkout 6a888e526a6ba68ce14e7eb48d5cb0968a069c9b -- packages/
git checkout 6a888e526a6ba68ce14e7eb48d5cb0968a069c9b -- apps/api/package.json
```

This restores both the `packages/` directory and the original `package.json` with `workspace:*` dependencies.
