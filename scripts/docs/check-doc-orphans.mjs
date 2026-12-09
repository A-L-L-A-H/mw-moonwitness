import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { listMarkdownFiles, stripFencedCode } from '../check-docs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const allowlistFile = path.join(root, 'docs/doc-orphans.allow.json');
const linkPattern = /!?\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/gu;

// Root entry points are reachable without an inbound link: every reader starts
// from one of them, so requiring a link into them would be circular. A workspace
// unit's README/AGENTS file is read from the package directory itself, never
// from another page.
export const implicitRoots = [
  /^README\.md$/u,
  /^docs\/README\.md$/u,
  /^docs\/operations\/README\.md$/u,
  /(?:^|\/)AGENTS\.md$/u,
];
export const implicitRootPatterns = [
  /^apps\/[^/]+\/README\.md$/u,
  /^packages\/[^/]+\/README\.md$/u,
];

// Roadmap evidence is reached from docs/roadmap/tasks.json, never from prose,
// so it can never satisfy an inbound-markdown-link rule. Agent memory is not
// documentation.
export const ignoredPrefixes = [
  'docs/roadmap/evidence/',
  'docs/guide/reference/generated/models/',
  '.workbuddy-ai/',
  '.github/',
  '.plan/',
  '.ecc/',
  'mw-moonwitness/.plan/',
  'scratch/',
  'memory/',
];

export function isImplicitRoot(file) {
  return (
    implicitRoots.some((pattern) => pattern.test(file)) ||
    implicitRootPatterns.some((pattern) => pattern.test(file))
  );
}

export function collectMarkdownLinkTargets(source) {
  const targets = [];
  for (const match of stripFencedCode(source).matchAll(linkPattern)) {
    const rawTarget = match[1].replace(/^<|>$/gu, '');
    if (!rawTarget || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/iu.test(rawTarget)) continue;
    const rawPath = rawTarget.split('#')[0].split('?')[0];
    if (rawPath) targets.push(decodeURIComponent(rawPath));
  }
  return targets;
}

export function resolveMarkdownTarget(fromFile, target, repositoryRoot) {
  const resolved = path.resolve(path.dirname(fromFile), target);
  const relativePath = path.relative(repositoryRoot, resolved);
  if (
    relativePath === '..' ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    return undefined;
  }
  return relativePath.replaceAll(path.sep, '/');
}

export async function findOrphanDocuments(
  markdownFiles,
  repositoryRoot,
  { ignored = ignoredPrefixes } = {}
) {
  const relativeFiles = markdownFiles
    .map((file) => path.relative(repositoryRoot, file).replaceAll(path.sep, '/'))
    .filter((file) => !ignored.some((prefix) => file.startsWith(prefix)));
  const candidates = new Set(relativeFiles);
  const linked = new Set();
  for (const file of markdownFiles) {
    const source = await readFile(file, 'utf8');
    for (const target of collectMarkdownLinkTargets(source)) {
      const resolved = resolveMarkdownTarget(file, target, repositoryRoot);
      if (resolved && candidates.has(resolved)) linked.add(resolved);
    }
  }
  return relativeFiles.filter((file) => !linked.has(file) && !isImplicitRoot(file)).sort();
}

export function evaluateOrphans(orphans, allowed) {
  const orphanSet = new Set(orphans);
  const allowedSet = new Set(allowed);
  return {
    unexpected: orphans.filter((file) => !allowedSet.has(file)),
    stale: allowed.filter((file) => !orphanSet.has(file)),
  };
}

export async function readOrphanAllowlist(filePath = allowlistFile) {
  const parsed = JSON.parse(await readFile(filePath, 'utf8'));
  if (parsed?.schemaVersion !== 1 || !Array.isArray(parsed.allowed)) {
    throw new Error('docs/doc-orphans.allow.json requires schemaVersion 1 and an allowed array');
  }
  return parsed.allowed;
}

export async function checkDocOrphans({
  repositoryRoot = root,
  allowlistFilePath,
  report = false,
} = {}) {
  const markdownFiles = await listMarkdownFiles(repositoryRoot);
  const orphans = await findOrphanDocuments(markdownFiles, repositoryRoot);
  if (report) return { markdownFiles: markdownFiles.length, orphans };
  const allowed = await readOrphanAllowlist(allowlistFilePath);
  return { markdownFiles: markdownFiles.length, orphans, ...evaluateOrphans(orphans, allowed) };
}

async function main() {
  const report = process.argv.includes('--report');
  const result = await checkDocOrphans({ report });
  if (report) {
    const lines = [
      `Found ${result.orphans.length} orphan document(s) among ${result.markdownFiles} tracked Markdown files.`,
      ...result.orphans.map((file) => `- ${file}`),
    ];
    process.stdout.write(`${lines.join('\n')}\n`);
    return;
  }
  const failures = [];
  if (result.unexpected.length > 0) {
    failures.push(
      `Unlinked document(s) must be linked from another page or listed in docs/doc-orphans.allow.json:`,
      ...result.unexpected.map((file) => `- ${file}`)
    );
  }
  if (result.stale.length > 0) {
    failures.push(
      `docs/doc-orphans.allow.json lists document(s) that are no longer orphaned; remove them:`,
      ...result.stale.map((file) => `- ${file}`)
    );
  }
  if (failures.length > 0) {
    process.stderr.write(`${failures.join('\n')}\n`);
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    `Checked ${result.markdownFiles} Markdown files; no unlisted orphan documents (${result.orphans.length} allowlisted).\n`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    process.stderr.write(
      `${error instanceof Error ? error.message : 'Orphan document check failed'}\n`
    );
    process.exitCode = 1;
  });
}
