import type { BaseModel } from './base.model.js';

/**
 * ModelRegistry - can be instantiated for isolated registries (e.g., per Environment).
 * The static Registry class delegates to a default global instance for backwards compatibility.
 */
export class ModelRegistry {
  private models: Map<string, typeof BaseModel> = new Map();

  /**
   * Register a model class into this registry.
   */
  register<T extends typeof BaseModel>(modelClass: T): T {
    const name = modelClass.modelName;
    if (!name) {
      throw new Error(
        `Model class ${modelClass.name} must define a static modelName (e.g. 'base.user')`
      );
    }
    this.models.set(name, modelClass);
    return modelClass;
  }

  /**
   * Get a model class by its dot-notation modelName (e.g. 'base.user').
   */
  get<T extends typeof BaseModel = typeof BaseModel>(name: string): T {
    const model = this.models.get(name);
    if (!model) {
      throw new Error(`Model '${name}' not found in registry. Has it been imported/registered?`);
    }
    return model as T;
  }

  /**
   * Check if a model name is registered.
   */
  has(name: string): boolean {
    return this.models.has(name);
  }

  /**
   * List all registered model names.
   */
  getNames(): string[] {
    return Array.from(this.models.keys());
  }

  /**
   * Get all registered models map.
   */
  getAll(): Map<string, typeof BaseModel> {
    return this.models;
  }

  /**
   * Clear registry (useful for tests).
   */
  clear(): void {
    this.models.clear();
  }
}

/**
 * Default global registry instance for backwards compatibility.
 */
const defaultRegistry = new ModelRegistry();

/**
 * Registry - static class delegating to default global instance for backwards compatibility.
 */
export class Registry {
  /**
   * Register a model class into the global registry.
   */
  static register<T extends typeof BaseModel>(modelClass: T): T {
    return defaultRegistry.register(modelClass);
  }

  /**
   * Get a model class by its dot-notation modelName (e.g. 'base.user').
   */
  static get<T extends typeof BaseModel = typeof BaseModel>(name: string): T {
    return defaultRegistry.get(name);
  }

  /**
   * Check if a model name is registered.
   */
  static has(name: string): boolean {
    return defaultRegistry.has(name);
  }

  /**
   * List all registered model names.
   */
  static getNames(): string[] {
    return defaultRegistry.getNames();
  }

  /**
   * Get all registered models map.
   */
  static getAll(): Map<string, typeof BaseModel> {
    return defaultRegistry.getAll();
  }

  /**
   * Clear registry (useful for tests).
   */
  static clear(): void {
    defaultRegistry.clear();
  }

  /**
   * Get the default registry instance (for advanced use cases).
   */
  static getDefault(): ModelRegistry {
    return defaultRegistry;
  }
}

/**
 * Class decorator to auto-register a model into the Registry.
 *
 * @example
 * ```ts
 * @RegisterModel()
 * export class BaseUser extends BaseModel {
 *   static override modelName = 'base.user';
 *   static override tableName = 'base_user';
 * }
 * ```
 */
export function RegisterModel() {
  return function <T extends typeof BaseModel>(target: T): void {
    Registry.register(target);
  };
}
