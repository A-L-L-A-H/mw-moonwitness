import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateBudget,
  evaluateBaseline,
  formatBytes,
  measureGuidePages,
  rankPages,
} from './check-guide-budget.mjs';

test('formatBytes renders KiB with one decimal', () => {
  assert.equal(formatBytes(1024), '1.0 KiB');
  assert.equal(formatBytes(1536), '1.5 KiB');
  assert.equal(formatBytes(102400), '100.0 KiB');
});

test('rankPages sorts descending by bytes', () => {
  const pages = [
    { path: 'a.md', bytes: 100 },
    { path: 'b.md', bytes: 300 },
    { path: 'c.md', bytes: 200 },
  ];
  assert.deepEqual(
    rankPages(pages).map((p) => p.path),
    ['b.md', 'c.md', 'a.md']
  );
});

test('evaluateBudget fails when total exceeds target', () => {
  const result = evaluateBudget({
    pages: [{ path: 'a.md', bytes: 350 * 1024 }],
    totalBytes: 350 * 1024,
  });
  assert.ok(result.failures.some((f) => f.includes('over the 300.0 KiB target')));
});

test('evaluateBudget fails when a page exceeds per-page target', () => {
  const result = evaluateBudget({
    pages: [{ path: 'big.md', bytes: 50 * 1024 }],
    totalBytes: 50 * 1024,
  });
  assert.ok(result.failures.some((f) => f.includes('over the 40.0 KiB per-page target')));
});

test('evaluateBaseline fails on total growth beyond tolerance', () => {
  const baseline = { totalBytes: 100 * 1024, pages: [{ path: 'a.md', bytes: 100 * 1024 }] };
  const result = evaluateBaseline(
    { pages: [{ path: 'a.md', bytes: 103 * 1024 }], totalBytes: 103 * 1024 },
    baseline
  );
  assert.ok(result.failures.some((f) => f.includes('grew to 103.0 KiB from 100.0 KiB')));
});

test('evaluateBaseline fails on per-page growth beyond tolerance', () => {
  const baseline = { totalBytes: 100 * 1024, pages: [{ path: 'a.md', bytes: 100 * 1024 }] };
  const result = evaluateBaseline(
    { pages: [{ path: 'a.md', bytes: 102 * 1024 }], totalBytes: 102 * 1024 },
    baseline
  );
  assert.ok(result.failures.some((f) => f.includes('grew to 102.0 KiB from 100.0 KiB')));
});

test('evaluateBaseline fails on a new page not in baseline', () => {
  const baseline = { totalBytes: 100 * 1024, pages: [{ path: 'a.md', bytes: 100 * 1024 }] };
  const result = evaluateBaseline(
    {
      pages: [
        { path: 'a.md', bytes: 100 * 1024 },
        { path: 'b.md', bytes: 10 * 1024 },
      ],
      totalBytes: 110 * 1024,
    },
    baseline
  );
  assert.ok(result.failures.some((f) => f.includes('is a new page')));
});

test('evaluateBaseline fails on a page removed from the guide', () => {
  const baseline = {
    totalBytes: 110 * 1024,
    pages: [
      { path: 'a.md', bytes: 100 * 1024 },
      { path: 'b.md', bytes: 10 * 1024 },
    ],
  };
  const result = evaluateBaseline(
    { pages: [{ path: 'a.md', bytes: 100 * 1024 }], totalBytes: 100 * 1024 },
    baseline
  );
  assert.ok(result.failures.some((f) => f.includes('left the guide')));
});
