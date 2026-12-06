import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { defineModel, fields } from '../src/model-definition.js';
import { ModelRegistry, Registry } from '../src/registry.js';
import {
  ViewRegistry,
  defineView,
  registerView,
  resolveViews,
  clearViews,
  hasView,
} from '../src/view.js';
import { Environment } from '../src/environment.js';
import type { BaseModel } from '../src/base.model.js';

// Define test models
const GlobalModel = defineModel('test.global', {
  table: 'test_global',
  fields: { name: fields.string({ required: true }) },
});

const IsolatedModel = defineModel('test.isolated', {
  table: 'test_isolated',
  fields: { name: fields.string({ required: true }) },
});

const AnotherModel = defineModel('test.another', {
  table: 'test_another',
  fields: { name: fields.string({ required: true }) },
});

describe('Environment registry isolation', () => {
  beforeEach(() => {
    // Clear global registries before each test
    Registry.clear();
    clearViews();
  });

  afterEach(() => {
    Registry.clear();
    clearViews();
  });

  it('global Registry registers models globally', () => {
    Registry.register(GlobalModel);
    expect(Registry.has('test.global')).toBe(true);
    expect(Registry.get('test.global')).toBe(GlobalModel);
  });

  it('ModelRegistry instance isolates model registrations', () => {
    const isolatedRegistry = new ModelRegistry();

    // Register in isolated registry
    isolatedRegistry.register(IsolatedModel);

    // Should be in isolated registry
    expect(isolatedRegistry.has('test.isolated')).toBe(true);
    expect(isolatedRegistry.get('test.isolated')).toBe(IsolatedModel);

    // Should NOT be in global registry
    expect(Registry.has('test.isolated')).toBe(false);
  });

  it('global Registry and isolated ModelRegistry are independent', () => {
    const isolatedRegistry = new ModelRegistry();

    // Register different models in each
    Registry.register(GlobalModel);
    isolatedRegistry.register(IsolatedModel);

    // Global has only GlobalModel
    expect(Registry.has('test.global')).toBe(true);
    expect(Registry.has('test.isolated')).toBe(false);
    expect(Registry.getNames()).toEqual(['test.global']);

    // Isolated has only IsolatedModel
    expect(isolatedRegistry.has('test.isolated')).toBe(true);
    expect(isolatedRegistry.has('test.global')).toBe(false);
    expect(isolatedRegistry.getNames()).toEqual(['test.isolated']);
  });

  it('Environment with custom registry isolates model access', () => {
    const isolatedRegistry = new ModelRegistry();
    isolatedRegistry.register(IsolatedModel);

    const globalEnv = new Environment();
    const isolatedEnv = new Environment({ registry: isolatedRegistry });

    // Global env should NOT see isolated model
    expect(() => globalEnv.get('test.isolated')).toThrow('not found in registry');

    // Isolated env SHOULD see isolated model
    const model = isolatedEnv.get('test.isolated');
    expect(model).toBeDefined();
    expect(model.modelName).toBe('test.isolated');
  });

  it('Environment with custom registry does not leak to global', () => {
    const isolatedRegistry = new ModelRegistry();
    isolatedRegistry.register(IsolatedModel);

    const isolatedEnv = new Environment({ registry: isolatedRegistry });
    const model = isolatedEnv.get('test.isolated');

    // Model should be accessible in isolated env
    expect(model.modelName).toBe('test.isolated');

    // But NOT in global registry
    expect(Registry.has('test.isolated')).toBe(false);
  });

  it('ViewRegistry instance isolates view registrations', () => {
    const isolatedViews = new ViewRegistry();

    const viewDef = defineView(GlobalModel, {
      list: { columns: ['name'] },
      form: { sections: [{ fields: ['name'] }] },
    });

    // Register in isolated view registry
    isolatedViews.register(viewDef);

    // Should be in isolated registry
    expect(isolatedViews.has('test.global')).toBe(true);
    expect(isolatedViews.get('test.global')).toBeDefined();

    // Should NOT be in global view registry
    expect(hasView('test.global')).toBe(false);
  });

  it('Environment with custom views isolates view resolution', () => {
    const isolatedViews = new ViewRegistry();

    const viewDef = defineView(GlobalModel, {
      list: { columns: ['name'] },
      form: { sections: [{ fields: ['name'] }] },
    });
    isolatedViews.register(viewDef);

    const globalEnv = new Environment();
    const isolatedEnv = new Environment({ views: isolatedViews });

    // Global env should use default views (empty - no explicit view registered)
    const globalResolved = globalEnv.resolveViews(GlobalModel);
    expect(globalResolved.list.columns).toContain('name'); // default includes name

    // Isolated env should use custom views
    const isolatedResolved = isolatedEnv.resolveViews(GlobalModel);
    expect(isolatedResolved.list.columns).toContain('name');
  });

  it('Environment with custom views does not leak to global', () => {
    const isolatedViews = new ViewRegistry();

    const viewDef = defineView(GlobalModel, {
      list: { columns: ['name'] },
    });
    isolatedViews.register(viewDef);

    const isolatedEnv = new Environment({ views: isolatedViews });
    const resolved = isolatedEnv.resolveViews(GlobalModel);

    // Should have name column in isolated env
    expect(resolved.list.columns).toContain('name');

    // But global view registry should be unaffected
    expect(hasView('test.global')).toBe(false);
  });

  it('Multiple isolated Environments have independent registries', () => {
    const registry1 = new ModelRegistry();
    const registry2 = new ModelRegistry();
    const views1 = new ViewRegistry();
    const views2 = new ViewRegistry();

    registry1.register(IsolatedModel);
    registry2.register(AnotherModel);

    const viewDef1 = defineView(IsolatedModel, { list: { columns: ['name'] } });
    const viewDef2 = defineView(AnotherModel, { list: { columns: ['name'] } });
    views1.register(viewDef1);
    views2.register(viewDef2);

    const env1 = new Environment({ registry: registry1, views: views1 });
    const env2 = new Environment({ registry: registry2, views: views2 });

    // Env1 sees IsolatedModel but not AnotherModel
    expect(env1.get('test.isolated').modelName).toBe('test.isolated');
    expect(() => env1.get('test.another')).toThrow();

    // Env2 sees AnotherModel but not IsolatedModel
    expect(env2.get('test.another').modelName).toBe('test.another');
    expect(() => env2.get('test.isolated')).toThrow();

    // Views are also isolated
    expect(env1.resolveViews(IsolatedModel).list.columns).toContain('name');
    expect(env2.resolveViews(AnotherModel).list.columns).toContain('name');
  });

  it('Environment.withRegistry creates new Environment with custom registry', () => {
    const isolatedRegistry = new ModelRegistry();
    isolatedRegistry.register(IsolatedModel);

    const baseEnv = new Environment();
    const isolatedEnv = baseEnv.withRegistry(isolatedRegistry);

    // Base env should not see isolated model
    expect(() => baseEnv.get('test.isolated')).toThrow();

    // Isolated env should see isolated model
    expect(isolatedEnv.get('test.isolated').modelName).toBe('test.isolated');
  });

  it('Environment.withViews creates new Environment with custom views', () => {
    const isolatedViews = new ViewRegistry();
    const viewDef = defineView(GlobalModel, { list: { columns: ['name'] } });
    isolatedViews.register(viewDef);

    const baseEnv = new Environment();
    const isolatedEnv = baseEnv.withViews(isolatedViews);

    // Base env should not have explicit view (uses defaults)
    expect(baseEnv.resolveViews(GlobalModel).list.columns).toContain('name');

    // Isolated env should have explicit view
    expect(isolatedEnv.resolveViews(GlobalModel).list.columns).toContain('name');
  });

  it('Default Environment uses global Registry and ViewRegistry', () => {
    Registry.register(GlobalModel);
    registerView(defineView(GlobalModel, { list: { columns: ['name'] } }));

    const env = new Environment();

    // Should access global registry
    expect(env.get('test.global').modelName).toBe('test.global');

    // Should access global views
    expect(env.resolveViews(GlobalModel).list.columns).toContain('name');
  });

  it('Registry.getDefault() returns the default global instance', () => {
    const defaultRegistry = Registry.getDefault();
    expect(defaultRegistry).toBeInstanceOf(ModelRegistry);

    // Should be the same instance used by static methods
    defaultRegistry.register(GlobalModel);
    expect(Registry.has('test.global')).toBe(true);
  });
});
