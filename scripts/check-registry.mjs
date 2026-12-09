#!/usr/bin/env bun
// Verifies every publishable @moonwitness workspace package resolves at its local version on npm.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? join(import.meta.dir, '..', '..', 'mw-orm'));
const packagesDir = join(root, 'packages');
const targets = readdirSync(packagesDir)
  .map((dir) => join(packagesDir, dir, 'package.json'))
  .filter((file) => existsSync(file))
  .map((file) => JSON.parse(readFileSync(file, 'utf8')))
  .filter((pkg) => pkg.name?.startsWith('@moonwitness/') && !pkg.private);

let bad = 0;
for (const pkg of targets) {
  const res = await fetch(`https://registry.npmjs.org/${pkg.name.replace('/', '%2f')}`);
  if (!res.ok) {
    console.error(`MISSING ${pkg.name}@${pkg.version} (http ${res.status})`);
    bad++;
    continue;
  }
  const doc = await res.json();
  if (!doc.versions?.[pkg.version]) {
    console.error(`MISSING ${pkg.name}@${pkg.version} (registry does not serve that version)`);
    bad++;
    continue;
  }
  console.log(`OK ${pkg.name}@${pkg.version} latest=${doc['dist-tags']?.latest}`);
}

console.log(
  bad === 0
    ? `REGISTRY OK: ${targets.length} packages.`
    : `REGISTRY FAIL: ${bad}/${targets.length}.`
);
process.exit(bad === 0 ? 0 : 1);
