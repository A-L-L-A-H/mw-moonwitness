import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const root = process.cwd();
const expectedVersion = '10.1.0';
const consumers = [
  'apps/board/package.json',
  'apps/docs/package.json',
  'apps/ui-catalog/package.json',
];
const npmPackages = ['@moonwitness/ui', '@moonwitness/assets'];
// @moonwitness/ui does not export ./package.json, so its installed manifest is found by
// walking up from an exported file; @moonwitness/assets exports ./manifest.json.
const resolveAnchor = {
  '@moonwitness/ui': '@moonwitness/ui/styles/tokens.css',
  '@moonwitness/assets': '@moonwitness/assets/manifest.json',
};

// 1. The duplicated workspace packages must be removed
for (const removed of ['packages/ui', 'packages/assets']) {
  assert.equal(
    existsSync(path.join(root, removed)),
    false,
    `${removed} must be removed in favour of the published npm packages`
  );
}

// 2. Each consumer must pin both published packages to the released version
for (const relative of consumers) {
  const manifest = JSON.parse(readFileSync(path.join(root, relative), 'utf8'));
  for (const packageName of npmPackages) {
    assert.equal(
      manifest.dependencies?.[packageName],
      expectedVersion,
      `${relative} must pin ${packageName} ${expectedVersion}`
    );
  }
}

// 3. The installed npm packages must resolve to the released version.
// Resolution runs from each consumer so hoisted and per-app layouts both work.
function readInstalledManifest(requireFromConsumer, packageName) {
  const anchorPath = requireFromConsumer.resolve(resolveAnchor[packageName]);
  let directory = path.dirname(anchorPath);
  while (true) {
    try {
      const candidate = JSON.parse(readFileSync(path.join(directory, 'package.json'), 'utf8'));
      if (candidate?.name === packageName) return candidate;
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
    const parentDirectory = path.dirname(directory);
    if (parentDirectory === directory) return null;
    directory = parentDirectory;
  }
}

for (const relative of consumers) {
  const requireFromConsumer = createRequire(path.join(root, relative));
  for (const packageName of npmPackages) {
    const installed = readInstalledManifest(requireFromConsumer, packageName);
    assert.ok(installed, `installed ${packageName} package.json not found for ${relative}`);
    assert.equal(
      installed.version,
      expectedVersion,
      `installed ${packageName} version ${installed.version} !== ${expectedVersion} (${relative})`
    );
  }
}

// 4. No workspace:* references to the published packages anywhere in apps/* or packages/*
function scanForWorkspacePackage(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '.next', '.git', 'dist', 'build'].includes(entry.name)) {
        scanForWorkspacePackage(full);
      }
    } else if (entry.name === 'package.json') {
      const pkg = JSON.parse(readFileSync(full, 'utf8'));
      for (const packageName of npmPackages) {
        for (const field of ['dependencies', 'devDependencies', 'peerDependencies']) {
          if (pkg[field]?.[packageName] === 'workspace:*') {
            throw new Error(`${full} still references ${packageName} as workspace:*`);
          }
        }
      }
    }
  }
}

scanForWorkspacePackage(path.join(root, 'apps'));
scanForWorkspacePackage(path.join(root, 'packages'));

console.log('✓ All npm UI and assets guardrail checks passed');
