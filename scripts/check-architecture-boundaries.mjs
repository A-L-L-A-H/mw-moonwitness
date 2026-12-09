#!/usr/bin/env node
// Architecture boundary verification:
// - warns on untracked WIP packages/orm-project (never blocks the user's WIP)
// - validates addon manifest/discovery contract for tracked orm-* workspaces
// - enforces a thin-code ratchet so large routes/pages/components only shrink
// - checks layer direction for declared workspace dependencies

import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

export const REPO_ROOT = resolve(import.meta.dirname, '..');
const PACKAGES_DIR = join(REPO_ROOT, 'packages');
const APPS_DIR = join(REPO_ROOT, 'apps');
// Workspace roots whose own directory is the package root (package.json at the root,
// not one level down). Root package.json declares `contracts` as a workspace.
const SINGLE_PACKAGE_ROOTS = [join(REPO_ROOT, 'contracts')];
const BASELINE_PATH = join(REPO_ROOT, 'scripts/architecture/thin-code-baseline.json');

const LAYER_ORDER = new Map([
  ['types', 0],
  ['isp-contracts', 0],
  ['orm', 1],
  ['orm-base', 2],
  ['orm-workflow', 3],
  ['orm-notification', 3],
  ['orm-integration', 3],
  ['orm-organization', 3],
  ['orm-paas', 3],
  ['orm-project', 3],
  ['orm-request', 3],
  ['orm-storage', 3],
  ['orm-knowledge', 3],
  ['orm-ai-routing', 3],
  ['orm-ai-gateway', 3],
  ['orm-ai-usage', 3],
  ['api', 4],
  ['board', 4],
  ['client', 4],
  ['docs', 4],
  ['ui-catalog', 4],
]);

// Workspace packages that are shared tooling rather than a layer participant.
// They neither declare a tier nor participate in layer-direction checks.
const NON_LAYERED_PACKAGES = new Set(['eslint-config']);

export function layerOf(name) {
  const normalized = name.replace(/^@moonwitness\//, '');
  if (LAYER_ORDER.has(normalized)) return LAYER_ORDER.get(normalized);
  if (normalized.startsWith('orm-')) return 3;
  if (NON_LAYERED_PACKAGES.has(normalized)) return undefined;
  // Conservative default: an unmapped workspace package is treated as a
  // layer-3 (service/domain) participant so its dependency edges are checked
  // instead of being silently exempted in both directions. Promote it into
  // LAYER_ORDER once its tier is intentionally decided.
  return 3;
}

export function isTracked(relativePath) {
  try {
    execFileSync('git', ['ls-files', '--error-unmatch', relativePath], {
      cwd: REPO_ROOT,
      stdio: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}

export function isUntrackedOrmProject(relativePath) {
  return (
    relativePath === 'packages/orm-project' || relativePath.startsWith('packages/orm-project/')
  );
}

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

export async function collectWorkspaceManifests() {
  const manifests = [];
  for (const base of [PACKAGES_DIR, APPS_DIR]) {
    if (!existsSync(base)) continue;
    const entries = await readdir(base, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const packagePath = join(base, entry.name, 'package.json');
      if (!existsSync(packagePath)) continue;
      const json = await readJson(packagePath);
      if (!json.name || !json.name.startsWith('@moonwitness/')) continue;
      manifests.push({
        name: json.name,
        relativePath: relative(REPO_ROOT, packagePath).replace(/\\/g, '/'),
        json,
      });
    }
  }
  for (const base of SINGLE_PACKAGE_ROOTS) {
    const packagePath = join(base, 'package.json');
    if (!existsSync(packagePath)) continue;
    const json = await readJson(packagePath);
    if (!json.name || !json.name.startsWith('@moonwitness/')) continue;
    manifests.push({
      name: json.name,
      relativePath: relative(REPO_ROOT, packagePath).replace(/\\/g, '/'),
      json,
    });
  }
  return manifests;
}

export function dependencyNames(manifest) {
  const deps = manifest.json.dependencies ?? {};
  return Object.keys(deps).filter((name) => name.startsWith('@moonwitness/'));
}

export function layerIssues(manifests) {
  const issues = [];
  const byName = new Map(manifests.map((manifest) => [manifest.name, manifest]));
  for (const manifest of manifests) {
    const fromLayer = layerOf(manifest.name);
    if (fromLayer === undefined) continue;
    for (const dep of dependencyNames(manifest)) {
      const toLayer = layerOf(dep);
      if (toLayer === undefined || !byName.has(dep)) continue;
      if (fromLayer < toLayer) {
        issues.push(
          `${manifest.name} (layer ${fromLayer}) must not depend on higher-layer ${dep} (layer ${toLayer})`
        );
      }
      if (manifest.name === '@moonwitness/board' && /^@moonwitness\/(api|orm-)/.test(dep)) {
        issues.push(`${manifest.name} must not depend on ${dep} directly`);
      }
    }
  }
  return issues;
}

export async function thinCodeIssues() {
  const baseline = await readJson(BASELINE_PATH);
  const issues = [];

  for (const [relativePath, recorded] of Object.entries(baseline.baseline ?? {})) {
    const absolutePath = join(REPO_ROOT, relativePath);
    if (!existsSync(absolutePath)) continue;
    if (!isTracked(relativePath)) continue;
    const lines = (await readFile(absolutePath, 'utf8')).split('\n').length;
    if (lines > recorded) {
      issues.push(
        `${relativePath} grew from the ratchet baseline ${recorded} to ${lines} lines; split thin modules instead`
      );
    }
  }

  const candidates = [
    'apps/api/src/routes',
    'apps/board/src/board-pages',
    'apps/board/src/components/views',
  ];
  for (const directory of candidates) {
    await walkSourceFiles(join(REPO_ROOT, directory), async (absolutePath) => {
      const relativePath = relative(REPO_ROOT, absolutePath).replace(/\\/g, '/');
      if (!isTracked(relativePath)) return;
      if ((baseline.baseline ?? {})[relativePath] !== undefined) return;
      const lines = (await readFile(absolutePath, 'utf8')).split('\n').length;
      if (lines > baseline.softCap) {
        issues.push(
          `${relativePath} is ${lines} lines and exceeds the ${baseline.softCap}-line soft cap; split it or add a justified ratchet entry`
        );
      }
    });
  }

  return issues;
}

async function walkSourceFiles(directory, visit) {
  if (!existsSync(directory)) return;
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) {
      await walkSourceFiles(absolutePath, visit);
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      await visit(absolutePath);
    }
  }
}

export async function addonContractIssues(manifests) {
  const issues = [];
  const warnings = [];
  const rootVersion = (await readJson(join(REPO_ROOT, 'package.json'))).version;
  for (const manifest of manifests) {
    const relativePath = manifest.relativePath;
    if (!isTracked(relativePath)) continue;
    if (!manifest.name.startsWith('@moonwitness/orm-')) continue;
    if (manifest.json.version !== rootVersion) {
      warnings.push(
        `${manifest.name} version ${manifest.json.version} != root version ${rootVersion} (pre-existing ratchet)`
      );
    }
    if (!manifest.json.exports) {
      issues.push(`${manifest.name} must declare an exports map`);
    }
    const hasManifest = existsSync(join(REPO_ROOT, relativePath, '..', 'src', 'manifest.ts'));
    if (!hasManifest) {
      warnings.push(`${manifest.name} has no src/manifest.ts (pre-existing ratchet)`);
    }
  }
  return { issues, warnings };
}

export async function runArchitectureCheck() {
  const manifests = await collectWorkspaceManifests();
  const addonResult = await addonContractIssues(manifests);
  const warnings = [...addonResult.warnings];
  const issues = [...layerIssues(manifests), ...addonResult.issues, ...(await thinCodeIssues())];

  const wipPath = 'packages/orm-project/package.json';
  if (!isTracked(wipPath) && existsSync(join(REPO_ROOT, wipPath))) {
    warnings.push(
      `Untracked WIP ${wipPath} exists; boundary policy is advisory until it is tracked.`
    );
  }

  return { issues, warnings };
}

export async function main() {
  const { issues, warnings } = await runArchitectureCheck();
  if (warnings.length > 0) {
    console.warn('Architecture warnings:');
    warnings.forEach((warning) => console.warn(`- ${warning}`));
  }
  if (issues.length > 0) {
    console.error('Architecture boundary violations:');
    issues.forEach((issue) => console.error(`- ${issue}`));
    process.exitCode = 1;
    return;
  }
  console.log('Architecture boundaries, addon contracts, and thin-code ratchet are clean.');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
