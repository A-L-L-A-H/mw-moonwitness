// One-shot Node 26 unification batch.
// Reads: package.json engines.node, workflow yml node-version:, Dockerfile FROM node:.
// Writes: only targeted line replacements listed below (no other files touched).
const fs = require('node:fs');
const path = require('node:path');

const ROOT = 'Z:/RZ/repository/ecosystem/A-L-L-A-H';

// Each entry: { rel, replacements: [{what, to}] } — what must occur exactly once unless noted.
const EDITS = [
  // mw-corpus: engines node >=24 <25 -> >=26
  {
    rel: 'mw-corpus/package.json',
    replacements: [{ what: '"node": ">=24 <25"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-corpus/apps/web/package.json',
    replacements: [{ what: '"node": ">=24 <25"', to: '"node": ">=26"' }],
  },
  // mw-corpus workflows node-version: 24 -> 26 (single occurrences)
  {
    rel: 'mw-corpus/.github/workflows/branch-policy.yml',
    replacements: [{ what: 'node-version: 24', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-corpus/.github/workflows/docker.yml',
    replacements: [
      { what: "NODE_VERSION: '24'", to: "NODE_VERSION: '26'" },
      { what: "node-version: '24'", to: "node-version: '26'" },
    ],
  },
  {
    rel: 'mw-corpus/.github/workflows/fasttrack-egypt.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/generate-web-catalog.yml',
    replacements: [{ what: 'node-version: 24', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-corpus/.github/workflows/home-stats.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/integration-rehearsal.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/materialize-ancient-egypt-book-dead-budge.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/materialize-ancient-egypt-budge.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/materialize-ancient-egypt-renouf.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/materialize-zhuangzi.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/publish-browser-db.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/release.yml',
    replacements: [{ what: 'NODE_VERSION: 24', to: 'NODE_VERSION: 26' }],
  },
  {
    rel: 'mw-corpus/.github/workflows/rocksoul-contract.yml',
    replacements: [{ what: 'node-version: 24', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-corpus/.github/workflows/security.yml',
    replacements: [
      { what: "NODE_VERSION: '24'", to: "NODE_VERSION: '26'" },
      { what: "node-version: '24'", to: "node-version: '26'" },
    ],
  },
  {
    rel: 'mw-corpus/.github/workflows/todo-issues-sync.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  {
    rel: 'mw-corpus/.github/workflows/upstream-sync.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
  },
  // mw-corpus ci.yml has node-version at lines 19, 54, 147 (all '24')
  {
    rel: 'mw-corpus/.github/workflows/ci.yml',
    replacements: [{ what: "node-version: '24'", to: "node-version: '26'" }],
    all: true,
  },

  // mw-design workflows
  {
    rel: 'mw-design/.github/workflows/a11y.yml',
    replacements: [{ what: 'node-version: 22', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-design/.github/workflows/publish.yml',
    replacements: [{ what: 'node-version: 22', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-design/.github/workflows/token-purity.yml',
    replacements: [{ what: 'node-version: 22', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-design/.github/workflows/skin-review.yml',
    replacements: [{ what: 'node-version: 24', to: 'node-version: 26' }],
    all: true,
  },
  // mw-design package engines >=22 -> >=26
  {
    rel: 'mw-design/apps/ui-catalog/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-design/packages/assets/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-design/packages/ui/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },

  // mw-mylove: gallery.yml node-version 22 -> 26
  {
    rel: 'mw-mylove/packages/pixelfx/.github/workflows/gallery.yml',
    replacements: [{ what: 'node-version: 22', to: 'node-version: 26' }],
  },
  // mw-mylove package engines >=22 -> >=26
  {
    rel: 'mw-mylove/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/apps/api/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/auth/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/cli/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/eslint-config/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/kernel/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/orm/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/portal/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/registry/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/seo/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/typescript-config/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-mylove/packages/views/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },

  // mw-radio workflow + docker + package
  {
    rel: 'mw-radio/.github/workflows/ci.yml',
    replacements: [{ what: 'node-version: 22', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-radio/apps/api/Dockerfile',
    replacements: [{ what: 'FROM node:22-bookworm-slim', to: 'FROM node:26-bookworm-slim' }],
    all: true,
  },
  {
    rel: 'mw-radio/apps/web/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
    all: true,
  },
  {
    rel: 'mw-radio/package.json',
    replacements: [{ what: '"node": ">=22"', to: '"node": ">=26"' }],
  },

  // mw-taskos workflows + docker + package
  {
    rel: 'mw-taskos/.github/workflows/ci.yml',
    replacements: [{ what: 'node-version: 24', to: 'node-version: 26' }],
  },
  {
    rel: 'mw-taskos/.github/workflows/release.yml',
    replacements: [
      { what: 'node-version: 24', to: 'node-version: 26' },
      { what: 'node-version: "24"', to: 'node-version: "26"' },
    ],
    all: true,
  },
  {
    rel: 'mw-taskos/Dockerfile',
    replacements: [{ what: 'FROM node:24-alpine', to: 'FROM node:26-alpine' }],
    all: true,
  },
  {
    rel: 'mw-taskos/package.json',
    replacements: [{ what: '"node": ">=24.0.0 <27.0.0"', to: '"node": ">=26"' }],
  },

  // mw-xv package engines 24.x -> >=26
  {
    rel: 'mw-xv/apps/board/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/ai-evaluation/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/ai-mcp/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/ai-runtime/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/assets/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/auth/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/client/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/corpus/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/eslint-config/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/jobs/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/knowledge/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/local-ai/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/logger/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/orm-base/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/orm-integration/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/orm/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/plan-taskos/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/research/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/types/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  {
    rel: 'mw-xv/packages/ui/package.json',
    replacements: [{ what: '"node": "24.x"', to: '"node": ">=26"' }],
  },
  // mw-xv fixture image refs
  {
    rel: 'mw-xv/packages/ai-evaluation/src/adversarial-suite.ts',
    replacements: [{ what: "imageRef: 'node:24-alpine'", to: "imageRef: 'node:26-alpine'" }],
  },
  {
    rel: 'mw-xv/packages/ai-evaluation/src/agi-benchmark.ts',
    replacements: [{ what: "imageRef: 'node:24-alpine'", to: "imageRef: 'node:26-alpine'" }],
  },
  {
    rel: 'mw-xv/packages/ai-runtime/tests/sandbox-runner.test.ts',
    replacements: [{ what: "imageRef: 'node:22-alpine'", to: "imageRef: 'node:26-alpine'" }],
  },
  {
    rel: 'mw-xv/packages/orm-cloud/src/templates.ts',
    replacements: [{ what: "image: 'node:22-alpine'", to: "image: 'node:26-alpine'" }],
  },
  {
    rel: 'mw-xv/packages/orm-cloud/tests/moonwitness-mesh.test.ts',
    replacements: [{ what: "image: 'node:24-alpine'", to: "image: 'node:26-alpine'" }],
    all: true,
  },
  {
    rel: 'mw-xv/apps/board/src/components/cloud/paas-template-data.ts',
    replacements: [{ what: "image: 'node:24-alpine'", to: "image: 'node:26-alpine'" }],
  },

  // the-subject package engines
  {
    rel: 'the-subject/package.json',
    replacements: [{ what: '"node": ">=22.16.0"', to: '"node": ">=26"' }],
  },
  {
    rel: 'the-subject/apps/server/package.json',
    replacements: [{ what: '"node": "^22.16 || ^23.11 || >=24.10"', to: '"node": ">=26"' }],
  },

  // A-L-L-A-H.COM Dockerfiles node:22-alpine -> node:26-alpine
  {
    rel: 'A-L-L-A-H.COM/apps/arsy/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/dock/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/e-isp/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/gate/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/harbor/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/headquarter/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/id/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/jizz/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/moonsky/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/apps/sentinel/Dockerfile',
    replacements: [{ what: 'FROM node:22-alpine', to: 'FROM node:26-alpine' }],
  },
  {
    rel: 'A-L-L-A-H.COM/scripts/ci-automation/package.json',
    replacements: [{ what: '"node": ">=20"', to: '"node": ">=26"' }],
  },
];

function apply(rel) {
  const f = path.join(ROOT, rel);
  let txt = fs.readFileSync(f, 'utf8');
  const spec = EDITS.find((e) => e.rel === rel);
  if (!spec) throw new Error('no spec for ' + rel);
  let before = txt;
  for (const rep of spec.replacements) {
    const count = (
      txt.match(new RegExp(rep.what.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []
    ).length;
    txt = spec.all
      ? txt.split(rep.what).join(rep.to)
      : txt.replace(new RegExp(rep.what.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), rep.to);
  }
  if (txt !== before) {
    fs.writeFileSync(f, txt);
    return 'changed';
  }
  return 'unchanged';
}

let changed = 0,
  unchanged = 0,
  errors = 0;
for (const e of EDITS) {
  try {
    const r = apply(e.rel);
    if (r === 'changed') changed++;
    else unchanged++;
  } catch (err) {
    errors++;
    console.error('ERROR', e.rel, err.message);
  }
}
console.log(`changed=${changed} unchanged=${unchanged} errors=${errors}`);
