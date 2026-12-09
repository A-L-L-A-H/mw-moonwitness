import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

const pageSource = readFileSync(
  fileURLToPath(new URL('../src/board-pages/paas-page.tsx', import.meta.url)),
  'utf8'
);

describe('Service Catalog (M18.09)', () => {
  test('wires the superadmin-only Service Catalog tab into the PaaS page', () => {
    expect(pageSource).toContain('1-Click Service Catalog');
    expect(pageSource).toContain('TabsContent value="catalog"');
    expect(pageSource).toContain('{isSuperadmin && <TabsTrigger value="catalog">');
  });

  test('exposes connector, blueprint, project, environment and parameter inputs', () => {
    for (const id of ['catalog-connector', 'catalog-blueprint', 'catalog-project']) {
      expect(pageSource).toContain(`id="${id}"`);
    }
    expect(pageSource).toContain('catalog-param-${param.key}');
  });
});
