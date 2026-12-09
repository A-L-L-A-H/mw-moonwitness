#!/usr/bin/env node
/**
 * Emit the GitHub Actions job matrix that keeps split repositories in CI parity.
 *
 * Usage:
 *   bun scripts/ci-parity.mjs --dry-run    Print the matrix without writing a file
 *   bun scripts/ci-parity.mjs               Write .github/workflows/ci-parity-matrix.json
 *
 * Only scripts declared in each repository's package.json are emitted.
 */

import { access, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Target repositories, in parity order. */
const TARGET_REPOS = [
  'mw-orm',
  'mw-taskos',
  'mw-client',
  'mw-knowledge',
  'mw-types',
  'mw-cloud-contract',
  'mw-ai-routing',
  'mw-research',
  'mw-local-ai',
  'mw-logger',
  'mw-eslint-config',
  'mw-design',
  'mw-orchestrator-api',
];

const REQUIRED_REPO_COUNT = 10;
const DEFAULT_OUTPUT = join(ROOT, '.github', 'workflows', 'ci-parity-matrix.json');

/**
 * Candidate ecosystem roots. The first candidate containing mw-orm wins.
 * The Z: path is the checked-out ecosystem location recorded by phase 2 evidence;
 * the parent path is used by a normal monorepo checkout.
 */
function ecosystemRootCandidates() {
  const fromArgs = process.argv
    .slice(2)
    .find((arg) => arg.startsWith('--ecosystem-root='))
    ?.slice('--ecosystem-root='.length);
  return [
    fromArgs,
    process.env.MW_ECOSYSTEM_ROOT,
    resolve(ROOT, '..'),
    'Z:/RZ/repository/ecosystem/A-L-L-A-H',
  ].filter(Boolean);
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function resolveEcosystemRoot() {
  for (const candidate of ecosystemRootCandidates()) {
    const root = resolve(candidate);
    if (await exists(join(root, 'mw-orm', 'package.json'))) return root;
  }
  throw new Error(
    `Unable to find the split repositories. Set MW_ECOSYSTEM_ROOT or pass --ecosystem-root=<path>.`
  );
}

async function loadRepo(ecosystemRoot, repo) {
  const repoRoot = join(ecosystemRoot, repo);
  const manifestPath = join(repoRoot, 'package.json');
  const ciPath = join(repoRoot, '.github', 'workflows', 'ci.yml');
  if (!(await exists(manifestPath))) return null;
  if (!(await exists(ciPath))) return null;

  const manifest = JSON.parse((await readFile(manifestPath, 'utf8')).replace(/^\uFEFF/u, ''));
  const scripts = Object.keys(manifest.scripts ?? {}).sort();
  if (scripts.length === 0) return null;

  return { repo, path: repoRoot, scripts };
}

const dryRun = process.argv.includes('--dry-run');
const outputArg = process.argv
  .slice(2)
  .find((arg) => arg.startsWith('--output='))
  ?.slice('--output='.length);
const outputPath = outputArg ? resolve(outputArg) : DEFAULT_OUTPUT;

const ecosystemRoot = await resolveEcosystemRoot();
const repos = [];
for (const repo of TARGET_REPOS) {
  const entry = await loadRepo(ecosystemRoot, repo);
  if (entry) repos.push(entry);
}

if (repos.length < REQUIRED_REPO_COUNT) {
  throw new Error(
    `Expected at least ${REQUIRED_REPO_COUNT} target repositories with CI, found ${repos.length}.`
  );
}

const matrix = {
  include: repos.map((repo) => ({
    repo: repo.repo,
    path: repo.path,
    scripts: repo.scripts,
  })),
};

// Assert-based self-check: every script is declared and every repository is unique.
const paths = new Set();
for (const entry of matrix.include) {
  if (paths.has(entry.path)) throw new Error(`Duplicate target path: ${entry.path}`);
  paths.add(entry.path);
  for (const script of entry.scripts) {
    if (typeof script !== 'string' || script.length === 0) {
      throw new Error(`Invalid script name in ${entry.repo}`);
    }
  }
}

if (dryRun) {
  console.log(`CI parity dry run (${matrix.include.length} repositories)`);
  for (const entry of matrix.include) {
    console.log(`${entry.repo}: ${entry.path}`);
  }
  console.log(JSON.stringify(matrix, null, 2));
} else {
  await writeFile(outputPath, `${JSON.stringify(matrix, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${outputPath} (${matrix.include.length} repositories)`);
}
