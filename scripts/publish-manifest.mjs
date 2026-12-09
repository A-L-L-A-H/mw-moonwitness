#!/usr/bin/env node
/**
 * Emit the dependency-ordered publish manifest for the MoonWitness ecosystem.
 *
 * Reads local `package.json` files only. Never contacts the npm registry.
 *
 * Scope
 * -----
 * ADR-001 defines the phase-2 publish set as the packages of the `mw-orm`
 * workspace, so that workspace is the default scope. `--scope all` sweeps every
 * sibling repository, which also surfaces publish blockers living in repos that
 * this plan does not own.
 *
 * Usage:
 *   bun scripts/publish-manifest.mjs --check              Print manifest, exit 1 on cycle, missing metadata or unresolved workspace refs
 *   bun scripts/publish-manifest.mjs --json               Print manifest as JSON
 *   bun scripts/publish-manifest.mjs --explain <key>      Explain one manifest entry
 *   bun scripts/publish-manifest.mjs --list-sources       List every discovered package source
 *   bun scripts/publish-manifest.mjs --scope all          Sweep every sibling repository instead of mw-orm
 */

import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Sibling repositories that live next to the MoonWitness monorepo. */
const ECOSYSTEM_ROOT = resolve(ROOT, '..');

/** Default scope: the repositories whose packages phase 2 publishes (ADR-001). */
const DEFAULT_SCOPE = ['mw-orm'];

/** Package name prefixes that make a workspace package a publish candidate. */
const PUBLISHABLE_PREFIXES = ['@moonwitness/', 'mw-'];

/** Packages explicitly excluded from publishing in this plan. */
const EXCLUDED_PACKAGES = new Set(['moonwitness-monorepo', 'mw-orm', 'mw-packages']);

/** Repositories that hold no publishable npm package. */
const NON_PACKAGE_REPOS = new Set(['mw-moonwitness', 'mw-orchestrator-api']);

/**
 * Canonical home per duplicated package name, most preferred first. Packages
 * not listed here fall back to "dedicated repo before monorepo workspace".
 */
const CANONICAL_REPO_PREFERENCE = {
  '@moonwitness/ui': ['mw-design', 'mw-m13-runtime', 'mw-xv'],
};

/**
 * Explicit publish strategy per logical key. The `corpus` entry mirrors
 * `.plan/mw-ecosystem-phase2/decisions.json` (corpus_strategy = npm-dependency).
 */
const STRATEGY = {
  corpus: {
    package: '@moonwitness/orm-corpus',
    decision: 'publishable',
    publishable: true,
    reason:
      'Renamed from @moonwitness/corpus because that npm name is already claimed by the separate mw-corpus repo. ' +
      '@moonwitness/orm-corpus is free on npm and is published from this workspace.',
  },
};

const DEPENDENCY_FIELDS = [
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
];

async function pathExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function readManifest(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch {
    return null;
  }
}

function repoNameOf(repoRoot) {
  return repoRoot.split(/[\\/]/u).pop();
}

/**
 * Discover every candidate package manifest under a repository root.
 * Handles both npm workspaces (`packages/*`) and a root-level package.
 */
async function discoverWorkspaceManifests(repoRoot) {
  const found = [];
  const rootManifest = await readManifest(join(repoRoot, 'package.json'));
  if (!rootManifest) return found;

  const workspacePatterns = Array.isArray(rootManifest.workspaces)
    ? rootManifest.workspaces
    : (rootManifest.workspaces?.packages ?? []);

  for (const pattern of workspacePatterns) {
    if (!pattern.endsWith('/*')) continue;
    const directory = join(repoRoot, pattern.slice(0, -2));
    if (!(await pathExists(directory))) continue;
    const entries = await readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const manifestPath = join(directory, entry.name, 'package.json');
      if (!(await pathExists(manifestPath))) continue;
      const manifest = await readManifest(manifestPath);
      if (!manifest?.name) continue;
      found.push({
        repo: repoRoot,
        path: manifestPath,
        relativePath: manifestPath.slice(repoRoot.length + 1).replaceAll('\\', '/'),
        manifest,
      });
    }
  }

  return found;
}

async function discoverEcosystemPackages(scope) {
  const repos = [];
  let _entries;
  try {
    _entries = await readdir(ECOSYSTEM_ROOT, { withFileTypes: true });
  } catch {
    return repos;
  }

  const scopeAll = scope === 'all';
  for (const entry of _entries) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    if (NON_PACKAGE_REPOS.has(entry.name)) continue;
    if (!scopeAll && !scope.includes(entry.name)) continue;
    const repoRoot = join(ECOSYSTEM_ROOT, entry.name);
    if (!(await pathExists(join(repoRoot, 'package.json')))) continue;
    repos.push(repoRoot);
  }

  return repos.sort();
}

function isPublishCandidate(name) {
  if (!name) return false;
  if (EXCLUDED_PACKAGES.has(name)) return false;
  return PUBLISHABLE_PREFIXES.some((prefix) => name.startsWith(prefix));
}

function collectInternalDependencies(manifest) {
  const internal = new Set();
  for (const field of DEPENDENCY_FIELDS) {
    const deps = manifest[field];
    if (!deps || typeof deps !== 'object') continue;
    for (const name of Object.keys(deps)) {
      if (isPublishCandidate(name)) internal.add(name);
    }
  }
  return internal;
}

function detectMetadataIssues(pkg) {
  const issues = [];
  if (!pkg.manifest.name) issues.push('missing package name');
  if (!pkg.manifest.version) issues.push('missing version');
  if (pkg.manifest.private === true) issues.push('marked private');
  if (!pkg.manifest.license) issues.push('missing license');
  if (!pkg.manifest.publishConfig?.access) issues.push('missing publishConfig.access');
  if (pkg.manifest.description === undefined) issues.push('missing description');
  return issues;
}

function detectWorkspaceRefs(pkg, knownNames) {
  const unknown = [];
  for (const field of DEPENDENCY_FIELDS) {
    const deps = pkg.manifest[field];
    if (!deps || typeof deps !== 'object') continue;
    for (const [name, range] of Object.entries(deps)) {
      if (typeof range !== 'string') continue;
      if (!range.startsWith('workspace:')) continue;
      if (!knownNames.has(name)) unknown.push(`${field}.${name}`);
    }
  }
  return unknown;
}

/**
 * Rank duplicate candidates for the same package name so the manifest picks one
 * canonical home instead of publishing the same name several times.
 */
function canonicalRank(candidate) {
  const name = candidate.manifest.name;
  const repo = repoNameOf(candidate.repo);
  const preference = CANONICAL_REPO_PREFERENCE[name] ?? [];
  const preferenceIndex = preference.indexOf(repo);
  return [
    candidate.relativePath === 'package.json' ? 0 : 1,
    preferenceIndex === -1 ? preference.length : preferenceIndex,
    repo.length,
    repo,
  ];
}

function pickCanonical(candidates) {
  const sorted = [...candidates].sort((left, right) => {
    const a = canonicalRank(left);
    const b = canonicalRank(right);
    for (let index = 0; index < a.length; index += 1) {
      if (a[index] < b[index]) return -1;
      if (a[index] > b[index]) return 1;
    }
    return 0;
  });
  return { chosen: sorted[0], ignored: sorted.slice(1) };
}

/**
 * Kahn topological sort over internal package dependencies.
 * Returns the ordered list of package names, plus any detected cycle members.
 */
function topologicalOrder(packages) {
  const byName = new Map(packages.map((pkg) => [pkg.name, pkg]));
  const indegree = new Map();
  const dependents = new Map();

  for (const pkg of packages) {
    indegree.set(pkg.name, 0);
    dependents.set(pkg.name, []);
  }

  for (const pkg of packages) {
    for (const dep of pkg.internalDependencies) {
      if (!byName.has(dep)) continue;
      indegree.set(pkg.name, indegree.get(pkg.name) + 1);
      dependents.get(dep).push(pkg.name);
    }
  }

  // Stable ordering: alphabetical among equally ready packages.
  const ready = packages
    .filter((pkg) => indegree.get(pkg.name) === 0)
    .map((pkg) => pkg.name)
    .sort();

  const order = [];
  while (ready.length > 0) {
    const name = ready.shift();
    order.push(name);
    for (const dependent of dependents.get(name)) {
      indegree.set(dependent, indegree.get(dependent) - 1);
      if (indegree.get(dependent) === 0) {
        ready.push(dependent);
        ready.sort();
      }
    }
  }

  const cycles = packages.filter((pkg) => !order.includes(pkg.name)).map((pkg) => pkg.name);

  return { order, cycles };
}

async function buildManifest(scope) {
  const repoRoots = await discoverEcosystemPackages(scope);
  const candidates = [];

  for (const repoRoot of repoRoots) {
    const workspacePackages = await discoverWorkspaceManifests(repoRoot);
    if (workspacePackages.length > 0) {
      candidates.push(...workspacePackages);
      continue;
    }

    const rootManifestPath = join(repoRoot, 'package.json');
    const rootManifest = await readManifest(rootManifestPath);
    if (!rootManifest?.name) continue;
    candidates.push({
      repo: repoRoot,
      path: rootManifestPath,
      relativePath: 'package.json',
      manifest: rootManifest,
    });
  }

  // Every discovered name resolves `workspace:` ranges, including packages that
  // are not publish candidates themselves.
  const knownNames = new Set(candidates.map((pkg) => pkg.manifest.name).filter(Boolean));

  const byName = new Map();
  for (const candidate of candidates) {
    if (!isPublishCandidate(candidate.manifest.name)) continue;
    if (candidate.manifest.private === true) continue;
    if (!candidate.manifest.publishConfig?.access) continue;
    const list = byName.get(candidate.manifest.name) ?? [];
    list.push(candidate);
    byName.set(candidate.manifest.name, list);
  }

  const duplicates = [];
  const packages = [];
  for (const [name, list] of byName) {
    const { chosen, ignored } = pickCanonical(list);
    if (ignored.length > 0) {
      duplicates.push({
        name,
        chosen: `${repoNameOf(chosen.repo)}/${chosen.relativePath}`,
        ignored: ignored.map((pkg) => `${repoNameOf(pkg.repo)}/${pkg.relativePath}`),
      });
    }
    packages.push({
      name,
      version: chosen.manifest.version ?? null,
      repository: chosen.repo,
      repoName: repoNameOf(chosen.repo),
      relativePath: chosen.relativePath,
      publishable: true,
      private: false,
      metadataIssues: detectMetadataIssues(chosen),
      unknownWorkspaceRefs: detectWorkspaceRefs(chosen, knownNames),
      internalDependencies: [...collectInternalDependencies(chosen.manifest)].sort(),
    });
  }

  const { order, cycles } = topologicalOrder(packages);

  const orderedByName = new Map(packages.map((pkg) => [pkg.name, pkg]));
  const ordered = order.map((name) => {
    const pkg = orderedByName.get(name);
    return {
      ...pkg,
      publishIndex: order.indexOf(name) + 1,
      dependsOn: pkg.internalDependencies.filter((dep) => orderedByName.has(dep)),
    };
  });

  const strategies = {};
  for (const [key, strategy] of Object.entries(STRATEGY)) {
    const target = packages.find((pkg) => pkg.name === strategy.package);
    strategies[key] = {
      ...strategy,
      found: Boolean(target),
      version: target?.version ?? null,
      location: target ? `${target.repoName}/${target.relativePath}` : null,
    };
  }

  return {
    generatedFrom: 'local package.json files only',
    ecosystemRoot: ECOSYSTEM_ROOT,
    scope: scope === 'all' ? 'all' : scope.join(','),
    discoveredCount: candidates.length,
    packageCount: packages.length,
    publishableCount: ordered.length,
    metadataIssues: packages.reduce((total, pkg) => total + pkg.metadataIssues.length, 0),
    unknownWorkspaceRefs: packages.reduce(
      (total, pkg) => total + pkg.unknownWorkspaceRefs.length,
      0
    ),
    cycles,
    duplicates,
    order: ordered.map((pkg) => pkg.name),
    packages: ordered,
    excluded: candidates
      .filter(
        (pkg) =>
          !packages.some(
            (entry) => entry.name === pkg.manifest.name && entry.repoName === repoNameOf(pkg.repo)
          )
      )
      .map((pkg) => ({
        name: pkg.manifest.name,
        location: `${repoNameOf(pkg.repo)}/${pkg.relativePath}`,
        reason: EXCLUDED_PACKAGES.has(pkg.manifest.name)
          ? 'excluded by publish manifest configuration'
          : pkg.manifest.private === true
            ? 'private package'
            : !pkg.manifest.publishConfig?.access
              ? 'no publishConfig.access declared'
              : !isPublishCandidate(pkg.manifest.name)
                ? 'name is outside the publishable prefixes'
                : 'superseded by the canonical copy of this package name',
      })),
    strategies,
  };
}

function renderText(manifest) {
  const lines = [];
  lines.push(
    `# Publish manifest (scope=${manifest.scope}; ${manifest.publishableCount} publishable of ${manifest.discoveredCount} discovered)`
  );
  lines.push('');
  for (const pkg of manifest.packages) {
    const deps = pkg.dependsOn.length > 0 ? ` <- ${pkg.dependsOn.join(', ')}` : '';
    lines.push(`${String(pkg.publishIndex).padStart(2, ' ')}. ${pkg.name}@${pkg.version}${deps}`);
  }
  if (manifest.duplicates.length > 0) {
    lines.push('');
    lines.push('# duplicate package names resolved to one canonical copy');
    for (const entry of manifest.duplicates) {
      lines.push(`#   ${entry.name} -> ${entry.chosen} (ignored: ${entry.ignored.join(', ')})`);
    }
  }
  if (manifest.cycles.length > 0) {
    lines.push('');
    lines.push(`# dependency cycle detected: ${manifest.cycles.join(', ')}`);
  }
  return lines.join('\n');
}

function listSources(manifest) {
  const lines = [`# package sources (scope=${manifest.scope})`];
  for (const pkg of manifest.packages) {
    lines.push(`${pkg.repoName}/${pkg.relativePath} -> ${pkg.name}@${pkg.version}`);
  }
  return lines.join('\n');
}

function explain(manifest, key) {
  const strategy = manifest.strategies[key];
  if (!strategy) {
    const pkg = manifest.packages.find(
      (entry) => entry.name === key || entry.name.endsWith(`/${key}`)
    );
    if (!pkg) {
      process.stderr.write(`Unknown manifest key: ${key}\n`);
      process.exitCode = 1;
      return;
    }
    process.stdout.write(
      [
        `package: ${pkg.name}`,
        `version: ${pkg.version}`,
        `location: ${pkg.repoName}/${pkg.relativePath}`,
        `publishable: ${pkg.publishable}`,
        `depends on: ${pkg.dependsOn.join(', ') || '(none)'}`,
        '',
      ].join('\n')
    );
    return;
  }

  process.stdout.write(
    [
      `key: ${key}`,
      `package: ${strategy.package}`,
      `decision: ${strategy.decision}`,
      `publishable here: ${strategy.publishable}`,
      `reason: ${strategy.reason}`,
      `found in workspace: ${strategy.found}`,
      `location: ${strategy.location ?? '(not present)'}`,
      `version: ${strategy.version ?? '(none)'}`,
      '',
    ].join('\n')
  );
}

function parseScope(args) {
  const index = args.indexOf('--scope');
  if (index === -1) return DEFAULT_SCOPE;
  const value = args[index + 1];
  if (!value) return null;
  if (value === 'all') return 'all';
  return value
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
}

async function main() {
  const args = process.argv.slice(2);
  const scope = parseScope(args);
  if (!scope) {
    process.stderr.write('--scope requires a value such as mw-orm or all\n');
    process.exitCode = 1;
    return;
  }

  const manifest = await buildManifest(scope);

  if (args.includes('--explain')) {
    const index = args.indexOf('--explain');
    const key = args[index + 1];
    if (!key) {
      process.stderr.write('--explain requires a key\n');
      process.exitCode = 1;
      return;
    }
    explain(manifest, key);
    return;
  }

  if (args.includes('--list-sources')) {
    process.stdout.write(`${listSources(manifest)}\n`);
    return;
  }

  if (args.includes('--json')) {
    process.stdout.write(`${JSON.stringify(manifest, null, 2)}\n`);
  } else {
    process.stdout.write(`${renderText(manifest)}\n`);
  }

  if (args.includes('--check')) {
    const failures = [];
    if (manifest.cycles.length > 0) {
      failures.push(`dependency cycle: ${manifest.cycles.join(', ')}`);
    }
    if (manifest.metadataIssues > 0) {
      failures.push(`${manifest.metadataIssues} metadata issues`);
    }
    if (manifest.unknownWorkspaceRefs > 0) {
      failures.push(`${manifest.unknownWorkspaceRefs} unresolved workspace references`);
    }
    if (failures.length > 0) {
      process.stderr.write(`publish manifest check failed: ${failures.join('; ')}\n`);
      process.exitCode = 1;
    }
  }
}

await main();
