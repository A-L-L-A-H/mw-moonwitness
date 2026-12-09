# ADR-001 — Skill Ecosystem Hardening — audit gap fixes, hidden infra, structural hygiene, prevention

## Status

accepted

## Context

The installed skill ecosystem spans nine roots (Antigravity builtin, Antigravity config,
ECC, Cloudflare, Firebase, Magpie plugin, `~/.agents`, `~/.claude`, Magpie library) with
~200 `SKILL.md` files. A static audit plus live verification found five classes of defect:

1. **Hidden sync** — a test path restored deleted nested `universal-swarm` copies into the
   live user home, silently undoing operator deletions.
2. **Documentation drift** — `coolify-ops` inverted the tool-naming rule and documented
   phantom tools; Firebase provisioning examples could open an interactive login wizard.
3. **Scanner false positives** — 45 `broken-local-ref` findings, most caused by URLs and
   `$CLAUDE_PLUGIN_ROOT/`-style placeholders being parsed as local paths.
4. **Structural duplication** — `plan-taskos` and `universal-swarm` existed in several
   roots with divergent content, causing prompt shadowing.
5. **Routing ambiguity** — overlapping skill descriptions (`plan-canvas`↔`ui-canvas`,
   `wrangler`↔`cf-cli`) gave the router no tie-breaker.

## Decision

Deliver a five-wave hardening programme (19 tasks) and keep the plan of record in
`.plan/skill-ecosystem-hardening/` under Plan-TaskOS, with per-task executable
verification commands and DAG-Merkle completion proofs.

Per-wave decisions:

- **W0** — trace the hidden sync and stop it at the source (T01); sweep secrets from
  config files and document exposures without printing token values (T02); register
  `observe.sh` in the ECC hook set using a Git Bash absolute path, because ECC's
  `findShellBinary()` cannot resolve bash on this host (T03).
- **W1** — regenerate `coolify-ops` docs from the 26 actually registered MCP tools (T04);
  port builtin `plugin` examples to PowerShell 5.1 (T05); fix scanner false positives so
  only real defects remain (T06); make every Firebase provisioning command
  `--non-interactive` with pre-provisioned auth (T07); align `antigravity_guide`
  frontmatter with its folder (T08).
- **W2** — add a PowerShell 5.1 preflight + required-env table to `turnstile-spin` (T09);
  give `plan-canvas`/`ui-canvas` and `wrangler`/`cf-cli` terminal discriminators plus
  reciprocal cross-references (T10, T11).
- **W3** — unify the three Windows `plan-taskos` roots behind the transparent
  `sync-skills.ps1` (T12, T13); retire `continuous-learning` v1 in favour of v2 after a
  cooldown (T14); add explicit negative triggers to Cloudflare and Firebase skills (T15).
- **W4** — install prevention: weekly audit run, a frontmatter/BOM lint gate, `jq`
  availability handling, and a living audit report (T16–T19).

### Retiring `continuous-learning` v1 (T14)

- Deprecation date: **2026-04-28** (upstream).
- Cooldown end: **2026-12-22**. Until then the file stays on disk as the documented
  rollback path.
- After the cooldown the folder may be deleted; no new catalog entry may reference v1.
- Active-catalog references were repointed to `continuous-learning-v2` in
  `config-gc/SKILL.md`.
- Deletion of the folder itself is a destructive change and requires explicit owner
  authorisation; it is not performed by this ADR.

## Consequences

- Positive: one documented source of truth per skill root, no silent restoration of
  deleted files, evidence-backed completion, and a repeatable audit cadence.
- Negative: the Windows roots depend on `sync-skills.ps1` being run after edits; the
  builtin-skill fixes (T05, T08) require an operator-run patch because the harness blocks
  agent writes under that path.
- Residual risk: until W3's sync script is used consistently, manual edits to one root can
  drift from the others.
