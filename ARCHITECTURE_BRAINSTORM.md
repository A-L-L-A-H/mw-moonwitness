# 🧠 Brainstorm: Centralized, ORM-First, Package-Oriented Architecture

## Core Philosophy

> **"The ORM Model is the Single Source of Truth"**
>
> Everything derives from model definitions: database schema, API endpoints, UI components, TypeScript types, validation, permissions, menus, migrations, seeds, views, documentation.

---

## 🎯 Architecture Vision

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        CENTRALIZED PACKAGE REGISTRY                         │
│  packages/                                                                  │
│  ├── @moonwitness/orm-core           # Core ORM: BaseModel, defineModel,   │
│  │                                    Registry, Environment, Domain         │
│  ├── @moonwitness/orm-base           # Base domain: User, Partner, Company,│
│  │                                    Country, Currency, Language, Tag,    │
│  │                                    Attachment, Activity, AccessGroup    │
│  ├── @moonwitness/orm-knowledge      # Knowledge domain: Witness, Concept, │
│  │                                    Story, Research, Privacy, Alignment  │
│  ├── @moonwitness/orm-organization   # Org domain: Membership, Structure   │
│  ├── @moonwitness/orm-workflow       # Workflow domain: Jobs, Processes    │
│  ├── @moonwitness/orm-notification   # Notification domain: Channels, Prefs│
│  ├── @moonwitness/orm-integration    # Integration: Webhooks, Delivery     │
│  ├── @moonwitness/orm-ai-routing     # AI: Providers, Endpoints, Usage     │
│  ├── @moonwitness/orm-ai-usage       # AI Usage: Tracking, Billing         │
│  ├── @moonwitness/orm-request        # Request/Response logging            │
│  ├── @moonwitness/orm-storage        # Storage: S3, Local, Attachments     │
│  │                                                                          │
│  ├── @moonwitness/domain-core        # Pure domain logic (no framework)    │
│  │   ├── identity-access/            # AuthN/AuthZ aggregates, events      │
│  │   ├── knowledge-management/       # Research, concepts, evidence        │
│  │   ├── communication/              # WhatsApp, messaging, notifications  │
│  │   ├── workflow-engine/            # Jobs, workflows, scheduling         │
│  │   ├── ai-orchestration/           # AI routing, local AI, providers     │
│  │   └── content-management/         # Corpus, documents, versions         │
│  │                                                                          │
│  ├── @moonwitness/app-kernel         # Micro-kernel: Module system, DI,    │
│  │                                    Hooks, Config, Events                │
│  ├── @moonwitness/app-adapters       # Platform adapters                  │
│  │   ├── fastify/                    # Fastify: routes, middleware, DI    │
│  │   ├── nextjs/                     # Next.js: App Router, Server Actions│
│  │   ├── vite/                       # Vite/React: Components, hooks      │
│  │   ├── cli/                        # CLI: Commands, interactive         │
│  │   └── worker/                     # Workers: Job processors            │
│  │                                                                          │
│  ├── @moonwitness/ui-core            # UI primitives: Components, hooks,  │
│  │                                    theme, i18n, a11y                   │
│  ├── @moonwitness/ui-app-core        # App-level UI: Auth, routing, state │
│  │                                    management, providers               │
│  ├── @moonwitness/ui-generated       # Auto-generated from models         │
│  │   ├── forms/                      # Form components per model          │
│  │   ├── tables/                     # Table/List views per model         │
│  │   ├── details/                    # Detail views per model             │
│  │   └── menus/                      # Navigation menus from manifests    │
│  │                                                                          │
│  ├── @moonwitness/client-core        # API client: Types, repositories,   │
│  │                                    React Query hooks                   │
│  ├── @moonwitness/types              # Shared TypeScript types            │
│  ├── @moonwitness/config             # Centralized config schemas         │
│  ├── @moonwitness/logger             # Structured logging                │
│  └── @moonwitness/testing            # Test utilities, factories, mocks   │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                           THIN APP COMPOSITIONS                             │
│  apps/                                                                      │
│  ├── api/                       # Fastify API server                       │
│  │   ├── composition/           # Kernel + modules + adapters             │
│  │   ├── config/               # Environment configs (YAML)              │
│  │   └── Dockerfile                                                         │
│  ├── board/                     # Next.js Admin Dashboard                 │
│  │   ├── composition/           # Kernel + modules + adapters             │
│  │   ├── features/             # Feature flags, lazy-loaded modules      │
│  │   └── Dockerfile                                                         │
│  ├── docs/                      # Documentation Portal                    │
│  ├── ui-catalog/                # Component Catalog (Storybook-like)      │
│  ├── cli/                       # CLI Tool                                │
│  └── worker/                    # Background Worker                       │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📦 Package-First Design Principles

### 1. **Models as Source of Truth**

```typescript
// packages/orm-core/src/model-definition.ts
// ONE definition generates EVERYTHING

export const User = defineModel('base.user', {
  table: 'users',
  fields: {
    login: fields.string({ required: true, unique: true, label: 'Login' }),
    password: fields.password({ label: 'Password' }),
    partner: fields.belongsTo(Partner, { required: true, label: 'Contact' }),
    language: fields.belongsTo(Language, { label: 'Language' }),
    role: fields.enum(['system', 'superadmin', 'user'], {
      required: true,
      default: 'user',
      label: 'Role',
    }),
  },
});

// AUTO-GENERATES:
// ✅ Database migration (CREATE TABLE users...)
// ✅ TypeScript types (User, UserCreate, UserUpdate, UserResponse)
// ✅ JSON Schema (validation, OpenAPI)
// ✅ Objection.js model (relations, hooks, query builder)
// ✅ Fastify routes (GET/POST/PATCH/DELETE /users/:id)
// ✅ React Query hooks (useUsers, useUser, useCreateUser)
// ✅ Form component (<UserForm />)
// ✅ Table component (<UserTable />)
// ✅ Detail component (<UserDetail />)
// ✅ Menu entry (from manifest)
// ✅ Permissions (ModelAccess records)
// ✅ Audit log triggers
// ✅ Seed data
// ✅ Database views
// ✅ GraphQL types (if needed)
// ✅ gRPC protobuf (if needed)
```

### 2. **Manifest-Driven Everything**

```typescript
// packages/orm-base/src/manifest.ts
export const manifest = defineAddon({
  name: 'base',
  version: '1.0.0',
  models: [User, Partner, Company, ...],
  data: [seed(User, 'superadmin', {...}), ...],
  views: [userWithPartnerView, companyWithUsersView, ...],
  menus: [
    { model: 'base.user', label: 'Users', group: 'Organization', sequence: 10 },
    { model: 'base.partner', label: 'Partners', group: 'Workspace', sequence: 20 },
  ],
  permissions: [
    { model: 'base.user', group: 'base.group_user', read: true, create: false, ... },
  ],
  workflows: [
    { name: 'user-onboarding', trigger: 'user.created', steps: [...] },
  ],
  events: [
    { name: 'user.created', payload: UserCreatedEvent },
    { name: 'user.password_changed', payload: PasswordChangedEvent },
  ],
  api: {
    rest: { enabled: true, prefix: '/api' },
    graphql: { enabled: false },
    jsonrpc: { enabled: true },
  },
  ui: {
    listViews: { 'base.user': { columns: ['login', 'partner', 'role'], defaultSort: 'login' } },
    formViews: { 'base.user': { sections: ['identity', 'preferences', 'security'] } },
  },
});
```

### 3. **Centralized Configuration**

```yaml
# apps/api/config/base.yaml (single source, environment overrides)
database:
  client: postgresql
  host: ${DB_HOST}
  port: ${DB_PORT}
  name: ${DB_NAME}
  user: ${DB_USER}
  password: ${DB_PASSWORD}
  pool: { min: 2, max: 20 }

orm:
  addons:
    - base
    - knowledge
    - organization
    - workflow
    - notification
    - integration
    - ai-routing
    - ai-usage
    - request
    - storage
  migrations:
    autoRun: true
    directory: ./migrations
  seeds:
    autoRun: ${NODE_ENV === 'development'}
    directories:
      - packages/orm-base/src/data
      - packages/orm-knowledge/src/data

auth:
  jwt:
    secret: ${JWT_SECRET}
    accessTtl: 900
    refreshTtl: 1209600
  password:
    minLength: 8
    argon2:
      memory: 65536
      iterations: 3
      parallelism: 4
  session:
    maxConcurrent: 5
    rotateOnRefresh: true

features:
  registration: true
  passwordReset: true
  mfa: false
  sso: false
  whatsapp: true
  ai: true
  workflows: true

modules:
  enabled:
    - identity-access
    - knowledge-management
    - communication
    - workflow-engine
    - ai-orchestration
  lazy:
    - analytics
    - reporting

observability:
  logging:
    level: info
    format: json
    file: /var/log/api.log
  metrics:
    enabled: true
    port: 9090
  tracing:
    enabled: true
    endpoint: http://jaeger:14268

storage:
  type: s3
  s3:
    endpoint: ${S3_ENDPOINT}
    bucket: ${S3_BUCKET}
    region: ${S3_REGION}
    accessKey: ${S3_ACCESS_KEY}
    secretKey: ${S3_SECRET_KEY}
```

---

## 🔄 Data Flow: Model → Everything

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  MODEL      │────▶│  GENERATORS  │────▶│  ARTIFACTS      │
│  DEFINITION │     │              │     │                 │
└─────────────┘     │  1. Migration│     │  • SQL Migration│
                    │  2. Types    │     │  • TS Types     │
                    │  3. Schema   │     │  • JSON Schema  │
                    │  4. Routes   │     │  • OpenAPI Spec │
                    │  5. Hooks    │     │  • Fastify Routes│
                    │  6. UI       │     │  • React Hooks  │
                    │  7. Client   │     │  • Form/Table   │
                    │  8. Perms    │     │  • Permissions  │
                    │  9. Seeds    │     │  • Seed Data    │
                    │  10. Views   │     │  • DB Views     │
                    └──────────────┘     └─────────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │  VALIDATION  │
                    │  • Circular  │
                    │    deps      │
                    │  • Naming    │
                    │    conflicts │
                    │  • Type      │
                    │    safety    │
                    │  • Schema    │
                    │    validity  │
                    └──────────────┘
```

---

## 🏗️ Unified Module System

### Single Module Definition Works Everywhere

```typescript
// packages/domain-core/identity-access/module.ts
// This ONE file works for: Fastify API, Next.js App, CLI, Worker

export const identityAccessModule = defineModule({
  name: 'identity-access',
  version: '2.0.0',
  description: 'Authentication, authorization, user management',

  // Domain models (from ORM packages)
  models: {
    user: () => import('@moonwitness/orm-base').then((m) => m.User),
    partner: () => import('@moonwitness/orm-base').then((m) => m.Partner),
    accessGroup: () => import('@moonwitness/orm-base').then((m) => m.AccessGroup),
    groupMembership: () => import('@moonwitness/orm-base').then((m) => m.GroupMembership),
    modelAccess: () => import('@moonwitness/orm-base').then((m) => m.ModelAccess),
  },

  // Domain logic (pure TypeScript, no framework)
  domain: {
    aggregates: {
      User: UserAggregate,
      Session: SessionAggregate,
    },
    events: {
      UserRegistered: UserRegisteredEvent,
      UserAuthenticated: UserAuthenticatedEvent,
      PasswordChanged: PasswordChangedEvent,
      SessionRevoked: SessionRevokedEvent,
    },
    commands: {
      RegisterUser: RegisterUserCommand,
      AuthenticateUser: AuthenticateUserCommand,
      ChangePassword: ChangePasswordCommand,
      RevokeSessions: RevokeSessionsCommand,
      AssignRole: AssignRoleCommand,
    },
    queries: {
      GetUser: GetUserQuery,
      ListUsers: ListUsersQuery,
      GetUserPermissions: GetUserPermissionsQuery,
    },
    policies: {
      canManageUser: canManageUserPolicy,
      canViewUser: canViewUserPolicy,
      canImpersonate: canImpersonatePolicy,
    },
  },

  // Infrastructure implementations (per platform)
  infrastructure: {
    persistence: {
      UserRepository: UserRepositoryImpl,
      SessionRepository: SessionRepositoryImpl,
    },
    http: {
      fastify: {
        routes: authRoutes,
        middleware: [authMiddleware, rateLimitMiddleware],
        errorHandlers: [authErrorHandler],
      },
      nextjs: {
        serverActions: authServerActions,
        middleware: nextAuthMiddleware,
        apiRoutes: nextApiRoutes,
      },
    },
    messaging: {
      kafka: {
        consumers: [UserEventsConsumer],
        producers: [UserEventsProducer],
      },
    },
    scheduling: {
      jobs: [
        { name: 'cleanup-expired-sessions', schedule: '0 3 * * *', handler: CleanupSessionsJob },
        { name: 'send-welcome-email', trigger: 'user.registered', handler: SendWelcomeEmailJob },
      ],
    },
  },

  // UI contributions (for Next.js, Vite, etc.)
  ui: {
    routes: [
      { path: '/login', component: LoginPage, layout: 'auth' },
      { path: '/register', component: RegisterPage, layout: 'auth' },
      { path: '/profile', component: ProfilePage, layout: 'app', auth: true },
      {
        path: '/admin/users',
        component: UserManagementPage,
        layout: 'app',
        permissions: ['admin.users.manage'],
      },
    ],
    components: {
      UserAvatar: UserAvatarComponent,
      RoleBadge: RoleBadgeComponent,
      PermissionGate: PermissionGateComponent,
      UserSelector: UserSelectorComponent,
    },
    menus: [
      {
        label: 'Users',
        path: '/admin/users',
        icon: 'users',
        permissions: ['admin.users.read'],
        group: 'Organization',
      },
      { label: 'Profile', path: '/profile', icon: 'user', auth: true, group: 'Account' },
    ],
    forms: {
      'base.user': UserFormConfig,
    },
    tables: {
      'base.user': UserTableConfig,
    },
  },

  // Configuration schema
  config: z.object({
    jwt: z.object({
      secret: z.string().min(32),
      accessTtl: z.number().default(900),
      refreshTtl: z.number().default(1209600),
    }),
    password: z.object({
      minLength: z.number().default(8),
      requireSpecial: z.boolean().default(true),
      argon2: z.object({
        memory: z.number().default(65536),
        iterations: z.number().default(3),
        parallelism: z.number().default(4),
      }),
    }),
    session: z.object({
      maxConcurrent: z.number().default(5),
      rotateOnRefresh: z.boolean().default(true),
    }),
    features: z.object({
      registration: z.boolean().default(true),
      passwordReset: z.boolean().default(true),
      mfa: z.boolean().default(false),
      sso: z.boolean().default(false),
    }),
  }),

  // Dependencies (auto-resolved)
  dependsOn: ['kernel', 'database', 'cache', 'messaging', 'email'],

  // Lifecycle
  async onLoad(context) {
    context.container.bind('passwordHasher').to(Argon2Hasher);
    context.container.bind('tokenGenerator').to(JwtTokenGenerator);
  },

  async onStart(context) {
    await context.eventBus.subscribe('user.registered', sendWelcomeEmail);
    await context.jobQueue.schedule('cleanup-expired-sessions', '0 3 * * *');
  },

  async onStop(context) {
    await context.jobQueue.drain();
  },
});
```

---

## 🎨 Auto-Generated UI from Models

### Form Generation

```typescript
// packages/ui-generated/src/forms/UserForm.tsx
// AUTO-GENERATED from User model definition

import { UserForm } from '@moonwitness/ui-generated/forms';

export function UserForm({
  mode = 'edit',
  initialData,
  onSubmit,
  onCancel
}: UserFormProps) {
  // Fields derived from model definition:
  // - login: required, unique, string
  // - password: password field (hidden in edit mode)
  // - partner: autocomplete select (belongsTo Partner)
  // - language: select (belongsTo Language)
  // - role: radio group (enum: system|superadmin|user)
  // - timezone: string with pattern validation

  // Sections from manifest.ui.formViews['base.user'].sections
  const sections = [
    {
      name: 'identity',
      label: 'Identity',
      fields: ['login', 'password', 'partner']
    },
    {
      name: 'preferences',
      label: 'Preferences',
      fields: ['language', 'timezone']
    },
    {
      name: 'security',
      label: 'Security',
      fields: ['role'],
      permissions: ['admin.users.manage']
    },
  ];

  return (
    <GeneratedForm
      model="base.user"
      mode={mode}
      sections={sections}
      initialData={initialData}
      onSubmit={onSubmit}
      onCancel={onCancel}
    />
  );
}
```

### Table/List Generation

```typescript
// packages/ui-generated/src/tables/UserTable.tsx
// AUTO-GENERATED from User model + manifest.ui.listViews

export function UserTable({
  filters,
  sort,
  pagination,
  onRowClick,
  permissions
}: UserTableProps) {
  // Columns from manifest.ui.listViews['base.user'].columns
  const columns = [
    { key: 'login', label: 'Login', sortable: true, width: 200 },
    { key: 'partner.name', label: 'Contact', sortable: true, render: PartnerLink },
    { key: 'role', label: 'Role', sortable: true, render: RoleBadge },
    { key: 'language.code', label: 'Language', sortable: true },
    { key: 'active', label: 'Status', sortable: true, render: StatusBadge },
    { key: 'create_date', label: 'Created', sortable: true, render: DateTime },
  ];

  // Actions based on permissions
  const actions = [
    ...(permissions.includes('admin.users.read') ? [{ label: 'View', action: 'view' }] : []),
    ...(permissions.includes('admin.users.update') ? [{ label: 'Edit', action: 'edit' }] : []),
    ...(permissions.includes('admin.users.delete') ? [{ label: 'Delete', action: 'delete', variant: 'destructive' }] : []),
  ];

  return (
    <GeneratedTable
      model="base.user"
      columns={columns}
      actions={actions}
      filters={filters}
      sort={sort}
      pagination={pagination}
      onRowClick={onRowClick}
    />
  );
}
```

---

## 🔧 Code Generators (The Engine)

```typescript
// packages/codegen/src/index.ts
// Centralized code generation pipeline

export interface GenerationContext {
  models: Map<string, ModelDefinition>;
  manifests: Map<string, AddonManifest>;
  config: GenerationConfig;
}

export interface GenerationConfig {
  output: {
    types: string; // packages/types/src/generated
    api: string; // apps/api/src/generated
    ui: string; // packages/ui-generated/src
    client: string; // packages/client-core/src/generated
    migrations: string; // migrations/
    seeds: string; // seeds/
    openapi: string; // docs/openapi.json
  };
  templates: {
    model: string;
    migration: string;
    routes: string;
    hooks: string;
    form: string;
    table: string;
    detail: string;
    hooks: string;
    permissions: string;
    client: string;
    openapi: string;
  };
  features: {
    rest: boolean;
    graphql: boolean;
    jsonrpc: boolean;
    reactQuery: boolean;
    forms: boolean;
    tables: boolean;
    details: boolean;
    permissions: boolean;
  };
}

export async function generateAll(context: GenerationContext): Promise<GenerationResult> {
  const results = await Promise.all([
    generateTypes(context),
    generateMigrations(context),
    generateSeeds(context),
    generateDatabaseViews(context),
    generateFastifyRoutes(context),
    generateNextJsServerActions(context),
    generateReactQueryHooks(context),
    generateFormComponents(context),
    generateTableComponents(context),
    generateDetailComponents(context),
    generatePermissionMatrix(context),
    generateOpenApiSpec(context),
    generateClientSdk(context),
    generateMenuStructure(context),
    generateEventTypes(context),
  ]);

  return { files: results.flat(), errors: [] };
}

// Run: bun run generate
// Watch: bun run generate:watch
// CI: bun run generate:validate
```

---

## 📋 Migration Strategy (Phase by Phase)

### Phase 1: Consolidate ORM Packages (Week 1-2)

```bash
# Current: 11 separate orm-* packages
# Target: 2 packages

packages/
├── orm-core/           # Core: BaseModel, defineModel, Registry, Environment, Domain
│   ├── src/
│   │   ├── base-model.ts
│   │   ├── model-definition.ts
│   │   ├── registry.ts
│   │   ├── environment.ts
│   │   ├── domain.ts
│   │   ├── types.ts
│   │   ├── view.ts
│   │   ├── password.ts
│   │   └── index.ts
│   └── package.json
│
└── orm-domains/        # All domain models in ONE package
    ├── src/
    │   ├── base/           # User, Partner, Company, Country, Currency, Language, Tag, Attachment, Activity, AccessGroup, Sequence
    │   ├── knowledge/      # Witness, ConceptProfile, Story, Research, Privacy, Alignment
    │   ├── organization/   # CompanyMembership, Structure
    │   ├── workflow/       # Jobs, Workflows, Processes
    │   ├── notification/   # Channels, Preferences, Templates
    │   ├── integration/    # Webhooks, Delivery, Transport
    │   ├── ai-routing/     # Providers, Endpoints, Policies
    │   ├── ai-usage/       # Tracking, Billing, Limits
    │   ├── request/        # Request/Response logging
    │   ├── storage/        # S3, Local, Attachments
    │   ├── index.ts        # Barrel export
    │   └── manifest.ts     # Single unified manifest
    └── package.json
```

### Phase 2: Create Domain-Core Package (Week 2-3)

```bash
packages/domain-core/
├── src/
│   ├── identity-access/        # Pure domain logic
│   ├── knowledge-management/
│   ├── communication/
│   ├── workflow-engine/
│   ├── ai-orchestration/
│   └── content-management/
├── package.json
```

### Phase 3: Create App-Kernel + Adapters (Week 3-4)

```bash
packages/app-kernel/
├── src/
│   ├── kernel.ts
│   ├── module-system/
│   ├── extension-points/
│   ├── config/
│   └── events/

packages/app-adapters/
├── src/
│   ├── fastify/
│   ├── nextjs/
│   ├── vite/
│   ├── cli/
│   └── worker/
```

### Phase 4: Create UI Packages (Week 4-5)

```bash
packages/ui-core/           # Primitives
packages/ui-app-core/       # App-level: auth, routing, state
packages/ui-generated/      # Auto-generated from models
```

### Phase 5: Refactor Apps to Thin Compositions (Week 5-6)

```bash
apps/api/
├── composition/
│   ├── kernel.ts
│   ├── modules.ts
│   ├── adapters.ts
│   └── main.ts
├── config/
│   ├── base.yaml
│   ├── development.yaml
│   ├── production.yaml
│   └── test.yaml
└── Dockerfile
```

### Phase 6: Code Generation Pipeline (Week 6-8)

```bash
packages/codegen/
├── src/
│   ├── generators/
│   │   ├── types.ts
│   │   ├── migrations.ts
│   │   ├── routes.ts
│   │   ├── forms.ts
│   │   ├── tables.ts
│   │   ├── client.ts
│   │   └── openapi.ts
│   ├── templates/
│   └── index.ts
```

---

## 🎯 Immediate Next Steps (This Week)

### 1. **Consolidate ORM Packages**

```bash
# Merge orm, orm-base, orm-knowledge, orm-organization, orm-workflow,
# orm-notification, orm-integration, orm-ai-routing, orm-ai-usage,
# orm-request, orm-storage → orm-core + orm-domains
```

### 2. **Create Unified Manifest**

```typescript
// packages/orm-domains/src/manifest.ts
export const unifiedManifest = defineAddon({
  name: 'moonwitness',
  version: '2.0.0',
  models: [...allModels],
  data: [...allSeeds],
  views: [...allViews],
  menus: [...allMenus],
  permissions: [...allPermissions],
  workflows: [...allWorkflows],
  events: [...allEvents],
});
```

### 3. **Extract Domain Logic from API Routes**

```bash
# Move business logic from apps/api/src/routes/*.ts
# → packages/domain-core/*/domain/
# Keep only HTTP concerns in routes
```

### 4. **Create Codegen Foundation**

```bash
# Basic generator that reads model definitions
# Outputs: TypeScript types + JSON Schema
```

---

## 💡 Key Benefits of This Approach

| Aspect              | Before                         | After                                     |
| ------------------- | ------------------------------ | ----------------------------------------- |
| **Source of Truth** | Scattered (routes, models, UI) | **Single: Model Definition**              |
| **Adding a Field**  | Edit 10+ files                 | **Edit 1 model definition**               |
| **New Model**       | 50+ files manually             | **Define model → generate all**           |
| **Consistency**     | Manual enforcement             | **Guaranteed by generation**              |
| **Type Safety**     | Partial                        | **End-to-end: DB → API → UI**             |
| **Testing**         | Integration heavy              | **Unit test domain, contract test API**   |
| **Onboarding**      | Weeks                          | **Hours: define model, see working CRUD** |
| **Deployment**      | Monolith                       | **Modules independently deployable**      |
| **Reusability**     | Copy-paste                     | **Packages with semver**                  |

---

## 🤔 Decision Points for Discussion

1. **Migration vs Generation**: Generate migrations from models, or keep manual migrations?
2. **Single vs Multi Package**: One `orm-domains` or split by bounded context?
3. **Generation Timing**: Build-time, dev-time watch, or CI-only?
4. **Template Language**: Handlebars, EJS, or TypeScript template literals?
5. **Validation**: Zod, Valibot, or ArkType for config/schemas?
6. **Event System**: Custom event bus, or use existing (Kafka, NATS)?
7. **Module Federation**: Start now or after stabilization?

---

## 🚀 Want Me To Start?

I can begin with any of these:

1. **🔧 Consolidate ORM packages** - Merge 11 packages into 2
2. **📝 Create unified manifest** - Single source for all models/data/views/menus
3. **🏗️ Build codegen foundation** - Model → Types + JSON Schema + Migrations
4. **🎯 Extract domain logic** - Move business logic from API routes to domain-core
5. **⚙️ Create app-kernel** - Minimal kernel + module system + DI
6. **🎨 Build UI generation** - Model → Form/Table/Detail components

**Which one delivers the most value for you right now?**
