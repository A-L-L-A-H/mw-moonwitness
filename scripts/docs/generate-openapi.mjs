import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import ts from 'typescript';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { collectReferenceMetadata } from './generate-reference.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const outputPath = path.join(root, 'dist/docs/openapi.json');
const outputLabel = 'dist/docs/openapi.json';
const compare = (left, right) => left.localeCompare(right, 'en');
const genericModelPaths = new Set([
  '/api/:model',
  '/api/:model/:id',
  '/api/:model/:id/action/:method',
  '/api/:model/fields',
  '/api/:model/group-count',
  '/api/:model/views',
]);

const openApiOperationKeys = new Set([
  'tags',
  'summary',
  'description',
  'externalDocs',
  'operationId',
  'parameters',
  'requestBody',
  'responses',
  'callbacks',
  'deprecated',
  'security',
  'servers',
]);

const secretKeyPattern = /(secret|password|token|credential|authorization|api[-_]?key)/iu;
const valueSecretPattern =
  /(?:BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|postgresql:\/\/|postgres:\/\/|mongodb(?:\+srv)?:\/\/|sk-[a-z0-9]{16,}|gh[pousr]_[a-z0-9]{16,}|eyj[a-z0-9_-]{16,}\.)/iu;

function isSecretKey(key) {
  return secretKeyPattern.test(String(key));
}

function redactValue(value) {
  if (value === null || value === undefined || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(redactValue);
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => {
      if (key === 'default') return [key, '[redacted]'];
      if (
        isSecretKey(key) &&
        (typeof child !== 'object' || child === null || Array.isArray(child))
      ) {
        return [key, '[redacted]'];
      }
      return [key, redactValue(child)];
    })
  );
}

function literalValue(node, bindings) {
  if (!node) return undefined;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  if (ts.isNumericLiteral(node)) {
    return Number(node.text);
  }
  if (
    ts.isPrefixUnaryExpression(node) &&
    node.operator === ts.SyntaxKind.MinusToken &&
    ts.isNumericLiteral(node.operand)
  ) {
    return -Number(node.operand.text);
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isIdentifier(node)) {
    if (node.text === 'undefined') return undefined;
    return bindings.get(node.text);
  }
  if (ts.isArrayLiteralExpression(node)) {
    return node.elements.map((element) => literalValue(element, bindings));
  }
  if (ts.isObjectLiteralExpression(node)) {
    return literalObject(node, bindings);
  }
  if (
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isParenthesizedExpression(node)
  ) {
    return literalValue(node.expression, bindings);
  }
  if (ts.isPropertyAccessExpression(node)) {
    const target = literalValue(node.expression, bindings);
    if (target && typeof target === 'object' && node.name.text in target) {
      return target[node.name.text];
    }
  }
  if (ts.isElementAccessExpression(node)) {
    const target = literalValue(node.expression, bindings);
    const key = literalValue(node.argumentExpression, bindings);
    if (target && typeof target === 'object' && key !== undefined && String(key) in target) {
      return target[String(key)];
    }
  }
  if (ts.isSpreadAssignment(node) || ts.isSpreadElement(node)) {
    return literalValue(node.expression, bindings);
  }
  return undefined;
}

function literalObject(node, bindings) {
  if (!node || !ts.isObjectLiteralExpression(node)) return undefined;
  const result = {};
  for (const property of node.properties) {
    if (ts.isSpreadAssignment(property)) {
      const spread = literalValue(property.expression, bindings);
      if (!spread || typeof spread !== 'object' || Array.isArray(spread)) return undefined;
      Object.assign(result, spread);
      continue;
    }
    if (!ts.isPropertyAssignment(property)) return undefined;
    let key;
    if (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) {
      key = property.name.text;
    } else if (ts.isNumericLiteral(property.name)) {
      key = property.name.text;
    } else {
      return undefined;
    }
    const value = literalValue(property.initializer, bindings);
    if (value === undefined) return undefined;
    result[key] = value;
  }
  return result;
}

function extractSchemaProperty(optionsNode, bindings) {
  if (!optionsNode || !ts.isObjectLiteralExpression(optionsNode)) return undefined;
  for (const property of optionsNode.properties) {
    if (!ts.isPropertyAssignment(property)) continue;
    const key =
      ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
        ? property.name.text
        : undefined;
    if (key === 'schema') {
      return (
        literalObject(property.initializer, bindings) ??
        literalValue(property.initializer, bindings)
      );
    }
  }
  return undefined;
}

function collectLiteralRoutes(source, fileName) {
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );
  if (sourceFile.parseDiagnostics.length > 0) {
    throw new Error(`Could not parse route source '${fileName}'`);
  }
  const bindings = new Map();
  const records = [];

  function recordBindings(node) {
    if (ts.isVariableStatement(node)) {
      for (const declaration of node.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name) || !declaration.initializer) continue;
        const value =
          literalObject(declaration.initializer, bindings) ??
          literalValue(declaration.initializer, bindings);
        if (value !== undefined) bindings.set(declaration.name.text, value);
      }
    }
    ts.forEachChild(node, recordBindings);
  }
  recordBindings(sourceFile);

  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      ['fastify', 'app', 'server'].some(
        (receiver) =>
          ts.isIdentifier(node.expression.expression) &&
          node.expression.expression.text === receiver
      )
    ) {
      const routeNode = node.arguments[0];
      const route =
        routeNode &&
        (ts.isStringLiteral(routeNode) || ts.isNoSubstitutionTemplateLiteral(routeNode))
          ? routeNode.text
          : undefined;
      if (route?.startsWith('/')) {
        const schema = extractSchemaProperty(node.arguments[1], bindings);
        if (schema && typeof schema === 'object') {
          records.push({
            method: node.expression.name.text.toUpperCase(),
            path: route,
            schema: redactValue(schema),
          });
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return records;
}

async function routeSourcesUnder(directory) {
  const entries = await readFile;
  void entries;
  const { readdir } = await import('node:fs/promises');
  const files = [];
  for (const entry of (await readdir(directory, { withFileTypes: true })).sort((left, right) =>
    compare(left.name, right.name)
  )) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await routeSourcesUnder(full)));
    else if (entry.isFile() && entry.name.endsWith('.ts')) files.push(full);
  }
  return files.sort(compare);
}

async function collectRouteSchemas() {
  const files = await routeSourcesUnder(path.join(root, 'apps/api/src/routes'));
  const schemas = new Map();
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const route of collectLiteralRoutes(
      source,
      path.relative(root, file).replaceAll('\\', '/')
    )) {
      schemas.set(`${route.method} ${route.path}`, route.schema);
    }
  }
  return schemas;
}

function jsonSchemaTypeForField(field) {
  let schema;
  if (field.kind === 'integer') {
    schema = { type: 'integer' };
  } else if (field.kind === 'boolean') {
    schema = { type: 'boolean' };
  } else if (field.kind === 'enum') {
    schema = { type: 'string', ...(field.values ? { enum: [...field.values] } : {}) };
  } else if (field.kind === 'belongsTo') {
    schema = {
      type: 'integer',
      ...(field.relation ? { 'x-relation-target': field.relation } : {}),
    };
  } else if (field.kind === 'hasMany') {
    schema = {
      type: 'array',
      items: { type: 'integer' },
      ...(field.relation ? { 'x-relation-target': field.relation } : {}),
    };
  } else {
    schema = { type: 'string' };
  }
  if (field.hasDefault) {
    schema = { ...schema, default: '[redacted]' };
  }
  return schema;
}

function schemaName(modelName, suffix) {
  const name = `${modelName.replace(/[^A-Za-z0-9]+/gu, '_')}_${suffix}`;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function modelSchema(model) {
  return {
    type: 'object',
    ...(model.uniqueConstraints.length > 0
      ? { 'x-unique-constraints': model.uniqueConstraints }
      : {}),
    properties: Object.fromEntries(
      model.fields.map((field) => [field.name, jsonSchemaTypeForField(field)])
    ),
    ...(model.fields.some((field) => field.required)
      ? { required: model.fields.filter((field) => field.required).map((field) => field.name) }
      : {}),
  };
}

function genericSchemas(metadata) {
  const schemas = {};
  const required = ['model'];
  for (const model of metadata.addons.flatMap((addon) => addon.models)) {
    schemas[schemaName(model.name, 'record')] = modelSchema(model);
  }
  const modelNames = Object.keys(schemas).map((name) => name.replace(/_Record$/, ''));
  schemas.GenericRecordPayload = {
    type: 'object',
    additionalProperties: false,
    properties: {
      fields: { type: 'object', additionalProperties: true },
      model: { type: 'string' },
    },
    required,
  };
  schemas.GenericListResponse = {
    type: 'object',
    additionalProperties: false,
    properties: {
      data: { type: 'array', items: {} },
      model: { type: 'string' },
      total: { type: 'integer', minimum: 0 },
    },
    required: ['data', 'model', 'total'],
  };
  schemas.GenericModelReference = {
    type: 'string',
    description: 'Registered model name',
    enum: modelNames.map((name) => name.replace(/_/gu, '.')),
  };
  return schemas;
}

function parameterObjects(openApiPath) {
  return [...openApiPath.matchAll(/:([A-Za-z0-9_]+)/gu)].map((match) => ({
    name: match[1],
    in: 'path',
    required: true,
    schema: { type: 'string' },
  }));
}

function toOpenApiSchema(schema, componentName, schemas) {
  if (!schema || typeof schema !== 'object') return {};
  if (componentName) schemas[componentName] = schema;
  return componentName ? { $ref: `#/components/schemas/${componentName}` } : schema;
}

function componentNameFor(method, routePath, section) {
  const route = routePath
    .replace(/[^A-Za-z0-9]+/gu, '_')
    .replace(/^_/u, '')
    .replace(/_$/u, '');
  return `${method.charAt(0) + method.slice(1).toLowerCase()}${route || 'Root'}_${section}`;
}

function normalizeResponses(responses, method, routePath) {
  if (!responses || typeof responses !== 'object') {
    return {
      200: {
        description: `${method} ${routePath} response`,
        content: { 'application/json': { schema: {} } },
      },
    };
  }
  return Object.fromEntries(
    Object.entries(responses)
      .sort(([left], [right]) => compare(left, right))
      .map(([status, response]) => {
        if (!response || typeof response !== 'object') return [status, { description: 'Response' }];
        const { description, schema: responseSchema, content, ...rest } = response;
        const hasInlineJsonSchema =
          responseSchema === undefined && content === undefined && Object.keys(rest).length > 0;
        const result = {
          description: description ?? `${method} ${routePath} response ${status}`,
        };
        if (content !== undefined) {
          result.content = content;
        } else if (responseSchema !== undefined) {
          result.content = { 'application/json': { schema: responseSchema } };
        } else if (hasInlineJsonSchema) {
          result.content = { 'application/json': { schema: rest } };
        }
        return [status, result];
      })
  );
}

function operationFromDeclarations(method, routePath, schema, schemas) {
  const operation = {};
  for (const [key, value] of Object.entries(schema)) {
    if (openApiOperationKeys.has(key)) operation[key] = value;
  }
  const { body, params, querystring, headers, response } = schema;
  const parameters = [];
  for (const [section, value] of [
    ['params', params],
    ['querystring', querystring],
    ['headers', headers],
  ]) {
    if (value === undefined) continue;
    const name =
      section === 'params'
        ? componentNameFor(method, routePath, 'Params')
        : section === 'querystring'
          ? componentNameFor(method, routePath, 'Querystring')
          : componentNameFor(method, routePath, 'Headers');
    parameters.push({
      schema: toOpenApiSchema(value, name, schemas),
      in: section === 'params' ? 'path' : section === 'querystring' ? 'query' : 'header',
    });
  }
  for (const parameter of parameterObjects(routePath)) {
    if (!parameters.some((candidate) => candidate.name === parameter.name)) {
      parameters.push(parameter);
    }
  }
  if (parameters.length > 0) operation.parameters = parameters;
  if (body !== undefined) {
    const name = componentNameFor(method, routePath, 'Body');
    operation.requestBody = {
      required: body?.required?.length > 0,
      content: { 'application/json': { schema: toOpenApiSchema(body, name, schemas) } },
    };
  }
  operation.responses = normalizeResponses(response, method, routePath, schemas);
  return operation;
}

function genericOperation(method, routePath, schemas) {
  const isCollectionWrite = method === 'POST' && routePath === '/api/:model';
  const isItemWrite = ['PATCH', 'PUT'].includes(method);
  const operation = {
    tags: ['Generic CRUD'],
    summary: `${method} a registered model record`,
    description:
      'Generic ORM endpoint. The synthesized request schema is derived from normalized addon model metadata; field defaults and seed values are redacted.',
    parameters: parameterObjects(routePath),
    responses: {
      200: {
        description: 'Successful generic ORM response',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/GenericListResponse' },
          },
        },
      },
      400: { description: 'Invalid request' },
      404: { description: 'Model or record not found' },
    },
  };
  if (isCollectionWrite || isItemWrite) {
    operation.requestBody = {
      required: true,
      content: {
        'application/json': { schema: { $ref: '#/components/schemas/GenericRecordPayload' } },
      },
    };
  }
  void schemas;
  return operation;
}

function fallbackOperation(method, routePath) {
  return {
    tags: ['API'],
    summary: `${method} ${routePath}`,
    description: 'Literal route declaration without a static Fastify schema.',
    parameters: parameterObjects(routePath),
    responses: {
      200: {
        description: 'Successful response',
        content: { 'application/json': { schema: {} } },
      },
    },
  };
}

function containsUnsafeLiteral(value) {
  if (typeof value === 'string') return valueSecretPattern.test(value);
  if (Array.isArray(value)) return value.some(containsUnsafeLiteral);
  if (value && typeof value === 'object') {
    return Object.entries(value).some(([key, child]) => {
      if (key === 'default' && child !== '[redacted]') return true;
      return containsUnsafeLiteral(child);
    });
  }
  return false;
}

export function buildOpenApiSpec(metadata, routeSchemas = new Map()) {
  const schemas = genericSchemas(metadata);
  const paths = {};
  for (const { method, path: routePath } of metadata.routes) {
    const declarations = routeSchemas.get(`${method} ${routePath}`);
    const operation = declarations
      ? operationFromDeclarations(method, routePath, declarations, schemas)
      : genericModelPaths.has(routePath)
        ? genericOperation(method, routePath, schemas)
        : fallbackOperation(method, routePath);
    paths[routePath] ??= {};
    paths[routePath][method.toLowerCase()] = operation;
  }
  const orderedPaths = Object.fromEntries(
    Object.keys(paths)
      .sort(compare)
      .map((routePath) => [
        routePath,
        Object.fromEntries(
          Object.keys(paths[routePath])
            .sort(compare)
            .map((method) => [method, paths[routePath][method]])
        ),
      ])
  );
  const fingerprintValue = JSON.stringify({
    pathCount: Object.keys(orderedPaths).length,
    routes: metadata.routes,
    version: metadata.rootVersion,
  });
  const sourceFingerprint = createHash('sha256').update(fingerprintValue).digest('hex');
  const spec = {
    openapi: '3.1.0',
    info: {
      title: 'MoonWitness API',
      version: metadata.rootVersion,
      description:
        'Offline-generated API reference derived from literal Fastify declarations and normalized generated model metadata.',
    },
    servers: [{ url: '/', description: 'MoonWitness API' }],
    paths: orderedPaths,
    components: {
      schemas: Object.fromEntries(
        Object.entries(schemas).sort(([left], [right]) => compare(left, right))
      ),
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
    'x-moonwitness-source-fingerprint': sourceFingerprint,
  };
  const serialized = JSON.stringify(spec);
  if (containsUnsafeLiteral(spec) || /private-value|postgresql:\/\//iu.test(serialized)) {
    throw new Error('OpenAPI output contains a redacted or unsafe literal value');
  }
  return spec;
}

export async function generateOpenApi({ check = false } = {}) {
  const metadata = await collectReferenceMetadata();
  const routeSchemas = await collectRouteSchemas();
  const contents = `${JSON.stringify(buildOpenApiSpec(metadata, routeSchemas), null, 2)}\n`;
  if (check) {
    let actual = '';
    try {
      actual = await readFile(outputPath, 'utf8');
    } catch {
      // A missing artifact is reported as stale below.
    }
    if (actual !== contents) {
      throw new Error(
        `Generated OpenAPI document is stale; run bun scripts/docs/generate-openapi.mjs:\n- ${outputLabel}`
      );
    }
    return;
  }
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, contents);
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  generateOpenApi({ check: process.argv.includes('--check') }).catch((error) => {
    process.stderr.write(
      `${error instanceof Error ? error.message : 'OpenAPI generation failed'}\n`
    );
    process.exitCode = 1;
  });
}
