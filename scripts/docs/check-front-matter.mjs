#!/usr/bin/env bun
/**
 * Validate front matter against schema.
 * Usage: bun scripts/docs/check-front-matter.mjs [--strict]
 * --strict: validate all files (not just changed)
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter } from './front-matter.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..', 'docs');

const STRICT_MODE = process.argv.includes('--strict');

const VALID_AUDIENCES = ['user', 'developer', 'operator', 'agent'];
const VALID_STATUSES = ['active', 'draft', 'deprecated', 'frozen'];
const VALID_OWNERS = [
  'guide',
  'engineering',
  'operations',
  'roadmap',
  'design',
  'decisions',
  'testing',
  'architecture',
  'knowledge',
  'addons',
  'agents',
  'governance',
  'planning',
  'schema',
  'archive',
  'root',
];

function walkDir(dir, base = '') {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = join(base, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walkDir(full, rel));
    } else if (extname(entry) === '.md') {
      files.push(rel);
    }
  }
  return files;
}

function validateFrontMatter(fm, file) {
  const errors = [];

  if (!fm.title || typeof fm.title !== 'string' || fm.title.length > 120) {
    errors.push('title: required, max 120 chars');
  }
  if (
    !fm.description ||
    typeof fm.description !== 'string' ||
    fm.description.length < 10 ||
    fm.description.length > 300
  ) {
    errors.push('description: required, 10-300 chars');
  }
  if (!VALID_AUDIENCES.includes(fm.audience)) {
    errors.push(`audience: must be one of ${VALID_AUDIENCES.join(', ')}`);
  }
  if (!VALID_STATUSES.includes(fm.status)) {
    errors.push(`status: must be one of ${VALID_STATUSES.join(', ')}`);
  }
  if (!VALID_OWNERS.includes(fm.owner)) {
    errors.push(`owner: must be one of ${VALID_OWNERS.join(', ')}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.lastVerified)) {
    errors.push('lastVerified: required, format YYYY-MM-DD');
  }
  if (!Array.isArray(fm.tags) || fm.tags.length === 0) {
    errors.push('tags: required, non-empty array');
  }
  if (typeof fm.generated !== 'boolean') {
    errors.push('generated: required, boolean');
  }

  return errors;
}

function main() {
  const files = walkDir(ROOT);
  // Also check root README.md
  const repoRoot = join(__dirname, '..', '..');
  const rootReadme = join(repoRoot, 'README.md');
  const allFiles = [...files, 'README.md'];
  let totalErrors = 0;
  let checked = 0;

  for (const rel of allFiles) {
    const norm = rel.replace(/\\/g, '/');
    // Evidence and generated files are frozen artifacts, not hand-authored docs.
    if (norm.includes('/evidence/') || norm.startsWith('guide/reference/generated/')) {
      continue;
    }

    const full = rel === 'README.md' ? join(repoRoot, rel) : join(ROOT, rel);
    const content = readFileSync(full, 'utf8');
    const fm = parseFrontMatter(content);

    if (!fm) {
      console.error(`❌ ${rel}: missing front matter`);
      totalErrors++;
      continue;
    }

    const errors = validateFrontMatter(fm, rel);
    if (errors.length > 0) {
      console.error(`❌ ${rel}:`);
      for (const e of errors) console.error(`   - ${e}`);
      totalErrors += errors.length;
    }

    checked++;
  }

  console.log(`\nChecked ${checked} file(s), ${totalErrors} error(s).`);

  if (totalErrors > 0) {
    if (STRICT_MODE) {
      console.error('\nRun with --strict to check all files including evidence/generated.');
    }
    process.exit(1);
  }

  console.log('✅ All front matter valid.');
}

main();
