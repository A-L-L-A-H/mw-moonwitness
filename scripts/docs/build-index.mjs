#!/usr/bin/env bun
/**
 * Build area indexes from front matter and directory structure.
 * Usage: bun scripts/docs/build-index.mjs [--check]
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter } from './front-matter.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..', 'docs');

const CHECK_MODE = process.argv.includes('--check');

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
  const parts = relPath.replace(/\\/g, '/').split('/');
  // For files directly in docs/ (like CONTRACT.md), area is "root"
  // For files in subdirectories, area is the first directory
  if (parts.length === 1) return 'root';
  return parts[0];
}

function buildIndex() {
  const files = walkDir(ROOT);
  const byArea = new Map();

  for (const rel of files) {
    const norm = rel.replace(/\\/g, '/');
    if (norm.includes('/evidence/') || norm.startsWith('guide/reference/generated/')) {
      continue; // skip evidence and generated
    }
    // The generated area index is not its own entry.
    if (norm.endsWith('/INDEX.md')) continue;
    const full = join(ROOT, rel);
    const content = readFileSync(full, 'utf8');
    const fm = parseFrontMatter(content);
    const area = getAreaFromPath(rel);

    const entry = {
      path: norm,
      title: fm?.title || rel.replace(/\.md$/, '').replace(/-/g, ' '),
      description: fm?.description || '(no description)',
      audience: fm?.audience || 'developer',
      status: fm?.status || 'draft',
      tags: fm?.tags || [],
      lastVerified: fm?.lastVerified || '',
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
  const title = `${area.charAt(0).toUpperCase() + area.slice(1)} Index`;
  // Deterministic: newest lastVerified in the area, never the build clock.
  const lastVerified =
    entries
      .map((entry) => entry.lastVerified)
      .filter((value) => /^\d{4}-\d{2}-\d{2}$/u.test(value))
      .sort()
      .at(-1) ?? '1970-01-01';
  const frontMatter = [
    '---',
    `title: "${title}"`,
    `description: "Generated index of every document in docs/${area}, built from each page's front matter."`,
    'audience: "developer"',
    'status: "active"',
    `owner: "${area}"`,
    `lastVerified: "${lastVerified}"`,
    `tags: ["index", "${area}"]`,
    'generated: true',
    '---',
    '',
  ];
  const lines = [
    ...frontMatter,
    `# ${title}`,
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
    // The guide owns a hand-authored index.md that case-insensitively collides
    // with the generated name on Windows, so its index stays curated.
    if (area === 'guide') continue;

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
