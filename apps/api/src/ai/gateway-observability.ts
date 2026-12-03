import type { Knex } from 'knex';
import type { RouteEvent } from '@moonwitness/ai-routing';

/**
 * Opt-in routing telemetry.
 *
 * The router emits one event per attempt, including attempts it short-circuited before a network
 * call. A tenant that has not asked for request logs gets no logger at all, so there is no table
 * write and no retained metadata. A tenant that has opted in gets one metadata row per attempt.
 *
 * `RouteEvent` contains a SHA-256 prompt digest and no prompt text. That is the whole reason this
 * recorder can be installed in the hot path without creating a second copy of customer content.
 */
export interface RouteEventLogger {
  readonly record: (event: RouteEvent) => void;
  readonly flush: () => Promise<void>;
}

export async function createRouteEventLogger(
  db: Knex,
  companyId: number
): Promise<RouteEventLogger | null> {
  const setting = await db('ai_gateway_settings').where({ company_id: companyId }).first();
  if (!setting || (setting.request_logs_enabled !== 1 && setting.request_logs_enabled !== true)) {
    return null;
  }

  const pending: RouteEvent[] = [];
  let chain: Promise<void> = Promise.resolve();
  const drain = (): void => {
    chain = chain.then(async () => {
      while (pending.length > 0) {
        const event = pending.shift();
        if (!event) break;
        try {
          await db('ai_request_logs').insert({
            company_id: companyId,
            request_id: event.requestId ?? null,
            request_digest: event.requestDigest,
            provider_code: event.providerId,
            attempt: event.attempt,
            outcome: event.outcome,
            ...(event.reason === undefined ? {} : { error_class: event.reason }),
            status:
              event.outcome === 'generated'
                ? 200
                : event.reason === 'budget_exhausted'
                  ? 402
                  : event.reason === 'breaker_open'
                    ? 503
                    : event.reason === 'timeout'
                      ? 504
                      : 502,
            latency_ms: Math.max(0, Math.round(event.durationMs)),
          });
        } catch {
          // Telemetry is observational. An insert failure must never change a routed response.
        }
      }
    });
  };

  return {
    record(event) {
      pending.push(event);
      drain();
    },
    async flush() {
      drain();
      await chain;
    },
  };
}
