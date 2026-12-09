#!/usr/bin/env bun
/**
 * De-vendoring script for the MoonWitness orchestrator API.
 * Replaces `workspace:*` dependencies with npm versions from the published
 * `@moonwitness/*` packages.
 *
 * Dry-run mode prints every dependency it would rewrite, reports the
 * `packages/` directory as untouched, and refuses a missing version.
 *
 * Usage:
 *   bun scripts/devendor-orchestrator.mjs --dry-run
 *   bun scripts/devendor-orchestrator.mjs [--target=<path>]
 */

import { readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Sibling repository that hosts the standalone orchestrator service. */
const DEFAULT_TARGET = resolve(ROOT, '..', 'mw-orchestrator-api');

const API_PKG_PATH = ['apps', 'api', 'package.json'];
const PACKAGES_DIR = ['packages'];

const DEPENDENCY_SECTIONS = [
  'dependencies',
  'devDependencies',
  'optionalDependencies',
  'peerDependencies',
];

async function readJson(file) {
  return JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/u, ''));
}

async function pathExists(path) {
  try {
    await readFile(path);
    return true;
  } catch {
    return false;
  }
}

/**
 * Collect the version of every `@moonwitness/*` package vendored under
 * `packages/`. Those copies mirror what the npm release publishes, so they are
 * the version source for the rewrite.
 */
async function readVendoredVersions(targetRoot) {
  const packagesRoot = join(targetRoot, ...PACKAGES_DIR);
  const versions = new Map();
  let _entries;
  try {
    _entries = await readdir(packagesRoot, { withFileTypes: true });
  } catch {
    return versions;
  }
  for (const entry of _entries) {
    if (!entry.isDirectory()) continue;
    const manifestPath = join(packagesRoot, entry.name, 'package.json');
    if (!(await pathExists(manifestPath))) continue;
    try {
      const manifest = await readJson(manifestPath);
      if (manifest.name?.startsWith('@moonwitness/') && manifest.version) {
        versions.set(manifest.name, manifest.version);
      }
    } catch {
      // A malformed vendored manifest cannot supply a version.
    }
  }
  return versions;
}

function findWorkspaceDependencies(manifest) {
  const found = [];
  for (const section of DEPENDENCY_SECTIONS) {
    const deps = manifest[section];
    if (!deps || typeof deps !== 'object') continue;
    for (const [name, version] of Object.entries(deps)) {
      if (typeof version === 'string' && version.startsWith('workspace:')) {
        found.push({ section, name, version });
      }
    }
  }
  return found;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const targetArg = args.find((arg) => arg.startsWith('--target='))?.slice('--target='.length);
  const targetRoot = resolve(targetArg ?? DEFAULT_TARGET);

  const apiPkgPath = join(targetRoot, ...API_PKG_PATH);
  if (!(await pathExists(apiPkgPath))) {
    console.error(`[devendor] ERROR: ${apiPkgPath} not found. Pass --target=<orchestrator-repo>.`);
    process.exit(1);
  }

  console.log(`[devendor] ${dryRun ? 'DRY-RUN' : 'LIVE'} mode`);
  console.log(`[devendor] Target repository: ${targetRoot}`);

  const apiPkg = await readJson(apiPkgPath);
  const versions = await readVendoredVersions(targetRoot);
  console.log(`[devendor] Found ${versions.size} @moonwitness/* packages in packages/`);

  const workspaceDeps = findWorkspaceDependencies(apiPkg);
  if (workspaceDeps.length === 0) {
    console.log('[devendor] No workspace:* dependencies found. Nothing to do.');
    return;
  }
  console.log(`[devendor] Found ${workspaceDeps.length} workspace:* dependencies in apps/api:`);

  const rewrites = [];
  const missing = [];
  for (const dep of workspaceDeps) {
    const version = versions.get(dep.name);
    if (!version) {
      missing.push(`${dep.name} (${dep.section}: ${dep.version})`);
      continue;
    }
    rewrites.push({ ...dep, to: version });
    console.log(`  ${dep.section}.${dep.name}: ${dep.version} -> ${version}`);
  }

  if (missing.length > 0) {
    console.error('[devendor] ERROR: Missing versions for:');
    for (const entry of missing) console.error(`  - ${entry}`);
    console.error(
      '[devendor] Refusing to proceed: every workspace:* dependency needs a published version.'
    );
    process.exit(1);
  }

  console.log('[devendor] packages/ directory: UNTOUCHED');

  if (dryRun) {
    console.log('[devendor] DRY-RUN: No files written.');
    return;
  }

  for (const rewrite of rewrites) {
    apiPkg[rewrite.section][rewrite.name] = rewrite.to;
  }
  await writeFile(apiPkgPath, `${JSON.stringify(apiPkg, null, 2)}\n`, 'utf8');
  console.log(`[devendor] Written: ${apiPkgPath}`);
}

await main();
