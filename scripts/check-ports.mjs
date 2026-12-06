#!/usr/bin/env bun
// Port contract guard.
//
// 1. Verifies every port BINDER in the repo carries the contract value.
// 2. Fails on duplicate contract ports and on two different apps bound to one port.
// 3. Scans config/docs for other hardcoded web-port references and reports them
//    as warnings so stale documentation stays visible.
//
// Run: bun scripts/check-ports.mjs   (exit 0 = PASS, exit 1 = FAIL)

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const REPO_ROOT = resolve(fileURLToPath(import.meta.url), '../..');

// --- contract -------------------------------------------------------------

const WEB_PORTS = [3000, 3001, 4174, 4178, 5173, 5174, 5175];

// Apps intentionally absent from this repo remain in the documented contract,
// but their binders are optional so a removed package does not fail the guard.
const OPTIONAL_APP_BINDERS = new Set(['web-avatar']);
const CONTRACT = [
  { name: 'api', port: 3000, kind: 'app' },
  { name: 'web-avatar', port: 3001, kind: 'app' },
  { name: 'board', port: 5173, kind: 'app' },
  { name: 'ui-catalog', port: 5174, kind: 'app' },
  { name: 'docs', port: 5175, kind: 'app' },
  { name: 'postgres', port: 5432, kind: 'infra' },
  { name: 'clamav', port: 3310, kind: 'infra' },
  { name: 'omniroute', port: 20128, kind: 'infra' },
];

const contractPort = new Map(CONTRACT.map((entry) => [entry.name, entry.port]));

// Every place that actually BINDS a port. Each entry must match its contract port.
const BINDERS = [
  {
    app: 'api',
    file: 'apps/api/src/config/env.ts',
    pattern: /Number\(value \?\? 3000\)/,
    why: 'API_PORT default',
  },
  {
    app: 'web-avatar',
    file: 'apps/web-avatar/package.json',
    pattern: /"dev": "next dev -p 3001"/,
    why: 'web-avatar dev script',
  },
  {
    app: 'web-avatar',
    file: 'apps/web-avatar/package.json',
    pattern: /"start": "next start -p 3001"/,
    why: 'web-avatar start script',
  },
  {
    app: 'board',
    file: 'apps/board/package.json',
    pattern: /next dev -p 5173/,
    why: 'board dev script',
  },
  {
    app: 'board',
    file: 'scripts/start-board.mjs',
    pattern: /BOARD_PORT \?\? '5173'/,
    why: 'standalone board PORT default',
  },
  {
    app: 'board',
    file: 'apps/board/playwright.config.ts',
    pattern: /MW_E2E_BOARD_PORT \?\? '5173'/,
    why: 'board E2E baseURL default',
  },
  {
    app: 'ui-catalog',
    file: 'apps/ui-catalog/vite.config.ts',
    pattern: /server:\s*\{\s*port:\s*5174\b[^}]*strictPort:\s*true/,
    why: 'ui-catalog dev server port (strict)',
  },
  {
    app: 'ui-catalog',
    file: 'apps/ui-catalog/vite.config.ts',
    pattern: /preview:\s*\{\s*port:\s*5174\b/,
    why: 'ui-catalog preview port',
  },
  {
    app: 'ui-catalog',
    file: 'apps/ui-catalog/playwright.config.ts',
    pattern: /baseURL\s*=\s*['"]http:\/\/127\.0\.0\.1:5174\//,
    why: 'ui-catalog playwright baseURL',
  },
  {
    app: 'ui-catalog',
    file: 'apps/ui-catalog/playwright.config.ts',
    pattern: /--port\s+5174\b/,
    why: 'ui-catalog playwright preview port',
  },
  {
    app: 'docs',
    file: 'apps/docs/vite.config.ts',
    pattern: /server:\s*\{\s*port:\s*5175\b[^}]*strictPort:\s*true/,
    why: 'docs dev server port (strict)',
  },
  {
    app: 'docs',
    file: 'apps/docs/vite.config.ts',
    pattern: /preview:\s*\{\s*port:\s*5175\b/,
    why: 'docs preview port',
  },
  {
    app: 'docs',
    file: 'apps/docs/playwright.config.ts',
    pattern: /baseUrl\s*=\s*[`']http:\/\/127\.0\.0\.1:5175/,
    why: 'docs playwright baseUrl',
  },
  {
    app: 'docs',
    file: 'apps/docs/playwright.config.ts',
    pattern: /--port\s+5175\b/,
    why: 'docs playwright preview port',
  },
  {
    app: 'api',
    file: 'docker-compose.development.yml',
    pattern: /127\.0\.0\.1:3000:3000/,
    why: 'development compose api publish',
  },
  {
    app: 'board',
    file: 'docker-compose.development.yml',
    pattern: /127\.0\.0\.1:5173:5173/,
    why: 'development compose board publish',
  },
  {
    app: 'api',
    file: '.env.example',
    pattern: /^API_PORT=3000$/m,
    why: '.env.example API_PORT',
  },
  {
    app: 'board',
    file: '.env.example',
    pattern: /^BOARD_PORT=5173$/m,
    why: '.env.example BOARD_PORT',
  },
  {
    app: 'postgres',
    file: 'docker-compose.yml',
    pattern: /127\.0\.0\.1:5432:5432/,
    why: 'postgres publish',
  },
  {
    app: 'clamav',
    file: 'docker-compose.yml',
    pattern: /127\.0\.0\.1:3310:3310/,
    why: 'clamav publish',
  },
  {
    app: 'omniroute',
    file: 'docker-compose.yml',
    pattern: /127\.0\.0\.1:20128:20128/,
    why: 'omniroute publish',
  },
];

// Files whose web-port numbers are deliberately something else (fixtures, timeouts,
// remote hosts) and must never be "fixed" mechanically.
const SCAN_SKIP_PREFIXES = [
  'packages/',
  'contracts/',
  'corpus/',
  'deploy/',
  'research/',
  'ontology/',
  'tools/',
  'services/',
  'apps/api/tests/',
  'apps/web-avatar/lib/',
  'scripts/check-ports.mjs',
  'docs/port-contract.md',
];

const SCAN_SKIP_DIRS = new Set([
  'node_modules',
  '.next',
  'dist',
  '.git',
  '.raw',
  'coverage',
  'test-results',
  'playwright-report',
  '.turbo',
  '.bun',
]);

const SCAN_EXTS = new Set(['.json', '.yml', '.yaml', '.md', '.mjs', '.cjs', '.ts', '.js', '.toml']);
const SCAN_NAMES = [/^\.env/, /^docker-compose/, /^Dockerfile/];

// Files that legitimately bind a port and the port they may name.
const EXPECTED_BY_FILE = new Map([
  ['apps/api/src/config/env.ts', [3000]],
  ['apps/api/src/app.ts', [3000]],
  ['apps/board/package.json', [5173]],
  ['apps/board/playwright.config.ts', [5173]],
  ['apps/board/next.config.ts', [3000]],
  ['apps/board/src/app/robots.ts', [5173]],
  ['apps/board/src/app/sitemap.ts', [5173]],
  ['apps/ui-catalog/vite.config.ts', [5174]],
  ['apps/ui-catalog/playwright.config.ts', [5174]],
  ['apps/docs/vite.config.ts', [5175]],
  ['apps/docs/playwright.config.ts', [5175]],
  ['scripts/start-board.mjs', [5173]],
  ['.env.example', [3000, 3001, 5173, 5174, 5175]],
  ['.env.production.example', [3000, 5173]],
  ['docker-compose.yml', [5432, 3310, 20128]],
  ['docker-compose.development.yml', [3000, 5173, 5432, 3310]],
]);

function toSlash(value) {
  return value.split(sep).join('/');
}

function relOf(file) {
  return toSlash(relative(REPO_ROOT, file));
}

function skipped(rel) {
  return SCAN_SKIP_PREFIXES.some((prefix) => rel.startsWith(prefix));
}

function scannable(name) {
  const lower = name.toLowerCase();
  return SCAN_EXTS.has(extname(lower)) || SCAN_NAMES.some((re) => re.test(lower));
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SCAN_SKIP_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (scannable(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

// --- checks ---------------------------------------------------------------

const failures = [];
const warnings = [];
const notes = [];

function checkContractDuplicates() {
  const seen = new Map();
  for (const entry of CONTRACT) {
    const other = seen.get(entry.port);
    if (other) failures.push(`duplicate contract port ${entry.port}: ${other} and ${entry.name}`);
    else seen.set(entry.port, entry.name);
  }
}

function checkBinders() {
  for (const binder of BINDERS) {
    const full = join(REPO_ROOT, binder.file);
    if (!existsSync(full)) {
      if (!OPTIONAL_APP_BINDERS.has(binder.app)) {
        failures.push(`${binder.file}: missing (${binder.why})`);
      }
      continue;
    }
    const source = readFileSync(full, 'utf8');
    if (!binder.pattern.test(source)) {
      failures.push(
        `${binder.file}: ${binder.why} does not match contract port ${contractPort.get(binder.app)}`
      );
    }
  }
  // Two different apps bound to the same number is a hard conflict.
  const byPort = new Map();
  for (const binder of BINDERS) {
    const port = contractPort.get(binder.app);
    if (byPort.has(port) && byPort.get(port) !== binder.app) {
      failures.push(`hard conflict: ${byPort.get(port)} and ${binder.app} both bind ${port}`);
    }
    byPort.set(port, binder.app);
  }
}

function checkStaleReferences() {
  const portRegex = new RegExp(`\\b(${WEB_PORTS.join('|')})\\b`, 'g');
  let scanned = 0;
  for (const file of walk(REPO_ROOT)) {
    const rel = relOf(file);
    if (skipped(rel)) continue;
    let source;
    try {
      source = readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    scanned += 1;
    const allowed = EXPECTED_BY_FILE.get(rel);
    const lines = source.split('\n');
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      for (const match of line.matchAll(portRegex)) {
        const value = match[1];
        const entry = `${rel}:${index + 1}:${value}`;
        if (allowed) {
          if (!allowed.includes(Number(value))) {
            warnings.push(`${entry} (expected ${allowed.join('/')} in this file)`);
          }
        } else {
          const context = line.trim().slice(0, 90);
          warnings.push(`${entry} ${context}`);
        }
      }
    }
  }
  notes.push(`scanned ${scanned} config/doc files`);
  notes.push(`${warnings.length} unmapped or out-of-contract web-port reference(s)`);
}

// --- report ---------------------------------------------------------------

function main() {
  console.log('Port contract');
  for (const entry of CONTRACT) {
    console.log(`  ${entry.name.padEnd(12)} ${String(entry.port).padEnd(6)} ${entry.kind}`);
  }
  console.log('');

  checkContractDuplicates();
  checkBinders();
  checkStaleReferences();

  for (const note of notes) console.log(`  · ${note}`);
  console.log('');

  if (warnings.length) {
    console.log(`WARN ${warnings.length} unmapped/out-of-contract web-port reference(s):`);
    for (const warning of warnings) console.log(`  ! ${warning}`);
    console.log('');
  }

  if (failures.length) {
    console.log(`FAIL ${failures.length} port contract violation(s):`);
    for (const failure of failures) console.log(`  x ${failure}`);
    console.log('\nFAIL');
    return 1;
  }

  console.log(
    `PASS ${BINDERS.length}/${BINDERS.length} port binders on contract, no duplicate ports, no hard conflict`
  );
  return 0;
}

process.exit(main());
