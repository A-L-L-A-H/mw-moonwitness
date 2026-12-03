import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const navigationPath = path.join(root, 'docs/guide/navigation.json');
const baselinePath = path.join(root, 'docs/guide-budget.baseline.json');
const KiB = 1024;

// The generated model reference alone is 63% of the published guide, so the
// ceiling is set on total and per-page bytes to force the generator to split
// pages before the portal payload becomes a problem.
export const budget = { totalBytes: 300 * KiB, pageBytes: 40 * KiB };

// While the baseline exists the check fails only on growth, so the pages that
// are already over target do not block every pull request; Fase 3 removes it.
export const growthTolerance = { totalBytes: 2 * KiB, pageBytes: 1 * KiB };

export function formatBytes(bytes) {
  return `${(bytes / KiB).toFixed(1)} KiB`;
}

export function rankPages(pages) {
  return [...pages].sort((a, b) => b.bytes - a.bytes);
}

export function evaluateBudget({ pages, totalBytes }, limits = budget) {
  const failures = [];
  if (totalBytes > limits.totalBytes) {
    failures.push(
      `Guide pages total ${formatBytes(totalBytes)}, over the ${formatBytes(limits.totalBytes)} target.`
    );
  }
  for (const page of pages) {
    if (page.bytes > limits.pageBytes) {
      failures.push(
        `${page.path} is ${formatBytes(page.bytes)}, over the ${formatBytes(limits.pageBytes)} per-page target.`
      );
    }
  }
  return { failures, ranked: rankPages(pages), totalBytes };
}

export function evaluateBaseline({ pages, totalBytes }, baseline) {
  const failures = [];
  if (totalBytes > baseline.totalBytes + growthTolerance.totalBytes) {
    failures.push(
      `Guide pages grew to ${formatBytes(totalBytes)} from ${formatBytes(baseline.totalBytes)}.`
    );
  }
  const recorded = new Map((baseline.pages ?? []).map((page) => [page.path, page.bytes]));
  for (const page of pages) {
    const previous = recorded.get(page.path);
    if (previous === undefined) {
      failures.push(
        `${page.path} is a new page (${formatBytes(page.bytes)}); add it to docs/guide-budget.baseline.json.`
      );
    } else if (page.bytes > previous + growthTolerance.pageBytes) {
      failures.push(
        `${page.path} grew to ${formatBytes(page.bytes)} from ${formatBytes(previous)}.`
      );
    }
  }
  const current = new Set(pages.map((page) => page.path));
  for (const page of baseline.pages ?? []) {
    if (!current.has(page.path)) {
      failures.push(`${page.path} left the guide; remove it from docs/guide-budget.baseline.json.`);
    }
  }
  return { failures, ranked: rankPages(pages), totalBytes };
}

export function renderReport({ ranked, totalBytes, mode }, limits = budget) {
  const label =
    mode === 'baseline' ? `baseline, target ${formatBytes(limits.totalBytes)}` : 'target';
  return `${[
    `Guide pages: ${formatBytes(totalBytes)} across ${ranked.length} pages (${label}).`,
    `Largest pages (per-page target ${formatBytes(limits.pageBytes)}):`,
    ...ranked.slice(0, 8).map((page) => `- ${formatBytes(page.bytes)}  ${page.path}`),
  ].join('\n')}\n`;
}

export async function readNavigationTargets(filePath = navigationPath) {
  const navigation = JSON.parse(await readFile(filePath, 'utf8'));
  if (!Array.isArray(navigation?.sections)) {
    throw new Error('docs/guide/navigation.json requires a sections array');
  }
  return navigation.sections.flatMap((section) =>
    Array.isArray(section?.items) ? section.items.map((item) => String(item?.path ?? '')) : []
  );
}

export async function readBaseline(filePath = baselinePath) {
  try {
    const parsed = JSON.parse(await readFile(filePath, 'utf8'));
    if (parsed?.schemaVersion !== 1 || typeof parsed.totalBytes !== 'number') {
      throw new Error('docs/guide-budget.baseline.json requires schemaVersion 1 and totalBytes');
    }
    return parsed;
  } catch (error) {
    if (error?.code === 'ENOENT') return undefined;
    throw error;
  }
}

// Reading the navigation targets directly keeps the check independent of the
// build, so the guardrail can run before anything is compiled.
export async function measureGuidePages(pagePaths, repositoryRoot = root) {
  const pages = [];
  for (const pagePath of pagePaths) {
    const absolute = path.join(repositoryRoot, ...pagePath.split('/'));
    try {
      const info = await stat(absolute);
      if (!info.isFile()) throw new Error(`Guide page is not a file: ${pagePath}`);
      pages.push({ path: pagePath, bytes: info.size });
    } catch {
      throw new Error(`Guide page is missing: ${pagePath}`);
    }
  }
  return { pages, totalBytes: pages.reduce((total, page) => total + page.bytes, 0) };
}

export async function checkGuideBudget({
  repositoryRoot = root,
  navigationFilePath = navigationPath,
  baselineFilePath = baselinePath,
  report = false,
} = {}) {
  const measured = await measureGuidePages(
    await readNavigationTargets(navigationFilePath),
    repositoryRoot
  );
  if (report) {
    return {
      ...measured,
      ranked: rankPages(measured.pages),
      mode: 'target',
      failures: [],
    };
  }
  const baseline = await readBaseline(baselineFilePath);
  if (baseline) return { ...evaluateBaseline(measured, baseline), mode: 'baseline' };
  return { ...evaluateBudget(measured), mode: 'target' };
}

async function main() {
  const report = process.argv.includes('--report');
  const result = await checkGuideBudget({ report });
  if (report) {
    process.stdout.write(renderReport(result));
    return;
  }
  if (result.failures.length > 0) {
    process.stderr.write(`${result.failures.join('\n')}\n`);
    process.exitCode = 1;
    return;
  }
  process.stdout.write(renderReport(result));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : 'Guide budget failed'}\n`);
    process.exitCode = 1;
  });
}
