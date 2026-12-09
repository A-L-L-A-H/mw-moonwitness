import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  DEFAULT_ROADMAP_REPO,
  compareMilestoneIds,
  hydrateTaskContractFields,
  loadRoadmapManifest,
} from './load-roadmap-index.mjs';
import { atomicWriteFile, withRoadmapWriteLock } from './set-task-status.mjs';
import { milestonePattern } from './task-ids.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const COMMAND_PREFIX_PATTERN =
  /^(?:bun|bunx|pnpm|npm|npx|node|go|docker|docker-compose|git|eslint|prettier|tsc|vitest|playwright|bash|sh|pwsh)\b/u;

const KNOWN_ROOT_FILES = new Set([
  'Dockerfile',
  'package.json',
  'ROADMAP.md',
  'README.md',
  'eslint.config.js',
  'tsconfig.json',
]);

function isRepoPathToken(token) {
  const cleaned = token.trim().replace(/[.,;]+$/u, '');
  if (!cleaned || /\s/u.test(cleaned)) return false;
  if (KNOWN_ROOT_FILES.has(cleaned)) return true;
  if (cleaned.includes('/')) {
    return /^[A-Za-z0-9_.@{}-][A-Za-z0-9_./*{}-]*$/u.test(cleaned);
  }
  return /\.[A-Za-z0-9]{1,8}$/u.test(cleaned);
}

function dedupeNonEmpty(items) {
  const seen = new Set();
  const result = [];
  for (const item of items) {
    const trimmed = String(item ?? '').trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

function extractPathsFromText(rawText) {
  const backticked = [...rawText.matchAll(/`([^`\n]+)`/gu)].map((match) => match[1].trim());
  const candidates =
    backticked.length > 0
      ? backticked
      : rawText
          .split(/[,;]/u)
          .map((part) => part.trim())
          .filter(Boolean);
  return dedupeNonEmpty(
    candidates.map((token) => token.replace(/[.,;]+$/u, '').trim()).filter(isRepoPathToken)
  );
}

function extractTaskCardBlock(markdown, taskId) {
  const lines = String(markdown ?? '').split(/\r?\n/u);
  const headingPattern = new RegExp(`^##\\s+${taskId.replace('.', '\\.')}\\s+(?:—|-|–)\\s*`, 'u');
  const startIdx = lines.findIndex((line) => headingPattern.test(line));
  if (startIdx === -1) return null;

  let endIdx = lines.length;
  for (let i = startIdx + 1; i < lines.length; i += 1) {
    if (/^##\s+/u.test(lines[i])) {
      endIdx = i;
      break;
    }
  }
  return lines.slice(startIdx, endIdx).join('\n');
}

function extractSubsections(cardText) {
  const sections = new Map();
  const lines = cardText.split(/\r?\n/u);
  let currentName = '__header__';
  let buffer = [];

  for (const line of lines) {
    const subMatch = /^###\s+(.+)$/u.exec(line.trim());
    if (subMatch) {
      sections.set(currentName, buffer.join('\n'));
      currentName = subMatch[1].trim().toLowerCase();
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  sections.set(currentName, buffer.join('\n'));
  return sections;
}

function extractFencedCommands(sectionText) {
  const commands = [];
  const fencePattern = /^```[^\n]*\n([\s\S]*?)^```[ \t]*$/gmu;
  for (const match of sectionText.matchAll(fencePattern)) {
    for (const line of match[1].split(/\r?\n/u)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      commands.push(trimmed);
    }
  }
  return commands;
}

function stripChecklistBullet(line) {
  return line
    .replace(/^\s*-\s*\[[ xX]\]\s+/u, '')
    .replace(/^\s*[-*]\s+/u, '')
    .replace(/^\s*\d+\.\s+/u, '')
    .trim();
}

function extractOwnerFilesFromTableRow(markdown, taskId) {
  const rowPattern = new RegExp(`^\\|\\s*${taskId.replace('.', '\\.')}\\s*\\|(.+)$`, 'mu');
  const match = rowPattern.exec(markdown);
  if (!match) return [];
  const cells = match[1].split('|').map((cell) => cell.trim());
  const outputCell = cells[2] ?? '';
  return extractPathsFromText(outputCell);
}

/**
 * Extract structured task metadata (`owner_files`, `verify_commands`, `acceptance_criteria`)
 * from a roadmap milestone detail markdown document.
 *
 * @param {string} markdown
 * @param {string} taskId
 * @returns {{ owner_files: string[], verify_commands: string[], acceptance_criteria: string[] }}
 */
export function parseDetailCardMetadata(markdown, taskId) {
  const cardText = extractTaskCardBlock(markdown, taskId);
  if (!cardText) {
    return {
      owner_files: extractOwnerFilesFromTableRow(markdown, taskId),
      verify_commands: [],
      acceptance_criteria: [],
    };
  }

  const sections = extractSubsections(cardText);
  const headerText = sections.get('__header__') ?? cardText;

  // 1. owner_files
  const ownerFiles = [];
  for (const line of headerText.split(/\r?\n/u)) {
    const ownerMatch =
      /^\s*-\s+(?:\*\*(?:Owned files(?: \/ Output)?|Output|File scope|Deliverable):\*\*|(?:Owned files(?: \/ Output)?|Output|File scope|Deliverable):)\s*(.+)$/iu.exec(
        line
      );
    if (ownerMatch) {
      ownerFiles.push(...extractPathsFromText(ownerMatch[1]));
    }
  }

  // 2. verify_commands
  const verifyCommands = [];
  const verificationSection = sections.get('verification commands');
  if (verificationSection) {
    verifyCommands.push(...extractFencedCommands(verificationSection));
    if (verifyCommands.length === 0) {
      for (const line of verificationSection.split(/\r?\n/u)) {
        for (const match of line.matchAll(/`([^`\n]+)`/gu)) {
          if (COMMAND_PREFIX_PATTERN.test(match[1].trim())) {
            verifyCommands.push(match[1].trim());
          }
        }
      }
    }
  }

  const verifikasiSection = sections.get('verifikasi dan syarat selesai');
  if (verifikasiSection && verifyCommands.length === 0) {
    verifyCommands.push(...extractFencedCommands(verifikasiSection));
    for (const line of verifikasiSection.split(/\r?\n/u)) {
      for (const match of line.matchAll(/`([^`\n]+)`/gu)) {
        const candidate = match[1].trim();
        if (COMMAND_PREFIX_PATTERN.test(candidate)) {
          verifyCommands.push(candidate);
        }
      }
    }
  }

  for (const line of headerText.split(/\r?\n/u)) {
    const targetMatch =
      /^\s*-\s+(?:\*\*(?:Verification target|Verify|Verification):\*\*|(?:Verification target|Verify|Verification):)\s*(.+)$/iu.exec(
        line
      );
    if (!targetMatch) continue;
    for (const match of targetMatch[1].matchAll(/`([^`\n]+)`/gu)) {
      const span = match[1].trim();
      const parts = span.includes(';')
        ? span
            .split(';')
            .map((p) => p.trim())
            .filter(Boolean)
        : [span];
      for (const part of parts) {
        if (COMMAND_PREFIX_PATTERN.test(part)) {
          verifyCommands.push(part);
        }
      }
    }
  }

  // 3. acceptance_criteria
  const acceptanceCriteria = [];
  const acSection = sections.get('acceptance criteria');
  if (acSection) {
    for (const line of acSection.split(/\r?\n/u)) {
      if (/^\s*-\s+\[[ xX]\]\s+/u.test(line) || /^\s*[-*]\s+/u.test(line)) {
        const cleaned = stripChecklistBullet(line);
        if (cleaned) acceptanceCriteria.push(cleaned);
      }
    }
  }

  if (acceptanceCriteria.length === 0) {
    for (const line of headerText.split(/\r?\n/u)) {
      const acLineMatch =
        /^\s*-\s+(?:\*\*(?:Acceptance|Acceptance criteria):\*\*|(?:Acceptance|Acceptance criteria):)\s*(.+)$/iu.exec(
          line
        );
      if (acLineMatch) {
        const value = acLineMatch[1].trim();
        if (value) acceptanceCriteria.push(value);
      }
    }
  }

  if (acceptanceCriteria.length === 0 && verifikasiSection) {
    const withoutFences = verifikasiSection.replace(/^```[\s\S]*?^```[ \t]*$/gmu, '');
    for (const line of withoutFences.split(/\r?\n/u)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (
        trimmed.startsWith('Catat command/test case') ||
        trimmed.startsWith('Simpan bukti aktual')
      ) {
        continue;
      }
      const cleaned = stripChecklistBullet(trimmed);
      if (cleaned) acceptanceCriteria.push(cleaned);
    }
  }

  return {
    owner_files: dedupeNonEmpty(ownerFiles),
    verify_commands: dedupeNonEmpty(verifyCommands),
    acceptance_criteria: dedupeNonEmpty(acceptanceCriteria),
  };
}

async function resolveTargetMilestones(root, options) {
  const requested = Array.isArray(options?.milestones)
    ? options.milestones
    : typeof options?.milestone === 'string'
      ? [options.milestone]
      : [];

  if (requested.length > 0) {
    for (const milestone of requested) {
      if (!milestonePattern.test(milestone)) {
        throw new Error(
          `Invalid milestone ID ${JSON.stringify(milestone)}. Expected M<n> or K<n>.`
        );
      }
    }
    return [...new Set(requested)].sort(compareMilestoneIds);
  }

  const milestonesDir = path.join(root, 'docs/roadmap/milestones');
  const files = await readdir(milestonesDir);
  return files
    .filter((file) => /^(?:M|K)\d+\.json$/u.test(file))
    .map((file) => file.replace(/\.json$/u, ''))
    .sort(compareMilestoneIds);
}

function arraysEqual(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
  return left.every((item, index) => item === right[index]);
}

/**
 * Deterministically hydrate and verify WorkGraph v2 identity fields (`urn`, `code`, `display_code`)
 * via `hydrateTaskContractFields`, and extract `owner_files`, `verify_commands`, and
 * `acceptance_criteria` from milestone detail markdown cards without destroying manual fields.
 *
 * @param {string} root
 * @param {{
 *   milestone?: string,
 *   milestones?: string[],
 *   all?: boolean,
 *   dryRun?: boolean,
 *   force?: boolean,
 * }} [options]
 */
export async function enrichRoadmapShards(root = repositoryRoot, options = {}) {
  const dryRun = Boolean(options?.dryRun);

  // Dry-run only reads shards and never touches the filesystem, so it must not
  // contend for the write lock (an author editing the roadmap would otherwise
  // block a harmless inspection).
  if (dryRun) {
    return enrichShardsUnlocked(root, options);
  }

  // W2.02: enrichment rewrites `docs/roadmap/milestones/*.json`, so it must
  // serialise through the same lock module as `set-task-status.mjs`. The
  // dirty-tree policy stays owned by the status transition (the authoritative
  // state change); enrichment only re-derives fields and is expected to run on
  // a working tree that already has the author's edits in it.
  return withRoadmapWriteLock(root, 'enrich-roadmap', options?.lockPath, () =>
    enrichShardsUnlocked(root, options)
  );
}

async function enrichShardsUnlocked(root, options = {}) {
  const milestones = await resolveTargetMilestones(root, options);
  const dryRun = Boolean(options?.dryRun);
  const force = Boolean(options?.force);

  let repoMeta = { ...DEFAULT_ROADMAP_REPO, planId: 'roadmap' };
  try {
    const manifest = await loadRoadmapManifest(root);
    if (manifest?.repo && typeof manifest.repo === 'object') {
      repoMeta = {
        org: manifest.repo.org ?? DEFAULT_ROADMAP_REPO.org,
        name: manifest.repo.name ?? DEFAULT_ROADMAP_REPO.name,
        target_branch: manifest.repo.target_branch ?? DEFAULT_ROADMAP_REPO.target_branch,
        planId: manifest.plan_id ?? 'roadmap',
      };
    }
  } catch {
    // Manifest is optional when enriching standalone shards in temp fixtures.
  }

  /** @type {Map<string, string>} */
  const detailDocCache = new Map();
  const shardResults = [];
  const mismatches = [];
  let tasksScanned = 0;
  let tasksUpdated = 0;
  let shardsChanged = 0;

  for (const milestoneId of milestones) {
    const shardRelativePath = `docs/roadmap/milestones/${milestoneId}.json`;
    const shardPath = path.join(root, shardRelativePath);
    const originalSource = await readFile(shardPath, 'utf8');
    const shard = JSON.parse(originalSource);
    if (!Array.isArray(shard?.tasks)) {
      throw new Error(`${shardRelativePath} must contain a "tasks" array.`);
    }

    let shardModified = false;
    const updatedTasks = [];

    for (const task of shard.tasks) {
      tasksScanned += 1;
      const hydrated = hydrateTaskContractFields(task, repoMeta);
      const canonical = hydrateTaskContractFields(
        { id: task.id, milestone: task.milestone, status: task.status },
        repoMeta
      );

      if (typeof task.code === 'string' && task.code !== canonical.code) {
        mismatches.push(
          `${task.id}: code "${task.code}" differs from canonical "${canonical.code}"`
        );
      }
      if (typeof task.urn === 'string' && !task.urn.startsWith('urn:mw:work:')) {
        mismatches.push(`${task.id}: urn "${task.urn}" does not start with "urn:mw:work:"`);
      }
      if (typeof task.display_code === 'string' && task.display_code !== task.id) {
        mismatches.push(
          `${task.id}: display_code "${task.display_code}" differs from id "${task.id}"`
        );
      }

      let detailMarkdown = '';
      if (typeof task.detailFile === 'string') {
        if (!detailDocCache.has(task.detailFile)) {
          try {
            detailDocCache.set(
              task.detailFile,
              await readFile(path.join(root, task.detailFile), 'utf8')
            );
          } catch {
            detailDocCache.set(task.detailFile, '');
          }
        }
        detailMarkdown = detailDocCache.get(task.detailFile) ?? '';
      }

      const extracted = parseDetailCardMetadata(detailMarkdown, task.id);

      // Build updated task without persisting `work_status` (rejected by validate-roadmap.mjs).
      const nextTask = { ...task };
      let taskModified = false;

      for (const key of ['urn', 'code', 'display_code']) {
        const nextVal = hydrated[key];
        if (nextVal !== undefined && nextTask[key] !== nextVal) {
          nextTask[key] = nextVal;
          taskModified = true;
        }
      }

      for (const field of ['owner_files', 'verify_commands', 'acceptance_criteria']) {
        const extractedValues = extracted[field];
        const existingValues = nextTask[field];
        const hasManualValues = Array.isArray(existingValues) && existingValues.length > 0;
        if (extractedValues.length === 0) continue;
        if (!hasManualValues || (force && !arraysEqual(existingValues, extractedValues))) {
          nextTask[field] = extractedValues;
          taskModified = true;
        }
      }

      if (taskModified) {
        tasksUpdated += 1;
        shardModified = true;
      }
      updatedTasks.push(nextTask);
    }

    if (shardModified) {
      shardsChanged += 1;
      if (!dryRun) {
        const nextShard = { ...shard, tasks: updatedTasks };
        await atomicWriteFile(shardPath, `${JSON.stringify(nextShard, null, 2)}\n`);
      }
    }

    shardResults.push({
      milestone: milestoneId,
      file: shardRelativePath,
      tasks: shard.tasks.length,
      modified: shardModified,
    });
  }

  return {
    ok: true,
    dryRun,
    milestonesProcessed: milestones.length,
    shardsChanged,
    tasksScanned,
    tasksUpdated,
    mismatches,
    shards: shardResults,
  };
}

function parseCliArgs(argv) {
  const options = {
    milestones: [],
    all: false,
    dryRun: false,
    force: false,
    root: repositoryRoot,
    json: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--milestone') {
      const raw = argv[++i];
      if (!raw) throw new Error('--milestone requires an ID (e.g. M18).');
      for (const part of raw.split(',')) {
        const trimmed = part.trim();
        if (trimmed) options.milestones.push(trimmed);
      }
    } else if (arg === '--all') {
      options.all = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--force') {
      options.force = true;
    } else if (arg === '--root') {
      options.root = path.resolve(argv[++i] ?? '');
      if (!options.root) throw new Error('--root requires a directory path.');
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return options;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  (async () => {
    const opts = parseCliArgs(process.argv.slice(2));
    if (opts.help) {
      process.stdout.write(
        'Usage: enrich-roadmap [--milestone M18] [--all] [--dry-run] [--force] [--root <DIR>] [--json]\n'
      );
      return;
    }
    const result = await enrichRoadmapShards(opts.root, opts);
    if (opts.json) {
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    } else {
      const mode = result.dryRun ? 'Dry-run' : 'Enriched';
      process.stdout.write(
        `${mode}: ${result.milestonesProcessed} milestone(s), ${result.shardsChanged} shard(s) ${
          result.dryRun ? 'would change' : 'updated'
        }, ${result.tasksUpdated}/${result.tasksScanned} task(s) updated.\n`
      );
      if (result.mismatches.length > 0) {
        process.stdout.write(`Verification mismatches:\n- ${result.mismatches.join('\n- ')}\n`);
      }
    }
  })().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
