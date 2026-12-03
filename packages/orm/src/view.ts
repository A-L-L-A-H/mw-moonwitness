import type { BaseModel } from './base.model.js';
import { columnName, type Field, type FieldMap } from './model-definition.js';
import type { Domain } from './types.js';
import type {
  FieldType,
  FieldMeta,
  ListView,
  FormSection,
  FormView,
  SearchFilter,
  SearchView,
  ViewSpec,
  ResolvedViews,
} from '@moonwitness/types';

export type {
  FieldType,
  FieldMeta,
  ListView,
  FormSection,
  FormView,
  SearchFilter,
  SearchView,
  ViewSpec,
  ResolvedViews,
} from '@moonwitness/types';

export interface ViewDefinition {
  readonly model: string;
  readonly spec: ViewSpec;
}

/**
 * ViewRegistry - can be instantiated for isolated view registries (e.g., per Environment).
 * The static functions delegate to a default global instance for backwards compatibility.
 */
export class ViewRegistry {
  private views: Map<string, ViewSpec> = new Map();

  register(view: ViewDefinition): void {
    this.views.set(view.model, view.spec);
  }

  get(modelName: string): ViewSpec | undefined {
    return this.views.get(modelName);
  }

  has(modelName: string): boolean {
    return this.views.has(modelName);
  }

  getAll(): Map<string, ViewSpec> {
    return this.views;
  }

  clear(): void {
    this.views.clear();
  }
}

/**
 * Default global view registry instance for backwards compatibility.
 */
const defaultViewRegistry = new ViewRegistry();

const AUDIT_FIELDS: FieldMeta[] = [
  { name: 'id', type: 'integer', label: 'ID', required: false, readonly: true, unique: true },
  {
    name: 'active',
    type: 'boolean',
    label: 'Active',
    required: false,
    readonly: false,
    unique: false,
    default: true,
  },
  {
    name: 'create_date',
    type: 'datetime',
    label: 'Created On',
    required: false,
    readonly: true,
    unique: false,
  },
  {
    name: 'write_date',
    type: 'datetime',
    label: 'Last Updated On',
    required: false,
    readonly: true,
    unique: false,
  },
];
const AUDIT_NAMES = new Set(AUDIT_FIELDS.map((field) => field.name));

export function humanize(name: string): string {
  const words = name.replace(/_id$/, '').replaceAll(/[_.]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function hasFields(model: typeof BaseModel): model is typeof BaseModel & { fields: FieldMap } {
  return typeof (model as { fields?: unknown }).fields === 'object';
}

function describeField(key: string, field: Field<unknown, unknown>): FieldMeta {
  const type: FieldType =
    field.kind === 'belongsTo'
      ? 'many2one'
      : field.kind === 'hasMany'
        ? 'one2many'
        : field.kind === 'enum'
          ? 'selection'
          : field.kind === 'text'
            ? 'string'
            : field.kind;
  return {
    name: columnName(key, field),
    type,
    label: field.label ?? humanize(key),
    ...(field.help ? { help: field.help } : {}),
    required: Boolean(field.required) && field.default === undefined,
    readonly: false,
    unique: Boolean(field.unique),
    ...(field.kind === 'password' ? { writeOnly: true } : {}),
    ...(field.default !== undefined ? { default: field.default as FieldMeta['default'] } : {}),
    ...(field.jsonSchema ? { jsonSchema: field.jsonSchema } : {}),
    ...(field.values
      ? { selection: field.values.map((value) => ({ value, label: humanize(value) })) }
      : {}),
    ...(() => {
      if (!field.target) return {};
      const target =
        typeof field.target === 'function' && !('tableName' in field.target)
          ? (field.target as () => typeof BaseModel)()
          : (field.target as typeof BaseModel);
      return target?.modelName ? { relation: target.modelName } : {};
    })(),
    ...(field.foreignKey ? { foreignKey: field.foreignKey } : {}),
    ...(field.invisible !== undefined ? { invisible: field.invisible } : {}),
    ...(field.readonlyIf !== undefined ? { readonlyIf: field.readonlyIf } : {}),
    ...(field.requiredIf !== undefined ? { requiredIf: field.requiredIf } : {}),
  };
}

/** Fallback for hand-written models without `fields`: derive from the JSON schema. */
function describeFromSchema(model: typeof BaseModel): FieldMeta[] {
  const properties = (model.jsonSchema?.properties ?? {}) as Record<string, { type?: unknown }>;
  const required = new Set((model.jsonSchema?.required as string[] | undefined) ?? []);
  return Object.entries(properties)
    .filter(([name]) => !AUDIT_NAMES.has(name) && !model.hiddenFields.includes(name))
    .map(([name, schema]) => {
      const raw = Array.isArray(schema.type) ? schema.type.find((t) => t !== 'null') : schema.type;
      const type: FieldType = raw === 'integer' || raw === 'boolean' ? raw : 'string';
      return {
        name,
        type,
        label: humanize(name),
        required: required.has(name),
        readonly: false,
        unique: false,
      };
    });
}

/** Field metadata for a model: business fields first, then audit fields. */
export function describeFields(model: typeof BaseModel): FieldMeta[] {
  const business = hasFields(model)
    ? Object.entries(model.fields).map(([key, field]) => describeField(key, field))
    : describeFromSchema(model);
  return [...business, ...AUDIT_FIELDS.map((field) => ({ ...field }))];
}

/** Declare list/form/search views for a model using field keys from `defineModel`. */
export function defineView(
  model: typeof BaseModel & { fields: FieldMap },
  spec: ViewSpec
): ViewDefinition {
  const toColumn = (key: string) => {
    if (AUDIT_NAMES.has(key)) return key;
    const field = model.fields[key];
    if (!field) throw new Error(`Unknown field in view for ${model.modelName}: ${key}`);
    if (field.kind === 'password' && spec.list?.columns?.includes(key)) {
      throw new Error(`Write-only field cannot be a list column: ${model.modelName}.${key}`);
    }
    return columnName(key, field);
  };
  const resolved: ViewSpec = {
    ...spec,
    ...(spec.list ? { list: { ...spec.list, columns: spec.list.columns?.map(toColumn) } } : {}),
    ...(spec.form
      ? {
          form: {
            sections: spec.form.sections?.map((s) => ({ ...s, fields: s.fields.map(toColumn) })),
          },
        }
      : {}),
    ...(spec.search
      ? { search: { ...spec.search, fields: spec.search.fields?.map(toColumn) } }
      : {}),
  };
  return Object.freeze({ model: model.modelName, spec: resolved });
}

export function registerView(view: ViewDefinition): void {
  defaultViewRegistry.register(view);
}

export function getView(modelName: string): ViewSpec | undefined {
  return defaultViewRegistry.get(modelName);
}

export function hasView(modelName: string): boolean {
  return defaultViewRegistry.has(modelName);
}

export function getAllViews(): Map<string, ViewSpec> {
  return defaultViewRegistry.getAll();
}

export function clearViews(): void {
  defaultViewRegistry.clear();
}

/** Merge an explicit view (if any) with sensible defaults derived from field metadata. */
export function resolveViews(model: typeof BaseModel): ResolvedViews {
  const fields = describeFields(model);
  const spec = defaultViewRegistry.get(model.modelName) ?? {};
  const business = fields.filter((field) => !AUDIT_NAMES.has(field.name));
  const visible = business.filter((field) => !field.writeOnly);
  const editable = business;
  return {
    model: model.modelName,
    title: spec.title ?? humanize(model.modelName.split('.').pop() ?? model.modelName),
    fields,
    list: {
      columns: spec.list?.columns ?? visible.slice(0, 6).map((field) => field.name),
      order: spec.list?.order ?? model.defaultOrder,
    },
    form: {
      sections: spec.form?.sections ?? [{ fields: editable.map((field) => field.name) }],
    },
    search: {
      fields:
        spec.search?.fields ??
        visible.filter((field) => field.type === 'string').map((field) => field.name),
      filters: spec.search?.filters ?? [],
    },
    actions: [...(model.exposedActions ?? [])],
  };
}

/**
 * Resolve views using a specific ViewRegistry instance (for isolated environments).
 */
export function resolveViewsWithRegistry(
  model: typeof BaseModel,
  registry: ViewRegistry
): ResolvedViews {
  const fields = describeFields(model);
  const spec = registry.get(model.modelName) ?? {};
  const business = fields.filter((field) => !AUDIT_NAMES.has(field.name));
  const visible = business.filter((field) => !field.writeOnly);
  const editable = business;
  return {
    model: model.modelName,
    title: spec.title ?? humanize(model.modelName.split('.').pop() ?? model.modelName),
    fields,
    list: {
      columns: spec.list?.columns ?? visible.slice(0, 6).map((field) => field.name),
      order: spec.list?.order ?? model.defaultOrder,
    },
    form: {
      sections: spec.form?.sections ?? [{ fields: editable.map((field) => field.name) }],
    },
    search: {
      fields:
        spec.search?.fields ??
        visible.filter((field) => field.type === 'string').map((field) => field.name),
      filters: spec.search?.filters ?? [],
    },
    actions: [...(model.exposedActions ?? [])],
  };
}
