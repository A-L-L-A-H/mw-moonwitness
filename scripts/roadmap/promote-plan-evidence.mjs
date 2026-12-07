import { execFile } from 'node:child_process';
import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import {
  loadMilestoneShard,
  normalizeWorkCode,
  normalizeWorkStatus,
} from './load-roadmap-index.mjs';
import { atomicWriteFile, withRoadmapWriteLock } from './set-task-status.mjs';
import { parseTaskId, taskIdPattern } from './task-ids.mjs';

const execFileAsync = promisify(execFile);
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function sanitizeTableCell(value) {
  return String(value ?? '')
    .replace(/\\/gu, '\\\\')
    .replace(/\r?\n/gu, ' ')
    .replace(/\|/gu, '\\|')
    .trim();
}

function dedupeStrings(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const trimmed = String(item ?? '').trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readGitInfo(root) {
  try {
    const [{ stdout: shaOut }, { stdout: branchOut }] = await Promise.all([
      execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: root }),
      execFileAsync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: root }),
    ]);
    return {
      sha: shaOut.trim(),
      branch: branchOut.trim(),
    };
  } catch {
    return { sha: '', branch: '' };
  }
}

function toTemplateStatus(rawStatus) {
  const normalized = normalizeWorkStatus(rawStatus);
  if (normalized === 'done' || normalized === 'skipped') return 'complete';
  if (normalized === 'in_progress' || normalized === 'review') return 'in-progress';
  if (normalized === 'blocked') return 'blocked';
  return 'todo';
}

function aggregatePlanStatus(tasks) {
  if (tasks.length === 0) return 'todo';
  const statuses = tasks.map((task) => toTemplateStatus(task?.lifecycle?.status ?? task?.status));
  if (statuses.every((status) => status === 'complete')) return 'complete';
  if (statuses.some((status) => status === 'blocked')) return 'blocked';
  if (statuses.some((status) => status === 'in-progress' || status === 'complete')) {
    return 'in-progress';
  }
  return 'todo';
}

async function loadPlanBundle(root, planSlug) {
  if (typeof planSlug !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._-]*$/u.test(planSlug)) {
    throw new Error(`Invalid plan slug ${JSON.stringify(planSlug)}.`);
  }
  const planDir = path.join(root, '.plan', planSlug);
  const manifestPath = path.join(planDir, 'manifest.json');
  if (!(await fileExists(manifestPath))) {
    throw new Error(`Plan manifest not found: .plan/${planSlug}/manifest.json`);
  }
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

  const wavePaths = new Set();
  for (const waveRef of manifest.waves ?? []) {
    const relPath = waveRef.wave_file ?? `.plan/${planSlug}/waves/${waveRef.id}.json`;
    wavePaths.add(path.resolve(root, relPath));
  }

  const wavesDir = path.join(planDir, 'waves');
  if (await fileExists(wavesDir)) {
    const dirEntries = await readdir(wavesDir);
    for (const file of dirEntries.sort()) {
      if (file.endsWith('.json')) {
        wavePaths.add(path.join(wavesDir, file));
      }
    }
  }

  const waves = [];
  for (const waveFilePath of wavePaths) {
    if (!(await fileExists(waveFilePath))) continue;
    const waveData = JSON.parse(await readFile(waveFilePath, 'utf8'));
    waves.push({
      file: path.relative(root, waveFilePath).replaceAll(path.sep, '/'),
      data: waveData,
    });
  }

  return { planDir, manifest, waves };
}

async function loadOptionalProof(root, planDir, taskId, explicitProofPath) {
  if (explicitProofPath) {
    const resolved = path.isAbsolute(explicitProofPath)
      ? explicitProofPath
      : path.resolve(root, explicitProofPath);
    const data = JSON.parse(await readFile(resolved, 'utf8'));
    return {
      path: path.relative(root, resolved).replaceAll(path.sep, '/'),
      data,
    };
  }

  const autoCandidates = [
    path.join(planDir, 'proofs', `${taskId}.json`),
    path.join(planDir, 'proof.json'),
  ];
  for (const candidate of autoCandidates) {
    if (await fileExists(candidate)) {
      return {
        path: path.relative(root, candidate).replaceAll(path.sep, '/'),
        data: JSON.parse(await readFile(candidate, 'utf8')),
      };
    }
  }
  return null;
}

function selectScopedTasks(waves, taskId, planTaskSelector) {
  const allTasks = waves.flatMap(({ file, data }) =>
    (Array.isArray(data?.tasks) ? data.tasks : []).map((task) => ({
      ...task,
      __waveId: data.wave_id ?? task.wave_id ?? '',
      __waveTitle: data.title ?? '',
      __waveFile: file,
    }))
  );

  if (planTaskSelector) {
    const matched = allTasks.filter(
      (task) =>
        task.code === planTaskSelector ||
        task.display_code === planTaskSelector ||
        task.urn === planTaskSelector
    );
    if (matched.length === 0) {
      throw new Error(`Plan task ${JSON.stringify(planTaskSelector)} was not found in waves.`);
    }
    return { tasks: matched, matchedExplicitly: true };
  }

  const normalizedId = normalizeWorkCode(taskId);
  const directMatches = allTasks.filter(
    (task) =>
      task.display_code === taskId ||
      task.code === taskId ||
      task.code === normalizedId ||
      task.urn === taskId ||
      task.projections?.external_ref === taskId ||
      task.projections?.roadmap_id === taskId
  );
  if (directMatches.length > 0) {
    return { tasks: directMatches, matchedExplicitly: true };
  }

  return { tasks: allTasks, matchedExplicitly: false };
}

function formatCommandTable(scopedTasks, proofData) {
  const header = [
    '| Command / scenario | Exit code / hasil | Bukti | Catatan |',
    '| ------------------ | ----------------- | ----- | ------- |',
  ];

  const proofEntries = Array.isArray(proofData?.commands)
    ? proofData.commands
    : Array.isArray(proofData?.results)
      ? proofData.results
      : Array.isArray(proofData?.checks)
        ? proofData.checks
        : null;

  if (proofEntries && proofEntries.length > 0) {
    const rows = proofEntries.map((entry) => {
      const cmd = sanitizeTableCell(entry.cmd ?? entry.command ?? entry.scenario ?? 'command');
      const exitVal =
        entry.exit_code !== undefined
          ? `exit ${entry.exit_code}${entry.status ? ` (${entry.status})` : ''}`
          : (entry.result ?? entry.status ?? 'recorded');
      const bukti = sanitizeTableCell(
        entry.evidence ?? entry.output ?? entry.proof ?? proofData?.proof_sha256 ?? 'proof.json'
      );
      const notes = sanitizeTableCell(entry.notes ?? entry.note ?? '');
      return `| \`${cmd}\` | ${sanitizeTableCell(exitVal)} | ${bukti} | ${notes} |`;
    });
    return [...header, ...rows].join('\n');
  }

  const plannedCommands = dedupeStrings(
    scopedTasks.flatMap((task) =>
      (task?.verification?.commands ?? []).map((item) =>
        typeof item === 'string' ? item : item?.cmd
      )
    )
  );
  if (plannedCommands.length > 0) {
    const rows = plannedCommands.map(
      (cmd) =>
        `| \`${sanitizeTableCell(cmd)}\` | N/A | N/A | Target dari .plan; jangan tulis pass sebelum dijalankan |`
    );
    return [...header, ...rows].join('\n');
  }

  return [
    ...header,
    '| Belum dijalankan | N/A | N/A | Jangan tulis pass sebelum dijalankan |',
  ].join('\n');
}

/**
 * Promote `.plan/<slug>/{manifest.json,waves/*.json}` (and optional proof JSON)
 * into a compliant `docs/roadmap/evidence/<ID>.md` matching `docs/roadmap/evidence/TEMPLATE.md`.
 *
 * @param {string} root
 * @param {{
 *   plan: string,
 *   taskId: string,
 *   planTask?: string,
 *   proof?: string,
 *   out?: string,
 *   dryRun?: boolean,
 * }} options
 */
export async function promotePlanEvidence(root, options) {
  const taskId = typeof options?.taskId === 'string' ? options.taskId.trim() : '';
  if (!taskIdPattern.test(taskId)) {
    throw new Error(
      `Invalid roadmap task ID ${JSON.stringify(options?.taskId)}. Expected M<n>.<two-digit> or K<n>-<three-digit>.`
    );
  }

  // W2.02: promotion writes `docs/roadmap/evidence/<task>.md`, which
  // `set-task-status.mjs` gates completion on. Serialise through the same lock
  // so two writers can never produce a torn evidence/shards pair. A dry run
  // renders the markdown in memory only and must not contend for the lock.
  if (options?.dryRun) {
    return promotePlanEvidenceUnlocked(root, options);
  }
  return withRoadmapWriteLock(root, `promote-evidence:${taskId}`, options?.lockPath, () =>
    promotePlanEvidenceUnlocked(root, options)
  );
}

async function promotePlanEvidenceUnlocked(root, options) {
  const planSlug = options?.plan;
  const taskId = typeof options?.taskId === 'string' ? options.taskId.trim() : '';
  const parsedId = parseTaskId(taskId);
  if (!parsedId) {
    throw new Error(`Unable to parse task ID: ${taskId}`);
  }

  const { planDir, manifest, waves } = await loadPlanBundle(root, planSlug);
  const proof = await loadOptionalProof(root, planDir, taskId, options?.proof);
  const proofData = proof?.data ?? null;

  const { tasks: scopedTasks, matchedExplicitly } = selectScopedTasks(
    waves,
    taskId,
    options?.planTask
  );

  let roadmapTask;
  try {
    const shard = await loadMilestoneShard(root, parsedId.milestone);
    roadmapTask = shard.tasks?.find((t) => t.id === taskId) ?? null;
  } catch {
    roadmapTask = null;
  }

  const gitInfo = await readGitInfo(root);
  const status = proofData?.status
    ? toTemplateStatus(proofData.status)
    : aggregatePlanStatus(scopedTasks);
  const dateStr = String(
    proofData?.date ?? proofData?.tanggal ?? new Date().toISOString().slice(0, 10)
  );
  const executor = String(
    proofData?.executor ?? proofData?.pelaksana ?? `plan-taskos (${manifest.plan_id ?? planSlug})`
  );
  const sourceSha = proofData?.source_sha ?? gitInfo.sha;
  const branch = proofData?.branch ?? gitInfo.branch ?? manifest?.repo?.target_branch ?? 'dev';
  const sourceShaLine = sourceSha ? `\`${sourceSha}\` (${branch})` : `branch \`${branch}\``;

  const commitSha = proofData?.commit_sha ?? '';
  const remoteSha = proofData?.remote_sha ?? '';
  const commitLine = commitSha
    ? `\`${commitSha}\`${remoteSha ? ` (remote \`${remoteSha}\`)` : ' (remote pending verification)'}`
    : 'Belum di-push / pending commit';

  const ciStatus = String(proofData?.ci_status ?? 'Pending');
  const prereqs = dedupeStrings([
    ...(roadmapTask?.dependsOn ?? []),
    ...scopedTasks.flatMap((t) => t?.graph?.depends_on ?? []),
  ]);
  const prereqLine = prereqs.length > 0 ? prereqs.join(', ') : 'Tidak ada prasyarat terbuka';

  const subtaskSummary =
    scopedTasks.length > 0
      ? scopedTasks
          .map(
            (t) =>
              `${t.__waveId ? `${t.__waveId}/` : ''}${t.code} (${toTemplateStatus(
                t?.lifecycle?.status ?? t?.status
              )})`
          )
          .join(', ')
      : `Plan \`${planSlug}\` (${waves.length} wave)`;

  const ownerFiles = dedupeStrings([
    ...(Array.isArray(proofData?.files_changed) ? proofData.files_changed : []),
    ...(Array.isArray(proofData?.changed_files) ? proofData.changed_files : []),
    ...scopedTasks.flatMap((t) => t?.governance?.owner_files ?? []),
  ]);
  const filesChangedLine =
    ownerFiles.length > 0
      ? ownerFiles.map((file) => `\`${file}\``).join(', ')
      : 'Belum ada file tercatat';

  const deliverable = String(
    proofData?.deliverable ??
      proofData?.summary ??
      roadmapTask?.title ??
      (matchedExplicitly && scopedTasks[0]?.title ? scopedTasks[0].title : manifest.title) ??
      planSlug
  );
  const beforeBehavior = String(
    proofData?.before ??
      `Plan \`.plan/${planSlug}/manifest.json\` (${waves.length} wave, ${scopedTasks.length} scoped task) belum dipromosikan ke evidence roadmap.`
  );
  const contractParts = dedupeStrings([
    `plan_id=${manifest.plan_id ?? planSlug}`,
    manifest.schema_version ? `schema_version=${manifest.schema_version}` : '',
    ...scopedTasks.slice(0, 5).map((t) => t.urn),
    proofData?.proof_sha256 ? `proof_sha256=${proofData.proof_sha256}` : '',
  ]);
  const decisions = String(
    proofData?.decisions ??
      (manifest.adr_file
        ? `Mengacu pada \`${manifest.adr_file}\` dan kontrak WorkGraph v2.`
        : `Dipromosikan dari \`.plan/${planSlug}/\` sesuai TEMPLATE.md.`)
  );

  const positiveCases = String(
    proofData?.positive_cases ??
      (scopedTasks
        .flatMap((t) => t?.verification?.acceptance_criteria ?? [])
        .slice(0, 6)
        .join('; ') ||
        'Belum tercatat')
  );
  const negativeCases = String(proofData?.negative_cases ?? 'Belum tercatat');
  const skippedTests = String(proofData?.skipped_tests ?? 'Tidak ada');
  const ciReport = String(proofData?.ci_url ?? proof?.path ?? `.plan/${planSlug}/manifest.json`);
  const secretReview = String(
    proofData?.security_review ?? 'Tidak ada credential/secret plaintext dalam output bukti.'
  );

  const proofCmdList = proofData?.commands ?? proofData?.results ?? proofData?.checks;
  const hasCommandsPass =
    Array.isArray(proofCmdList) &&
    proofCmdList.length > 0 &&
    proofCmdList.every((c) => c.exit_code === 0 || c.status === 'pass' || c.status === 'passed');
  const closureDeliverable = Boolean(proofData?.closure?.deliverable ?? status === 'complete');
  const closureAcceptance = Boolean(
    proofData?.closure?.acceptance ?? (status === 'complete' && hasCommandsPass)
  );
  const closureNoHiddenSkip = Boolean(
    proofData?.closure?.no_hidden_skips ?? (status === 'complete' && hasCommandsPass)
  );
  const closureDocs = Boolean(proofData?.closure?.docs_updated);
  const closureCleanDiff = Boolean(proofData?.closure?.clean_diff ?? proofData?.security_review);
  const closureRemote = Boolean(proofData?.closure?.remote_verified ?? Boolean(remoteSha));
  const closureChecklist = Boolean(proofData?.closure?.master_checklist);
  const closurePushed = Boolean(proofData?.closure?.pushed ?? Boolean(commitSha && remoteSha));
  const closureIssues = Boolean(proofData?.closure?.issues_reconciled);

  const mark = (flag) => (flag ? 'x' : ' ');

  const markdown = [
    `# Evidence ${taskId}`,
    '',
    '## Status',
    '',
    `- Status: ${status}`,
    `- Tanggal: ${dateStr}`,
    `- Pelaksana: ${executor}`,
    `- Source SHA dan branch: ${sourceShaLine}`,
    `- Commit hasil task dan remote SHA setelah push: ${commitLine}`,
    `- GitHub issue / PR / CI status: ${ciStatus}`,
    `- Prasyarat yang diverifikasi: ${prereqLine}`,
    `- Subtask/checkpoint jika pekerjaan dipecah: ${subtaskSummary}`,
    '',
    '## Kontrak dan hasil',
    '',
    `- Perilaku sebelum: ${beforeBehavior}`,
    `- Perilaku sesudah / deliverable: ${deliverable}`,
    `- File yang diubah: ${filesChangedLine}`,
    `- Public API/schema/config yang terdampak: ${contractParts.join(', ')}`,
    `- Keputusan dan alasan: ${decisions}`,
    '',
    '## Verifikasi aktual',
    '',
    formatCommandTable(scopedTasks, proofData),
    '',
    `- Positive cases: ${positiveCases}`,
    `- Negative cases: ${negativeCases}`,
    `- Test skipped dan alasan: ${skippedTests}`,
    `- CI run URL / screenshot / report: ${ciReport}`,
    `- Secret/data safety review: ${secretReview}`,
    '',
    '## Prasyarat penutupan',
    '',
    `- [${mark(closureDeliverable)}] Deliverable kartu tersedia.`,
    `- [${mark(closureAcceptance)}] Acceptance spesifik kartu diverifikasi.`,
    `- [${mark(closureNoHiddenSkip)}] Tidak ada required test yang disembunyikan/skipped tanpa penanganan.`,
    `- [${mark(closureDocs)}] Documentation/public contract diperbarui bila berubah.`,
    `- [${mark(closureCleanDiff)}] Diff tidak menambahkan any, credential, generated drift atau dead code.`,
    `- [${mark(closureRemote)}] Aktivasi remote yang diwajibkan kartu sudah terbukti atau status masih partial.`,
    `- [${mark(closureChecklist)}] Master checklist diperbarui sesuai kondisi sebenarnya.`,
    `- [${mark(closurePushed)}] Perubahan task telah di-commit dan di-push ke dev; remote SHA diverifikasi. No-op dicatat tanpa empty commit.`,
    `- [${mark(closureIssues)}] GitHub issue/lifecycle direkonsiliasi jika automation sudah aktif; jangan mengklaim released hanya karena sudah pushed.`,
    '',
    '## Handoff / recovery',
    '',
    `- Commit atau perubahan lokal yang harus dipertahankan: ${proofData?.handoff?.local_changes ?? `Plan \`.plan/${planSlug}/\``}`,
    `- Masalah tersisa dan owner: ${proofData?.handoff?.remaining_issues ?? (status === 'complete' ? 'Tidak ada' : 'Verifikasi & penutupan task')}`,
    `- Langkah berikutnya: ${proofData?.handoff?.next_steps ?? (status === 'complete' ? `Jalankan \`bun run roadmap:complete -- --task ${taskId}\` setelah review.` : 'Selesaikan verifikasi lalu jalankan ulang promosi bukti.')}`,
    `- Cara melanjutkan jika operasi terhenti: ${proofData?.handoff?.recovery ?? `Baca \`.plan/${planSlug}/manifest.json\` dan jalankan \`bun run roadmap:promote-evidence -- --plan ${planSlug} --task ${taskId}\`.`}`,
    `- Batasan yang harus diketahui pengguna: ${proofData?.handoff?.constraints ?? 'Bukti dihasilkan dari artifak .plan lokal dan proof JSON yang tersedia.'}`,
    '',
  ].join('\n');

  const evidenceRelPath = options?.out ?? `docs/roadmap/evidence/${taskId}.md`;
  const evidenceAbsPath = path.isAbsolute(evidenceRelPath)
    ? evidenceRelPath
    : path.join(root, evidenceRelPath);

  if (!options?.dryRun) {
    await atomicWriteFile(evidenceAbsPath, markdown);
  }

  return {
    ok: true,
    planSlug,
    taskId,
    status,
    evidenceFile: path.relative(root, evidenceAbsPath).replaceAll(path.sep, '/'),
    dryRun: Boolean(options?.dryRun),
    tasksMatched: scopedTasks.length,
    matchedExplicitly,
    proofUsed: proof?.path ?? null,
    markdown,
  };
}

function parseCliArgs(argv) {
  const options = {
    plan: undefined,
    taskId: undefined,
    planTask: undefined,
    proof: undefined,
    out: undefined,
    dryRun: false,
    root: repositoryRoot,
    json: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--plan') {
      options.plan = argv[++i];
      if (!options.plan) throw new Error('--plan requires a plan slug under .plan/.');
    } else if (arg === '--task') {
      options.taskId = argv[++i];
      if (!options.taskId) throw new Error('--task requires a roadmap task ID (e.g. M18.07).');
    } else if (arg === '--plan-task') {
      options.planTask = argv[++i];
      if (!options.planTask) throw new Error('--plan-task requires a plan task code or URN.');
    } else if (arg === '--proof') {
      options.proof = argv[++i];
      if (!options.proof) throw new Error('--proof requires a JSON file path.');
    } else if (arg === '--out') {
      options.out = argv[++i];
      if (!options.out) throw new Error('--out requires an output file path.');
    } else if (arg === '--dry-run') {
      options.dryRun = true;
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
        'Usage: promote-plan-evidence --plan <slug> --task <ID> [--plan-task <CODE>] [--proof <JSON>] [--out <PATH>] [--dry-run] [--root <DIR>] [--json]\n'
      );
      return;
    }
    const result = await promotePlanEvidence(opts.root, opts);
    if (opts.json) {
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    } else {
      process.stdout.write(
        `${result.dryRun ? 'Dry-run generated' : 'Wrote'} ${result.evidenceFile} (plan=${
          result.planSlug
        }, status=${result.status}, scopedTasks=${result.tasksMatched}).\n`
      );
    }
  })().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
