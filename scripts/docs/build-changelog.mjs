#!/usr/bin/env bun
/**
 * Build a deterministic JSON representation of the root CHANGELOG.md.
 * Usage: bun scripts/docs/build-changelog.mjs [--check]
 */

import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const defaultSourcePath = path.join(root, 'CHANGELOG.md');
const defaultOutputPath = path.join(root, 'dist/docs/changelog.json');
const releaseHeadingPattern = /^## \[(?<version>[^\]]+)\] - (?<date>\d{4}-\d{2}-\d{2})\s*$/u;
const markdownLinkPattern = /\[(?<label>[^\]]+)\]\((?<url>https?:\/\/[^\s)]+)\)/gu;
const compareDefinitionPattern = /^\[(?<label>[^\]]+)\]:\s+(?<url>https?:\/\/\S+)\s*$/u;

function normalizeNewlines(source) {
  return source.replace(/\r\n?/gu, '\n');
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isCompareUrl(url) {
  return url.includes('/compare/');
}

function compareLinksFromLine(line) {
  const links = [];
  for (const match of line.matchAll(markdownLinkPattern)) {
    const { label, url } = match.groups ?? {};
    if (label && url && isCompareUrl(url)) links.push({ label, url });
  }
  return links;
}

export function parseChangelog(source) {
  if (typeof source !== 'string') {
    throw new Error('Changelog source must be text.');
  }
  const normalized = normalizeNewlines(source);
  const lines = normalized.split('\n');
  const releases = [];
  let current = null;
  let seenRelease = false;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.startsWith('## ')) {
      const match = releaseHeadingPattern.exec(line);
      if (!match?.groups) {
        throw new Error(`Cannot parse release heading at line ${index + 1}: ${line}`);
      }
      seenRelease = true;
      current = {
        version: match.groups.version,
        date: match.groups.date,
        heading: line,
        entries: [],
      };
      releases.push(current);
      continue;
    }
    if (!current) continue;
    if (/^### /u.test(line)) {
      current.entries.push({ heading: line.slice(4).trim(), detail: '' });
      continue;
    }
    if (/^[-*] /u.test(line)) {
      current.entries.push({ detail: line.replace(/^[-*] /u, '').trim() });
      continue;
    }
    if (line.trim() === '') {
      const lastEntry = current.entries.at(-1);
      if (lastEntry) lastEntry.detail = lastEntry.detail.trim();
    }
  }

  for (const release of releases) {
    for (const entry of release.entries) {
      entry.detail = entry.detail.trim();
    }
  }

  if (!seenRelease) {
    throw new Error('Changelog contains no release headings.');
  }
  if (releases.length === 0) {
    throw new Error('Changelog contains no releases.');
  }

  // Extract compare links from reference-style definitions at the end of the file
  const compareLinks = new Map();
  for (const line of lines) {
    const match = compareDefinitionPattern.exec(line);
    if (match?.groups) {
      compareLinks.set(match.groups.label, match.groups.url);
    }
  }

  // Attach compare links to releases by matching version in label
  for (const release of releases) {
    for (const [label, url] of compareLinks) {
      if (label.includes(release.version)) {
        release.compare = url;
        break;
      }
    }
  }

  return {
    schemaVersion: 1,
    sourceFingerprint: createHash('sha256').update(normalized).digest('hex'),
    releases,
  };
}

export function renderChangelogJson(source) {
  return `${JSON.stringify(parseChangelog(source), null, 2)}\n`;
}

export async function buildChangelog({
  check = false,
  sourcePath: customSourcePath,
  outputPath: customOutputPath,
} = {}) {
  const source = await readFile(customSourcePath ?? defaultSourcePath, 'utf8');
  const output = renderChangelogJson(source);
  const targetPath = customOutputPath ?? defaultOutputPath;
  if (check) {
    let existing;
    try {
      existing = await readFile(targetPath, 'utf8');
    } catch (error) {
      if (error?.code === 'ENOENT') {
        throw new Error(`${path.relative(root, targetPath)} is missing; run the generator first.`, {
          cause: error,
        });
      }
      throw new Error('Failed to read changelog file', { cause: error });
    }
    if (existing !== output) {
      throw new Error(
        `${path.relative(root, targetPath)} is out of date; run bun scripts/docs/build-changelog.mjs.`
      );
    }
    return false;
  }
  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, output);
  return true;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const check = process.argv.includes('--check');
  buildChangelog({ check })
    .then((written) => {
      process.stdout.write(
        written ? 'Built dist/docs/changelog.json.\n' : 'dist/docs/changelog.json is up to date.\n'
      );
    })
    .catch((error) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    });
}
