import fp from 'fastify-plugin';
import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from 'fastify';
import type { Knex } from 'knex';
import { verifyGatewayKey } from '../ai/gateway-keys.js';

/**
 * Authenticates `/v1` requests by customer key.
 *
 * This is a separate credential plane from the session cookie used by `/api`. A customer key is a
 * long-lived machine credential scoped to one company; a session is a short-lived human credential
 * with a role and a group permission set. Sharing one mechanism would mean either issuing cookies
 * to servers or granting roles to keys, and both are worse than a second guard.
 *
 * The raw header value is never logged. `verifyGatewayKey` returns `null` for every rejection
 * reason on purpose, so a 401 here cannot be used to probe which keys once existed.
 */

export interface GatewayKeyContext {
  readonly keyId: number;
  readonly companyId: number;
  readonly scopes: readonly string[];
  readonly rateLimitRpm: number | null;
  readonly concurrencyLimit: number | null;
}

/**
 * Per-key request windows, held per database instance so two isolated test apps with the same
 * key id cannot borrow each other's budget. A process restart clears the window, which is the
 * same trade-off the deployment-wide limiter already makes.
 */
const windows = new WeakMap<Knex, Map<number, number[]>>();

function takeSlot(
  db: Knex,
  keyId: number,
  limit: number,
  now: number
): { allowed: boolean; reset: number; remaining: number } {
  let byKey = windows.get(db);
  if (!byKey) {
    byKey = new Map();
    windows.set(db, byKey);
  }
  const windowStart = now - 60_000;
  const stamps = (byKey.get(keyId) ?? []).filter((stamp) => stamp > windowStart);
  if (stamps.length >= limit) {
    const reset = Math.ceil(((stamps[0] ?? now) + 60_000) / 1000);
    byKey.set(keyId, stamps);
    return { allowed: false, reset, remaining: 0 };
  }
  stamps.push(now);
  byKey.set(keyId, stamps);
  return {
    allowed: true,
    reset: Math.ceil((now + 60_000) / 1000),
    remaining: Math.max(0, limit - stamps.length),
  };
}

declare module 'fastify' {
  interface FastifyRequest {
    /** Set by `requireGatewayKey`; null until a `/v1` route has authenticated the caller. */
    gatewayKey: GatewayKeyContext | null;
  }
}

const BEARER_PATTERN = /^Bearer\s+(\S+)$/iu;

function unauthorized(reply: FastifyReply): FastifyReply {
  return reply
    .code(401)
    .header('WWW-Authenticate', 'Bearer realm="moonwitness-gateway"')
    .send({
      error: {
        code: 'invalid_api_key',
        message: 'Provide a valid gateway key as "Authorization: Bearer <key>".',
      },
    });
}

/**
 * Resolves the caller and, on success, returns the key context. On failure it has already sent the
 * 401 and returns `null`, so a route only has to check for `null`.
 */
export async function requireGatewayKey(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<GatewayKeyContext | null> {
  const header = request.headers.authorization;
  const match = typeof header === 'string' ? BEARER_PATTERN.exec(header) : null;
  if (!match) {
    unauthorized(reply);
    return null;
  }

  const db = request.server.db;
  const verified = await verifyGatewayKey(db, match[1] as string);
  if (!verified) {
    unauthorized(reply);
    return null;
  }

  const limit = verified.rateLimitRpm;
  const window = limit === null || limit <= 0 ? null : takeSlot(db, verified.id, limit, Date.now());
  if (window && !window.allowed) {
    // Set the headers on the raw response: streaming handlers hijack the reply and never run
    // Fastify's header serialisation, so reply.header() alone would lose them on /v1/chat.
    reply.raw.setHeader(
      'Retry-After',
      String(Math.max(1, window.reset - Math.ceil(Date.now() / 1000)))
    );
    reply.raw.setHeader('X-RateLimit-Limit', String(limit));
    reply.raw.setHeader('X-RateLimit-Remaining', '0');
    reply.raw.setHeader('X-RateLimit-Reset', String(window.reset));
    reply.code(429).send({
      error: { code: 'rate_limit_exceeded', message: 'This key has reached its request limit.' },
    });
    return null;
  }
  if (window) {
    reply.raw.setHeader('X-RateLimit-Limit', String(limit));
    reply.raw.setHeader('X-RateLimit-Remaining', String(window.remaining));
    reply.raw.setHeader('X-RateLimit-Reset', String(window.reset));
  }

  const context: GatewayKeyContext = {
    keyId: verified.id,
    companyId: verified.companyId,
    scopes: verified.scopes,
    rateLimitRpm: limit,
    concurrencyLimit: verified.concurrencyLimit,
  };
  request.gatewayKey = context;
  return context;
}

/**
 * Registers the decorator only. The routes call `requireGatewayKey` themselves rather than relying
 * on a hook, because `/api` admin routes and `/v1` customer routes share one Fastify instance and
 * a blanket hook would have to re-implement the path split.
 */
const gatewayAuthPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest('gatewayKey', null);
};

export default fp(gatewayAuthPlugin, { name: 'moonwitness-gateway-auth' });
