import { createBreaker, createLedger } from './ledger.js';
import { assertAllowedEndpoint, toEndpoint } from './policy.js';
import { promptDigest } from './digest.js';
import { dialectExtract, dialectRequest, dialectRequestUrl, DIALECTS } from './wire.js';
import { parseSseChunk, SSE_DONE } from './stream.js';
import {
  DEFAULT_MAX_ATTEMPTS,
  DEFAULT_PRIORITY,
  DEFAULT_TIMEOUT_MS,
  MAX_PROMPT_LENGTH,
  MAX_TIMEOUT_MS,
  type AiRoutingConfig,
  type ProviderConfig,
  type ProviderStats,
  type RouteEvent,
  type RoutedRequest,
  type RoutedResult,
  type RoutedRuntime,
  type StreamEvent,
  type StreamUsage,
  type UnavailableReason,
  type WireDialect,
} from './types.js';

/**
 * Hosted providers are the common case, so an unset dialect means the chat-completions shape.
 * A row that wants this repository's own runner has to say `moonwitness` explicitly.
 */
export const DEFAULT_DIALECT: WireDialect = 'openai';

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
      provider.dialect !== undefined &&
      !(DIALECTS as readonly string[]).includes(provider.dialect)
    ) {
      throw new TypeError(`provider ${provider.id} dialect must be one of: ${DIALECTS.join(', ')}`);
    }
    // A key is either absent or non-empty. An empty string would produce `Bearer ` on the wire,
    // which some providers accept as "no key" and others reject with an opaque 401; refusing it
    // here turns a confusing runtime failure into a startup error.
    if (provider.apiKey !== undefined && provider.apiKey.trim().length === 0) {
      throw new TypeError(`provider ${provider.id} apiKey must be omitted rather than empty`);
    }
    if (provider.apiKey !== undefined && /[\r\n]/u.test(provider.apiKey)) {
      throw new TypeError(`provider ${provider.id} apiKey must not contain line breaks`);
    }
    if (
      provider.maxTokens !== undefined &&
      (!Number.isInteger(provider.maxTokens) || provider.maxTokens < 1)
    ) {
      throw new TypeError(`provider ${provider.id} maxTokens must be a positive integer`);
    }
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
    startedAt: number,
    requestDigest: string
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
        requestDigest,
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
      requestDigest,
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

      const requestDigest = promptDigest(request.prompt);
      const available = providers.filter((provider) => breaker.allow(provider.id));
      if (available.length === 0) {
        // Distinguish "every circuit is open" from "a provider failed on the wire". They look
        // the same to a caller, but an operator needs to know that waiting is the only remedy.
        for (const provider of providers) {
          emit({
            providerId: provider.id,
            attempt: 0,
            outcome: 'failed',
            reason: 'breaker_open',
            durationMs: 0,
            requestDigest,
          });
        }
        return { status: 'unavailable', reason: 'provider_unreachable' };
      }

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
          emit({
            providerId: provider.id,
            attempt: index + 1,
            outcome: 'failed',
            reason: 'budget_exhausted',
            durationMs: 0,
            requestDigest,
          });
          break;
        }

        const startedAt = now();
        const timeoutMs = provider.timeoutMs ?? config.timeoutMs;
        const dialect = provider.dialect ?? DEFAULT_DIALECT;
        const { body, headers } = dialectRequest(
          dialect,
          {
            prompt: request.prompt,
            ...(provider.model === undefined ? {} : { model: provider.model }),
            ...(provider.apiKey === undefined ? {} : { apiKey: provider.apiKey }),
          },
          provider.maxTokens === undefined ? {} : { maxTokens: provider.maxTokens }
        );

        let outcome:
          | {
              text: string;
              usage?: {
                readonly prompt_tokens?: number;
                readonly completion_tokens?: number;
                readonly total_tokens?: number;
              };
            }
          | { failure: UnavailableReason };
        try {
          const response = await fetchImpl(dialectRequestUrl(provider.endpoint, dialect), {
            method: 'POST',
            headers,
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(timeoutMs),
            redirect: 'error',
          });

          if (!response.ok) {
            outcome = { failure: 'provider_unreachable' };
          } else {
            const payload: unknown = await response.json();
            const extracted = dialectExtract(dialect, payload);
            outcome =
              'text' in extracted
                ? { text: extracted.text, ...(extracted.usage === undefined ? {} : { usage: extracted.usage }) }
                : { failure: 'invalid_response' };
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
          settle(provider, cost, undefined, index + 1, startedAt, requestDigest);
          return {
            status: 'generated',
            text: outcome.text,
            providerId: provider.id,
            requestDigest,
            ...(outcome.usage === undefined ? {} : { usage: outcome.usage }),
          };
        }
        settle(provider, cost, outcome.failure, index + 1, startedAt, requestDigest);
        lastReason = outcome.failure;
      }

      return { status: 'unavailable', reason: lastReason ?? 'provider_unreachable' };
    },

    async generateStream(request, signal) {
      if (config.mode === 'disabled') return { status: 'disabled' };
      if (
        typeof request.prompt !== 'string' ||
        request.prompt.trim().length === 0 ||
        request.prompt.length > MAX_PROMPT_LENGTH
      ) {
        throw new TypeError(`prompt must contain 1-${MAX_PROMPT_LENGTH} characters`);
      }

      const requestDigest = promptDigest(request.prompt);
      const available = providers.filter((provider) => breaker.allow(provider.id));
      if (available.length === 0) {
        for (const provider of providers) {
          emit({
            providerId: provider.id,
            attempt: 0,
            outcome: 'failed',
            reason: 'breaker_open',
            durationMs: 0,
            requestDigest,
          });
        }
        return { status: 'unavailable', reason: 'provider_unreachable' };
      }

      const ordered = orderProviders(available, config.strategy, cursor);
      cursor += 1;
      const provider = ordered[0];
      if (!provider) return { status: 'unavailable', reason: 'provider_unreachable' };

      const cost = provider.costPerRequest ?? 0;
      if (!ledger.tryConsume(provider.id, cost)) {
        emit({
          providerId: provider.id,
          attempt: 1,
          outcome: 'failed',
          reason: 'budget_exhausted',
          durationMs: 0,
          requestDigest,
        });
        return { status: 'unavailable', reason: 'provider_unreachable' };
      }

      const dialect = provider.dialect ?? DEFAULT_DIALECT;
      const startedAt = now();
      const { body, headers } = dialectRequest(
        dialect,
        {
          prompt: request.prompt,
          ...(provider.model === undefined ? {} : { model: provider.model }),
          ...(provider.apiKey === undefined ? {} : { apiKey: provider.apiKey }),
        },
        {
          ...(provider.maxTokens === undefined ? {} : { maxTokens: provider.maxTokens }),
          stream: true,
        }
      );

      const events = (async function* (): AsyncGenerator<StreamEvent> {
        let settled = false;
        const controller = new AbortController();
        const onAbort = (): void => controller.abort();
        const settleOnce = (failure: UnavailableReason | undefined): void => {
          if (settled) return;
          settled = true;
          settle(provider, cost, failure, 1, startedAt, requestDigest);
        };

        try {
          signal?.addEventListener('abort', onAbort, { once: true });
          const timeout = setTimeout(() => controller.abort(), provider.timeoutMs ?? config.timeoutMs);
          let response: Response;
          try {
            response = await fetchImpl(dialectRequestUrl(provider.endpoint, dialect), {
              method: 'POST',
              headers,
              body: JSON.stringify(body),
              signal: controller.signal,
              redirect: 'error',
            });
          } catch (error) {
            clearTimeout(timeout);
            signal?.removeEventListener('abort', onAbort);
            throw error;
          }
          // The timeout covers connection setup only: a long answer must not be cut off because
          // it took more than `timeoutMs` to produce its last token. The client's abort listener
          // stays attached for the whole stream and is removed in the cleanup below.
          clearTimeout(timeout);

          if (!response.ok || response.body === null) {
            signal?.removeEventListener('abort', onAbort);
            settleOnce('provider_unreachable');
            yield { type: 'delta', text: '' };
            return;
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let sawDone = false;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const parsed = parseSseChunk(buffer);
            buffer = parsed.rest;
            for (const frame of parsed.frames) {
              if (frame.data === SSE_DONE) {
                sawDone = true;
                break;
              }
              let payload: unknown;
              try {
                payload = JSON.parse(frame.data);
              } catch {
                // A malformed delta is one bad token, not a reason to fail a whole stream.
                continue;
              }
              if (typeof payload !== 'object' || payload === null) continue;
              const record = payload as Record<string, unknown>;
              if (typeof record.usage === 'object' && record.usage !== null) {
                yield { type: 'usage', usage: record.usage as StreamUsage };
              }
              const choices = record.choices;
              if (!Array.isArray(choices) || choices.length === 0) continue;
              const first = choices[0];
              if (typeof first !== 'object' || first === null) continue;
              const delta = (first as Record<string, unknown>).delta;
              if (typeof delta !== 'object' || delta === null) continue;
              const content = (delta as Record<string, unknown>).content;
              if (typeof content === 'string' && content.length > 0) {
                yield { type: 'delta', text: content };
              }
            }
            if (sawDone) break;
          }

          settleOnce(undefined);
          yield { type: 'done' };
        } catch (error) {
          const reason: UnavailableReason =
            error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')
              ? 'timeout'
              : 'provider_unreachable';
          settleOnce(reason);
          yield { type: 'done' };
        } finally {
          signal?.removeEventListener('abort', onAbort);
        }
      })();

      return { status: 'stream', events, providerId: provider.id, requestDigest };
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
