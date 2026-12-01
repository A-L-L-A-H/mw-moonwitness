import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { whatsappRoutes } from '../src/routes/whatsapp.routes.js';
import baseline from './fixtures/whatsapp-routes.baseline.json';

/**
 * Fastify matches routes in registration order, so splitting the WhatsApp routes into separate
 * modules must not reorder them. This snapshot fails on any added, removed, or reordered route.
 *
 * To accept an intentional routing change, regenerate with:
 *   UPDATE_WHATSAPP_ROUTE_SNAPSHOT=1 bun --filter @moonwitness/api test -- tests/whatsapp-routes.snapshot.test.ts
 */
describe('whatsapp route table', () => {
  it('registers the same routes in the same order', async () => {
    const app = Fastify({ logger: false });
    await app.register(whatsappRoutes, {
      attachmentStorage: {
        put: async () => Promise.reject(new Error('not used in this test')),
        get: async () => Promise.reject(new Error('not used in this test')),
        delete: async () => Promise.reject(new Error('not used in this test')),
      } as never,
    });

    const snapshot = app
      .printRoutes({ commonPrefix: false })
      .trim()
      .split('\n')
      .map((line) => line.trimEnd());
    await app.close();

    if (process.env.UPDATE_WHATSAPP_ROUTE_SNAPSHOT === '1') {
      const { writeFile } = await import('node:fs/promises');
      await writeFile(
        new URL('./fixtures/whatsapp-routes.baseline.json', import.meta.url),
        `${JSON.stringify(snapshot, null, 2)}\n`
      );
      return;
    }

    expect(snapshot).toEqual(baseline);
  });
});
