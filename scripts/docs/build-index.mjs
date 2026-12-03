#!/usr/bin/env bun
/**
 * Build area indexes from front matter and directory structure.
 * Usage: bun scripts/docs/build-index.mjs [--check]
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..', 'docs');

const CHECK_MODE = process.argv.includes('--check');

function extractFrontMatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  try {
    const yaml = match[1];
    const fm = {};
    for (const line of yaml.split('\n')) {
      const colon = line.indexOf(':');
      if (colon === -1) continue;
      const key = line.slice(0, colon).trim();
      let value = line.slice(colon + 1).trim();
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value
          .slice(1, -1)
          .split(',')
          .map((v) => v.trim())
          .map((v) => {
            if (v.startsWith('"') && v.endsWith('"')) {
              try {
                return JSON.parse(v);
              } catch {
                return v.replace(/^["']|["']$/g, '');
              }
            }
            return v.replace(/^["']|["']$/g, '');
          });
      } else if (value.startsWith('"') && value.endsWith('"')) {
        try {
          value = JSON.parse(value);
        } catch {
          value = value.replace(/^["']|["']$/g, '');
        }
      } else if (value === 'true' || value === 'false') {
        value = value === 'true';
      } else {
        value = value.replace(/^["']|["']$/g, '');
      }
      fm[key] = value;
    }
    return fm;
  } catch {
    return null;
  }
}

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

function getAreaFromPath(relPath) {
  const parts = relPath.split('/');
  // For files directly in docs/ (like CONTRACT.md), area is "root"
  // For files in subdirectories, area is the first directory
  if (parts.length === 1) return 'root';
  return parts[0];
}

function buildIndex() {
  const files = walkDir(ROOT);
  const byArea = new Map();

  for (const rel of files) {
    if (rel.startsWith('roadmap/evidence/') || rel.startsWith('guide/reference/generated/')) {
      continue; // skip evidence and generated
    }
    const full = join(ROOT, rel);
    const content = readFileSync(full, 'utf8');
    const fm = extractFrontMatter(content);
    const area = getAreaFromPath(rel);

    const entry = {
      path: rel,
      title: fm?.title || rel.replace(/\.md$/, '').replace(/-/g, ' '),
      description: fm?.description || '(no description)',
      audience: fm?.audience || 'developer',
      status: fm?.status || 'draft',
      tags: fm?.tags || [],
      generated: fm?.generated || false,
    };

    if (!byArea.has(area)) byArea.set(area, []);
    byArea.get(area).push(entry);
  }

  // Sort each area: non-generated first, then by title
  for (const [area, entries] of byArea) {
    entries.sort((a, b) => {
      if (a.generated !== b.generated) return a.generated ? 1 : -1;
      return a.title.localeCompare(b.title);
    });
  }

  return byArea;
}

function renderIndex(area, entries) {
  const lines = [
    `# ${area.charAt(0).toUpperCase() + area.slice(1)} Index`,
    '',
    `> Auto-generated from front matter. Do not edit directly.`,
    `> Run \`bun scripts/docs/build-index.mjs\` to regenerate.`,
    '',
    '| Path | Title | Status | Audience | Tags |',
    '|------|-------|--------|----------|------|',
  ];

  for (const e of entries) {
    const tags = e.tags.length ? e.tags.join(', ') : '—';
    const statusBadge =
      e.status === 'active'
        ? '✅'
        : e.status === 'draft'
          ? '📝'
          : e.status === 'deprecated'
            ? '⚠️'
            : '❄️';
    lines.push(
      `| \`${e.path}\` | ${e.title} | ${statusBadge} ${e.status} | ${e.audience} | ${tags} |`
    );
  }

  return lines.join('\n') + '\n';
}

function main() {
  const byArea = buildIndex();
  let hasChanges = false;

  for (const [area, entries] of byArea) {
    // Skip "root" area - we don't create INDEX.md in docs/ root
    if (area === 'root') continue;

    const indexPath = join(ROOT, area, 'INDEX.md');
    const newContent = renderIndex(area, entries);

    if (existsSync(indexPath)) {
      const current = readFileSync(indexPath, 'utf8');
      if (current !== newContent) {
        if (CHECK_MODE) {
          console.error(`❌ ${area}/INDEX.md is out of date`);
          hasChanges = true;
        } else {
          writeFileSync(indexPath, newContent);
          console.log(`✅ Updated ${area}/INDEX.md`);
        }
      }
    } else {
      if (CHECK_MODE) {
        console.error(`❌ ${area}/INDEX.md is missing`);
        hasChanges = true;
      } else {
        writeFileSync(indexPath, newContent);
        console.log(`✅ Created ${area}/INDEX.md`);
      }
    }
  }

  if (CHECK_MODE && hasChanges) {
    console.error('\nRun `bun scripts/docs/build-index.mjs` to fix.');
    process.exit(1);
  }

  if (!CHECK_MODE) {
    console.log('\n✅ All area indexes up to date.');
  }
}

main();
