import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { buildOpenApiSpec, generateOpenApi } from './generate-openapi.mjs';
import { collectReferenceMetadata, normalizeModel } from './generate-reference.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const specPath = path.join(root, 'dist/docs/openapi.json');

test('generates deterministic OpenAPI 3.1 spec with sorted paths, auth schemas, and generic CRUD schemas', async () => {
  await generateOpenApi();
  const firstBytes = await readFile(specPath, 'utf8');
  await generateOpenApi();
  const secondBytes = await readFile(specPath, 'utf8');
  assert.equal(secondBytes, firstBytes);

  await generateOpenApi({ check: true });

  const spec = JSON.parse(firstBytes);
  const rootManifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));

  assert.equal(spec.openapi, '3.1.0');
  assert.equal(spec.info.version, rootManifest.version);
  assert.match(spec['x-moonwitness-source-fingerprint'], /^[a-f0-9]{64}$/u);

  const pathKeys = Object.keys(spec.paths);
  assert.ok(pathKeys.length >= 40, `Expected at least 40 paths, got ${pathKeys.length}`);
  assert.deepEqual(
    pathKeys,
    [...pathKeys].sort((left, right) => left.localeCompare(right, 'en'))
  );

  assert.ok(spec.paths['/auth/login']?.post, 'Expected POST /auth/login');
  assert.ok(spec.paths['/health']?.get, 'Expected GET /health');
  assert.ok(spec.paths['/api/:model']?.get, 'Expected GET /api/:model');
  assert.ok(spec.paths['/api/:model']?.post, 'Expected POST /api/:model');

  const loginBodyRef =
    spec.paths['/auth/login'].post.requestBody?.content?.['application/json']?.schema?.$ref;
  assert.equal(loginBodyRef, '#/components/schemas/Postauth_login_Body');
  assert.deepEqual(spec.components.schemas.Postauth_login_Body.required, ['login', 'password']);

  const genericPostRef =
    spec.paths['/api/:model'].post.requestBody?.content?.['application/json']?.schema?.$ref;
  assert.equal(genericPostRef, '#/components/schemas/GenericRecordPayload');
  assert.ok(spec.components.schemas.Base_partner_record);
  assert.equal(firstBytes.includes('postgresql://'), false);
});

test('redacts model field defaults and rejects unsafe secret literals', async () => {
  const metadata = await collectReferenceMetadata();
  const syntheticModel = normalizeModel({
    modelName: 'test.secret_holder',
    tableName: 'test_secret_holders',
    fields: {
      api_token: { kind: 'string', required: true, default: 'private-value' },
      label: { kind: 'string', required: true },
    },
    uniqueConstraints: [],
  });

  const spec = buildOpenApiSpec({
    ...metadata,
    addons: [
      ...metadata.addons,
      {
        name: 'synthetic',
        version: '0.1.0',
        depends: [],
        models: [syntheticModel],
        menus: [],
        views: [],
        seeds: {},
        accessRules: [],
      },
    ],
  });

  const schema = spec.components.schemas.Test_secret_holder_record;
  assert.ok(schema);
  assert.equal(schema.properties.api_token.default, '[redacted]');
  assert.equal(JSON.stringify(spec).includes('private-value'), false);
});
