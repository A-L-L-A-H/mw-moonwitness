import { randomUUID } from 'node:crypto';
import { encodeSseDone, encodeSseFrame } from '@moonwitness/ai-routing';
import type {
  RoutedRequest,
  RoutedResult,
  RoutedStreamResult,
  StreamUsage,
  UnavailableReason,
} from '@moonwitness/ai-routing';
import { costMicros, correct, reserve, resolvePrice } from '@moonwitness/orm-ai-gateway';
import type { FastifyInstance, FastifyPluginAsync, FastifyReply, FastifyRequest } from 'fastify';
import type { AiProviderRow } from '@moonwitness/orm-ai-routing';
import { createCatalogProviderQuery } from '../ai/catalog.js';
import {
  createRoutedAiRuntime,
  type AiProviderQuery,
  type RoutedAiRuntime,
} from '../plugins/ai-routing.plugin.js';
import type { AiRoutingEnvConfig } from '../config/ai-routing.js';
import { requireGatewayKey } from '../plugins/gateway-auth.plugin.js';
import { noStore } from '../http/headers.js';
import { clientError, errorBody, reasonToHttpError, toHttpError } from '../ai/gateway-errors.js';
import { createGatewayUsageRecorder, type GatewayUsageEvent } from '../ai/gateway-usage.js';
import { createRouteEventLogger } from '../ai/gateway-observability.js';
import { acquireKeySlot } from '../ai/gateway-limits.js';

/**
 * `POST /v1/chat/completions` — the customer-facing inference endpoint.
 *
 * This is the only prompt ingress in the gateway, and it always goes through the reviewed router.
 * No route here calls an upstream directly: the catalog decides which host may receive a prompt,
 * and the router applies the breaker, the budget, and the egress policy. A "small shortcut" that
 * fetched a URL from the request body would undo ADR 0005.
 *
 * A `model` value is a catalog `code`, not an upstream model name. Accepting arbitrary strings
 * would let a caller select an unreviewed destination.
 */

const MAX_MESSAGES = 100;
const MAX_CONTENT_LENGTH = 20_000;

interface ChatBody {
  [key: string]: unknown;
}

export interface GatewayChatRoutesOptions {
  readonly config: AiRoutingEnvConfig;
  /** Overrides the catalog query in isolated tests. */
  readonly providers?: AiProviderQuery;
}

interface ParsedRequest {
  readonly model: string;
  readonly prompt: string;
  readonly stream: boolean;
  readonly error?: string;
}

function parse(body: unknown): ParsedRequest {
  const stream = false;
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { model: '', prompt: '', stream, error: 'body must be an object' };
  }
  const record = body as ChatBody;
  const wantsStream = record.stream === true;
  if (typeof record.model !== 'string' || !/^[a-z][a-z0-9_]{1,39}$/u.test(record.model)) {
    return { model: '', prompt: '', stream, error: 'model must be a provider code' };
  }
  if (record.stream !== undefined && typeof record.stream !== 'boolean') {
    return { model: '', prompt: '', stream, error: 'stream must be a boolean' };
  }
  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return {
      model: record.model,
      prompt: '',
      stream: wantsStream,
      error: 'messages must be a non-empty array',
    };
  }
  if (record.messages.length > MAX_MESSAGES) {
    return {
      model: record.model,
      prompt: '',
      stream: wantsStream,
      error: `at most ${MAX_MESSAGES} messages are allowed`,
    };
  }

  // The router takes one prompt. Only the final user message is forwarded; earlier messages are
  // deliberately not concatenated, because a concatenation would let a caller smuggle a system
  // prompt past the catalog's review. Multi-turn context is a later, separately reviewed feature.
  const messages: string[] = [];
  for (const entry of record.messages) {
    if (typeof entry !== 'object' || entry === null) continue;
    const message = entry as Record<string, unknown>;
    if (message.role !== 'user' || typeof message.content !== 'string') continue;
    if (message.content.length > MAX_CONTENT_LENGTH) {
      return {
        model: record.model,
        prompt: '',
        stream: wantsStream,
        error: 'message content is too long',
      };
    }
    messages.push(message.content);
  }
  if (messages.length === 0) {
    return {
      model: record.model,
      prompt: '',
      stream: wantsStream,
      error: 'at least one user message is required',
    };
  }

  return {
    model: record.model,
    prompt: messages[messages.length - 1] as string,
    stream: wantsStream,
  };
}

export const gatewayChatRoutes: FastifyPluginAsync<GatewayChatRoutesOptions> = async (
  fastify,
  options
) => {
  const catalog = options.providers ?? createCatalogProviderQuery(fastify.db);

  // The bare test apps register this route WITHOUT the ai-routing plugin, so `fastify.ai`
  // is not decorated. In production it IS decorated. Build a late-bound fallback runtime
  // that mirrors production behaviour but keeps the test seam: `vi.stubGlobal('fetch', ...)`
  // still intercepts the call because the wrapper reads `globalThis.fetch` at call time.
  const getAiRuntime = (): {
    generateForCompany: (companyId: number, request: RoutedRequest) => Promise<RoutedResult>;
    generateStreamForCompany: (
      companyId: number,
      request: RoutedRequest,
      options?: { readonly signal?: AbortSignal }
    ) => Promise<RoutedStreamResult>;
  } => {
    // Production decorates `fastify.ai` with the shared runtime: one breaker and one budget per
    // tenant, surviving across requests. A runtime rebuilt per request would reset the breaker
    // after every failure, so a dead provider would be retried forever.
    const decorated = (fastify as FastifyInstance & { ai?: RoutedAiRuntime }).ai;
    if (decorated !== undefined) return decorated;

    // Fallback for bare test apps that register this route without the ai-routing plugin.
    // The runtime is created once per app (not once per request) and reads `globalThis.fetch`
    // at call time, so `vi.stubGlobal('fetch', ...)` still intercepts the outbound call.
    let fallbackRuntime: RoutedAiRuntime | undefined;
    const fallback = (): RoutedAiRuntime => {
      if (fallbackRuntime === undefined) {
        fallbackRuntime = createRoutedAiRuntime({
          config: options.config,
          mode: 'routed',
          providers: {
            rows: async (companyId: number | null) => {
              const scoped = await catalog.rows(companyId);
              return scoped.filter((row) => row.enabled);
            },
          },
          logger: fastify.log,
          fetch: (...args: Parameters<typeof fetch>) => globalThis.fetch(...args),
          requestLogs: (companyId) => createRouteEventLogger(fastify.db, companyId),
        });
      }
      return fallbackRuntime;
    };
    return {
      generateForCompany: (companyId, request) => fallback().generateForCompany(companyId, request),
      generateStreamForCompany: (companyId, request, streamOptions) =>
        fallback().generateStreamForCompany(companyId, request, streamOptions),
    };
  };

  fastify.post(
    '/v1/chat/completions',
    { handlerTimeout: 300_000 }, // non-streaming inference may take up to five minutes; SSE path calls reply.hijack()
    async (request: FastifyRequest, reply: FastifyReply) => {
      noStore(reply);
      const key = await requireGatewayKey(request, reply);
      if (!key) return reply;

      const releaseSlot = acquireKeySlot(fastify.db, key.keyId, key.concurrencyLimit);
      if (!releaseSlot) {
        return reply
          .code(429)
          .header('Retry-After', '1')
          .send({
            error: {
              code: 'concurrency_limit_exceeded',
              message: 'This key has reached its concurrent request limit.',
            },
          });
      }
      // Ensure the slot is released when the HTTP response finishes (JSON) or the client disconnects
      reply.raw.once('finish', releaseSlot);
      reply.raw.once('close', releaseSlot);

      const requestId = `chatcmpl-${randomUUID()}`;
      const startedAt = Date.now();
      const recorder = createGatewayUsageRecorder({ db: fastify.db, companyId: key.companyId });

      const parsed = parse(request.body);
      if (parsed.error !== undefined) {
        return reply.code(400).send(errorBody(clientError(parsed.error)));
      }
      if (key.scopes.length > 0 && !key.scopes.includes(parsed.model)) {
        return reply.code(400).send(errorBody(clientError('model is not allowed for this key')));
      }

      // Resolve the model against the same merged catalog the router uses. A global row and a
      // company override with the same code collapse to one entry before this check.
      const rows: readonly AiProviderRow[] = await catalog.rows(key.companyId);
      const selected = rows.find((row) => row.code === parsed.model && row.enabled);
      if (!selected) {
        return reply.code(400).send(errorBody(clientError('unknown or disabled model')));
      }

      type UsageOutcome = GatewayUsageEvent['outcome'];
      const recordUsage = async (input: {
        readonly outcome: UsageOutcome;
        readonly costMicros: number;
        readonly promptTokens?: number | null;
        readonly completionTokens?: number | null;
        readonly providerCode?: string;
        readonly requestDigest?: string;
      }): Promise<void> => {
        recorder.record({
          apiKeyId: key.keyId,
          requestId,
          providerCode: input.providerCode ?? selected.code,
          model: selected.model ?? null,
          promptTokens: input.promptTokens ?? null,
          completionTokens: input.completionTokens ?? null,
          costMicros: input.costMicros,
          outcome: input.outcome,
          durationMs: Math.max(0, Date.now() - startedAt),
          requestDigest: input.requestDigest ?? '',
        });
        await recorder.flush();
      };

      // Price and reserve before touching the provider. Fail closed when no price is configured:
      // a missing price is an operator error, not a free request. The caller must have a valid
      // price row in force before the gateway will route the prompt.
      const nowIso = new Date().toISOString();
      const price = await resolvePrice(fastify.db, {
        providerCode: selected.code,
        model: selected.model ?? parsed.model,
        at: nowIso,
      });
      if (price === null) {
        await recordUsage({ outcome: 'pricing_unavailable', costMicros: 0 });
        return reply
          .code(400)
          .send(
            errorBody(
              clientError('The requested model has no configured price.', 'pricing_unavailable')
            )
          );
      }
      // The estimate deliberately over-books: prompt length divided by four plus the provider's
      // response cap (or 1024 tokens when none is set). A reservation that is too high is corrected
      // down after the response; one that is too low would let a request exceed the cap.
      const estimateTokens =
        Math.ceil(parsed.prompt.length / 4) + (selected.response_limit ?? 1024);
      const estimate = costMicros(price, estimateTokens, 0);
      const held = await reserve(fastify.db, { companyId: key.companyId }, estimate);
      if (!held) {
        await recordUsage({ outcome: 'budget_exhausted', costMicros: 0 });
        return reply.code(402).send(
          errorBody({
            status: 402,
            code: 'quota_exceeded',
            message: 'The billing period quota has been exhausted.',
          })
        );
      }

      const settleQuota = async (actual: number): Promise<void> => {
        await correct(
          fastify.db,
          { companyId: key.companyId, periodId: held.periodId },
          estimate,
          actual
        );
      };

      const runtime = getAiRuntime();

      if (parsed.stream) {
        // Headers go out before the first token. From this point on an upstream failure can only be
        // reported as a frame, not as an HTTP status — that is inherent to streaming and is why the
        // router settles the breaker exactly once inside the generator.
        // Hijack hands the raw socket to this handler. Without it Fastify would try to serialise
        // the return value after `raw.end()` and could overwrite the headers already on the wire.
        reply.hijack();
        reply.raw.statusCode = 200;
        reply.raw.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        reply.raw.setHeader('Cache-Control', 'no-store');
        reply.raw.setHeader('Connection', 'keep-alive');
        // Nginx and Coolify's proxy both buffer by default, which turns a token stream into one
        // large response at the end. This header opts out on the proxy side.
        reply.raw.setHeader('X-Accel-Buffering', 'no');
        // Headers are flushed only after the router picks a provider. A fallback can change the
        // serving provider before the first token, and an already-flushed header cannot be fixed.

        const abort = new AbortController();
        // IncomingMessage 'close' can fire after its body is consumed, so only its 'aborted'
        // event indicates an interrupted request. Also watch the outgoing socket for a client that
        // disconnects while the response stream is active.
        request.raw.on('aborted', () => abort.abort());
        reply.raw.on('close', () => {
          if (!reply.raw.writableEnded) abort.abort();
        });

        let streamed: RoutedStreamResult;
        try {
          streamed = await runtime.generateStreamForCompany(
            key.companyId,
            { prompt: parsed.prompt, requestId },
            { signal: abort.signal }
          );
        } catch {
          // A validation failure is a client error, but the headers are already committed as a
          // stream, so it can only be reported as a frame.
          await settleQuota(0);
          await recordUsage({ outcome: 'invalid_response', costMicros: 0 });
          reply.raw.setHeader('X-MW-Provider', 'none');
          reply.raw.flushHeaders?.();
          reply.raw.write(
            encodeSseFrame({
              error: { code: 'invalid_request', message: 'The request could not be sent.' },
            })
          );
          reply.raw.end(encodeSseDone());
          return reply;
        }

        if (streamed.status !== 'stream') {
          await settleQuota(0);
          await recordUsage({
            outcome: streamed.status === 'unavailable' ? streamed.reason : 'provider_unreachable',
            costMicros: 0,
          });
          const mapped = reasonToHttpError(
            streamed.status === 'unavailable' ? streamed.reason : 'provider_unreachable'
          );
          reply.raw.setHeader('X-MW-Provider', 'none');
          reply.raw.flushHeaders?.();
          reply.raw.write(
            encodeSseFrame({ error: { code: mapped.code, message: mapped.message } })
          );
          reply.raw.end(encodeSseDone());
          return reply;
        }

        reply.raw.setHeader('X-MW-Provider', streamed.providerId ?? selected.code);
        reply.raw.flushHeaders?.();

        const completionId = requestId;
        const created = Math.floor(Date.now() / 1000);
        let usage: StreamUsage | undefined;
        let streamFailure: UnavailableReason | undefined;
        try {
          for await (const event of streamed.events) {
            if (event.type === 'delta') {
              reply.raw.write(
                encodeSseFrame({
                  id: completionId,
                  object: 'chat.completion.chunk',
                  created,
                  model: parsed.model,
                  choices: [{ index: 0, delta: { content: event.text }, finish_reason: null }],
                })
              );
            } else if (event.type === 'usage') {
              usage = event.usage;
              reply.raw.write(encodeSseFrame({ object: 'usage', usage: event.usage }));
            } else if (event.type === 'error') {
              streamFailure = event.reason;
              const mapped = reasonToHttpError(event.reason);
              reply.raw.write(
                encodeSseFrame({ error: { code: mapped.code, message: mapped.message } })
              );
            } else {
              reply.raw.write(encodeSseDone());
            }
          }
        } catch {
          // A broken wire is a provider failure; the router has already settled the breaker.
          streamFailure = 'provider_unreachable';
          const mapped = reasonToHttpError('provider_unreachable');
          reply.raw.write(
            encodeSseFrame({ error: { code: mapped.code, message: mapped.message } })
          );
          reply.raw.write(encodeSseDone());
          reply.raw.end();
          return;
        }
        const streamCost =
          price === null || usage === undefined
            ? 0
            : costMicros(price, usage.prompt_tokens ?? null, usage.completion_tokens ?? null);
        await settleQuota(streamCost);
        await recordUsage({
          outcome: 'generated',
          costMicros: streamCost,
          promptTokens: usage?.prompt_tokens ?? null,
          completionTokens: usage?.completion_tokens ?? null,
          providerCode: streamed.providerId ?? selected.code,
          requestDigest: streamed.requestDigest ?? '',
        });
        reply.raw.end();
        return;
      }

      let result;
      try {
        result = await runtime.generateForCompany(key.companyId, {
          prompt: parsed.prompt,
          requestId,
        });
      } catch (error) {
        // Validation errors from the router are client errors (for example an over-long prompt);
        // everything else is an upstream failure. The message never includes the prompt.
        if (error instanceof TypeError) {
          await settleQuota(0);
          await recordUsage({ outcome: 'invalid_response', costMicros: 0 });
          return reply.code(400).send(errorBody(clientError(error.message)));
        }
        await settleQuota(0);
        await recordUsage({ outcome: 'invalid_response', costMicros: 0 });
        return reply.code(502).send(errorBody(reasonToHttpError('invalid_response')));
      }
      if (result.status !== 'generated') {
        await settleQuota(0);
        const failureReason =
          result.status === 'unavailable' ? result.reason : 'provider_unreachable';
        await recordUsage({
          outcome: failureReason,
          costMicros: 0,
        });
        const mapped = reasonToHttpError(failureReason);
        if (mapped.retryAfterSeconds !== undefined) {
          reply.header('Retry-After', String(mapped.retryAfterSeconds));
        }
        return reply.code(mapped.status).send(errorBody(mapped));
      }

      const actual =
        price === null || result.usage === undefined
          ? 0
          : costMicros(
              price,
              result.usage.prompt_tokens ?? null,
              result.usage.completion_tokens ?? null
            );
      await settleQuota(actual);
      await recordUsage({
        outcome: 'generated',
        costMicros: actual,
        promptTokens: result.usage?.prompt_tokens ?? null,
        completionTokens: result.usage?.completion_tokens ?? null,
        providerCode: result.providerId ?? selected.code,
        requestDigest: result.requestDigest ?? '',
      });
      reply.header('X-MW-Cost-Micros', String(actual));
      reply.header('X-MW-Provider', result.providerId ?? selected.code);
      return reply.send({
        id: requestId,
        object: 'chat.completion',
        created: Math.floor(Date.now() / 1000),
        model: parsed.model,
        choices: [
          {
            index: 0,
            message: { role: 'assistant', content: result.text },
            finish_reason: 'stop',
          },
        ],
        ...(result.usage === undefined ? {} : { usage: result.usage }),
      });
    }
  );
};
