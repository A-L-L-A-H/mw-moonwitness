const fs = require('node:fs');
const path = require('node:path');

const ROOT = 'Z:/RZ/repository/ecosystem/A-L-L-A-H';
const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  'coverage',
  'out',
  '.turbo',
]);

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

const files = walk(ROOT, []);
const hits = [];

for (const f of files) {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  const base = path.basename(f);

  if (base === 'package.json') {
    let j;
    try {
      j = JSON.parse(fs.readFileSync(f, 'utf8'));
    } catch {
      continue;
    }
    const eng = j.engines && j.engines.node;
    if (eng && /(?:^|[^\d])(2[0-5])(?:\.\d+)?(?:\.x)?(?:\s|$|<|>)/.test(eng)) {
      hits.push({ rel, kind: 'engines.node', value: eng });
    }
    continue;
  }

  if (base === '.nvmrc' || base === '.node-version') {
    const v = fs.readFileSync(f, 'utf8').trim();
    if (/^v?2[0-5]/.test(v)) hits.push({ rel, kind: base, value: v });
    continue;
  }

  if (base === 'Dockerfile' || /\.ya?ml$/.test(base)) {
    const relNorm = rel.replace(/\\/g, '/');
    if (!relNorm.includes('.github/workflows/') && base !== 'Dockerfile') continue;
    let txt;
    try {
      txt = fs.readFileSync(f, 'utf8');
    } catch {
      continue;
    }
    txt.split(/\r?\n/).forEach((line, i) => {
      const m =
        /node-version:\s*['"]?(\d+)/.exec(line) ||
        /NODE_VERSION[:=]\s*['"]?(\d+)/.exec(line) ||
        /^\s*FROM\s+node:(\d+)/i.exec(line);
      if (m && Number(m[1]) >= 20 && Number(m[1]) <= 25) {
        hits.push({ rel, kind: base, value: m[1], line: i + 1 });
      }
    });
  }
}

hits.sort((a, b) => a.rel.localeCompare(b.rel));
console.log('TOTAL HITS:', hits.length);
for (const h of hits) {
  console.log(`${h.rel}${h.line ? ':' + h.line : ''} [${h.kind}] = ${h.value}`);
}
