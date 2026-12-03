import type { FastifyBaseLogger } from 'fastify';
import {
  createRoutedRuntime,
  type AiRoutingConfig,
  type ProviderConfig,
  type ProviderStats,
  type RouteEvent,
  type RoutedResult,
  type RoutedRuntime,
} from '@moonwitness/ai-routing';
import {
  needsAllowlist,
  providerConfigFromRow,
  type AiProviderRow,
} from '@moonwitness/orm-ai-routing';
import type { AiRoutingEnvConfig } from '../config/ai-routing.js';

/** The columns the runtime needs; the plugin never reads anything else from the table. */
/**
 * The columns the catalog reads.
 *
 * This list is the one place a column must be added to reach the runtime, and forgetting to do
 * so fails silently: the field is simply absent from the row, so a provider configured with a
 * `secret_ref` goes out unauthenticated and a `moonwitness` provider is called with the OpenAI
 * shape. Both read like provider faults, not wiring faults. Keep it in step with the model.
 */
export const AI_PROVIDER_COLUMNS = [
  'code',
  'label',
  'company_id',
  'retention',
  'endpoint_host',
  'endpoint_port',
  'endpoint_path',
  'dialect',
  'model',
  'response_limit',
  'priority',
  'cost_per_request',
  'secret_ref',
  'enabled',
] as const;

export interface AiProviderQuery {
  /** Returns the catalog rows visible to one company, global rows included. */
  rows(companyId: number | null): Promise<readonly AiProviderRow[]>;
}

export interface AiRuntimeStatus {
  readonly mode: 'disabled' | 'routed';
  readonly egress: AiRoutingEnvConfig['egress'];
  readonly strategy: AiRoutingEnvConfig['strategy'];
  /** Provider entries across every scope that currently has a runtime. */
  readonly providerCount: number;
  /** Configurations rejected since start; a non-zero value means the catalog needs review. */
  readonly rejectedConfigurations: number;
  /** Why the last rebuild produced no runtime, if it did. */
  readonly lastError?: string;
  /** Per-provider totals for the global scope. */
  readonly providers: readonly ProviderStats[];
}

/**
 * What the plugin exposes as `fastify.ai`. `generate` answers the same call the local runtime
 * answers, so any caller written against `LocalAiRuntime` can take either one.
 */
export interface RoutedAiRuntime {
  generate(request: { readonly prompt: string }): Promise<RoutedResult>;
  /** Generates inside one company's scope, so breakers and budgets stay per tenant. */
  generateForCompany(
    companyId: number | null,
    request: { readonly prompt: string }
  ): Promise<RoutedResult>;
  /** Streaming counterpart of `generate`, for a runtime with a pre-scoped provider query. */
  generateStream(
    request: { readonly prompt: string },
    signal?: AbortSignal
  ): ReturnType<NonNullable<RoutedRuntime['generateStream']>>;
  /** Streaming counterpart of `generateForCompany`; see the router for fallback semantics. */
  generateStreamForCompany(
    companyId: number | null,
    request: { readonly prompt: string },
    signal?: AbortSignal
  ): ReturnType<NonNullable<RoutedRuntime['generateStream']>>;
  stats(companyId?: number | null): readonly ProviderStats[];
  status(): AiRuntimeStatus;
  /** Re-reads the catalog for the global scope and every company already in use. */
  refresh(): Promise<void>;
}

export interface AiRuntimeOptions {
  readonly config: AiRoutingEnvConfig;
  /** Base routing mode from `AI_ROUTING_MODE`; `disabled` never queries the catalog. */
  readonly mode: 'disabled' | 'routed';
  /** Null when routing is disabled: the catalog is then never queried. */
  readonly providers: AiProviderQuery | null;
  /**
   * Environment used to resolve each row's `secret_ref`. Defaults to `process.env`.
   *
   * Injected so a test can prove a key reaches the header without touching the real process
   * environment, and so the resolver is never given more scope than it needs.
   */
  readonly environment?: Readonly<Record<string, string | undefined>>;
  /**
   * Creates the usage recorder for one tenant. Returning null skips persistence — the global
   * scope has no company row, and a deployment without the usage add-on still routes normally.
   * Called once per scope at rebuild time so queued writes share one ordered chain.
   */
  readonly usage?: (
    companyId: number,
    rows: readonly AiProviderRow[]
  ) => { readonly record: (event: RouteEvent) => void } | null;
  /**
   * Creates the opt-in request-log recorder for one tenant. Returning null means that tenant has
   * not enabled request logs, so no routing metadata is retained for it.
   */
  readonly requestLogs?: (companyId: number) => Promise<{
    readonly record: (event: RouteEvent) => void;
  } | null>;
  readonly logger?: Pick<FastifyBaseLogger, 'warn' | 'error'>;
  readonly now?: () => number;
  readonly fetch?: typeof fetch;
}

/**
 * Builds the routing configuration for one scope, or null when no provider can be used.
 *
 * Returning null instead of an empty-provider config matters: `createRoutedRuntime` treats
 * `mode: 'routed'` with no providers as a programming error, and an operator who disabled every
 * provider row has not made an error, they have turned routing off.
 */
export function buildRoutingConfig(
  options: Pick<AiRuntimeOptions, 'config'> & {
    /** Resolves a `secret_ref` name to its value; defaults to no credentials at all. */
    readonly resolveSecret?: (name: string) => string | undefined;
  },
  rows: readonly AiProviderRow[]
): AiRoutingConfig | null {
  const enabled = rows.filter((row) => row.enabled);
  if (enabled.length === 0) return null;
  // A row that leaves this machine is only reachable when an operator declared the allowlist.
  // Reaching it under loopback egress would make the switch meaningless.
  if (needsAllowlist(enabled) && options.config.egress !== 'allowlist') {
    throw new Error(
      'a provider with third_party retention is enabled while AI_ROUTING_EGRESS is loopback'
    );
  }
  const providers: ProviderConfig[] = enabled.map((row) => {
    const name = row.secret_ref ?? undefined;
    const secret =
      name === undefined || name.length === 0
        ? undefined
        : (() => {
            const value = options.resolveSecret?.(name);
            return value === undefined ? undefined : { apiKey: value };
          })();
    return providerConfigFromRow(row, secret);
  });
  return {
    mode: 'routed',
    egress: options.config.egress,
    ...(options.config.egress === 'allowlist' ? { allowedHosts: options.config.allowedHosts } : {}),
    providers,
    strategy: options.config.strategy,
    maxAttempts: options.config.maxAttempts,
    timeoutMs: options.config.timeoutMs,
  };
}

/**
 * Per-scope routed runtime cache.
 *
 * The scope is the company id, or null for the global catalog view. Keeping one runtime per scope
 * keeps round-robin cursors and circuit breakers independent: one tenant's failing provider must
 * not open the breaker for another tenant that happens to share a global row.
 */
export function createRoutedAiRuntime(options: AiRuntimeOptions): RoutedAiRuntime {
  const runtimes = new Map<number | null, RoutedRuntime>();
  const environment = options.environment ?? process.env;
  let rejectedConfigurations = 0;
  let lastError: string | undefined;
  const disabledResult: RoutedResult = { status: 'disabled' };

  function resolveSecret(name: string): string | undefined {
    const value = environment[name];
    return value === undefined || value.trim().length === 0 ? undefined : value;
  }

  /**
   * A row that names a variable the process does not define would send an unauthenticated
   * request and come back as an opaque 401, which reads like an outage. Naming the variable —
   * never a value — turns that into an actionable warning.
   */
  function warnMissingSecrets(companyId: number | null, rows: readonly AiProviderRow[]): void {
    for (const row of rows) {
      if (!row.enabled) continue;
      const name = row.secret_ref ?? undefined;
      if (name === undefined || name.length === 0) continue;
      if (resolveSecret(name) === undefined) {
        options.logger?.warn(
          { companyId, provider: row.code, variable: name },
          'AI provider names a credential variable that is not set; requests will be unauthenticated'
        );
      }
    }
  }

  function report(event: RouteEvent, companyId: number | null): void {
    // Routing detail is out of band: the response must not reveal which provider served a prompt.
    if (event.outcome === 'failed') {
      options.logger?.warn(
        { companyId, ...event },
        'AI provider attempt failed; falling back if another provider is available'
      );
    }
  }

  async function rebuild(companyId: number | null): Promise<void> {
    if (options.mode === 'disabled' || options.providers === null) {
      runtimes.delete(companyId);
      return;
    }
    let rows: readonly AiProviderRow[];
    try {
      rows = await options.providers.rows(companyId);
    } catch {
      lastError = 'provider catalog could not be read';
      options.logger?.error({ companyId }, 'AI provider catalog could not be read');
      runtimes.delete(companyId);
      return;
    }
    let config: AiRoutingConfig | null;
    try {
      warnMissingSecrets(companyId, rows);
      config = buildRoutingConfig({ ...options, resolveSecret }, rows);
    } catch (error) {
      // A misconfigured catalog disables routing rather than crashing the API: deterministic
      // workflows must keep working with AI unavailable.
      rejectedConfigurations += 1;
      lastError = error instanceof Error ? error.message : 'invalid provider configuration';
      options.logger?.error({ companyId }, 'AI provider configuration rejected; routing stays off');
      runtimes.delete(companyId);
      return;
    }
    if (config === null) {
      runtimes.delete(companyId);
      return;
    }
    // A failed usage write must not change the request outcome. The recorder swallows its own
    // insert errors, and the runtime already isolates reporter exceptions.
    const recorder = companyId === null ? null : (options.usage?.(companyId, rows) ?? null);
    const requestLogger =
      companyId === null || options.requestLogs === undefined
        ? null
        : await options.requestLogs(companyId);
    runtimes.set(
      companyId,
      createRoutedRuntime(
        {
          ...config,
          onRoute: (event) => {
            report(event, companyId);
            recorder?.record(event);
            requestLogger?.record(event);
          },
        },
        {
          ...(options.fetch === undefined ? {} : { fetch: options.fetch }),
          ...(options.now === undefined ? {} : { now: options.now }),
        }
      )
    );
  }

  async function generateScoped(
    companyId: number | null,
    request: { readonly prompt: string }
  ): Promise<RoutedResult> {
    const runtime = runtimes.get(companyId);
    if (runtime) return runtime.generate(request);
    // The first call for a scope pays for one catalog read. That keeps startup cheap and means a
    // provider an operator just enabled is picked up without restarting the API.
    await rebuild(companyId);
    const rebuilt = runtimes.get(companyId);
    return rebuilt ? rebuilt.generate(request) : disabledResult;
  }

  async function streamScoped(
    companyId: number | null,
    request: { readonly prompt: string },
    signal?: AbortSignal
  ) {
    const runtime = runtimes.get(companyId) ?? (await rebuild(companyId), runtimes.get(companyId));
    const stream = runtime?.generateStream;
    if (!stream) return { status: 'disabled' as const };
    return stream.call(runtime, request, signal);
  }

  return {
    generate(request) {
      return generateScoped(null, request);
    },
    generateForCompany(companyId, request) {
      return generateScoped(companyId, request);
    },
    generateStream(request, signal) {
      return streamScoped(null, request, signal);
    },
    generateStreamForCompany(companyId, request, signal) {
      return streamScoped(companyId, request, signal);
    },
    stats(companyId = null) {
      return runtimes.get(companyId)?.stats() ?? [];
    },
    status() {
      const scopes = [...runtimes.keys()];
      let providerCount = 0;
      for (const scope of scopes) providerCount += runtimes.get(scope)?.stats().length ?? 0;
      return {
        mode: options.mode,
        egress: options.config.egress,
        strategy: options.config.strategy,
        providerCount,
        rejectedConfigurations,
        ...(lastError === undefined ? {} : { lastError }),
        providers: runtimes.get(null)?.stats() ?? [],
      };
    },
    async refresh() {
      const scopes: (number | null)[] = [null, ...runtimes.keys()];
      for (const scope of scopes) await rebuild(scope);
    },
  };
}
