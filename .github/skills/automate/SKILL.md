---
name: automate
description: 'Select the next ready MoonWitness task and hand it to the autonomous execution loop.'
disable-model-invocation: true
argument-hint: '[--task <ID>] [--inspect] [--json]'
---

# Automate

Use this command to start the global MoonWitness automation loop.

1. Confirm the current branch is `dev` and the working tree is clean.
2. Run `bun run automate:next` unless the user supplied a task ID; add `--inspect` only for planning while the tree is dirty.
3. Read the selected task's card, owner files, newest dated evidence, and dependencies.
4. Implement one atomic batch only. Never touch unrelated dirty files.
5. Verify locally with the task's focused verification ladder; record commands and exit codes in evidence.
6. Commit with a Conventional Commit including the task ID, push once to `dev`, and verify the exact pushed SHA.
7. Continue to the next ready task. At a milestone boundary run the release planner and promotion contract. Never tag or release from `dev`.

The runner is intentionally planning-only: no commit, push, tag, or release happens without explicit agent execution under this contract.
