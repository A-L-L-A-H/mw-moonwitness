import knex, { type Knex } from 'knex';
import { afterEach, describe, expect, it } from 'vitest';
import { defineAddon, installAddons, type UpgradeHook } from '../src/addon.js';
import { defineModel, fields } from '../src/model-definition.js';

const BaseItem = defineModel('test.upgrade_base_item', {
  table: 'test_upgrade_base_items',
  fields: {
    name: fields.string({ required: true }),
  },
});

const ChildItem = defineModel('test.upgrade_child_item', {
  table: 'test_upgrade_child_items',
  fields: {
    label: fields.string({ required: true }),
    base: fields.belongsTo(BaseItem),
  },
});

describe('addon upgrade contract', () => {
  let db: Knex;

  afterEach(async () => {
    if (db) await db.destroy();
  });

  const database = () =>
    (db = knex({
      client: 'better-sqlite3',
      connection: { filename: ':memory:' },
      useNullAsDefault: true,
    }));

  it('defaults schemaVersion to addon.version when omitted and preserves explicit schemaVersion', () => {
    const defaulted = defineAddon({
      name: 'defaulted',
      version: '1.2.3',
      models: [BaseItem],
    });
    const explicit = defineAddon({
      name: 'explicit',
      version: '1.2.3',
      schemaVersion: '2026.1',
      models: [BaseItem],
    });

    expect(defaulted.schemaVersion).toBe('1.2.3');
    expect(explicit.schemaVersion).toBe('2026.1');
  });

  it('runs upgrade hooks in addon dependency order', async () => {
    const connection = database();

    await installAddons(connection, [
      defineAddon({ name: 'base', version: '1.0.0', models: [BaseItem] }),
      defineAddon({
        name: 'child',
        version: '1.0.0',
        depends: ['base'],
        models: [ChildItem],
      }),
    ]);

    const executionOrder: string[] = [];

    const baseUpgrade: UpgradeHook = async (trx) => {
      executionOrder.push('base');
      await trx('test_upgrade_base_items').insert({ name: 'from-base-upgrade' });
    };

    const childUpgrade: UpgradeHook = async (trx) => {
      executionOrder.push('child');
      const baseRow = await trx('test_upgrade_base_items')
        .where({ name: 'from-base-upgrade' })
        .first<{ id: number }>('id');
      expect(baseRow).toBeDefined();
      await trx('test_upgrade_child_items').insert({
        label: 'from-child-upgrade',
        base_id: baseRow!.id,
      });
    };

    // Pass child before base to ensure dependency sorting determines upgrade order
    await installAddons(connection, [
      defineAddon({
        name: 'child',
        version: '1.1.0',
        depends: ['base'],
        models: [ChildItem],
        upgrade: { '1.0.0': childUpgrade },
      }),
      defineAddon({
        name: 'base',
        version: '1.1.0',
        models: [BaseItem],
        upgrade: { '1.0.0': baseUpgrade },
      }),
    ]);

    expect(executionOrder).toEqual(['base', 'child']);
    expect(await connection('test_upgrade_child_items').first('label')).toMatchObject({
      label: 'from-child-upgrade',
    });
    expect(await connection('_orm_addons').where({ name: 'base' }).first('version')).toMatchObject({
      version: '1.1.0',
    });
    expect(await connection('_orm_addons').where({ name: 'child' }).first('version')).toMatchObject(
      {
        version: '1.1.0',
      }
    );
  });

  it('rolls back all upgrade changes and version updates when an upgrade hook fails', async () => {
    const connection = database();

    await installAddons(connection, [
      defineAddon({ name: 'base', version: '1.0.0', models: [BaseItem] }),
      defineAddon({
        name: 'child',
        version: '1.0.0',
        depends: ['base'],
        models: [ChildItem],
      }),
    ]);

    await connection('test_upgrade_base_items').insert({ name: 'original' });

    const baseUpgrade: UpgradeHook = async (trx) => {
      await trx('test_upgrade_base_items').where({ name: 'original' }).update({ name: 'mutated' });
    };

    const failingChildUpgrade: UpgradeHook = async () => {
      throw new Error('simulated upgrade failure');
    };

    await expect(
      installAddons(connection, [
        defineAddon({
          name: 'base',
          version: '1.1.0',
          models: [BaseItem],
          upgrade: { '1.0.0': baseUpgrade },
        }),
        defineAddon({
          name: 'child',
          version: '1.1.0',
          depends: ['base'],
          models: [ChildItem],
          upgrade: { '1.0.0': failingChildUpgrade },
        }),
      ])
    ).rejects.toThrow('simulated upgrade failure');

    expect(await connection('test_upgrade_base_items').first('name')).toMatchObject({
      name: 'original',
    });
    expect(await connection('_orm_addons').where({ name: 'base' }).first('version')).toMatchObject({
      version: '1.0.0',
    });
    expect(await connection('_orm_addons').where({ name: 'child' }).first('version')).toMatchObject(
      {
        version: '1.0.0',
      }
    );
  });
});
