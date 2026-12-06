import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  collectMarkdownLinkTargets,
  evaluateOrphans,
  findOrphanDocuments,
  isImplicitRoot,
  resolveMarkdownTarget,
} from './check-doc-orphans.mjs';

async function withRepository(files, run) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'moonwitness-orphans-'));
  try {
    for (const [relativePath, content] of Object.entries(files)) {
      const absolute = path.join(root, ...relativePath.split('/'));
      await mkdir(path.dirname(absolute), { recursive: true });
      await writeFile(absolute, content);
    }
    return await run(root);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

function listFiles(root, files) {
  return Object.keys(files).map((file) => path.join(root, ...file.split('/')));
}

test('link targets ignore external URLs, anchors and code fences', () => {
  const source = [
    '# Title',
    '',
    '[ok](guide/start.md), [anchor-only](#local)',
    '[web](https://example.com/x.md) [mail](mailto:a@b.c)',
    '![image](assets/logo.svg)',
    '```md',
    '[ignored](inside-fence.md)',
    '```',
  ].join('\n');
  assert.deepEqual(collectMarkdownLinkTargets(source), ['guide/start.md', 'assets/logo.svg']);
});

test('resolution rejects targets that escape the repository', () => {
  const root = path.join(os.tmpdir(), 'moonwitness-root');
  const from = path.join(root, 'docs', 'page.md');
  assert.equal(resolveMarkdownTarget(from, '../README.md', root), 'README.md');
  assert.equal(resolveMarkdownTarget(from, '../../outside.md', root), undefined);
});

test('a document with no inbound link is an orphan, a linked one is not', async () => {
  const files = {
    'README.md': '[root](docs/README.md)\n',
    'docs/README.md': '[linked](linked.md)\n',
    'docs/linked.md': '# Linked\n',
    'docs/orphan.md': '# Orphan\n',
    'packages/example/README.md': '# Package\n',
  };
  await withRepository(files, async (root) => {
    const orphans = await findOrphanDocuments(listFiles(root, files), root);
    assert.deepEqual(orphans, ['docs/orphan.md']);
  });
});

test('implicit entry points never need an inbound link', () => {
  for (const file of [
    'README.md',
    'docs/README.md',
    'docs/operations/README.md',
    'apps/board/README.md',
    'packages/orm/README.md',
    'apps/api/AGENTS.md',
  ]) {
    assert.equal(isImplicitRoot(file), true, `${file} should be an implicit root`);
  }
  for (const file of ['docs/guide/start.md', 'todo-ui.md', 'packages/orm/src/README.md']) {
    assert.equal(isImplicitRoot(file), false, `${file} should require a link`);
  }
});

test('roadmap evidence and agent memory are excluded from orphan detection', async () => {
  const files = {
    'README.md': '# Root\n',
    'docs/roadmap/evidence/M1.01.md': '# Evidence\n',
    '.workbuddy-ai/memory/2026-12-01.md': '# Memory\n',
  };
  await withRepository(files, async (root) => {
    assert.deepEqual(await findOrphanDocuments(listFiles(root, files), root), []);
  });
});

test('the allowlist fails on a new orphan and on a stale entry', () => {
  const evaluated = evaluateOrphans(
    ['docs/new.md', 'docs/known.md'],
    ['docs/known.md', 'docs/fixed.md']
  );
  assert.deepEqual(evaluated.unexpected, ['docs/new.md']);
  assert.deepEqual(evaluated.stale, ['docs/fixed.md']);
});

test('a markdown link into a document clears it from the orphan list', async () => {
  const files = {
    'README.md': '# Root\n',
    'docs/index.md': '[page](page.md)\n',
    'docs/page.md': '# Page\n',
  };
  await withRepository(files, async (root) => {
    assert.deepEqual(await findOrphanDocuments(listFiles(root, files), root), ['docs/index.md']);
    await writeFile(path.join(root, 'README.md'), '[index](docs/index.md)\n[page](docs/page.md)\n');
    assert.deepEqual(await findOrphanDocuments(listFiles(root, files), root), []);
  });
});
