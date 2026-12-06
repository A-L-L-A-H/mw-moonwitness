import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  buildSearchIndex,
  cleanHeadingText,
  createSearchIndex,
  extractHeadings,
  renderSearchIndexJson,
  routeForGuidePath,
} from './build-search-index.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const navigationPath = path.join(root, 'docs/guide/navigation.json');
const searchIndexPath = path.join(root, 'dist/docs/search-index.json');

async function temporaryDirectory(t, prefix) {
  const directory = await mkdtemp(path.join(os.tmpdir(), prefix));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('generates deterministic search-index.json covering every guide page in navigation.json', async () => {
  await buildSearchIndex();
  const firstBytes = await readFile(searchIndexPath, 'utf8');
  await buildSearchIndex();
  const secondBytes = await readFile(searchIndexPath, 'utf8');
  assert.equal(secondBytes, firstBytes);

  const checkResult = await buildSearchIndex({ check: true });
  assert.equal(checkResult, false);

  const index = JSON.parse(firstBytes);
  const navigation = JSON.parse(await readFile(navigationPath, 'utf8'));
  const expectedPaths = navigation.sections.flatMap((section) =>
    section.items.map((item) => item.path)
  );

  assert.equal(index.schemaVersion, 1);
  assert.match(index.sourceFingerprint, /^[a-f0-9]{64}$/u);
  assert.equal(index.pages.length, expectedPaths.length);
  assert.deepEqual(
    index.pages.map((page) => page.path),
    expectedPaths
  );

  for (const page of index.pages) {
    assert.ok(page.title.length > 0);
    assert.equal(page.route, routeForGuidePath(page.path));
    assert.ok(Array.isArray(page.headings));
    assert.ok(page.headings.length > 0, `Expected headings for ${page.path}`);
    for (const heading of page.headings) {
      assert.ok(heading.anchor.startsWith('#'));
      assert.notEqual(heading.anchor, '#');
      assert.equal(heading.href, `${page.route}${heading.anchor}`);
    }
  }

  const hasNonTrivialAnchor = index.pages.some((page) =>
    page.headings.some((heading) => heading.anchor.startsWith('#') && heading.anchor !== '#')
  );
  assert.equal(hasNonTrivialAnchor, true);
});

test('uses github-slugger rules matching rehype-slug and appends duplicate heading suffixes per page', () => {
  const markdown = [
    '# Addon `ai-routing`',
    '',
    '```bash',
    '# Not a heading inside fenced code',
    '```',
    '',
    '## Model dan aturan',
    '',
    '### Model dan aturan',
    '',
    '## Model dan aturan',
    '',
    '## 1. Siapkan environment & PostgreSQL',
  ].join('\n');

  const headings = extractHeadings(markdown, '/guide/how-to/organization-addon');
  assert.deepEqual(
    headings.map((h) => ({
      level: h.level,
      title: h.title,
      slug: h.slug,
      anchor: h.anchor,
      href: h.href,
    })),
    [
      {
        level: 1,
        title: 'Addon ai-routing',
        slug: 'addon-ai-routing',
        anchor: '#addon-ai-routing',
        href: '/guide/how-to/organization-addon#addon-ai-routing',
      },
      {
        level: 2,
        title: 'Model dan aturan',
        slug: 'model-dan-aturan',
        anchor: '#model-dan-aturan',
        href: '/guide/how-to/organization-addon#model-dan-aturan',
      },
      {
        level: 3,
        title: 'Model dan aturan',
        slug: 'model-dan-aturan-1',
        anchor: '#model-dan-aturan-1',
        href: '/guide/how-to/organization-addon#model-dan-aturan-1',
      },
      {
        level: 2,
        title: 'Model dan aturan',
        slug: 'model-dan-aturan-2',
        anchor: '#model-dan-aturan-2',
        href: '/guide/how-to/organization-addon#model-dan-aturan-2',
      },
      {
        level: 2,
        title: '1. Siapkan environment & PostgreSQL',
        slug: '1-siapkan-environment--postgresql',
        anchor: '#1-siapkan-environment--postgresql',
        href: '/guide/how-to/organization-addon#1-siapkan-environment--postgresql',
      },
    ]
  );
});

test('resets duplicate heading counters across distinct pages in the bundle', () => {
  const bundle = {
    schemaVersion: 1,
    title: 'Guide',
    sourceFingerprint: 'a'.repeat(64),
    sections: [
      {
        title: 'Mulai',
        items: [
          {
            title: 'Page One',
            kind: 'tutorial',
            path: 'docs/guide/tutorials/quickstart.md',
            markdown: '# Overview\n\n## Overview\n',
          },
          {
            title: 'Page Two',
            kind: 'explanation',
            path: 'docs/guide/explanations/architecture.md',
            markdown: '# Overview\n',
          },
        ],
      },
    ],
  };

  const index = createSearchIndex(bundle);
  assert.deepEqual(
    index.pages[0].headings.map((h) => h.anchor),
    ['#overview', '#overview-1']
  );
  assert.deepEqual(
    index.pages[1].headings.map((h) => h.anchor),
    ['#overview']
  );
});

test('cleanHeadingText strips markdown inline formatting while preserving identifiers', () => {
  assert.equal(cleanHeadingText('Addon `orm_base` [link](./index.md) ##'), 'Addon orm_base link');
  assert.equal(
    cleanHeadingText('**Bold** and _italic_ and `code_name`'),
    'Bold and italic and code_name'
  );
});

test('rejects invalid guide bundle structures and unsafe paths', () => {
  assert.throws(() => createSearchIndex({}), /invalid guide bundle metadata/u);
  assert.throws(() => routeForGuidePath('docs/guide/../secret.md'), /Invalid guide page path/u);
  assert.throws(() => routeForGuidePath('README.md'), /Invalid guide page path/u);
});

test('--check fails when output is missing or stale and succeeds when current', async (t) => {
  const dir = await temporaryDirectory(t, 'search-index-check-');
  const bundlePath = path.join(dir, 'guide.bundle.json');
  const outputPath = path.join(dir, 'search-index.json');
  const sampleBundle = {
    schemaVersion: 1,
    title: 'Guide',
    sourceFingerprint: 'f'.repeat(64),
    sections: [
      {
        title: 'Mulai',
        items: [
          {
            title: 'Ringkasan',
            kind: 'reference',
            path: 'docs/guide/index.md',
            markdown: '# Panduan MoonWitness\n\n## Mulai\n',
          },
        ],
      },
    ],
  };

  await writeFile(bundlePath, JSON.stringify(sampleBundle, null, 2));

  await assert.rejects(
    buildSearchIndex({ check: true, bundlePath, outputPath }),
    /is missing; run the generator first/u
  );

  const written = await buildSearchIndex({ bundlePath, outputPath });
  assert.equal(written, true);
  assert.equal(await readFile(outputPath, 'utf8'), renderSearchIndexJson(sampleBundle));

  const checkOk = await buildSearchIndex({ check: true, bundlePath, outputPath });
  assert.equal(checkOk, false);

  const updatedBundle = {
    ...sampleBundle,
    sourceFingerprint: 'e'.repeat(64),
  };
  await writeFile(bundlePath, JSON.stringify(updatedBundle, null, 2));

  await assert.rejects(
    buildSearchIndex({ check: true, bundlePath, outputPath }),
    /is out of date; run bun scripts\/docs\/build-search-index\.mjs/u
  );
});
