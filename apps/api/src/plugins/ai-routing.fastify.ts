import fp from 'fastify-plugin';
import type { FastifyPluginAsync } from 'fastify';
import { createCatalogProviderQuery } from '../ai/catalog.js';
import {
  createRoutedAiRuntime,
  type AiRuntimeOptions,
  type RoutedAiRuntime,
} from './ai-routing.plugin.js';
import type { AiRoutingEnvConfig } from '../config/ai-routing.js';

declare module 'fastify' {
  interface FastifyInstance {
    ai: RoutedAiRuntime;
  }
}

export interface AiRoutingPluginOptions {
  readonly config: AiRoutingEnvConfig;
  readonly mode: 'disabled' | 'routed';
  /** Overrides the catalog query for isolated tests. */
  readonly providers?: AiRuntimeOptions['providers'];
  readonly fetch?: typeof fetch;
  readonly now?: () => number;
}

/**
 * Decorates `fastify.ai`.
 *
 * Kept separate from `apps/api/src/app.ts` so the runtime, the catalog merge rule, and the
 * disabled-by-default behaviour are testable without building a database-backed application.
 */
const aiRoutingPlugin: FastifyPluginAsync<AiRoutingPluginOptions> = async (fastify, options) => {
  const runtime = createRoutedAiRuntime({
    config: options.config,
    mode: options.mode,
    providers:
      options.providers === undefined ? createCatalogProviderQuery(fastify.db) : options.providers,
    logger: fastify.log,
    ...(options.fetch === undefined ? {} : { fetch: options.fetch }),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  fastify.decorate('ai', runtime);
};

export default fp(aiRoutingPlugin, { name: 'moonwitness-ai-routing' });
