import { createBreaker, createLedger } from './ledger.js';
import { assertAllowedEndpoint, toEndpoint } from './policy.js';
import {
  DEFAULT_MAX_ATTEMPTS,
  DEFAULT_PRIORITY,
  DEFAULT_TIMEOUT_MS,
  MAX_PROMPT_LENGTH,
  MAX_RESPONSE_LENGTH,
  MAX_TIMEOUT_MS,
  type AiRoutingConfig,
  type ProviderConfig,
  type ProviderStats,
  type RouteEvent,
  type RoutedRequest,
  type RoutedResult,
  type RoutedRuntime,
  type UnavailableReason,
} from './types.js';

export interface RuntimeDeps {
  readonly fetch: typeof fetch;
  readonly now: () => number;
}

/** A provider with its endpoint already parsed, so the hot path never re-parses. */
interface ResolvedProvider extends Omit<ProviderConfig, 'endpoint'> {
  readonly endpoint: URL;
}

interface ProviderState {
  requests: number;
  failures: number;
  cost: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Validates the whole configuration, including egress. Only the provider list may be empty,
 * and only when routing is disabled: a wrong `egress` value must surface at construction time
 * rather than waiting for someone to switch routing on in a different environment.
 */
function validateConfig(config: AiRoutingConfig): readonly ResolvedProvider[] {
  if (config.mode !== 'disabled' && config.mode !== 'routed') {
    throw new TypeError('routing mode must be disabled or routed');
  }
  if (config.egress !== 'loopback' && config.egress !== 'allowlist') {
    throw new TypeError('egress must be loopback or allowlist');
  }
  if (
    !Number.isInteger(config.timeoutMs) ||
    config.timeoutMs < 100 ||
    config.timeoutMs > MAX_TIMEOUT_MS
  ) {
    throw new TypeError(`timeoutMs must be an integer from 100 to ${MAX_TIMEOUT_MS}`);
  }
  const maxAttempts = config.maxAttempts ?? DEFAULT_MAX_ATTEMPTS;
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
    throw new TypeError('maxAttempts must be a positive integer');
  }
  const allowedHosts = config.allowedHosts ?? [];
  if (config.egress === 'allowlist' && allowedHosts.length === 0) {
    throw new TypeError('allowedHosts is required when egress is allowlist');
  }
  if (config.providers.length === 0) {
    if (config.mode === 'routed') {
      throw new TypeError('at least one provider is required when routing is enabled');
    }
    return [];
  }
  const ids = new Set<string>();
  const resolved: ResolvedProvider[] = [];
  for (const provider of config.providers) {
    if (provider.id.trim().length === 0) throw new TypeError('provider id must not be empty');
    if (ids.has(provider.id)) throw new TypeError(`duplicate provider id: ${provider.id}`);
    ids.add(provider.id);
    const endpoint = toEndpoint(provider.endpoint, provider.id);
    assertAllowedEndpoint(endpoint, config.egress, allowedHosts);
    if (
      provider.timeoutMs !== undefined &&
      (!Number.isInteger(provider.timeoutMs) ||
        provider.timeoutMs < 100 ||
        provider.timeoutMs > MAX_TIMEOUT_MS)
    ) {
      throw new TypeError(`provider ${provider.id} timeoutMs is out of range`);
    }
    resolved.push({ ...provider, endpoint });
  }
  return resolved;
}

function orderProviders(
  providers: readonly ResolvedProvider[],
  strategy: AiRoutingConfig['strategy'],
  cursor: number
): readonly ResolvedProvider[] {
  const list = [...providers];
  if (strategy === 'cheapest') {
    list.sort(
      (left, right) =>
        (left.costPerRequest ?? 0) - (right.costPerRequest ?? 0) ||
        (left.priority ?? DEFAULT_PRIORITY) - (right.priority ?? DEFAULT_PRIORITY) ||
        left.id.localeCompare(right.id)
    );
    return list;
  }
  if (strategy === 'round_robin' && list.length > 1) {
    const offset = cursor % list.length;
    return [...list.slice(offset), ...list.slice(0, offset)];
  }
  list.sort(
    (left, right) =>
      (left.priority ?? DEFAULT_PRIORITY) - (right.priority ?? DEFAULT_PRIORITY) ||
      left.id.localeCompare(right.id)
  );
  return list;
}

export function createRoutedRuntime(
  config: AiRoutingConfig,
  deps: Partial<RuntimeDeps> = {}
): RoutedRuntime {
  const providers = validateConfig(config);
  const fetchImpl = deps.fetch ?? globalThis.fetch;
  const now = deps.now ?? Date.now;
  const breaker = createBreaker(config.breaker, now);
  const ledger = createLedger(config.budget);
  const state = new Map<string, ProviderState>();
  const maxAttempts = config.maxAttempts ?? DEFAULT_MAX_ATTEMPTS;
  let cursor = 0;

  function providerState(providerId: string): ProviderState {
    const existing = state.get(providerId);
    if (existing) return existing;
    const created: ProviderState = { requests: 0, failures: 0, cost: 0 };
    state.set(providerId, created);
    return created;
  }

  /**
   * Telemetry is observational: a throwing reporter must never change the outcome of a request
   * that has already been paid for, nor corrupt the counters.
   */
  function emit(event: RouteEvent): void {
    try {
      config.onRoute?.(event);
    } catch {
      // Deliberately swallowed; see doc comment above.
    }
  }

  /** Records a settled attempt exactly once. Every attempt path funnels through here. */
  function settle(
    provider: ResolvedProvider,
    cost: number,
    failure: UnavailableReason | undefined,
    attempt: number,
    startedAt: number
  ): void {
    const stats = providerState(provider.id);
    stats.requests += 1;
    stats.cost += cost;
    if (failure === undefined) {
      breaker.success(provider.id);
      emit({
        providerId: provider.id,
        attempt,
        outcome: 'generated',
        durationMs: now() - startedAt,
      });
      return;
    }
    stats.failures += 1;
    breaker.fail(provider.id);
    emit({
      providerId: provider.id,
      attempt,
      outcome: 'failed',
      reason: failure,
      durationMs: now() - startedAt,
    });
  }

  return {
    async generate(request: RoutedRequest): Promise<RoutedResult> {
      if (config.mode === 'disabled') return { status: 'disabled' };
      if (
        typeof request.prompt !== 'string' ||
        request.prompt.trim().length === 0 ||
        request.prompt.length > MAX_PROMPT_LENGTH
      ) {
        throw new TypeError(`prompt must contain 1-${MAX_PROMPT_LENGTH} characters`);
      }

      const available = providers.filter((provider) => breaker.allow(provider.id));
      if (available.length === 0) return { status: 'unavailable', reason: 'provider_unreachable' };

      const ordered = orderProviders(available, config.strategy, cursor);
      cursor += 1;

      let lastReason: UnavailableReason | undefined;
      const attempts = Math.min(maxAttempts, ordered.length);

      for (let index = 0; index < attempts; index += 1) {
        const provider = ordered[index];
        if (!provider) break;
        const cost = provider.costPerRequest ?? 0;
        if (!ledger.tryConsume(provider.id, cost)) {
          lastReason = 'provider_unreachable';
          break;
        }

        const startedAt = now();
        const timeoutMs = provider.timeoutMs ?? config.timeoutMs;
        const payload: Record<string, string> = { prompt: request.prompt };
        if (provider.model) payload.model = provider.model;

        let outcome: { text: string } | { failure: UnavailableReason };
        try {
          const response = await fetchImpl(new URL('/v1/generate', provider.endpoint), {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(timeoutMs),
            redirect: 'error',
          });

          if (!response.ok) {
            outcome = { failure: 'provider_unreachable' };
          } else {
            const body: unknown = await response.json();
            outcome =
              !isRecord(body) ||
              typeof body.text !== 'string' ||
              body.text.length > MAX_RESPONSE_LENGTH
                ? { failure: 'invalid_response' }
                : { text: body.text };
          }
        } catch (error) {
          outcome = {
            failure:
              error instanceof Error &&
              (error.name === 'TimeoutError' || error.name === 'AbortError')
                ? 'timeout'
                : 'provider_unreachable',
          };
        }

        if ('text' in outcome) {
          settle(provider, cost, undefined, index + 1, startedAt);
          return { status: 'generated', text: outcome.text };
        }
        settle(provider, cost, outcome.failure, index + 1, startedAt);
        lastReason = outcome.failure;
      }

      return { status: 'unavailable', reason: lastReason ?? 'provider_unreachable' };
    },

    stats(): readonly ProviderStats[] {
      return providers
        .map((provider) => {
          const entry = providerState(provider.id);
          return {
            providerId: provider.id,
            requests: entry.requests,
            failures: entry.failures,
            consecutiveFailures: breaker.consecutiveFailures(provider.id),
            openUntil: breaker.openUntil(provider.id),
            cost: entry.cost,
          };
        })
        .sort((left, right) => left.providerId.localeCompare(right.providerId));
    },
  };
}

export const routingDefaults = {
  timeoutMs: DEFAULT_TIMEOUT_MS,
  maxAttempts: DEFAULT_MAX_ATTEMPTS,
} as const;
