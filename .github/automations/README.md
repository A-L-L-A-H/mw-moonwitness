# VS Code Native Automations for MoonWitness

This directory contains native VS Code Agent Host automation blueprints (`*.automation.md`) designed for unattended background execution in the **Agent Sessions → Automations** panel.

## Available Blueprints

| Blueprint File                                                                             | Name                                      | Trigger / Schedule                       | Purpose                                                                                                                                     |
| ------------------------------------------------------------------------------------------ | ----------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [`autonomous-roadmap-worker.automation.md`](./autonomous-roadmap-worker.automation.md)     | **Universal Autonomous Task Worker**      | Hourly (`kind: hourly`)                  | Selects one unblocked task from the active plan, implements and verifies it, then follows the repository's commit, push, and release rules. |
| [`find-and-fix-bugs.automation.md`](./find-and-fix-bugs.automation.md)                     | **Universal Find & Fix Bugs**             | Hourly (`kind: hourly`)                  | Detects reproducible build, test, lint, or architecture failures and applies focused fixes.                                                 |
| [`repo-hygiene-drift-guard.automation.md`](./repo-hygiene-drift-guard.automation.md)       | **Universal Repo Hygiene & Drift Guard**  | Daily at 02:00 (`0 2 * * *`, local)      | Audits documented repository quality and integrity gates and reports or safely fixes bounded drift.                                         |
| [`milestone-release-watcher.automation.md`](./milestone-release-watcher.automation.md)     | **Universal Release Autopilot Watcher**   | Weekdays at 04:00 (`0 4 * * 1-5`, local) | Checks exact-source CI, release classification, and the repository's promotion policy before preparing a release.                           |
| [`commit-reminder.automation.md`](./commit-reminder.automation.md)                         | **Universal Commit & Push Checkpoint**    | Manual (`kind: manual`)                  | Reviews one coherent change batch, verifies it, and commits/pushes only its explicit file set.                                              |
| [`self-evolving-product-scout.automation.md`](./self-evolving-product-scout.automation.md) | **Self-Evolving Product Scout & Builder** | Hourly (`kind: hourly`)                  | Finds one small, documented product gap, matures the idea, and implements only when current documentation authorizes the scope.             |

---

## How to Import into VS Code Automations

### Method 1: Import Automation from VS Code UI (Recommended)

1. Open the **Agent Sessions** panel (left sidebar).
2. Click **Automations** tab.
3. On the **Create Manually** button, click the dropdown arrow `v` and select **Import Automation...** (or click the `...` menu in the panel header and select **Import Automation**).
4. Select one of the `.automation.md` files from `.github/automations/`.
5. In the configuration dialog, select the repository workspace that contains the imported blueprint, choose the execution mode and model appropriate for its permissions, then save it.
6. Review the prompt and schedule, then enable the automation.

### Method 2: Via Command Palette

1. Press `Ctrl + Shift + P` (or `F1`).
2. Type `Automations: Import Automation` or `Agent Sessions: Import Automation`.
3. Select the `.automation.md` file you wish to import.

### Method 3: Drag and Drop

- Drag any `*.automation.md` file from your VS Code file explorer directly into the **Automations** list view.

---

## Reviewing Existing Automations

Before enabling an imported blueprint, check for an older automation with the same purpose. Update or remove duplicate entries, and confirm their workspace, schedule, permissions, and prompt match the current repository instructions.
