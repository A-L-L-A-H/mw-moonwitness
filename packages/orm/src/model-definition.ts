import {
  ValidationError,
  type JSONSchema,
  type RelationMappings,
  type QueryContext,
  type ModelOptions,
} from 'objection';
import { createRequire } from 'node:module';
import { BaseModel } from './base.model.js';
import { hashPassword } from './password.js';
import type { Domain, JsonValue } from './types.js';

type Scalar = string | number | boolean;

export interface StandardSchemaV1<Input = unknown, Output = Input> {
  readonly '~standard': {
    readonly version: 1;
    readonly vendor: string;
    readonly validate: (
      value: unknown
    ) =>
      | { readonly value: Output; readonly issues?: undefined }
      | { readonly issues: readonly { readonly message: string }[] }
      | Promise<
          | { readonly value: Output; readonly issues?: undefined }
          | { readonly issues: readonly { readonly message: string }[] }
        >;
    readonly types?: {
      readonly input: Input;
      readonly output: Output;
    };
  };
}

export type ZodLikeSchema<Output = unknown> =
  | {
      readonly _output?: Output;
      safeParse: (
        input: unknown
      ) =>
        | { readonly success: true; readonly data: Output }
        | { readonly success: false; readonly error?: { readonly message?: string } };
      parse?: (input: unknown) => Output;
    }
  | {
      readonly _output?: Output;
      safeParse?: (
        input: unknown
      ) =>
        | { readonly success: true; readonly data: Output }
        | { readonly success: false; readonly error?: { readonly message?: string } };
      parse: (input: unknown) => Output;
    };

export type JsonSchemaObject = Record<string, unknown>;

export type JsonFieldSchema<T = unknown> =
  JsonSchemaObject | StandardSchemaV1<unknown, T> | ZodLikeSchema<T>;

/**
 * Flattens the intersection produced by a mapped type so inferred record shapes
 * stay identity-comparable (`{ a: 1 } & {}` becomes `{ a: 1 }`).
 */
type Simplify<T> = { [K in keyof T]: T[K] };

type JsonSchemaRequiredKeys<S> = S extends { readonly required: readonly (infer K)[] }
  ? K & string
  : never;

/**
 * Maps the JSON Schema subset the ORM generates back to a TypeScript shape.
 * Anything outside the subset falls back to {@link JsonValue}.
 */
type InferJsonSchemaType<S> = S extends { readonly enum: readonly (infer E)[] }
  ? E
  : S extends { readonly type: 'object'; readonly properties: infer P extends Record<string, unknown> }
    ? Simplify<
        {
          -readonly [K in keyof P as K extends JsonSchemaRequiredKeys<S> ? K : never]: InferJsonSchemaType<
            P[K]
          >;
        } & {
          -readonly [K in keyof P as K extends JsonSchemaRequiredKeys<S> ? never : K]?: InferJsonSchemaType<
            P[K]
          >;
        }
      >
    : S extends { readonly type: 'array'; readonly items: infer I }
      ? InferJsonSchemaType<I>[]
      : S extends { readonly type: 'string' }
        ? string
        : S extends { readonly type: 'integer' | 'number' }
          ? number
          : S extends { readonly type: 'boolean' }
            ? boolean
            : S extends { readonly type: 'null' }
              ? null
              : S extends { readonly type: 'object' }
                ? Record<string, JsonValue>
                : S extends { readonly type: 'array' }
                  ? JsonValue[]
                  : JsonValue;
export type InferJsonType<S> =
  S extends StandardSchemaV1<unknown, infer Output>
    ? Output
    : S extends { readonly _output: infer Output }
      ? Output
      : S extends { safeParse: (input: unknown) => infer Result }
        ? Extract<Result, { readonly success: true }> extends { readonly data: infer Output }
          ? Output
          : InferJsonSchemaType<S>
        : S extends { parse: (input: unknown) => infer Output }
          ? Output
          : InferJsonSchemaType<S>;

const require = createRequire(import.meta.url);
const { AjvValidator } = require('objection') as {
  AjvValidator: new (options: { onCreateAjv: (ajv: unknown) => void }) => {
    ajv: {
      compile(schema: JsonSchemaObject): ((value: unknown) => boolean) & { errors?: unknown };
      errorsText(errors: unknown, options?: { dataVar?: string }): string;
    };
  };
};
const jsonFieldAjv = new AjvValidator({ onCreateAjv: () => {} }).ajv;

function isStandardSchema(schema: unknown): schema is StandardSchemaV1 {
  return (
    typeof schema === 'object' &&
    schema !== null &&
    '~standard' in schema &&
    typeof (schema as StandardSchemaV1)['~standard']?.validate === 'function'
  );
}

function isZodLikeSchema(schema: unknown): schema is ZodLikeSchema {
  return (
    typeof schema === 'object' &&
    schema !== null &&
    (typeof (schema as ZodLikeSchema).safeParse === 'function' ||
      typeof (schema as ZodLikeSchema).parse === 'function')
  );
}

function buildJsonValidator(schema: JsonFieldSchema): {
  jsonSchema?: JsonSchemaObject;
  validate: (fieldName: string, modelName: string, value: unknown) => Promise<unknown>;
} {
  if (isStandardSchema(schema)) {
    return {
      validate: async (fieldName, modelName, value) => {
        const result = await schema['~standard'].validate(value);
        if (result.issues && result.issues.length > 0) {
          const message = result.issues.map((issue) => issue.message).join('; ');
          throw new ValidationError({
            type: 'ModelValidation',
            message: `${modelName}.${fieldName}: ${message}`,
            data: { [fieldName]: [{ message }] },
          });
        }
        return (result as { readonly value: unknown }).value;
      },
    };
  }

  if (isZodLikeSchema(schema)) {
    return {
      validate: async (fieldName, modelName, value) => {
        if (typeof schema.safeParse === 'function') {
          const result = schema.safeParse(value);
          if (!result.success) {
            const message = result.error?.message ?? 'Invalid JSON value';
            throw new ValidationError({
              type: 'ModelValidation',
              message: `${modelName}.${fieldName}: ${message}`,
              data: { [fieldName]: [{ message }] },
            });
          }
          return result.data;
        }
        try {
          return schema.parse!(value);
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          throw new ValidationError({
            type: 'ModelValidation',
            message: `${modelName}.${fieldName}: ${message}`,
            data: { [fieldName]: [{ message }] },
          });
        }
      },
    };
  }

  const compiled = jsonFieldAjv.compile(schema);
  return {
    jsonSchema: schema,
    validate: async (fieldName, modelName, value) => {
      if (!compiled(value)) {
        const message = jsonFieldAjv.errorsText(compiled.errors, { dataVar: fieldName });
        throw new ValidationError({
          type: 'ModelValidation',
          message: `${modelName}.${fieldName}: ${message}`,
          data: { [fieldName]: [{ message }] },
        });
      }
      return value;
    },
  };
}

export interface FieldOptions<T = Scalar> {
  required?: boolean;
  unique?: boolean;
  /** Excludes the field from serialized records and generic query inputs. */
  hidden?: boolean;
  /** Excludes the field from audit and outbox snapshots while keeping normal authorized reads. */
  sensitive?: boolean;
  default?: T;
  /** Human-readable label for generated UIs; defaults to the humanized field name. */
  label?: string;
  /** Tooltip / helper text for generated UIs. */
  help?: string;
  /** Optional regular expression used by generated JSON Schema validation. */
  pattern?: string;
  /** Conditional visibility based on domain */
  invisible?: Domain | boolean;
  /** Conditional readonly based on domain */
  readonlyIf?: Domain;
  /** Conditional required based on domain */
  requiredIf?: Domain;
}

export interface HasManyOptions {
  label?: string;
  help?: string;
  foreignKey?: string;
  invisible?: Domain | boolean;
}

/** A model reference: either the model class itself or a thunk for forward references. */
export type ModelRef = typeof BaseModel | (() => typeof BaseModel);

/**
 * `M` is the relation target type. Keeping it as a type parameter (instead of
 * re-declaring `target` in each relation helper) avoids TypeScript folding the
 * declared and the concrete `target` types into an intersection, which would
 * make the relation target un-inferrable.
 */
export interface Field<T = Scalar, M = ModelRef> extends FieldOptions<T> {
  kind:
    | 'string'
    | 'text'
    | 'integer'
    | 'boolean'
    | 'enum'
    | 'belongsTo'
    | 'hasMany'
    | 'password'
    | 'json';
  values?: readonly string[];
  target?: M;
  foreignKey?: string;
  jsonSchema?: JsonSchemaObject;
  jsonValidator?: (fieldName: string, modelName: string, value: unknown) => Promise<unknown>;
  /** Type-only marker used to infer the model's record shape. */
  readonly valueType?: T;
}

/**
 * A relation field. `target` is required here so `Model['fields'][k]['target']`
 * resolves to the model reference itself instead of `ModelRef | undefined`;
 * `Field.target` stays optional for plain column fields.
 */
export interface RelationField<M = ModelRef> extends FieldOptions<number> {
  kind: 'belongsTo' | 'hasMany';
  target: M;
}

/**
 * TypeScript uses a *defaulted* type parameter's default once any explicit type
 * argument is supplied, so `jsonField<Settings>(schema, { required: true })` cannot
 * infer the options literal. The overloads below are ordered so that a schema
 * literal infers its record shape while an explicit type argument falls through
 * to the `T` overloads, which re-establish the `required: true` literal.
 */
type JsonSchemaLiteral = { readonly type: string } | { readonly enum: readonly unknown[] };

function jsonField<
  const S extends JsonSchemaObject & JsonSchemaLiteral,
  const O extends FieldOptions<InferJsonType<S>>,
>(schema: S, options: O): Field<InferJsonType<S>> & { kind: 'json' } & O;
function jsonField<const S extends JsonSchemaObject & JsonSchemaLiteral>(
  schema: S
): Field<InferJsonType<S>> & { kind: 'json' };
function jsonField<
  S extends StandardSchemaV1 | ZodLikeSchema,
  const O extends FieldOptions<InferJsonType<S>>,
>(schema: S, options: O): Field<InferJsonType<S>> & { kind: 'json' } & O;
function jsonField<S extends StandardSchemaV1 | ZodLikeSchema>(
  schema: S
): Field<InferJsonType<S>> & { kind: 'json' };
function jsonField<T>(
  schema: JsonFieldSchema<T>,
  options: FieldOptions<T> & { required: true }
): Field<T> & { kind: 'json' } & { required: true };
function jsonField<T, const O extends FieldOptions<T>>(
  schema: JsonFieldSchema<T>,
  options: O
): Field<T> & { kind: 'json' } & O;
function jsonField<T>(schema: JsonFieldSchema<T>): Field<T> & { kind: 'json' };
function jsonField(
  schema: JsonFieldSchema,
  options: FieldOptions<unknown> = {}
): Field<unknown> & { kind: 'json' } {
  const { jsonSchema, validate } = buildJsonValidator(schema);
  return {
    kind: 'json' as const,
    ...(jsonSchema ? { jsonSchema } : {}),
    jsonValidator: validate,
    ...options,
  } as Field<unknown> & { kind: 'json' };
}

export const fields = {
  password(options: Pick<FieldOptions<string>, 'label' | 'help'> = {}) {
    return { kind: 'password' as const, ...options } as Field<string> & { kind: 'password' };
  },
  string<const O extends FieldOptions<string>>(options: O = {} as O) {
    return { kind: 'string' as const, ...options } as Field<string> & O;
  },
  text<const O extends FieldOptions<string>>(options: O = {} as O) {
    return { kind: 'text' as const, ...options } as Field<string> & O;
  },
  integer<const O extends FieldOptions<number>>(options: O = {} as O) {
    return { kind: 'integer' as const, ...options } as Field<number> & O;
  },
  boolean<const O extends FieldOptions<boolean>>(options: O = {} as O) {
    return { kind: 'boolean' as const, ...options } as Field<boolean> & O;
  },
  enum<const V extends readonly [string, ...string[]], const O extends FieldOptions<V[number]>>(
    values: V,
    options: O = {} as O
  ) {
    return { kind: 'enum' as const, values, ...options } as unknown as Field<V[number]> & O;
  },
  json: jsonField,
  belongsTo<M extends typeof BaseModel, const O extends FieldOptions<number>>(
    target: M | (() => M),
    options: O = {} as O
  ): RelationField<M | (() => M)> & { kind: 'belongsTo' } & O {
    return { ...options, kind: 'belongsTo' as const, target } as unknown as RelationField<
      M | (() => M)
    > & { kind: 'belongsTo' } & O;
  },
  hasMany<M extends typeof BaseModel, const O extends HasManyOptions = HasManyOptions>(
    target: M | (() => M),
    options: O = {} as O
  ): RelationField<M | (() => M)> & { kind: 'hasMany' } & O {
    return { ...options, kind: 'hasMany' as const, target } as unknown as RelationField<
      M | (() => M)
    > & { kind: 'hasMany' } & O;
  },
};

/**
 * The type arguments are `unknown`, not `any`, on purpose: a field map is used as
 * the contextual type of a `defineModel` object literal, so its index signature is
 * intersected into every declared field. With `any` type arguments that intersection
 * contributes `Field<any, any>`, which collapses `target` to `any` and defeats the
 * relation-target unwrapping in `RelationTargetType`.
 */
export type FieldMap = Readonly<Record<string, Field<unknown, unknown>>>;
type FieldValue<F> = F extends { kind: 'belongsTo' }
  ? number
  : F extends Field<infer V>
    ? V
    : never;
type ColumnName<K, F> = K extends string
  ? F extends { kind: 'belongsTo' }
    ? `${K}_id`
    : K
  : never;
/**
 * A field is non-nullable only when it is explicitly `required`, or when its
 * default is a scalar (a scalar default always materialises a value). Structured
 * defaults — e.g. a JSON object — stay nullable, because the stored document may
 * legitimately be absent.
 */
type RequiredField<F> = F extends { required: true }
  ? true
  : F extends { default: Scalar }
    ? true
    : false;
type RelationTargetType<F> = F extends { target?: infer M }
  ? ResolveRelationTarget<NonNullable<M>>
  : never;
type ResolveRelationTarget<M> = M extends () => infer T
  ? T extends typeof BaseModel
    ? InstanceType<T>
    : BaseModel
  : M extends typeof BaseModel
    ? InstanceType<M>
    : BaseModel;

/**
 * `ModelValues` maps over `keyof F`, so an index signature leaks into the result.
 * That happens whenever `F` reaches here as `FieldMap & {…}` — the shape produced
 * by `typeof SomeModel.fields`, because `DefinedModel` intersects the precise
 * literal with `BaseModel`'s declared `static fields?: FieldMap`. With an index
 * signature present, `keyof F` degrades to `string | number | symbol` and every
 * field/relation type widens. Dropping the non-literal keys keeps the mapping on
 * the concrete field names only.
 */
type LiteralKeys<F> = {
  [K in keyof F as string extends K
    ? never
    : number extends K
      ? never
      : symbol extends K
        ? never
        : K]: F[K];
};

type ModelShape<F> = {
  -readonly [
    K in keyof F as F[K] extends { kind: 'hasMany' }
      ? never
      : RequiredField<F[K]> extends true
        ? ColumnName<K, F[K]>
        : never
  ]: FieldValue<F[K]>;
} & {
  -readonly [
    K in keyof F as F[K] extends { kind: 'hasMany' }
      ? never
      : RequiredField<F[K]> extends true
        ? never
        : ColumnName<K, F[K]>
  ]?: FieldValue<F[K]> | null;
} & {
  -readonly [K in keyof F as F[K] extends { kind: 'belongsTo' } ? K : never]?: RelationTargetType<
    F[K]
  >;
} & {
  -readonly [K in keyof F as F[K] extends { kind: 'hasMany' } ? K : never]?: RelationTargetType<
    F[K]
  >[];
};

export type ModelValues<F extends FieldMap> = ModelShape<LiteralKeys<F>>;

export type DefinedModel<F extends FieldMap = FieldMap> = typeof BaseModel & {
  new (): BaseModel & ModelValues<F>;
  readonly fields: F;
  readonly uniqueConstraints: readonly (readonly string[])[];
};

export const standardProperties: Record<string, JSONSchema> = {
  id: { type: 'integer' },
  active: { type: 'boolean', default: true },
  create_date: { type: ['string', 'null'] },
  write_date: { type: ['string', 'null'] },
  create_uid: { type: ['integer', 'null'] },
  write_uid: { type: ['integer', 'null'] },
};

export function columnName(name: string, field: Field<unknown, unknown>): string {
  return field.kind === 'belongsTo' ? `${name}_id` : name;
}

function conflictsWithInstanceMember(name: string): boolean {
  let prototype: object | null = BaseModel.prototype;
  while (prototype !== null) {
    if (Object.hasOwn(prototype, name)) return true;
    prototype = Object.getPrototypeOf(prototype) as object | null;
  }
  return false;
}

function fieldSchema(field: Field<unknown, unknown>): JSONSchema {
  if (field.kind === 'json') {
    const nonNullable = field.required || field.default !== undefined;
    const baseTypes = ['object', 'array', 'string', 'number', 'boolean'] as const;
    return {
      type: nonNullable ? [...baseTypes] : [...baseTypes, 'null'],
      ...(field.default !== undefined ? { default: field.default as JSONSchema } : {}),
    };
  }
  const type =
    field.kind === 'belongsTo'
      ? 'integer'
      : field.kind === 'enum' || field.kind === 'password' || field.kind === 'text'
        ? 'string'
        : field.kind;
  const nonNullable = field.required || field.default !== undefined;
  return {
    type: nonNullable ? type : [type, 'null'],
    ...(field.values ? { enum: nonNullable ? [...field.values] : [...field.values, null] } : {}),
    ...(field.default !== undefined ? { default: field.default } : {}),
    ...(field.pattern !== undefined ? { pattern: field.pattern } : {}),
    ...(type === 'string' && field.kind !== 'text'
      ? {
          maxLength: field.kind === 'password' ? 1024 : 255,
          ...(field.required || field.kind === 'password' ? { minLength: 1 } : {}),
        }
      : {}),
  };
}

/** Define business fields once; validation, relations, storage and TS types follow. */
export function defineModel<const F extends FieldMap>(
  name: string,
  definition: {
    fields: F;
    table?: string;
    order?: string;
    unique?: readonly (readonly (keyof F & string)[])[];
  }
): DefinedModel<F> {
  const tableName = definition.table ?? name.replaceAll('.', '_');
  if (!/^[a-z][a-z0-9_]*$/.test(tableName)) throw new Error(`Invalid table name: ${tableName}`);
  const properties = { ...standardProperties };
  const required: string[] = [];
  for (const [key, field] of Object.entries(definition.fields)) {
    const column = columnName(key, field);
    if (
      !/^[a-z][a-z0-9_]*$/.test(key) ||
      column in properties ||
      conflictsWithInstanceMember(key)
    ) {
      throw new Error(`Invalid or duplicate field: ${name}.${key}`);
    }
    if (field.kind === 'hasMany') {
      continue;
    }
    if (
      field.default !== undefined &&
      field.values &&
      !field.values.includes(String(field.default))
    ) {
      throw new Error(`Invalid default for ${name}.${key}`);
    }
    properties[column] = fieldSchema(field);
    if (field.required && field.default === undefined) required.push(column);
  }

  class DeclaredModel extends BaseModel {
    static override hiddenFields = Object.entries(definition.fields)
      .filter(([, field]) => field.kind === 'password' || field.hidden === true)
      .map(([key]) => key);

    private async hashPasswords() {
      const values = this as unknown as Record<string, unknown>;
      const passwordFields = Object.entries(definition.fields)
        .filter(([, field]) => field.kind === 'password')
        .map(([key]) => key);
      for (const key of passwordFields) {
        if (typeof values[key] === 'string') values[key] = await hashPassword(values[key]);
      }
    }

    private async validateJsonFields(isPatch: boolean) {
      const values = this as unknown as Record<string, unknown>;
      for (const [key, field] of Object.entries(definition.fields)) {
        if (field.kind !== 'json') continue;
        let value = values[key];
        if (value === undefined) {
          if (isPatch) continue;
          if (field.default !== undefined) {
            value = structuredClone(field.default);
            values[key] = value;
          } else if (field.required) {
            throw new ValidationError({
              type: 'ModelValidation',
              message: `${name}.${key}: is a required property`,
              data: { [key]: [{ message: 'is a required property' }] },
            });
          } else {
            continue;
          }
        }
        if (value === null) {
          if (field.required) {
            throw new ValidationError({
              type: 'ModelValidation',
              message: `${name}.${key}: must not be null`,
              data: { [key]: [{ message: 'must not be null' }] },
            });
          }
          continue;
        }
        if (field.jsonValidator) {
          values[key] = await field.jsonValidator(key, name, value);
        }
      }
    }

    override async $beforeInsert(context: QueryContext) {
      await super.$beforeInsert(context);
      await this.hashPasswords();
      await this.validateJsonFields(false);
    }

    override async $beforeUpdate(options: ModelOptions, context: QueryContext) {
      await super.$beforeUpdate(options, context);
      await this.hashPasswords();
      await this.validateJsonFields(Boolean(options.patch));
    }

    static override jsonAttributes = Object.entries(definition.fields)
      .filter(([, field]) => field.kind === 'json')
      .map(([key]) => key);

    override $formatJson(json: Record<string, unknown>): Record<string, unknown> {
      const result: Record<string, unknown> = super.$formatJson(json);
      for (const key of DeclaredModel.hiddenFields) delete result[key];
      return result;
    }
    static override modelName = name;
    static override tableName = tableName;
    static override defaultOrder = definition.order ?? 'id asc';
    static fields = definition.fields;
    static override uniqueConstraints = (definition.unique ?? []).map((fields) => [...fields]);
    static override jsonSchema: JSONSchema = {
      type: 'object',
      additionalProperties: false,
      properties,
      required,
    };

    private static _customRelationMappings?: RelationMappings;

    static override get relationMappings(): RelationMappings {
      const rels: RelationMappings = {};
      const resolveTarget = (t: unknown): typeof BaseModel | undefined => {
        if (!t) return undefined;
        if (typeof t === 'function' && !('tableName' in t)) {
          return (t as () => typeof BaseModel)();
        }
        return t as typeof BaseModel;
      };

      for (const [key, field] of Object.entries(definition.fields)) {
        const column = columnName(key, field);
        if (field.kind === 'hasMany') {
          const target = resolveTarget(field.target);
          if (target) {
            const foreignKey = field.foreignKey ?? `${name.split('.').pop()}_id`;
            rels[key] = {
              relation: BaseModel.HasManyRelation,
              modelClass: target,
              join: { from: `${tableName}.id`, to: `${target.tableName}.${foreignKey}` },
            };
          }
        } else if (field.kind === 'belongsTo') {
          const target = resolveTarget(field.target);
          if (target) {
            rels[key] = {
              relation: BaseModel.BelongsToOneRelation,
              modelClass: target,
              join: { from: `${tableName}.${column}`, to: `${target.tableName}.id` },
            };
          }
        }
      }
      return { ...rels, ...this._customRelationMappings };
    }

    static override set relationMappings(value: RelationMappings) {
      this._customRelationMappings = { ...value };
    }
  }
  return DeclaredModel as DefinedModel<F>;
}
