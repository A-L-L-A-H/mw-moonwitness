import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  hydrateTaskContractFields,
  loadMilestoneShard,
  loadRoadmapIndex,
  loadRoadmapManifest,
  parseRoadmapCheckboxes,
  resolveEffectiveTaskStatus,
} from './load-roadmap-index.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function parseArgs(argv) {
  const flags = {
    summary: false,
    ready: false,
    json: false,
    limit: 10,
    milestone: undefined,
    task: undefined,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--summary') flags.summary = true;
    else if (arg === '--ready') flags.ready = true;
    else if (arg === '--json') flags.json = true;
    else if (arg === '--limit') {
      const value = Number(argv[i + 1]);
      if (!Number.isFinite(value) || value < 1)
        throw new Error('--limit must be a positive number.');
      flags.limit = Math.floor(value);
      i += 1;
    } else if (arg === '--milestone') {
      flags.milestone = argv[i + 1];
      if (!flags.milestone) throw new Error('--milestone requires an ID (e.g. M14).');
      i += 1;
    } else if (arg === '--task') {
      flags.task = argv[i + 1];
      if (!flags.task) throw new Error('--task requires an ID (e.g. M14.16).');
      i += 1;
    } else if (arg === '--help') {
      return { help: true };
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (!flags.summary && !flags.ready && !flags.milestone && !flags.task) {
    flags.summary = true;
  }
  return flags;
}

function milestoneFromTaskId(taskId) {
  const mMatch = /^(M\d+)\.\d+$/u.exec(taskId);
  if (mMatch) return mMatch[1];
  const kMatch = /^(K\d+)-\d+$/u.exec(taskId);
  if (kMatch) return kMatch[1];
  return undefined;
}

export async function queryRoadmap(root, options) {
  const [manifest, roadmapMarkdown] = await Promise.all([
    loadRoadmapManifest(root),
    readFile(path.join(root, 'ROADMAP.md'), 'utf8').catch(() => ''),
  ]);
  const checkboxMap = parseRoadmapCheckboxes(roadmapMarkdown);

  if (options.task) {
    const guessedMilestone = milestoneFromTaskId(options.task);
    let task;
    if (guessedMilestone) {
      try {
        const shard = await loadMilestoneShard(root, guessedMilestone);
        task = shard.tasks?.find(
          (t) => t.id === options.task || t.code === options.task || t.urn === options.task
        );
      } catch {
        task = undefined;
      }
    }
    if (!task) {
      const index = await loadRoadmapIndex(root);
      task = index.tasks.find(
        (t) => t.id === options.task || t.code === options.task || t.urn === options.task
      );
    }
    if (!task) throw new Error(`Task not found: ${options.task}`);
    const hydrated = hydrateTaskContractFields(task);
    return {
      ...hydrated,
      work_status: resolveEffectiveTaskStatus(task, checkboxMap),
    };
  }

  if (options.milestone) {
    const shard = await loadMilestoneShard(root, options.milestone);
    const entry = (manifest.milestones ?? []).find((m) => m.id === options.milestone);
    return {
      milestone: shard.milestone,
      title: entry?.title ?? shard.title ?? options.milestone,
      spec_file: entry?.spec_file ?? shard.spec_file ?? null,
      summary: entry?.summary ?? null,
      open_ids: entry?.open_ids ?? [],
      ready_ids: entry?.ready_ids ?? [],
      tasks: shard.tasks.map((t) => ({
        id: t.id,
        status: resolveEffectiveTaskStatus(t, checkboxMap),
        priority: t.priority ?? null,
        dependsOn: t.dependsOn ?? [],
        title: t.title,
      })),
    };
  }

  if (options.ready) {
    const entries = manifest.milestones ?? [];
    const readyItems = [];
    for (const entry of entries) {
      const ids = entry.ready_ids ?? [];
      if (ids.length === 0) continue;
      const shard = await loadMilestoneShard(root, entry.id);
      for (const id of ids) {
        const task = shard.tasks?.find((t) => t.id === id);
        if (task) {
          readyItems.push({
            id: task.id,
            milestone: entry.id,
            priority: task.priority ?? 'p2',
            status: task.status ?? 'todo',
            title: task.title,
            detailFile: task.detailFile,
          });
        }
        if (readyItems.length >= options.limit) break;
      }
      if (readyItems.length >= options.limit) break;
    }
    return { count: readyItems.length, ready: readyItems };
  }

  const milestones = (manifest.milestones ?? []).map((m) => ({
    id: m.id,
    total: m.summary?.total ?? 0,
    done: m.summary?.done ?? 0,
    open: m.summary?.open ?? 0,
    ready: m.ready_ids?.length ?? 0,
  }));
  return {
    plan_id: manifest.plan_id ?? 'roadmap',
    schemaVersion: manifest.schemaVersion,
    summary: manifest.summary,
    milestones,
  };
}

function formatText(result, options) {
  if (options.task) {
    return [
      `${result.id} (${result.work_status}) [${result.priority ?? 'p2'}]`,
      `URN: ${result.urn}`,
      `Title: ${result.title}`,
      `DependsOn: ${(result.dependsOn ?? []).join(', ') || 'none'}`,
      `Output: ${result.output}`,
      `Detail: ${result.detailFile}`,
      `Evidence: ${result.evidence ?? 'none'}`,
    ].join('\n');
  }
  if (options.milestone) {
    const lines = [
      `${result.title} (open: ${result.open_ids.length}, ready: ${result.ready_ids.join(', ') || 'none'})`,
      ...result.tasks.map(
        (t) => `- ${t.id} [${t.status}]${t.priority ? ` (${t.priority})` : ''}: ${t.title}`
      ),
    ];
    return lines.join('\n');
  }
  if (options.ready) {
    if (result.ready.length === 0) return 'No ready roadmap tasks.';
    return result.ready
      .map((t) => `- ${t.id} [${t.priority}] (${t.status}) ${t.title} -> ${t.detailFile}`)
      .join('\n');
  }
  const s = result.summary ?? { total: 0, done: 0, open: 0, in_progress: 0, blocked: 0, todo: 0 };
  const openMilestones = result.milestones
    .filter((m) => m.open > 0)
    .map((m) => `${m.id}:${m.open}(ready:${m.ready})`)
    .join(', ');
  return [
    `Roadmap (${result.plan_id} v${result.schemaVersion}): ${s.done}/${s.total} done, ${s.open} open (in_progress=${s.in_progress}, blocked=${s.blocked}, todo=${s.todo})`,
    `Open milestones: ${openMilestones || 'none'}`,
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
      process.stdout.write(
        'Usage: query-roadmap (--summary | --ready [--limit N] | --milestone <ID> | --task <ID>) [--json]\n'
      );
      process.exit(0);
    }
    const result = await queryRoadmap(repositoryRoot, options);
    process.stdout.write(
      options.json ? `${JSON.stringify(result, null, 2)}\n` : `${formatText(result, options)}\n`
    );
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  }
}
