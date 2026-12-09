import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { listMarkdownFiles, stripFencedCode } from '../check-docs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const allowlistFile = path.join(root, 'docs/doc-scripts.allow.json');
const packageFile = path.join(root, 'package.json');

// Only commands written as code are checked: prose such as "the bun run
// workspace" describes a concept, not an invocation a reader will copy.
const inlineCodePattern = /(?<!`)`([^`\n]+)`(?!`)/gu;
const fencedCodePattern = /^ {0,3}(```+|~~~+)[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*$/gmu;
const runPattern = /\bbun run +([A-Za-z0-9:_.-]+)([/\\]?)/gu;

// `bun run <path>` invokes a file, not a package script, so only bare names are
// resolved against package.json.
export function extractBunRunTargets(source) {
  const targets = [];
  const segments = [
    ...[...source.matchAll(fencedCodePattern)].map((match) => match[0]),
    ...[...stripFencedCode(source).matchAll(inlineCodePattern)].map((match) => match[1]),
  ];
  for (const body of segments) {
    for (const match of body.matchAll(runPattern)) {
      if (match[2]) continue;
      const name = match[1].replace(/[.,;:)\]]+$/u, '');
      if (name && !name.includes('/') && !name.includes('\\') && !name.includes('.')) {
        targets.push(name);
      }
    }
  }
  return targets;
}

export async function collectUnknownScriptReferences(markdownFiles, repositoryRoot, knownScripts) {
  const known = new Set(knownScripts);
  const findings = [];
  for (const file of markdownFiles) {
    const source = await readFile(file, 'utf8');
    const seen = new Set();
    for (const name of extractBunRunTargets(source)) {
      if (known.has(name) || seen.has(name)) continue;
      seen.add(name);
      findings.push({
        file: path.relative(repositoryRoot, file).replaceAll(path.sep, '/'),
        script: name,
      });
    }
  }
  return findings.sort((a, b) => a.file.localeCompare(b.file) || a.script.localeCompare(b.script));
}

export function referenceKey(finding) {
  return `${finding.file}#${finding.script}`;
}

export function evaluateScriptReferences(findings, allowed) {
  const allowedSet = new Set(allowed);
  const keys = findings.map(referenceKey);
  return {
    unexpected: findings.filter((finding) => !allowedSet.has(referenceKey(finding))),
    stale: allowed.filter((key) => !keys.includes(key)),
  };
}

export async function readScriptAllowlist(filePath = allowlistFile) {
  const parsed = JSON.parse(await readFile(filePath, 'utf8'));
  if (parsed?.schemaVersion !== 1 || !Array.isArray(parsed.allowed)) {
    throw new Error('docs/doc-scripts.allow.json requires schemaVersion 1 and an allowed array');
  }
  return parsed.allowed;
}

export async function checkDocScripts({
  repositoryRoot = root,
  allowlistFilePath,
  report = false,
} = {}) {
  const { scripts: knownScripts } = JSON.parse(
    await readFile(path.join(repositoryRoot, 'package.json'), 'utf8')
  );
  const ignoredPrefixes = ['.plan/', '.ecc/', 'mw-moonwitness/.plan/', 'scratch/'];
  const markdownFiles = (await listMarkdownFiles(repositoryRoot)).filter((file) => {
    const rel = path.relative(repositoryRoot, file).replaceAll(path.sep, '/');
    return !ignoredPrefixes.some((prefix) => rel.startsWith(prefix));
  });
  const findings = await collectUnknownScriptReferences(
    markdownFiles,
    repositoryRoot,
    Object.keys(knownScripts ?? {})
  );
  if (report) return { markdownFiles: markdownFiles.length, findings };
  const allowed = await readScriptAllowlist(allowlistFilePath ?? allowlistFile);
  return {
    markdownFiles: markdownFiles.length,
    findings,
    ...evaluateScriptReferences(findings, allowed),
  };
}

function describe(finding) {
  return `- ${finding.file}: bun run ${finding.script}`;
}

async function main() {
  const report = process.argv.includes('--report');
  const result = await checkDocScripts({ report });
  if (report) {
    process.stdout.write(
      `${[
        `Found ${result.findings.length} unknown bun run target(s) among ${result.markdownFiles} Markdown files.`,
        ...result.findings.map(describe),
      ].join('\n')}\n`
    );
    return;
  }
  const failures = [];
  if (result.unexpected.length > 0) {
    failures.push(
      'Documentation references package scripts that do not exist. Fix the command or record it in docs/doc-scripts.allow.json:',
      ...result.unexpected.map(describe)
    );
  }
  if (result.stale.length > 0) {
    failures.push(
      'docs/doc-scripts.allow.json lists references that no longer appear; remove them:',
      ...result.stale.map((key) => `- ${key}`)
    );
  }
  if (failures.length > 0) {
    process.stderr.write(`${failures.join('\n')}\n`);
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    `Checked ${result.markdownFiles} Markdown files; every bun run target exists (${result.findings.length} allowlisted).\n`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : 'Script reference failed'}\n`);
    process.exitCode = 1;
  });
}
