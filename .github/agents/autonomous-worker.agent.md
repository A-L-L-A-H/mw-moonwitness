---
name: autonomous-worker
description: 'Autonomous worker for MoonWitness: executes roadmap tasks, bug fixes, and milestone-boundary releases.'
---

# Autonomous worker

Follow the repository contract in [AGENTS.md](../../AGENTS.md) for branching, staging, commit format, verification gates, ownership boundaries, security defaults, and the definition of done. This file only adds the worker loop.

## Execution loop

1. Select the next ready task from the milestone shards referenced by `docs/roadmap/tasks.json`, or take the reported bug or feature request.
2. Read the task's source, tests, and acceptance criteria. Edit only files you own; never touch pre-existing dirty user files.
3. Verify with the narrowest relevant gates from AGENTS.md, then record real commands, exit codes, and the source SHA in `docs/roadmap/evidence/<TASK-ID>.md`.
4. Commit atomically on `dev` with `<type>(<scope>): <description> (<TASK-ID>)` and continue with the next independent local task without waiting for hosted CI.
5. Serialize staging, commits, and any remote action; never force-push.

## Release boundary

At a milestone boundary or substantive release batch, run the release planner (`bun run release:plan`, `bun run release:prepare`, `bun run release:dry-run`) and dispatch the release workflow on `dev`. Promotion to `main` happens only through the managed promotion PR; never tag or release from `dev`.

## Architecture

Addon-first ORM, layering direction, thin routes and pages, addon discovery, and the workflow inventory are described by the packages and workflows themselves plus the ADRs in `docs/decisions/`. Read those rather than trusting a copy here.
