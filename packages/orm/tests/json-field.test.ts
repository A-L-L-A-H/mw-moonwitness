import knex, { type Knex } from 'knex';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { defineModel, fields, type ModelValues } from '../src/model-definition.js';
import { describeFields } from '../src/view.js';
import type { JsonValue } from '../src/types.js';

interface Settings {
  theme: 'light' | 'dark';
  pages: number;
  tags?: string[];
}

const SettingsModel = defineModel('test.json_settings', {
  table: 'test_json_settings',
  fields: {
    name: fields.string({ required: true }),
    settings: fields.json<Settings>(
      {
        type: 'object',
        additionalProperties: false,
        required: ['theme', 'pages'],
        properties: {
          theme: { enum: ['light', 'dark'] },
          pages: { type: 'integer', minimum: 1 },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      { required: true }
    ),
    payload: fields.json(
      { type: 'object', required: ['count'], properties: { count: { type: 'integer' } } },
      { default: { count: 1 } }
    ),
  },
});

const zodLikeSchema = {
  safeParse: (value: unknown) => {
    const record = value as { count?: unknown };
    if (typeof record?.count === 'number' && record.count > 0) {
      return { success: true as const, data: { count: record.count } };
    }
    return { success: false as const, error: { message: 'count must be a positive number' } };
  },
};
const ZodModel = defineModel('test.json_zod', {
  table: 'test_json_zod',
  fields: { payload: fields.json(zodLikeSchema) },
});

describe('json field validation', () => {
  let db: Knex;
  it('requires a JSON Schema or compatible schema at definition time', () => {
    expect(() => fields.json(undefined as never)).toThrow();
  });

  it('infers the parsed JSON type in ModelValues', () => {
    type Values = ModelValues<typeof SettingsModel.fields>;
    expectTypeOf<Values['settings']>().toEqualTypeOf<Settings>();
    expectTypeOf<Values['payload']>().toEqualTypeOf<{ count: number } | null | undefined>();
    const instance = new SettingsModel();
    expectTypeOf(instance.settings).toEqualTypeOf<Settings>();
  });

  it('accepts Zod-like schemas with parse only', async () => {
    const parseOnly = { parse: (value: unknown) => ({ parsed: value }) };
    const parseOnlyModel = defineModel('test.json_parse_only', {
      fields: { payload: fields.json(parseOnly) },
    });
    const value = await parseOnlyModel.fields.payload.jsonValidator!('payload', 'test', {
      a: 1,
    });
    expect(value).toEqual({ parsed: { a: 1 } });
  });

  it('accepts Standard Schema v1 contracts', async () => {
    const standardSchema = {
      '~standard': {
        version: 1 as const,
        vendor: 'test',
        validate: (value: unknown) =>
          value === 'ok' ? { value: 'validated' } : { issues: [{ message: 'expected ok' }] },
      },
    };
    const Model = defineModel('test.json_standard', {
      fields: { payload: fields.json(standardSchema) },
    });
    const instance = new Model();
    await expect(
      Model.fields.payload.jsonValidator!('payload', 'test.json_standard', 'ok')
    ).resolves.toBe('validated');
    await expect(
      Model.fields.payload.jsonValidator!('payload', 'test.json_standard', 'bad')
    ).rejects.toThrow(/expected ok/);
  });

  it('exposes json metadata including the JSON Schema', () => {
    const meta = describeFields(SettingsModel).find((field) => field.name === 'settings');
    expect(meta).toMatchObject({
      type: 'json',
      required: true,
      jsonSchema: expect.objectContaining({ type: 'object' }),
    });
  });

  it('validates on insert and update, and stores accepted values as text', async () => {
    db = knex({
      client: 'better-sqlite3',
      connection: { filename: ':memory:' },
      useNullAsDefault: true,
    });
    const createAuditColumns = (table: Knex.CreateTableBuilder) => {
      table.boolean('active').notNullable().defaultTo(true);
      table.timestamp('create_date').nullable();
      table.timestamp('write_date').nullable();
      table.integer('create_uid').nullable();
      table.integer('write_uid').nullable();
    };

    await db.schema.createTable('test_json_settings', (table) => {
      table.increments('id').primary();
      createAuditColumns(table);
      table.string('name');
      table.text('settings');
      table.text('payload');
    });

    // `theme: 'blue'` and the missing `pages` are deliberately invalid; the point of
    // these cases is the runtime JSON Schema rejection, not compile-time typing.
    await expect(
      SettingsModel.query(db).insert({
        name: 'bad',
        settings: { theme: 'blue', pages: 1 } as unknown as Settings,
      })
    ).rejects.toThrow(/test\.json_settings\.settings/);
    await expect(
      SettingsModel.query(db).insert({
        name: 'bad',
        settings: { theme: 'dark', pages: 0 } as Settings,
      })
    ).rejects.toThrow(/pages/);

    const created = await SettingsModel.query(db).insertAndFetch({
      name: 'good',
      settings: { theme: 'dark', pages: 2, tags: ['a'] },
    });
    expect(created.settings).toEqual({ theme: 'dark', pages: 2, tags: ['a'] });
    const raw = await db('test_json_settings').first('settings', 'payload');
    expect(JSON.parse(raw.settings)).toEqual({ theme: 'dark', pages: 2, tags: ['a'] });
    expect(JSON.parse(raw.payload)).toEqual({ count: 1 });
    expect(created.payload).toEqual({ count: 1 });

    // An incomplete patch is intentionally rejected at runtime by the JSON Schema.
    await expect(
      SettingsModel.query(db)
        .findById(created.id)
        .patch({ settings: { theme: 'dark' } as unknown as Settings })
    ).rejects.toThrow(/pages/);
    await SettingsModel.query(db)
      .findById(created.id)
      .patch({ settings: { theme: 'light', pages: 3 } });
    const updatedRaw = await db('test_json_settings').first('settings');
    expect(JSON.parse(updatedRaw.settings)).toEqual({ theme: 'light', pages: 3 });

    await db.destroy();
  });

  it('supports custom schema objects with safeParse', async () => {
    db = knex({
      client: 'better-sqlite3',
      connection: { filename: ':memory:' },
      useNullAsDefault: true,
    });
    await db.schema.createTable('test_json_zod', (table) => {
      table.increments('id').primary();
      table.boolean('active').notNullable().defaultTo(true);
      table.timestamp('create_date').nullable();
      table.timestamp('write_date').nullable();
      table.integer('create_uid').nullable();
      table.integer('write_uid').nullable();
      table.text('payload');
    });
    await expect(ZodModel.query(db).insert({ payload: { count: 0 } })).rejects.toThrow(/positive/);
    await expect(ZodModel.query(db).insert({ payload: { count: 2 } })).resolves.toMatchObject({
      payload: { count: 2 },
    });
    await db.destroy();
  });
});
