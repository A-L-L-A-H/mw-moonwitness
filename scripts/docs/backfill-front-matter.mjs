#!/usr/bin/env bun
/**
 * Backfill front matter into hand-authored docs that lack it.
 * One-time migration helper. Safe to re-run: skips files with existing front matter.
 * Usage: bun scripts/docs/backfill-front-matter.mjs [--dry-run]
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..', 'docs');
const DRY_RUN = process.argv.includes('--dry-run');

const AUDIENCE_BY_AREA = {
  guide: 'user',
  engineering: 'developer',
  operations: 'operator',
  roadmap: 'developer',
  design: 'developer',
  decisions: 'developer',
  testing: 'developer',
  architecture: 'developer',
  knowledge: 'developer',
  addons: 'developer',
  agents: 'agent',
  governance: 'developer',
  planning: 'developer',
  schema: 'developer',
  archive: 'developer',
};

const STATUS_BY_AREA = {
  archive: 'frozen',
};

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

function hasFrontMatter(content) {
  return /^---\r?\n[\s\S]*?\r?\n---/.test(content);
}

function normalizeRel(rel) {
  return rel.replace(/\\/g, '/');
}

function getArea(rel) {
  const parts = normalizeRel(rel).split('/');
  return parts.length === 1 ? 'root' : parts[0];
}

function getTitle(content, rel) {
  const h1 = content.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].trim().slice(0, 120);
  return normalizeRel(rel).replace(/\.md$/, '').split('/').pop().replace(/[-_]/g, ' ');
}

function getDescription(content, title) {
  // First non-empty paragraph after the H1, skipping other headings/lists/code.
  const lines = content.split(/\r?\n/);
  let afterH1 = false;
  const paragraph = [];
  for (const line of lines) {
    if (!afterH1) {
      if (/^#\s+/.test(line)) afterH1 = true;
      continue;
    }
    const trimmed = line.trim();
    if (trimmed === '') {
      if (paragraph.length) break;
      continue;
    }
    if (/^(#|>|\||```|- |\* |\d+\.)/.test(trimmed)) {
      if (paragraph.length) break;
      continue;
    }
    paragraph.push(trimmed);
    if (paragraph.join(' ').length > 260) break;
  }
  let desc = paragraph
    .join(' ')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (desc.length < 10) {
    desc = `Dokumentasi ${title}: panduan, kontrak, dan catatan teknis terkait.`;
  }
  return desc.slice(0, 300);
}

function getTags(rel, content) {
  const area = getArea(rel);
  const name = normalizeRel(rel).split('/').pop().replace(/\.md$/, '').toLowerCase();
  const tags = new Set([area === 'root' ? 'docs' : area]);
  for (const part of name.split(/[-_]/)) {
    if (part.length >= 3 && /^[a-z0-9]+$/.test(part)) tags.add(part);
  }
  // Add a few domain tags from common terms
  for (const term of [
    'workflow',
    'release',
    'security',
    'addon',
    'api',
    'model',
    'storage',
    'whatsapp',
    'roadmap',
    'test',
    'docs',
  ]) {
    if (content.toLowerCase().includes(term) && tags.size < 8) tags.add(term);
  }
  return [...tags].slice(0, 8);
}

function quote(value) {
  return JSON.stringify(value);
}

function main() {
  const files = walkDir(ROOT);
  let changed = 0;
  let skipped = 0;

  for (const rel of files) {
    const norm = normalizeRel(rel);
    if (
      norm.includes('/evidence/') ||
      norm.startsWith('guide/reference/generated/') ||
      norm === 'README.md'
    ) {
      skipped++;
      continue;
    }
    const full = join(ROOT, rel);
    const content = readFileSync(full, 'utf8');
    if (hasFrontMatter(content)) {
      skipped++;
      continue;
    }

    const area = getArea(rel);
    const title = getTitle(content, rel);
    const description = getDescription(content, title);
    const audience = AUDIENCE_BY_AREA[area] || 'developer';
    const status = STATUS_BY_AREA[area] || 'active';
    const owner = area === 'root' ? 'engineering' : area;
    const tags = getTags(rel, content);
    const generated = norm.startsWith('guide/reference/generated/');

    const fm = [
      '---',
      `title: ${quote(title)}`,
      `description: ${quote(description)}`,
      `audience: ${quote(audience)}`,
      `status: ${quote(status)}`,
      `owner: ${quote(owner)}`,
      `lastVerified: "2026-12-03"`,
      `tags: [${tags.map(quote).join(', ')}]`,
      `generated: ${generated}`,
      '---',
      '',
    ].join('\n');

    if (DRY_RUN) {
      console.log(`[dry-run] ${norm}`);
    } else {
      writeFileSync(full, fm + content);
      console.log(`✅ ${norm}`);
    }
    changed++;
  }

  console.log(`\n${DRY_RUN ? 'Would update' : 'Updated'} ${changed} file(s), skipped ${skipped}.`);
}

main();
