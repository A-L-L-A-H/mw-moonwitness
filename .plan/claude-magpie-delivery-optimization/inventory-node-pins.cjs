const fs = require('node:fs');
const path = require('node:path');

const ROOT = 'Z:/RZ/repository/ecosystem/A-L-L-A-H';

// Directories that are NOT first-party: third-party trees synced/copied from upstream.
// Edits there would be reverted by the next sync, so they are reported separately.
const THIRD_PARTY_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  'coverage',
  'out',
  '.turbo',
  '.repos',
]);

const SKIP_DIRS = new Set([...THIRD_PARTY_DIRS]);

const TEXT_EXT =
  /\.(ya?ml|json|toml|md|mdx|mjs|cjs|js|ts|tsx|jsx|sh|bash|zsh|ps1|tf|tfvars|hcl|go|rb|py|env|txt|conf|cfg|ini|example)$/i;

const NAME_MATCH =
  /^(\.nvmrc|\.node-version|\.tool-versions|Dockerfile[\w.-]*|docker-compose[\w.-]*\.ya?ml)$/;

const RULES = [
  { kind: 'workflow-node-version', re: /node-version:\s*['"]?(\d[\d.]*)['"]?/ },
  { kind: 'docker-from', re: /^\s*FROM\s+node:(\d[\d.]*)(-[a-z0-9.]+)?/i },
  { kind: 'node-image-ref', re: /\bnode:(\d[\d.]*)-(alpine|slim|bookworm|bullseye)\b/ },
  { kind: 'node-env-var', re: /NODE_VERSION\s*[=:]\s*['"]?(\d[\d.]*)/ },
  { kind: 'nodejs-image-ref', re: /nodejs(\d[\d.]*)\b/ },
];

function walk(dir, out) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name)) continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function isLockFile(base) {
  return /(^|[-.])(lock|lockb)\.json$/.test(base) || base === 'bun.lockb' || base === 'yarn.lock';
}

const files = walk(ROOT, []);
const hits = [];

for (const f of files) {
  const rel = path.relative(ROOT, f).split(path.sep).join('/');
  const base = path.basename(f);

  if (isLockFile(base)) continue;

  const isNamed = NAME_MATCH.test(base);
  const isText = TEXT_EXT.test(base);
  if (!isNamed && !isText) continue;

  let txt;
  try {
    txt = fs.readFileSync(f, 'utf8');
  } catch {
    continue;
  }

  const lines = txt.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^(2[0-5])(\.|$)/.test(line.trim()) && (base === '.nvmrc' || base === '.node-version')) {
      hits.push({ rel, line: i + 1, kind: base, value: line.trim(), text: line.trim() });
      return;
    }
    for (const r of RULES) {
      const m = r.re.exec(line);
      if (!m) continue;
      const major = parseInt(m[1], 10);
      if (major < 20 || major > 25) continue;
      hits.push({ rel, line: i + 1, kind: r.kind, value: m[1], text: line.trim().slice(0, 120) });
      return;
    }
    if (base === '.tool-versions' && /node\s+\d/.test(line)) {
      hits.push({
        rel,
        line: i + 1,
        kind: '.tool-versions',
        value: line.trim(),
        text: line.trim(),
      });
    }
  });

  if (base === 'package.json') {
    let j = null;
    try {
      j = JSON.parse(txt);
    } catch {
      j = null;
    }
    const eng = j && j.engines && j.engines.node;
    if (eng) {
      const m = /(\d+)/.exec(eng);
      if (m) {
        const major = parseInt(m[1], 10);
        if (major >= 20 && major <= 25) {
          hits.push({ rel, line: 0, kind: 'engines.node', value: eng, text: `"node": "${eng}"` });
        }
      }
    }
  }
}

// Third-party tree: vendors/paperclip (vendored upstream, reference-only)
const paperclipHits = [];
function walkPC(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git') continue;
      walkPC(full);
    } else {
      const base = path.basename(full);
      if (!NAME_MATCH.test(base) && !TEXT_EXT.test(base)) continue;
      if (isLockFile(base)) continue;
      let txt;
      try {
        txt = fs.readFileSync(full, 'utf8');
      } catch {
        continue;
      }
      txt.split(/\r?\n/).forEach((line, i) => {
        for (const r of RULES) {
          const m = r.re.exec(line);
          if (!m) continue;
          const major = parseInt(m[1], 10);
          if (major < 20 || major > 25) continue;
          paperclipHits.push({
            rel: path.relative(ROOT, full).split(path.sep).join('/'),
            line: i + 1,
            kind: r.kind,
            value: m[1],
            text: line.trim().slice(0, 120),
          });
          return;
        }
        if (base === '.nvmrc' && /^2[0-5]/.test(line.trim())) {
          paperclipHits.push({
            rel: path.relative(ROOT, full).split(path.sep).join('/'),
            line: i + 1,
            kind: base,
            value: line.trim(),
            text: line.trim(),
          });
        }
      });
    }
  }
}
walkPC(path.join(ROOT, 'vendors', 'paperclip'));

hits.sort((a, b) => (a.rel + String(a.line)).localeCompare(b.rel + String(b.line)));
console.log('FIRST_PARTY HITS:', hits.length);
const byRepo = {};
for (const h of hits) {
  const repo = h.rel.split('/')[0];
  byRepo[repo] = (byRepo[repo] || 0) + 1;
}
console.log('BY REPO:', JSON.stringify(byRepo));
for (const h of hits) {
  console.log(`${h.rel}${h.line ? ':' + h.line : ''} [${h.kind}] ${h.text}`);
}
console.log('');
console.log('VENDORED_PAPERCLIP HITS:', paperclipHits.length);
const pcByRepo = {};
for (const h of paperclipHits) {
  const repo = h.rel.split('/').slice(0, 2).join('/');
  pcByRepo[repo] = (pcByRepo[repo] || 0) + 1;
}
console.log('BY REPO:', JSON.stringify(pcByRepo));
