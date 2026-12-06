import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildChangelog, parseChangelog, renderChangelogJson } from './build-changelog.mjs';

const realChangelog = `# Changelog

Notable changes to MoonWitness are recorded here. Versions follow SemVer; release tags use the \`vMAJOR.MINOR.PATCH\` format.

## [1.0.0-rc.1] - 2026-10-04

### Release candidate

- Adds separate production container images for the API and Board, including same-origin API proxying and SPA route fallback.
- Adds the Board's mobile navigation drawer and compact record cards for narrow viewports.
- Fixes strict TypeScript errors in the scheduler panel and API cron trigger.
- Passed local PostgreSQL integration tests, production Compose startup, desktop/mobile browser smoke tests, and a disposable PostgreSQL backup/restore check.
- Staging deployment remains pending configuration of the real staging URL and GitHub environment secret.

## [1.0.0] - 2026-10-04

### Added

- Metadata-driven API and Board for discovering models, resolving view definitions, and working with records through a shared typed client.
- \`orm-base\` addon with users, partners, companies, geography and localization catalogs, access groups, memberships, model access rules, tags, attachments, activities, sequences, audit logs, and seed examples.
- Programmatic addon installation and seed lifecycle without hand-maintained traditional SQL migration files.
- Authentication, password reset utility, model-level authorization, multi-company context, and audit trail foundations.
- Durable background jobs, scheduler, transactional outbox, operational health endpoints, structured logs, and PostgreSQL backup/restore scripts.
- Docker production image, production Compose configuration, CI checks, staging smoke tests, and protected production deployment workflow.
- Responsive admin Board with dashboard, model lists, record forms, filters, grid and pipeline views, command palette, activity notifications, and job operations.

### Quality

- Strict TypeScript across the workspace with a release check that validates the tag and package versions.
- Automated PostgreSQL-backed tests, production container build, Compose validation, and backup/restore verification in CI.

### Release notes

- First 1.0 release candidate baseline. Configure the GitHub \`staging\` and protected \`production\` environments before enabling deployment workflows.
- Production launch still requires environment-specific secrets, a managed PostgreSQL service, TLS/domain setup, and an exercised backup schedule.

[1.0.0]: https://github.com/A-L-L-A-H/mw-moonwitness/compare/v1.0.0-rc.1...v1.0.0
[1.0.0-rc.1]: https://github.com/A-L-L-A-H/mw-moonwitness/compare/v0.9.0...v1.0.0-rc.1
`;

const malformedChangelog = `# Changelog

## [1.0.0] - 2026-10-04

### Added

- Some feature

## Invalid heading

- This should fail
`;

async function temporaryDirectory(t, prefix) {
  const directory = await mkdtemp(path.join(os.tmpdir(), prefix));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('parses at least two real releases from the current CHANGELOG.md', () => {
  const result = parseChangelog(realChangelog);
  assert.equal(result.schemaVersion, 1);
  assert.ok(result.sourceFingerprint);
  assert.equal(result.releases.length, 2);
  assert.equal(result.releases[0].version, '1.0.0-rc.1');
  assert.equal(result.releases[0].date, '2026-10-04');
  assert.equal(result.releases[1].version, '1.0.0');
  assert.equal(result.releases[1].date, '2026-10-04');
});

test('includes heading and entries for each release', () => {
  const result = parseChangelog(realChangelog);
  const rc1 = result.releases[0];
  assert.ok(rc1.heading.startsWith('## [1.0.0-rc.1]'));
  assert.ok(rc1.entries.length > 0);
  const hasReleaseCandidateHeading = rc1.entries.some((e) => e.heading === 'Release candidate');
  assert.ok(hasReleaseCandidateHeading);
  const hasBulletEntries = rc1.entries.some((e) => e.detail.startsWith('Adds separate production'));
  assert.ok(hasBulletEntries);
});

test('extracts compare links from reference definitions', () => {
  const result = parseChangelog(realChangelog);
  const rc1 = result.releases[0];
  const v1 = result.releases[1];
  assert.ok(rc1.compare);
  assert.ok(rc1.compare.includes('/compare/v0.9.0...v1.0.0-rc.1'));
  assert.ok(v1.compare);
  assert.ok(v1.compare.includes('/compare/v1.0.0-rc.1...v1.0.0'));
});

test('fails closed when a release heading cannot be parsed', () => {
  assert.throws(() => parseChangelog(malformedChangelog), /Cannot parse release heading at line 9/);
});

test('fails closed when changelog contains no release headings', () => {
  assert.throws(
    () => parseChangelog('# Changelog\n\nNo releases here.'),
    /Changelog contains no release headings/
  );
});

test('deterministic repeat generation produces byte identical output', () => {
  const first = renderChangelogJson(realChangelog);
  const second = renderChangelogJson(realChangelog);
  assert.equal(first, second);
});

test('--check exits nonzero when output is missing', async (t) => {
  const dir = await temporaryDirectory(t, 'changelog-check-');
  const sourcePath = path.join(dir, 'CHANGELOG.md');
  const outputPath = path.join(dir, 'dist', 'docs', 'changelog.json');
  await writeFile(sourcePath, realChangelog);
  await assert.rejects(
    buildChangelog({ check: true, sourcePath, outputPath }),
    /is missing; run the generator first/
  );
});

test('--check exits nonzero when output is out of date', async (t) => {
  const dir = await temporaryDirectory(t, 'changelog-check-');
  const sourcePath = path.join(dir, 'CHANGELOG.md');
  const outputPath = path.join(dir, 'dist', 'docs', 'changelog.json');
  await writeFile(sourcePath, realChangelog);
  await buildChangelog({ sourcePath, outputPath });
  // Modify source to make output stale
  await writeFile(
    sourcePath,
    realChangelog + '\n## [1.0.1] - 2026-10-05\n\n### Added\n\n- New feature\n'
  );
  await assert.rejects(
    buildChangelog({ check: true, sourcePath, outputPath }),
    /is out of date; run bun scripts\/docs\/build-changelog.mjs/
  );
});

test('--check succeeds when output is current', async (t) => {
  const dir = await temporaryDirectory(t, 'changelog-check-');
  const sourcePath = path.join(dir, 'CHANGELOG.md');
  const outputPath = path.join(dir, 'dist', 'docs', 'changelog.json');
  await writeFile(sourcePath, realChangelog);
  await buildChangelog({ sourcePath, outputPath });
  const result = await buildChangelog({ check: true, sourcePath, outputPath });
  assert.equal(result, false);
});

test('buildChangelog writes output when not in check mode', async (t) => {
  const dir = await temporaryDirectory(t, 'changelog-build-');
  const sourcePath = path.join(dir, 'CHANGELOG.md');
  const outputPath = path.join(dir, 'dist', 'docs', 'changelog.json');
  await writeFile(sourcePath, realChangelog);
  const result = await buildChangelog({ sourcePath, outputPath });
  assert.equal(result, true);
  const content = await readFile(outputPath, 'utf8');
  assert.ok(content.includes('"schemaVersion": 1'));
  assert.ok(content.includes('"sourceFingerprint"'));
  assert.ok(content.includes('"releases"'));
});

test('handles Windows CRLF line endings', () => {
  const crlf = realChangelog.replace(/\n/gu, '\r\n');
  const result = parseChangelog(crlf);
  assert.equal(result.releases.length, 2);
});

test('entries preserve heading and detail structure', () => {
  const result = parseChangelog(realChangelog);
  const v1 = result.releases[1];
  const addedHeading = v1.entries.find((e) => e.heading === 'Added');
  assert.ok(addedHeading);
  assert.equal(addedHeading.detail, '');
  const firstBullet = v1.entries.find((e) => e.detail.startsWith('Metadata-driven API'));
  assert.ok(firstBullet);
  // Bullet entries only have detail, no heading property
  assert.ok(!('heading' in firstBullet));
});
