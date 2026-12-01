export type AiRoutingMode = 'disabled' | 'routed';

export type EgressMode = 'loopback' | 'allowlist';

export type RoutingStrategy = 'priority' | 'round_robin' | 'cheapest';

export type UnavailableReason = 'timeout' | 'provider_unreachable' | 'invalid_response';

/**
 * Telemetry reasons are wider than the public result. `budget_exhausted` and `breaker_open`
 * short-circuit before a request reaches a provider, but an operator needs to distinguish them
 * from a provider that failed on the wire. `LocalAiResult` deliberately keeps its three-value
 * contract — changing it would change every 503 a caller already handles.
 */
export type RouteOutcomeReason = UnavailableReason | 'budget_exhausted' | 'breaker_open';

/**
 * How a provider expects to be called. `moonwitness` is the local runtime's own contract;
 * `openai` is the chat-completions shape every hosted provider speaks.
 */
export type WireDialect = 'moonwitness' | 'openai';

export interface ProviderConfig {
  readonly id: string;
  /** A URL, or a string that parses as one. Validated at construction time. */
  readonly endpoint: URL | string;
  readonly model?: string;
  /** Defaults to `openai`: the common case is a hosted provider, not this repository's runner. */
  readonly dialect?: WireDialect;
  /**
   * Bearer token for this provider. Resolved from the environment by the caller and held only
   * for the lifetime of the config; it is never written to a log, a ledger, or a response.
   */
  readonly apiKey?: string;
  readonly maxTokens?: number;
  readonly priority?: number;
  readonly costPerRequest?: number;
  readonly timeoutMs?: number;
}

export interface BreakerConfig {
  readonly failureThreshold: number;
  readonly cooldownMs: number;
}

export interface BudgetConfig {
  readonly maxRequests: number;
  readonly maxCost?: number;
}

export interface AiRoutingConfig {
  readonly mode: AiRoutingMode;
  readonly egress: EgressMode;
  readonly allowedHosts?: readonly string[];
  readonly providers: readonly ProviderConfig[];
  readonly strategy?: RoutingStrategy;
  readonly maxAttempts?: number;
  readonly timeoutMs: number;
  readonly breaker?: BreakerConfig;
  readonly budget?: BudgetConfig;
  readonly onRoute?: (event: RouteEvent) => void;
}

export interface RouteEvent {
  readonly providerId: string;
  readonly attempt: number;
  readonly outcome: 'generated' | 'failed';
  readonly reason?: RouteOutcomeReason;
  readonly durationMs: number;
  /**
   * SHA-256 of the prompt. The telemetry callback is installed when a runtime is built, long
   * before any prompt exists, so this is the only race-free way for it to identify a request.
   */
  readonly requestDigest: string;
}

export interface ProviderStats {
  readonly providerId: string;
  readonly requests: number;
  readonly failures: number;
  readonly consecutiveFailures: number;
  readonly openUntil: number;
  readonly cost: number;
}

export interface RoutedRequest {
  readonly prompt: string;
}

export type RoutedResult =
  | { status: 'disabled' }
  | { status: 'unavailable'; reason: UnavailableReason }
  | { status: 'generated'; text: string };

export interface RoutedRuntime {
  generate(request: RoutedRequest): Promise<RoutedResult>;
  stats(): readonly ProviderStats[];
}

export const DEFAULT_TIMEOUT_MS = 15_000;
export const MAX_TIMEOUT_MS = 120_000;
export const MAX_PROMPT_LENGTH = 20_000;
export const MAX_RESPONSE_LENGTH = 100_000;
export const DEFAULT_MAX_ATTEMPTS = 3;
export const DEFAULT_PRIORITY = 100;
export const DEFAULT_FAILURE_THRESHOLD = 3;
export const DEFAULT_COOLDOWN_MS = 30_000;
