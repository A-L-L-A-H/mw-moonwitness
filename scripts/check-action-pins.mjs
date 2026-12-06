import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL, URL as NodeURL } from 'node:url';

const repositoryRoot = fileURLToPath(new NodeURL('../', import.meta.url));
const githubDirectory = join(repositoryRoot, '.github');
const immutableSha = /^[0-9a-f]{40}$/;
const versionComment = /^v?\d+(?:\.\d+){0,2}(?:[-+][A-Za-z0-9.-]+)?$/;

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(path)));
    else if (/\.(?:yml|yaml)$/.test(entry.name)) files.push(path);
  }
  return files;
}

export function findUnpinnedActions(sources) {
  const findings = [];
  for (const source of sources) {
    const lines = source.content.split(/\r?\n/u);
    for (let index = 0; index < lines.length; index += 1) {
      const match = /^\s*(?:-\s*)?uses:\s*(?<value>.*?)\s*$/.exec(lines[index]);
      if (!match?.groups) continue;
      const [reference, commentText = ''] = match.groups.value.split(/\s+#\s*/, 2);
      if (reference.startsWith('./')) continue;
      const [action, revision] = reference.split('@');
      if (!action.includes('/') || !revision || !immutableSha.test(revision)) {
        findings.push({
          path: source.path,
          line: index + 1,
          reference,
          reason: 'must pin a full 40-character commit SHA',
        });
        continue;
      }
      if (!versionComment.test(commentText.trim())) {
        findings.push({
          path: source.path,
          line: index + 1,
          reference,
          reason: 'must include the human-readable action version after the SHA',
        });
      }
    }
  }
  return findings;
}

export function bunSetupActionValid(actionSource, expectedVersion) {
  return (
    actionSource.includes('uses: oven-sh/setup-bun@') &&
    actionSource.includes('bun-version: ${{ inputs.bun-version }}') &&
    actionSource.includes(`default: '${expectedVersion}'`)
  );
}

export function workflowInstallsFrozenWorkspaceAfterSetup(source, path = '') {
  const lines = source.split(/\r?\n/u);
  const ciPlanOnly = path === '.github/workflows/ci.yml';
  let inPlanJob = false;
  for (let index = 0; index < lines.length; index += 1) {
    if (/^ {2}[A-Za-z0-9_-]+:\s*$/u.test(lines[index] ?? '')) {
      inPlanJob = ciPlanOnly && lines[index].trim() === 'plan:';
    }
    if (inPlanJob || !/^\s*- uses: \.\/\.github\/actions\/setup-bun\s*$/u.test(lines[index] ?? ''))
      continue;
    const setupIndent = (lines[index]?.match(/^\s*/u)?.[0] ?? '').length;
    const nextStep = lines.findIndex(
      (line, lineIndex) => lineIndex > index && /^\s*-\s/u.test(line)
    );
    if (nextStep < 0 || lines[nextStep]?.trim() !== '- name: Install frozen workspace dependencies')
      return false;
    if (lines[nextStep]?.slice(0, setupIndent) !== ' '.repeat(setupIndent)) return false;
    const followingStep = lines.findIndex(
      (line, lineIndex) => lineIndex > nextStep && /^\s*-\s/u.test(line)
    );
    const stepLines = lines.slice(nextStep, followingStep < 0 ? undefined : followingStep);
    if (!stepLines.some((line) => /run:\s*bun install --frozen-lockfile\s*$/u.test(line)))
      return false;
  }
  return true;
}

export function findBunVersionDrift(sources, packageManager) {
  const expected = /^bun@(?<version>\d+\.\d+\.\d+)$/u.exec(packageManager)?.groups?.version;
  if (!expected)
    return [
      {
        path: 'package.json',
        line: 1,
        reference: packageManager,
        reason: 'must pin Bun with an exact version',
      },
    ];
  const findings = [];
  for (const source of sources) {
    const lines = source.content.split(/\r?\n/u);
    for (let index = 0; index < lines.length; index += 1) {
      const versions = [
        ...lines[index].matchAll(/bun-version:\s*['"]([^'"]+)['"]/gu),
        ...(source.path === 'Dockerfile'
          ? [
              ...lines[index].matchAll(
                /^FROM\s+oven\/bun:(?<version>\d+\.\d+\.\d+)(?:-[A-Za-z0-9._-]+)?/giu
              ),
            ]
          : []),
      ];
      for (const match of versions) {
        const actual = match.groups?.version ?? match[1];
        if (actual === expected || /^\$\{\{/u.test(actual)) continue;
        findings.push({
          path: source.path,
          line: index + 1,
          reference: actual,
          reason: `must match Bun ${expected} pinned by the root packageManager field`,
        });
      }
    }
  }
  return findings;
}

async function main() {
  const paths = await collectFiles(githubDirectory);
  const sources = await Promise.all(
    paths.map(async (path) => ({
      path: relative(repositoryRoot, path).replaceAll('\\', '/'),
      content: await readFile(path, 'utf8'),
    }))
  );
  const findings = findUnpinnedActions(sources);
  const packageManifest = JSON.parse(await readFile(join(repositoryRoot, 'package.json'), 'utf8'));
  findings.push(
    ...findBunVersionDrift(
      [
        ...sources,
        { path: 'Dockerfile', content: await readFile(join(repositoryRoot, 'Dockerfile'), 'utf8') },
      ],
      packageManifest.packageManager ?? ''
    )
  );
  const actionSource =
    sources.find((source) => source.path === '.github/actions/setup-bun/action.yml')?.content ?? '';
  if (!bunSetupActionValid(actionSource, packageManifest.packageManager.slice('bun@'.length))) {
    findings.push({
      path: '.github/actions/setup-bun/action.yml',
      line: 1,
      reference: 'setup-bun',
      reason: 'must install the exact root Bun version',
    });
  }
  for (const source of sources) {
    if (
      source.path.startsWith('.github/workflows/') &&
      source.content.includes('uses: ./.github/actions/setup-bun') &&
      !workflowInstallsFrozenWorkspaceAfterSetup(source.content, source.path)
    ) {
      findings.push({
        path: source.path,
        line: 1,
        reference: 'setup-bun',
        reason: 'must install frozen Bun dependencies in a separate visible step',
      });
    }
  }
  if (findings.length > 0) {
    for (const finding of findings)
      process.stderr.write(
        `${finding.path}:${finding.line}: ${finding.reference} ${finding.reason}\n`
      );
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    `Validated immutable external action references and Bun ${packageManifest.packageManager.slice('bun@'.length)} pins in ${paths.length} workflow/composite files.\n`
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
