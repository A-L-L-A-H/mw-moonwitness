import { execFile } from 'node:child_process';
import { access, mkdir, open, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import {
  getManifestShardEntries,
  isTaskDoneStatus,
  loadRoadmapIndex,
  loadRoadmapManifest,
} from './load-roadmap-index.mjs';
import { buildRoadmapManifest } from './reindex-roadmap.mjs';
import { parseTaskId, taskIdPattern } from './task-ids.mjs';
import { findDuplicateJsonObjectKeys, validateRoadmapIndex } from './validate-roadmap.mjs';

const execFileAsync = promisify(execFile);
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const WORK_STATUSES = Object.freeze([
  'backlog',
  'todo',
  'in_progress',
  'review',
  'blocked',
  'done',
  'skipped',
  'cancelled',
]);

export const ALLOWED_ROADMAP_STATUSES = new Set([...WORK_STATUSES, 'complete']);

/**
 * Write UTF-8 content atomically using a sibling temp file + rename.
 *
 * @param {string} targetPath
 * @param {string} content
 */
export async function atomicWriteFile(targetPath, content) {
  const dir = path.dirname(targetPath);
  await mkdir(dir, { recursive: true });
  const tempPath = path.join(
    dir,
    `.${path.basename(targetPath)}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
  try {
    await writeFile(tempPath, content, 'utf8');
    await rename(tempPath, targetPath);
  } catch (error) {
    await unlink(tempPath).catch(() => {});
    throw error;
  }
}

/**
 * Resolve the lock file path for a repository root.
 * Uses `.git/roadmap-write.lock` when `.git` is a directory, otherwise `docs/roadmap/.write.lock`.
 *
 * @param {string} root
 * @returns {Promise<string>}
 */
export async function resolveRoadmapLockPath(root) {
  const gitPath = path.join(root, '.git');
  try {
    const gitStat = await stat(gitPath);
    if (gitStat.isDirectory()) {
      return path.join(gitPath, 'roadmap-write.lock');
    }
  } catch {
    // Fall back to docs/roadmap/.write.lock when .git is absent or a worktree pointer file.
  }
  return path.join(root, 'docs/roadmap/.write.lock');
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function isRegularFile(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

function isSafeEvidencePath(value) {
  if (typeof value !== 'string' || value.includes('\\') || path.posix.isAbsolute(value)) {
    return false;
  }
  const normalized = path.posix.normalize(value);
  return (
    normalized === value &&
    value.startsWith('docs/roadmap/evidence/') &&
    value.endsWith('.md') &&
    !value.split('/').includes('..')
  );
}

/**
 * Acquire an exclusive roadmap write lock and guarantee cleanup in `finally`.
 *
 * Exported so that every roadmap mutator (status transitions, shard enrichment,
 * evidence promotion) serialises through the same lock. That is what makes
 * `set-task-status.mjs` the single Git writer: no script may mutate
 * `docs/roadmap/**` or `ROADMAP.md` while another holds the lock.
 *
 * @template T
 * @param {string} root
 * @param {string} taskId
 * @param {string | undefined} customLockPath
 * @param {() => Promise<T>} fn
 * @returns {Promise<T>}
 */
export async function withRoadmapWriteLock(root, taskId, customLockPath, fn) {
  const lockPath = customLockPath ?? (await resolveRoadmapLockPath(root));
  const alternateLocks = [
    path.join(root, '.git/roadmap-write.lock'),
    path.join(root, 'docs/roadmap/.write.lock'),
  ].filter((candidate) => path.resolve(candidate) !== path.resolve(lockPath));

  for (const alternate of alternateLocks) {
    if (await fileExists(alternate)) {
      throw new Error(`Roadmap write lock is already held at ${alternate}`);
    }
  }

  await mkdir(path.dirname(lockPath), { recursive: true });
  let handle;
  let acquired = false;
  try {
    try {
      handle = await open(lockPath, 'wx');
      acquired = true;
      await handle.writeFile(
        JSON.stringify({
          pid: process.pid,
          taskId,
          acquiredAt: new Date().toISOString(),
        }),
        'utf8'
      );
    } catch (error) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 'EEXIST') {
        throw new Error(`Roadmap write lock is already held at ${lockPath}`, { cause: error });
      }
      throw error;
    } finally {
      if (handle) {
        await handle.close().catch(() => {});
      }
    }
    return await fn();
  } finally {
    if (acquired) {
      await unlink(lockPath).catch(() => {});
    }
  }
}

/**
 * Guard against uncommitted changes unless `allowDirty` is enabled.
 *
 * @param {string} root
 * @param {boolean} allowDirty
 */
async function assertCleanWorkingTree(root, allowDirty) {
  if (allowDirty) return;
  let stdout;
  try {
    const result = await execFileAsync('git', ['status', '--porcelain'], { cwd: root });
    stdout = result.stdout ?? '';
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Cannot verify clean git working tree (${message}). Commit/stash or pass --allow-dirty.`,
      { cause: error }
    );
  }
  const trimmed = stdout.trim();
  if (trimmed.length > 0) {
    throw new Error(
      `Git working tree is dirty; refusing roadmap mutation. Commit/stash changes or pass --allow-dirty.\n${trimmed}`
    );
  }
}

/**
 * Validate and normalize an input status strictly. Refuses `"completed"` and unknown statuses.
 *
 * @param {string} rawStatus
 * @returns {string}
 */
export function assertValidRoadmapStatus(rawStatus) {
  if (typeof rawStatus !== 'string' || rawStatus.trim().length === 0) {
    throw new Error(
      `Roadmap task status is required. Allowed values: ${[...ALLOWED_ROADMAP_STATUSES].join(', ')}.`
    );
  }
  const candidate = rawStatus.trim().toLowerCase();
  if (candidate === 'completed' || !ALLOWED_ROADMAP_STATUSES.has(candidate)) {
    throw new Error(
      `Invalid roadmap task status ${JSON.stringify(rawStatus)}. Allowed values: ${[
        ...ALLOWED_ROADMAP_STATUSES,
      ].join(', ')} ("completed" is rejected).`
    );
  }
  return candidate;
}

function escapeRegExpLiteral(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

function updateRoadmapCheckboxLine(roadmapMarkdown, taskId, checked, evidenceToLink) {
  if (!taskIdPattern.test(taskId)) {
    throw new Error(`Invalid task ID for checkbox update: ${JSON.stringify(taskId)}`);
  }
  const eol = roadmapMarkdown.includes('\r\n') ? '\r\n' : '\n';
  const lines = roadmapMarkdown.split(/\r?\n/u);
  const checkboxPattern = new RegExp(
    `^(\\s*-\\s*\\[)([ xX])(\\]\\s+${escapeRegExpLiteral(taskId)}\\b)(.*)$`,
    'u'
  );
  const matchingIndices = [];
  for (let index = 0; index < lines.length; index += 1) {
    if (checkboxPattern.test(lines[index])) {
      matchingIndices.push(index);
    }
  }
  if (matchingIndices.length === 0) {
    throw new Error(`Task ${taskId} does not have a master checkbox entry in ROADMAP.md.`);
  }
  if (matchingIndices.length > 1) {
    throw new Error(`Task ${taskId} appears ${matchingIndices.length} times in ROADMAP.md.`);
  }

  const lineIndex = matchingIndices[0];
  const line = lines[lineIndex];
  const match = checkboxPattern.exec(line);
  if (!match) {
    throw new Error(`Failed to parse ROADMAP.md checkbox line for ${taskId}.`);
  }

  const nextMark = checked ? 'x' : ' ';
  let suffix = match[4];
  if (checked && evidenceToLink && !/\(docs\/roadmap\/evidence\/[^)]+\.md\)/u.test(suffix)) {
    const label = evidenceToLink === `docs/roadmap/evidence/${taskId}.md` ? 'Bukti' : taskId;
    const spacer = suffix.length === 0 || /\s$/u.test(suffix) ? '' : ' ';
    suffix = `${suffix}${spacer}[${label}](${evidenceToLink})`;
  }
  lines[lineIndex] = `${match[1]}${nextMark}${match[3]}${suffix}`;
  return {
    updatedMarkdown: lines.join(eol),
    previousLine: line,
    nextLine: lines[lineIndex],
  };
}

async function loadDocumentsForValidation(root, index, roadmapMarkdown) {
  /** @type {Map<string, string>} */
  const documents = new Map();
  const candidatePaths = new Set([
    ...index.tasks.flatMap((task) => [task.detailFile, task.evidence].filter(Boolean)),
    ...index.tasks.map((task) => `docs/roadmap/evidence/${task.id}.md`),
    ...[...roadmapMarkdown.matchAll(/\[[^\]]+\]\((docs\/roadmap\/evidence\/[^)#]+\.md)\)/gu)].map(
      ([, relativePath]) => relativePath
    ),
  ]);
  for (const relativePath of candidatePaths) {
    if (
      typeof relativePath !== 'string' ||
      relativePath.includes('\\') ||
      path.posix.isAbsolute(relativePath) ||
      !relativePath.startsWith('docs/roadmap/') ||
      relativePath.split('/').includes('..')
    ) {
      continue;
    }
    const fullPath = path.join(root, relativePath);
    if (await isRegularFile(fullPath)) {
      documents.set(relativePath, await readFile(fullPath, 'utf8'));
    }
  }
  return documents;
}

async function resolveEvidenceForCompletion(root, taskId, task, roadmapLine, explicitEvidence) {
  if (explicitEvidence !== undefined) {
    if (!isSafeEvidencePath(explicitEvidence)) {
      throw new Error(
        `Invalid evidence path ${JSON.stringify(explicitEvidence)}: must be under docs/roadmap/evidence/*.md.`
      );
    }
    if (!(await isRegularFile(path.join(root, explicitEvidence)))) {
      throw new Error(`Evidence file does not exist: ${explicitEvidence}`);
    }
    return explicitEvidence;
  }

  const defaultEvidence = `docs/roadmap/evidence/${taskId}.md`;
  if (await isRegularFile(path.join(root, defaultEvidence))) {
    return defaultEvidence;
  }

  if (typeof task.evidence === 'string' && isSafeEvidencePath(task.evidence)) {
    if (await isRegularFile(path.join(root, task.evidence))) {
      return task.evidence;
    }
  }

  for (const [, linkPath] of roadmapLine.matchAll(
    /\[[^\]]+\]\((docs\/roadmap\/evidence\/[^)#]+\.md)\)/gu
  )) {
    if (isSafeEvidencePath(linkPath) && (await isRegularFile(path.join(root, linkPath)))) {
      return linkPath;
    }
  }

  return undefined;
}

/**
 * Authoritative single Git Writer for updating a roadmap task status.
 * Enforces file locking, dirty-tree protection, status validation, atomic writes,
 * ROADMAP.md checkbox synchronization, manifest reindexing, and cross-document validation.
 *
 * @param {string} root
 * @param {{
 *   taskId: string,
 *   status: string,
 *   evidence?: string,
 *   allowDirty?: boolean,
 *   allowMissingEvidence?: boolean,
 *   lockPath?: string,
 * }} options
 */
export async function setRoadmapTaskStatus(root, options) {
  const taskId = typeof options?.taskId === 'string' ? options.taskId.trim() : '';
  if (!taskIdPattern.test(taskId)) {
    throw new Error(
      `Invalid task ID ${JSON.stringify(options?.taskId)}. Expected M<n>.<two-digit> or K<n>-<three-digit>.`
    );
  }
  const parsed = parseTaskId(taskId);
  if (!parsed) {
    throw new Error(`Unable to parse task ID: ${taskId}`);
  }

  const nextStatus = assertValidRoadmapStatus(options.status);
  const allowDirty = Boolean(options?.allowDirty);
  const allowMissingEvidence = Boolean(options?.allowMissingEvidence);

  await assertCleanWorkingTree(root, allowDirty);

  return withRoadmapWriteLock(root, taskId, options?.lockPath, async () => {
    const shardRelativePath = `docs/roadmap/milestones/${parsed.milestone}.json`;
    const shardPath = path.join(root, shardRelativePath);
    const manifestPath = path.join(root, 'docs/roadmap/tasks.json');
    const roadmapPath = path.join(root, 'ROADMAP.md');

    const [originalShardSource, originalRoadmapSource, manifestExisted] = await Promise.all([
      readFile(shardPath, 'utf8'),
      readFile(roadmapPath, 'utf8'),
      fileExists(manifestPath),
    ]);
    const originalManifestSource = manifestExisted ? await readFile(manifestPath, 'utf8') : null;

    const duplicateKeys = findDuplicateJsonObjectKeys(originalShardSource);
    if (duplicateKeys.length > 0) {
      throw new Error(
        `${shardRelativePath} contains duplicate object keys: ${[...new Set(duplicateKeys)].join(', ')}`
      );
    }

    const shard = JSON.parse(originalShardSource);
    if (!Array.isArray(shard?.tasks)) {
      throw new Error(`${shardRelativePath} must contain a "tasks" array.`);
    }
    const taskIndex = shard.tasks.findIndex((entry) => entry?.id === taskId);
    if (taskIndex === -1) {
      throw new Error(`Task ${taskId} was not found in ${shardRelativePath}.`);
    }

    const currentTask = shard.tasks[taskIndex];
    const previousStatus = currentTask.status ?? 'todo';
    const doneTarget = isTaskDoneStatus(nextStatus);
    const warnings = [];

    const roadmapLineForTask =
      originalRoadmapSource
        .split(/\r?\n/u)
        .find((line) =>
          new RegExp(`^\\s*-\\s*\\[[ xX]\\]\\s+${escapeRegExpLiteral(taskId)}\\b`, 'u').test(line)
        ) ?? '';

    const resolvedEvidence = await resolveEvidenceForCompletion(
      root,
      taskId,
      currentTask,
      roadmapLineForTask,
      options?.evidence
    );

    if (doneTarget && !resolvedEvidence) {
      if (!allowMissingEvidence) {
        throw new Error(
          `Cannot mark ${taskId} as "${nextStatus}": missing evidence file (expected docs/roadmap/evidence/${taskId}.md). Run roadmap:promote-evidence or pass --allow-missing-evidence.`
        );
      }
      warnings.push(
        `${taskId} marked "${nextStatus}" without an evidence file (--allow-missing-evidence).`
      );
    }

    const updatedTask = {
      ...currentTask,
      status: nextStatus,
      ...(resolvedEvidence ? { evidence: resolvedEvidence } : {}),
    };

    const updatedShard = {
      ...shard,
      tasks: shard.tasks.map((entry, idx) => (idx === taskIndex ? updatedTask : entry)),
    };
    const nextShardSource = `${JSON.stringify(updatedShard, null, 2)}\n`;

    const { updatedMarkdown } = updateRoadmapCheckboxLine(
      originalRoadmapSource,
      taskId,
      doneTarget,
      resolvedEvidence
    );

    try {
      await atomicWriteFile(shardPath, nextShardSource);
      await atomicWriteFile(roadmapPath, updatedMarkdown);

      const manifest = await buildRoadmapManifest(root);
      const nextManifestSource = `${JSON.stringify(manifest, null, 2)}\n`;
      await atomicWriteFile(manifestPath, nextManifestSource);

      const loadedManifest = await loadRoadmapManifest(root);
      for (const entry of getManifestShardEntries(loadedManifest)) {
        if (typeof entry.file !== 'string') continue;
        const source = await readFile(path.join(root, entry.file), 'utf8');
        const shardDupes = findDuplicateJsonObjectKeys(source);
        if (shardDupes.length > 0) {
          throw new Error(
            `${entry.file} contains duplicate object keys: ${[...new Set(shardDupes)].join(', ')}`
          );
        }
      }

      const fullIndex = await loadRoadmapIndex(root);
      const documents = await loadDocumentsForValidation(root, fullIndex, updatedMarkdown);
      const rawProblems = validateRoadmapIndex(fullIndex, updatedMarkdown, documents);
      const problems = allowMissingEvidence
        ? rawProblems.filter(
            (problem) =>
              problem !==
              `${taskId} is checked complete but has no linked evidence file for this task.`
          )
        : rawProblems;

      if (problems.length > 0) {
        throw new Error(`Roadmap validation failed:\n${problems.join('\n')}`);
      }

      return {
        ok: true,
        taskId,
        milestone: parsed.milestone,
        previousStatus,
        status: nextStatus,
        checked: doneTarget,
        evidence: updatedTask.evidence ?? null,
        shardFile: shardRelativePath,
        manifestFile: 'docs/roadmap/tasks.json',
        summary: manifest.summary,
        warnings,
      };
    } catch (error) {
      await atomicWriteFile(shardPath, originalShardSource).catch(() => {});
      await atomicWriteFile(roadmapPath, originalRoadmapSource).catch(() => {});
      if (originalManifestSource !== null) {
        await atomicWriteFile(manifestPath, originalManifestSource).catch(() => {});
      } else {
        await unlink(manifestPath).catch(() => {});
      }
      throw error;
    }
  });
}

function parseCliArgs(argv) {
  const options = {
    taskId: undefined,
    status: undefined,
    completeMode: false,
    evidence: undefined,
    allowDirty: false,
    allowMissingEvidence: false,
    root: repositoryRoot,
    json: false,
    help: false,
  };
  const positional = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--task') {
      options.taskId = argv[++i];
      if (!options.taskId) throw new Error('--task requires a task ID (e.g. M18.07).');
    } else if (arg === '--status') {
      options.status = argv[++i];
      if (!options.status) throw new Error('--status requires a value.');
    } else if (arg === '--complete') {
      options.completeMode = true;
    } else if (arg === '--evidence') {
      options.evidence = argv[++i];
      if (!options.evidence) throw new Error('--evidence requires a repository-relative path.');
    } else if (arg === '--allow-dirty') {
      options.allowDirty = true;
    } else if (arg === '--allow-missing-evidence') {
      options.allowMissingEvidence = true;
    } else if (arg === '--root') {
      options.root = path.resolve(argv[++i] ?? '');
      if (!options.root) throw new Error('--root requires a directory path.');
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  if (!options.taskId && positional.length > 0) {
    options.taskId = positional.shift();
  }
  if (!options.status && positional.length > 0) {
    options.status = positional.shift();
  }
  if (positional.length > 0) {
    throw new Error(`Unexpected positional arguments: ${positional.join(' ')}`);
  }
  if (!options.status && options.completeMode) {
    options.status = 'done';
  }
  return options;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  (async () => {
    const opts = parseCliArgs(process.argv.slice(2));
    if (opts.help) {
      process.stdout.write(
        [
          'Usage:',
          '  set-task-status --task <ID> --status <STATUS> [--evidence <PATH>] [--allow-dirty] [--allow-missing-evidence] [--root <DIR>] [--json]',
          '  set-task-status --complete <ID> [--status done|complete] [--evidence <PATH>] [--allow-dirty] [--allow-missing-evidence] [--json]',
          `Allowed statuses: ${[...ALLOWED_ROADMAP_STATUSES].join(', ')}`,
          '',
        ].join('\n')
      );
      return;
    }

    const result = await setRoadmapTaskStatus(opts.root, {
      taskId: opts.taskId,
      status: opts.status,
      evidence: opts.evidence,
      allowDirty: opts.allowDirty,
      allowMissingEvidence: opts.allowMissingEvidence,
    });

    if (opts.json) {
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    } else {
      const warningText =
        result.warnings.length > 0 ? ` Warnings: ${result.warnings.join(' | ')}` : '';
      process.stdout.write(
        `Updated ${result.taskId}: ${result.previousStatus} -> ${result.status} (checkbox: ${
          result.checked ? '[x]' : '[ ]'
        }, done=${result.summary.done}/${result.summary.total}).${warningText}\n`
      );
    }
  })().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
