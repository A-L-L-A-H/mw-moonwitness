// Scaffold Addon / Plugin Template
// Generates a compliant @moonwitness/orm-<name> addon or --kind plugin WASM-ready template
// Matches root version, exports: { ".": ... }, manifest, models, seed, Vitest/Bun tests
// Supports --dry-run

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const REPO_ROOT = process.cwd();
const PACKAGES_DIR = resolve(REPO_ROOT, 'packages');

async function getRootPackage() {
  return JSON.parse(await readFile(resolve(REPO_ROOT, 'package.json'), 'utf8'));
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const kind = args.includes('--kind') ? args[args.indexOf('--kind') + 1] : 'addon';
  let name;

  if (args.includes('--name')) {
    name = args[args.indexOf('--name') + 1];
  } else {
    console.error('Usage: bun run addon:new --name <addon-name> [--kind addon|plugin]');
    process.exit(1);
  }

  if (!name) {
    console.error('Addon name is required');
    process.exit(1);
  }

  const safeName = name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
  const addonDir = resolve(PACKAGES_DIR, `orm-${safeName}`);
  const version = await getRootPackageVersion();

  if (dryRun) {
    console.log(`[dry-run] Would create addon: @moonwitness/orm-${safeName}`);
    console.log(`[dry-run] Kind: ${kind}`);
    return;
  }

  // Create directory
  await mkdir(addonDir, { recursive: true });

  // Generate package.json
  const packageJson = {
    name: `@moonwitness/orm-${safeName}`,
    version,
    private: false,
    exports: {
      '.': './index.ts',
    },
    types: './index.ts',
    main: './index.js',
    scripts: {
      build: 'bun build --target bun --outfile index.js index.ts',
      test: 'bun test --test-directory tests',
      lint: 'eslint .',
      format: 'prettier --write .',
    },
    dependencies: {},
    devDependencies: {
      bun: 'latest',
      eslint: '^10.0.1',
      prettier: '^3.9.9',
    },
    peerDependencies: {
      '@moonwitness/orm': version,
    },
  };

  await writeFile(resolve(addonDir, 'package.json'), JSON.stringify(packageJson, null, 2) + '\n');

  // Generate index.ts
  const indexTs = `-- ${kind === 'addon' ? 'Addon' : 'Plugin'} template for @moonwitness/orm-${safeName}
export { } from './services';
export { } from './models';
`;

  await writeFile(resolve(addonDir, 'index.ts'), indexTs);

  // Generate models directory and seed file
  await mkdir(resolve(addonDir, 'models'), { recursive: true });
  await writeFile(
    resolve(addonDir, 'models', 'seed.ts'),
    `// Seed data for @moonwitness/orm-${safeName}
export const seed = [];
`
  );

  // Generate tests directory
  await mkdir(resolve(addonDir, 'tests'), { recursive: true });
  await writeFile(
    resolve(addonDir, 'tests', 'addon.test.ts'),
    `import { describe, it, expect } from 'bun:test';
import { seed } from '../models/seed';

describe('${safeName} addon', () => {
  it('has seed data', () => {
    expect(seed).toBeInstanceOf(Array);
  });
});
`
  );

  // Generate vitest config if needed
  await writeFile(
    resolve(addonDir, 'bun.config.ts'),
    `import { defineConfig } from 'bun';
export default defineConfig({
  scripts: {
    test: {
      browser: false,
    },
  },
});
`
  );

  console.log(`✓ Created addon: @moonwitness/orm-${safeName}`);
  console.log(`  Location: packages/orm-${safeName}`);
  console.log(`  Version: ${version}`);
}

async function getRootPackageVersion() {
  const pkg = await getRootPackage();
  return pkg.version || '0.0.0';
}

main().catch((err) => {
  console.error('Error scaffolding addon:', err);
  process.exit(1);
});
