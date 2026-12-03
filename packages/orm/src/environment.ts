import { Model, type Transaction } from 'objection';
import type { Knex } from 'knex';
import { transaction } from 'objection';
import type { BaseModel } from './base.model.js';
import { ModelRegistry, Registry } from './registry.js';
import { ViewRegistry, resolveViewsWithRegistry } from './view.js';
import type { ModelContext, ResolvedViews } from './types.js';

export interface EnvironmentOptions {
  context?: ModelContext;
  trx?: Transaction;
  registry?: ModelRegistry;
  views?: ViewRegistry;
}

export class Environment {
  readonly context: ModelContext;
  readonly trx?: Transaction;
  readonly registry: ModelRegistry;
  readonly views: ViewRegistry;

  constructor(options: EnvironmentOptions = {}) {
    const { context = {}, trx, registry, views } = options;
    this.context = {
      activeTest: true,
      ...context,
    };
    this.trx = trx;
    this.registry = registry ?? Registry.getDefault();
    this.views = views ?? new ViewRegistry();

    return new Proxy(this, {
      get: (target, prop, receiver) => {
        if (typeof prop === 'string' && !(prop in target) && this.registry.has(prop)) {
          return target.get(prop);
        }
        return Reflect.get(target, prop, receiver);
      },
    });
  }

  /**
   * Get a registered model bound to this environment (transaction & context).
   */
  get<T extends typeof BaseModel = typeof BaseModel>(modelName: string): T {
    const RawModelClass = this.registry.get<T>(modelName);
    return this.bindModel(RawModelClass);
  }

  /**
   * Returns a model class configured with this environment's context and transaction.
   */
  private bindModel<T extends typeof BaseModel>(modelClass: T): T {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const env = this;

    // Create a subclass dynamically that carries this env
    const BoundClass = class extends (modelClass as new (...args: never[]) => BaseModel) {
      static get env(): Environment {
        return env;
      }
    } as unknown as T;

    // Copy static descriptors and properties
    Object.defineProperty(BoundClass, 'name', { value: modelClass.name });
    Object.defineProperty(BoundClass, 'modelName', { value: modelClass.modelName });
    Object.defineProperty(BoundClass, 'tableName', { value: modelClass.tableName });

    return BoundClass;
  }

  /**
   * Resolve views for a model using this environment's view registry.
   */
  resolveViews(model: typeof BaseModel): ResolvedViews {
    return resolveViewsWithRegistry(model, this.views);
  }

  /**
   * Create a new Environment with a specific user ID.
   */
  withUser(userId: number): Environment {
    return new Environment({ ...this, context: { ...this.context, userId } });
  }

  /**
   * Create a new Environment with merged context.
   */
  withContext(extraContext: ModelContext): Environment {
    return new Environment({ ...this, context: { ...this.context, ...extraContext } });
  }

  /**
   * Create a new Environment bound to a database transaction.
   */
  withTransaction(trx: Transaction): Environment {
    return new Environment({ ...this, trx });
  }

  /**
   * Create a new Environment with a custom model registry.
   */
  withRegistry(registry: ModelRegistry): Environment {
    return new Environment({ ...this, registry });
  }

  /**
   * Create a new Environment with a custom view registry.
   */
  withViews(views: ViewRegistry): Environment {
    return new Environment({ ...this, views });
  }

  /**
   * Execute an async callback within a database transaction.
   */
  async runInTransaction<R>(cb: (env: Environment) => Promise<R>): Promise<R> {
    const knex = Model.knex() as Knex;
    return transaction(knex, async (trx) => {
      const transactionalEnv = this.withTransaction(trx);
      return cb(transactionalEnv);
    });
  }
}
