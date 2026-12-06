---
title: 'Planner Index'
description: 'Long-lived execution planners moved from repository root. Each planner tracks a specific workstream with cross-references to roadmap evidence and operational runbooks.'
audience: 'developer'
status: 'active'
owner: 'planning'
lastVerified: '2026-12-03'
tags: ['planning', 'index', 'execution', 'workstream']
generated: false
---

# Planner Index

Long-lived execution planners moved from repository root. Each planner tracks a specific workstream with cross-references to roadmap evidence and operational runbooks.

| Planner                                                                                    | Workstream                                                          | Cross-references                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`todo-ui.md`](todo-ui.md)                                                                 | UI visual transformation (Home, Board, workbench)                   | [design/reference-mockups/](../design/reference-mockups/README.md), [operations/whatsapp.md](../operations/whatsapp.md), [packages/ui/README.md](../../packages/ui/README.md)                                                                          |
| [`todo-wa.md`](todo-wa.md)                                                                 | WhatsApp/GoWA integration backlog                                   | [operations/whatsapp.md](../operations/whatsapp.md), [todo-ui.md](todo-ui.md)                                                                                                                                                                          |
| [`todo-minio-orm.md`](todo-minio-orm.md)                                                   | S3-compatible storage (Garage, RustFS) with ORM & attachments       | [operations/evidence/garage-live-acceptance-2026-10-24.md](../operations/evidence/garage-live-acceptance-2026-10-24.md), [operations/evidence/rustfs-compose-acceptance-2026-10-24.md](../operations/evidence/rustfs-compose-acceptance-2026-10-24.md) |
| [`claude-routines-from-github-automations.md`](claude-routines-from-github-automations.md) | Port GitHub Actions + VS Code automations to Claude scheduled tasks | [.github/automations/README.md](../../.github/automations/README.md), [.github/skills/automate/SKILL.md](../../.github/skills/automate/SKILL.md)                                                                                                       |

## Reading order

1. Start with the workstream matching your current task.
2. Follow cross-references to evidence files for acceptance criteria.
3. Update the planner when evidence is produced; keep IDs stable for traceability.

## Maintenance

- Planners are **not** a second source of truth — they track execution, not design rules.
- Design rules live in `@moonwitness/ui` (`packages/ui/TOKENS.md`, `packages/ui/README.md`).
- Operational runbooks live in `docs/operations/`.
- Roadmap status lives in `ROADMAP.md` and `docs/roadmap/tasks.json`.
