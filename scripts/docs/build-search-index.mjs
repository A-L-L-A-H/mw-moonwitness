#!/usr/bin/env bun
/**
 * Build a deterministic heading-level search index from the guide bundle.
 * Usage: bun scripts/docs/build-search-index.mjs [--check]
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import GithubSlugger from 'github-slugger';
import { stripFencedCode } from '../check-docs.mjs';
import { createGuideBundle, stripFrontMatter } from './build-guide.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const defaultBundlePath = path.join(root, 'dist/docs/guide.bundle.json');
const defaultOutputPath = path.join(root, 'dist/docs/search-index.json');
const navigationPath = path.join(root, 'docs/guide/navigation.json');
const metadataPath = path.join(root, 'docs/guide/reference/generated/generated-platform.json');

function stripInlineHtmlTags(value) {
  let result = '';
  for (let index = 0; index < value.length; index += 1) {
    const character = value[index];
    const next = value[index + 1] ?? '';
    const mayStartTag = character === '<' && /[A-Za-z!?/]/u.test(next);
    if (mayStartTag) {
      const tagEnd = value.indexOf('>', index + 1);
      if (tagEnd !== -1) {
        index = tagEnd;
        continue;
      }
    }
    result += character;
  }
  return result;
}

export function cleanHeadingText(rawHeading) {
  if (typeof rawHeading !== 'string') return '';
  return stripInlineHtmlTags(
    rawHeading
      .replace(/[ \t]+#+[ \t]*$/u, '')
      .replace(/!\[([^\]]*)\]\([^)]*\)/gu, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/gu, '$1')
      .replace(/\[([^\]]+)\]\[[^\]]*\]/gu, '$1')
  )
    .replace(/`([^`]*)`/gu, '$1')
    .replace(/(\*\*|__)(.*?)\1/gu, '$2')
    .replace(/(\*|_)(?=\S)(.*?)(?<=\S)\1/gu, (match, marker, inner, offset, source) => {
      const before = offset > 0 ? source[offset - 1] : '';
      const after = source[offset + match.length] ?? '';
      if (marker === '_' && (/\w/u.test(before) || /\w/u.test(after))) {
        return match;
      }
      return inner;
    })
    .replace(/~~(.*?)~~/gu, '$1')
    .trim();
}

export function routeForGuidePath(sourcePath) {
  if (
    typeof sourcePath !== 'string' ||
    !sourcePath.startsWith('docs/guide/') ||
    !sourcePath.endsWith('.md') ||
    sourcePath.includes('\\') ||
    sourcePath.split('/').some((part) => !part || part === '.' || part === '..')
  ) {
    throw new Error(`Invalid guide page path: ${String(sourcePath)}`);
  }
  return `/guide/${sourcePath.replace(/^docs\/guide\//u, '').replace(/\.md$/u, '')}`;
}

export const routeFor = routeForGuidePath;

export function extractHeadings(markdown, route = '') {
  if (typeof markdown !== 'string') {
    throw new Error('Markdown content must be a string.');
  }
  const normalized = stripFencedCode(markdown.replace(/\r\n?/gu, '\n'));
  const slugger = new GithubSlugger();
  const headings = [];

  for (const match of normalized.matchAll(/^ {0,3}(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/gmu)) {
    const level = match[1].length;
    const title = cleanHeadingText(match[2]);
    if (!title) continue;
    const slug = slugger.slug(title);
    if (!slug) continue;
    const anchor = `#${slug}`;
    const href = route ? `${route}${anchor}` : anchor;
    headings.push({
      level,
      title,
      text: title,
      slug,
      anchor,
      href,
    });
  }

  return headings;
}

export function createSearchIndex(bundle) {
  if (
    bundle?.schemaVersion !== 1 ||
    typeof bundle.sourceFingerprint !== 'string' ||
    bundle.sourceFingerprint.trim().length === 0 ||
    !Array.isArray(bundle.sections) ||
    bundle.sections.length === 0
  ) {
    throw new Error('Search index build received invalid guide bundle metadata.');
  }

  const seenPaths = new Set();
  const pages = [];

  for (const section of bundle.sections) {
    if (
      typeof section?.title !== 'string' ||
      section.title.trim().length === 0 ||
      !Array.isArray(section.items) ||
      section.items.length === 0
    ) {
      throw new Error('Search index section requires a title and non-empty item list.');
    }
    for (const item of section.items) {
      if (typeof item?.title !== 'string' || item.title.trim().length === 0) {
        throw new Error(`Guide page item requires a title: ${String(item?.path)}`);
      }
      const route = routeForGuidePath(item.path);
      if (seenPaths.has(item.path)) {
        throw new Error(`Duplicate guide page path in bundle: ${item.path}`);
      }
      seenPaths.add(item.path);
      if (typeof item.markdown !== 'string') {
        throw new Error(`Guide page markdown is missing: ${item.path}`);
      }
      const headings = extractHeadings(item.markdown, route);
      pages.push({
        title: item.title,
        kind: typeof item.kind === 'string' ? item.kind : 'reference',
        section: section.title,
        path: item.path,
        route,
        headings,
      });
    }
  }

  return {
    schemaVersion: 1,
    sourceFingerprint: bundle.sourceFingerprint,
    pages,
  };
}

export const buildSearchIndexFromBundle = createSearchIndex;

export function renderSearchIndexJson(bundle) {
  return `${JSON.stringify(createSearchIndex(bundle), null, 2)}\n`;
}

async function loadGuideBundleFromWorkspace() {
  const [navigationSource, metadataSource] = await Promise.all([
    readFile(navigationPath, 'utf8'),
    readFile(metadataPath, 'utf8'),
  ]);
  const navigation = JSON.parse(navigationSource);
  const metadata = JSON.parse(metadataSource);
  const relativePaths = navigation.sections.flatMap((section) =>
    (section?.items ?? []).map((item) => item?.path)
  );
  const entries = await Promise.all(
    relativePaths.map(async (relativePath) => [
      relativePath,
      stripFrontMatter(await readFile(path.join(root, ...relativePath.split('/')), 'utf8')),
    ])
  );
  return createGuideBundle(navigation, Object.fromEntries(entries), metadata.generatedFromSha256);
}

export async function loadGuideBundle(customBundlePath) {
  if (customBundlePath) {
    return JSON.parse(await readFile(customBundlePath, 'utf8'));
  }
  try {
    return JSON.parse(await readFile(defaultBundlePath, 'utf8'));
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    return loadGuideBundleFromWorkspace();
  }
}

export async function buildSearchIndex({
  check = false,
  bundlePath: customBundlePath,
  outputPath: customOutputPath,
} = {}) {
  const bundle = await loadGuideBundle(customBundlePath);
  const output = renderSearchIndexJson(bundle);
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
      throw new Error('Failed to read search index file', { cause: error });
    }
    if (existing !== output) {
      throw new Error(
        `${path.relative(root, targetPath)} is out of date; run bun scripts/docs/build-search-index.mjs.`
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
  buildSearchIndex({ check })
    .then((written) => {
      process.stdout.write(
        written
          ? 'Built dist/docs/search-index.json.\n'
          : 'dist/docs/search-index.json is up to date.\n'
      );
    })
    .catch((error) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    });
}
