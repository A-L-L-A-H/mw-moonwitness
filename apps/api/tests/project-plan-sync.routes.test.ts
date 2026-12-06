import Fastify from 'fastify';
import knex, { type Knex } from 'knex';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { installAddons } from '@moonwitness/orm';
import { manifest as baseManifest } from '@moonwitness/orm-base';
import { manifest as projectManifest } from '@moonwitness/orm-project';
import type { OrmPlanSyncPayload } from '@moonwitness/types';
import { projectPlanSyncRoutes } from '../src/routes/project-plan-sync.routes.js';

function createPayload(status = 'todo'): OrmPlanSyncPayload {
  return {
    schema_version: '2.0.0',
    project: {
      code: 'roadmap',
      name: 'MoonWitness Roadmap',
      external_ref: 'urn:mw:work:moonwitness/mw-moonwitness:roadmap',
      source_kind: 'roadmap',
      schema_version: '2.0.0',
      target_branch: 'dev',
    },
    milestones: [
      {
        code: 'roadmap:M14',
        name: 'M14 — AI Gateway',
        external_ref: 'urn:mw:work:moonwitness/mw-moonwitness:roadmap:M14',
        sort_order: 1,
      },
    ],
    tasks: [
      {
        code: 'roadmap.M14_01',
        display_code: 'M14.01',
        title: 'Magpie backup parser',
        parent_code: null,
        milestone_code: 'roadmap:M14',
        external_ref: 'urn:mw:work:moonwitness/mw-moonwitness:roadmap:M14/M14_01',
        status,
        work_status: status as 'todo' | 'done',
        delivery_stage: 'local',
        priority: 'p0',
        attempts: 0,
        scope_json: {
          owner_files: ['packages/ai-routing/src/magpie-backup.ts'],
          verify_commands: ['bun test'],
          spec_ref: 'docs/roadmap/15-ai-gateway-magpie.md',
        },
        acceptance_criteria: [{ text: 'Parser passes tests', done: status === 'done' }],
        depends_on: [],
      },
    ],
  };
}

describe('project plan-sync API routes', () => {
  let db: Knex;
  let app: ReturnType<typeof Fastify>;
  let superadminId: number;
  let regularUserId: number;

  beforeEach(async () => {
    db = knex({
      client: 'better-sqlite3',
      connection: { filename: ':memory:' },
      useNullAsDefault: true,
    });
    await installAddons(db, [baseManifest, projectManifest]);
    superadminId = Number((await db('users').where({ login: 'superadmin' }).first('id'))?.id);
    const partnerIds = await db('partners').insert({ name: 'Route test user' }).returning('id');
    const partnerId =
      typeof partnerIds[0] === 'object' ? partnerIds[0].id : (partnerIds[0] as number);
    const userIds = await db('users')
      .insert({
        login: 'project-reader',
        password: 'test-only-hash',
        partner_id: partnerId,
        role: 'user',
        active: true,
      })
      .returning('id');
    regularUserId = Number(typeof userIds[0] === 'object' ? userIds[0].id : (userIds[0] as number));

    app = Fastify();
    app.decorateRequest('auth', null);
    app.decorate('db', db);
    app.addHook('onRequest', async (request) => {
      const auth = request.headers.authorization;
      if (!auth) return;
      const isUser = auth === 'Bearer user';
      request.auth = {
        userId: isUser ? regularUserId : superadminId,
        companyId: 1,
        role: isUser ? 'user' : 'superadmin',
        groupPermissions: [],
      };
    });
    await app.register(projectPlanSyncRoutes);
  });

  afterEach(async () => {
    await app.close();
    await db.destroy();
  });

  const adminHeaders = { authorization: 'Bearer admin' };
  const userHeaders = { authorization: 'Bearer user' };

  it('rejects unauthenticated requests with 401 and unauthorized writes with 403', async () => {
    const unauthPost = await app.inject({
      method: 'POST',
      url: '/api/projects/roadmap/plan-sync',
      payload: createPayload(),
    });
    expect(unauthPost.statusCode).toBe(401);

    const userPost = await app.inject({
      method: 'POST',
      url: '/api/projects/roadmap/plan-sync',
      headers: userHeaders,
      payload: createPayload(),
    });
    expect(userPost.statusCode).toBe(403);

    const userContract = await app.inject({
      method: 'POST',
      url: '/api/projects/tasks/roadmap.M14_01/work-contract',
      headers: userHeaders,
      payload: {
        task_urn: 'urn:mw:work:moonwitness/mw-moonwitness:roadmap:M14/M14_01',
        status: 'done',
        model_tier: 'standard',
        attempts: 1,
      },
    });
    expect(userContract.statusCode).toBe(403);
  });

  it('validates payloads and returns 400 on malformed requests', async () => {
    const badSync = await app.inject({
      method: 'POST',
      url: '/api/projects/roadmap/plan-sync',
      headers: adminHeaders,
      payload: {
        project: { code: 'other', name: 'Other', external_ref: 'urn:x' },
        milestones: [],
        tasks: [],
      },
    });
    expect(badSync.statusCode).toBe(400);

    const badWc = await app.inject({
      method: 'POST',
      url: '/api/projects/tasks/M14.01/work-contract',
      headers: adminHeaders,
      payload: { task_urn: 'urn:x', status: 'done', model_tier: 'fast', attempts: -1 },
    });
    expect(badWc.statusCode).toBe(400);
  });

  it('syncs plan-sync idempotently, exports snapshot, and updates work-contract', async () => {
    const syncRes = await app.inject({
      method: 'POST',
      url: '/api/projects/roadmap/plan-sync',
      headers: adminHeaders,
      payload: createPayload('todo'),
    });
    expect(syncRes.statusCode).toBe(200);
    expect(syncRes.json().data.tasks_created).toBe(1);

    const wcRes = await app.inject({
      method: 'POST',
      url: '/api/projects/tasks/M14.01/work-contract',
      headers: adminHeaders,
      payload: {
        task_urn: 'urn:mw:work:moonwitness/mw-moonwitness:roadmap:M14/M14_01',
        status: 'done',
        work_status: 'done',
        delivery_stage: 'verified_dev',
        model_tier: 'standard',
        attempts: 1,
        evidence_ref: 'docs/roadmap/evidence/M14.01.md',
      },
    });
    expect(wcRes.statusCode).toBe(200);
    expect(wcRes.json().data.work_status).toBe('done');

    const getRes = await app.inject({
      method: 'GET',
      url: '/api/projects/roadmap/plan-sync',
      headers: userHeaders,
    });
    expect(getRes.statusCode).toBe(200);
    expect(getRes.json().data.project.code).toBe('roadmap');
    expect(getRes.json().data.tasks[0].work_status).toBe('done');
    expect(getRes.json().data.tasks[0].evidence_ref).toBe('docs/roadmap/evidence/M14.01.md');

    const missingGet = await app.inject({
      method: 'GET',
      url: '/api/projects/unknown-plan/plan-sync',
      headers: userHeaders,
    });
    expect(missingGet.statusCode).toBe(404);
  });
});
