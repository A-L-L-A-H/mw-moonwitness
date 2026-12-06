import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from 'fastify';
import { isRecord, type OrmPlanSyncPayload, type WorkContractPayload } from '@moonwitness/types';
import {
  exportOrmPlanSyncSnapshot,
  syncPlanBundleToOrm,
  updateTaskWorkContract,
} from '@moonwitness/orm-project';
import { canAccess } from '../auth/policy.js';

interface ProjectCodeParams {
  code: string;
}

function requireAuth(request: FastifyRequest, reply: FastifyReply): boolean {
  if (!request.auth) {
    reply.code(401).send({ success: false, error: 'Authentication required' });
    return false;
  }
  return true;
}

function requireModelPermission(
  request: FastifyRequest,
  reply: FastifyReply,
  model: string,
  operation: 'read' | 'write'
): boolean {
  if (!requireAuth(request, reply)) return false;
  const auth = request.auth!;
  if (auth.role === 'superadmin') return true;
  if (!canAccess(auth.role, model, operation, auth.groupPermissions)) {
    reply
      .code(403)
      .send({ success: false, error: `Insufficient permission for ${model}:${operation}` });
    return false;
  }
  return true;
}

function parsePlanSyncPayload(
  raw: unknown,
  paramCode: string
): { ok: true; payload: OrmPlanSyncPayload } | { ok: false; error: string } {
  if (!isRecord(raw)) return { ok: false, error: 'Body must be a JSON object' };
  if (!isRecord(raw.project)) return { ok: false, error: 'project must be an object' };
  if (!Array.isArray(raw.milestones)) return { ok: false, error: 'milestones must be an array' };
  if (!Array.isArray(raw.tasks)) return { ok: false, error: 'tasks must be an array' };

  const projectCode =
    typeof raw.project.code === 'string' && raw.project.code.trim()
      ? raw.project.code.trim()
      : paramCode;
  if (projectCode !== paramCode) {
    return { ok: false, error: 'project.code must match route :code parameter' };
  }
  if (typeof raw.project.name !== 'string' || !raw.project.name.trim()) {
    return { ok: false, error: 'project.name is required' };
  }
  if (typeof raw.project.external_ref !== 'string' || !raw.project.external_ref.trim()) {
    return { ok: false, error: 'project.external_ref is required' };
  }

  for (let i = 0; i < raw.milestones.length; i += 1) {
    const m = raw.milestones[i];
    if (!isRecord(m) || typeof m.code !== 'string' || typeof m.name !== 'string') {
      return { ok: false, error: `milestones[${i}] requires string code and name` };
    }
  }

  for (let i = 0; i < raw.tasks.length; i += 1) {
    const t = raw.tasks[i];
    if (
      !isRecord(t) ||
      typeof t.code !== 'string' ||
      typeof t.title !== 'string' ||
      typeof t.external_ref !== 'string' ||
      typeof t.status !== 'string' ||
      !isRecord(t.scope_json) ||
      !Array.isArray(t.acceptance_criteria) ||
      !Array.isArray(t.depends_on)
    ) {
      return { ok: false, error: `tasks[${i}] is missing required WorkGraph fields` };
    }
  }

  return {
    ok: true,
    payload: {
      ...(typeof raw.schema_version === 'string' ? { schema_version: raw.schema_version } : {}),
      project: {
        ...(raw.project as unknown as OrmPlanSyncPayload['project']),
        code: projectCode,
      },
      milestones: raw.milestones as unknown as OrmPlanSyncPayload['milestones'],
      tasks: raw.tasks as unknown as OrmPlanSyncPayload['tasks'],
    },
  };
}

function parseWorkContractPayload(
  raw: unknown
): { ok: true; payload: WorkContractPayload } | { ok: false; error: string } {
  if (!isRecord(raw)) return { ok: false, error: 'Body must be a JSON object' };
  if (typeof raw.task_urn !== 'string' || !raw.task_urn.trim()) {
    return { ok: false, error: 'task_urn is required' };
  }
  if (typeof raw.status !== 'string' || !raw.status.trim()) {
    return { ok: false, error: 'status is required' };
  }
  if (typeof raw.model_tier !== 'string' || !raw.model_tier.trim()) {
    return { ok: false, error: 'model_tier is required' };
  }
  if (typeof raw.attempts !== 'number' || !Number.isInteger(raw.attempts) || raw.attempts < 0) {
    return { ok: false, error: 'attempts must be a non-negative integer' };
  }
  return { ok: true, payload: raw as unknown as WorkContractPayload };
}

export const projectPlanSyncRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Params: ProjectCodeParams }>(
    '/api/projects/:code/plan-sync',
    async (request, reply) => {
      if (!requireModelPermission(request, reply, 'project.task', 'write')) return reply;
      const parsed = parsePlanSyncPayload(request.body, request.params.code);
      if (!parsed.ok) {
        return reply.code(400).send({ success: false, error: parsed.error });
      }
      const userId = request.auth?.userId;
      const result = await syncPlanBundleToOrm(fastify.db, parsed.payload, {
        ...(typeof userId === 'number' ? { authorId: userId, triggeredById: userId } : {}),
      });
      return { success: true, data: result };
    }
  );

  fastify.get<{ Params: ProjectCodeParams }>(
    '/api/projects/:code/plan-sync',
    async (request, reply) => {
      if (!requireModelPermission(request, reply, 'project.project', 'read')) return reply;
      const snapshot = await exportOrmPlanSyncSnapshot(fastify.db, request.params.code);
      if (!snapshot) {
        return reply.code(404).send({ success: false, error: 'Project plan not found' });
      }
      return { success: true, data: snapshot };
    }
  );

  fastify.post<{ Params: ProjectCodeParams }>(
    '/api/projects/tasks/:code/work-contract',
    async (request, reply) => {
      if (!requireModelPermission(request, reply, 'project.task', 'write')) return reply;
      const parsed = parseWorkContractPayload(request.body);
      if (!parsed.ok) {
        return reply.code(400).send({ success: false, error: parsed.error });
      }
      try {
        const result = await updateTaskWorkContract(
          fastify.db,
          request.params.code,
          parsed.payload
        );
        return { success: true, data: result };
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Task not found';
        if (message.includes('not found')) {
          return reply.code(404).send({ success: false, error: message });
        }
        throw error;
      }
    }
  );
};
