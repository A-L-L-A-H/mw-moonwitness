---
applyTo: 'docs/roadmap/**,ROADMAP.md'
---

# Roadmap & Task Governance Instructions

When modifying tasks, milestones, evidence, or `ROADMAP.md`:

1. **Schema & ID Integrity**:
   - Only `M<number>.<number>` (e.g. `M12.01`) and `K<number>-<number>` (e.g. `K0-001`) task IDs are permitted.
   - Tasks live sharded per milestone in `docs/roadmap/milestones/<ID>.json`; `docs/roadmap/tasks.json` is the lightweight v2 WorkGraph manifest (`schemaVersion: 2`, `schema_version: "2.0.0"`).
   - After any milestone shard edit, run `bun run roadmap:reindex` so `docs/roadmap/tasks.json` stays in sync (`summary`, `open_ids`, `ready_ids`).
   - AI agents should query tasks via `bun run roadmap:query -- --summary|--ready|--milestone <M>|--task <ID>` or `plan-taskos` (`plan_list`/`plan_next`) instead of reading every shard.
   - Every card heading in detail files must be `## <TASK-ID> — <Title>` with two subsections:
     - `### Langkah pelaksanaan`
     - `### Verifikasi dan syarat selesai`
2. **Evidence Honesty**:
   - Every task marked complete must have a corresponding `docs/roadmap/evidence/<TASK-ID>.md`.
   - Evidence must include real commands, exit codes, and the full Git SHA (`git rev-parse HEAD`).
   - Never claim hosted CI pass from local execution.
   - If a test was skipped (e.g. Postgres DB runner unavailable), state it explicitly with the reason.
3. **Validation Commands**:
   - Always run before committing:
     ```bash
     bun run roadmap:reindex -- --check
     bun run automation:check:roadmap
     bun run test:roadmap
     bunx prettier --check <changed-roadmap-files>
     ```
   - Checkbox `- [x]` in `ROADMAP.md` is updated only when acceptance is complete.
