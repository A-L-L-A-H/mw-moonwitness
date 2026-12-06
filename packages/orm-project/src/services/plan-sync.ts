import type { Knex } from 'knex';
import { User } from '@moonwitness/orm-base';
import {
  normalizeWorkStatus,
  ormPriorityToWorkPriority,
  workPriorityToOrmPriority,
  workStatusToOrmState,
  type DeliveryStage,
  type OrmMilestoneSyncInput,
  type OrmPlanSyncPayload,
  type OrmPlanSyncResult,
  type OrmTaskSyncInput,
  type WorkContractPayload,
  type WorkPriority,
} from '@moonwitness/types';
import { Milestone, Project, ProjectTask, ProjectTaskDependency, SyncLog } from '../models/index.js';

export interface SyncPlanBundleOptions {
  readonly authorId?: number;
  readonly triggeredById?: number;
  readonly triggerReason?: string;
}

interface ExistingProjectRow {
  id: number;
  name: string;
  code: string | null;
  external_ref: string | null;
  source_kind: string | null;
  schema_version: string | null;
  target_branch: string | null;
  adr_file: string | null;
}

interface ExistingMilestoneRow {
  id: number;
  project_id: number;
  code: string | null;
  external_ref: string | null;
  title: string;
  spec_file: string | null;
  depends_on_json: string | null;
  sort_order: number | null;
}

interface ExistingTaskRow {
  id: number;
  project_id: number;
  milestone_id: number | null;
  number: number;
  code: string | null;
  display_code: string | null;
  external_ref: string | null;
  title: string;
  work_status: string | null;
  delivery_stage: string | null;
  priority: string | null;
  model_tier: string | null;
  risk_tier: string | null;
  attempts: number | null;
  scope_json: string | null;
  acceptance_criteria_json: string | null;
  evidence_ref: string | null;
  proof_sha256: string | null;
  commit_sha: string | null;
}

function nowIso(): string {
  return new Date().toISOString();
}

function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function resolveAuthorId(trx: Knex.Transaction, preferredId?: number): Promise<number> {
  if (typeof preferredId === 'number' && preferredId > 0) return preferredId;
  const user = await trx(User.tableName).orderBy('id', 'asc').first('id');
  if (!user || typeof user.id !== 'number') {
    throw new Error(`syncPlanBundleToOrm requires at least one ${User.tableName} row for author_id.`);
  }
  return user.id;
}

function auditColumns(now: string, authorId: number) {
  return {
    active: true,
    create_date: now,
    write_date: now,
    create_uid: authorId,
    write_uid: authorId,
  };
}

/**
 * Transactional, idempotent upsert of a canonical WorkGraph `OrmPlanSyncPayload`
 * into `project_projects`, `project_milestones`, `project_tasks`, and `project_task_dependencies`.
 *
 * Split-Authority: updates plan-owned fields while preserving human fields
 * (`assignees`, `logged_hours`, `github_id`, `github_url`, `custom_fields`, `is_pinned`).
 */
export async function syncPlanBundleToOrm(
  db: Knex,
  payload: OrmPlanSyncPayload,
  options: SyncPlanBundleOptions = {}
): Promise<OrmPlanSyncResult> {
  const startedAtMs = Date.now();
  const startedAt = nowIso();

  return db.transaction(async (trx) => {
    const authorId = await resolveAuthorId(trx, options.authorId);
    const now = nowIso();

    let projectRow = (await trx(Project.tableName)
      .where({ code: payload.project.code })
      .orWhere({ external_ref: payload.project.external_ref })
      .orWhere({ name: payload.project.name })
      .first()) as ExistingProjectRow | undefined;

    if (!projectRow) {
      const [insertedId] = await trx(Project.tableName)
        .insert({
          name: payload.project.name,
          code: payload.project.code,
          external_ref: payload.project.external_ref,
          source_kind: payload.project.source_kind ?? 'plan_taskos',
          schema_version: payload.project.schema_version ?? payload.schema_version ?? '2.0.0',
          target_branch: payload.project.target_branch ?? 'dev',
          adr_file: payload.project.adr_file ?? null,
          execution_policy_json: payload.project.execution_policy
            ? JSON.stringify(payload.project.execution_policy)
            : null,
          type: 'project_v2',
          visibility: 'private',
          template: 'roadmap',
          is_active: true,
          is_archived: false,
          last_synced_at: now,
          sync_status: 'synced',
          ...auditColumns(now, authorId),
        })
        .returning('id');
      const projectId =
        typeof insertedId === 'object' && insertedId !== null
          ? Number((insertedId as { id: number }).id)
          : Number(insertedId);
      projectRow = {
        id: projectId,
        name: payload.project.name,
        code: payload.project.code,
        external_ref: payload.project.external_ref,
        source_kind: payload.project.source_kind ?? 'plan_taskos',
        schema_version: payload.project.schema_version ?? payload.schema_version ?? '2.0.0',
        target_branch: payload.project.target_branch ?? 'dev',
        adr_file: payload.project.adr_file ?? null,
      };
    } else {
      await trx(Project.tableName)
        .where({ id: projectRow.id })
        .update({
          name: payload.project.name,
          code: payload.project.code,
          external_ref: payload.project.external_ref,
          source_kind: payload.project.source_kind ?? projectRow.source_kind ?? 'plan_taskos',
          schema_version:
            payload.project.schema_version ?? payload.schema_version ?? projectRow.schema_version ?? '2.0.0',
          target_branch: payload.project.target_branch ?? projectRow.target_branch,
          adr_file: payload.project.adr_file ?? projectRow.adr_file,
          last_synced_at: now,
          sync_status: 'synced',
          write_date: now,
          write_uid: authorId,
        });
    }

    const projectId = projectRow.id;

    const existingMilestones = (await trx(Milestone.tableName).where({
      project_id: projectId,
    })) as ExistingMilestoneRow[];
    const milestoneByCode = new Map<string, ExistingMilestoneRow>();
    const milestoneByExt = new Map<string, ExistingMilestoneRow>();
    for (const m of existingMilestones) {
      if (m.code) milestoneByCode.set(m.code, m);
      if (m.external_ref) milestoneByExt.set(m.external_ref, m);
    }

    let milestonesCreated = 0;
    let milestonesUpdated = 0;
    const milestoneIdByCode = new Map<string, number>();

    for (let idx = 0; idx < payload.milestones.length; idx += 1) {
      const m = payload.milestones[idx]!;
      const existing = milestoneByExt.get(m.external_ref) ?? milestoneByCode.get(m.code);
      const dependsJson = JSON.stringify([...(m.depends_on ?? [])]);
      const sortOrder = m.sort_order ?? idx + 1;

      if (!existing) {
        const [insertedId] = await trx(Milestone.tableName)
          .insert({
            project_id: projectId,
            code: m.code,
            external_ref: m.external_ref,
            title: m.name,
            spec_file: m.spec_file ?? null,
            depends_on_json: dependsJson,
            sort_order: sortOrder,
            state: 'open',
            last_synced_at: now,
            sync_status: 'synced',
            ...auditColumns(now, authorId),
          })
          .returning('id');
        const mId =
          typeof insertedId === 'object' && insertedId !== null
            ? Number((insertedId as { id: number }).id)
            : Number(insertedId);
        milestoneIdByCode.set(m.code, mId);
        milestonesCreated += 1;
      } else {
        await trx(Milestone.tableName)
          .where({ id: existing.id })
          .update({
            code: m.code,
            external_ref: m.external_ref,
            title: m.name,
            spec_file: m.spec_file ?? existing.spec_file,
            depends_on_json: dependsJson,
            sort_order: sortOrder,
            last_synced_at: now,
            sync_status: 'synced',
            write_date: now,
            write_uid: authorId,
          });
        milestoneIdByCode.set(m.code, existing.id);
        milestonesUpdated += 1;
      }
    }

    const existingTasks = (await trx(ProjectTask.tableName).where({
      project_id: projectId,
    })) as ExistingTaskRow[];
    const taskByCode = new Map<string, ExistingTaskRow>();
    const taskByExt = new Map<string, ExistingTaskRow>();
    let maxNumber = 0;
    for (const t of existingTasks) {
      if (t.number > maxNumber) maxNumber = t.number;
      if (t.code) taskByCode.set(t.code, t);
      if (t.external_ref) taskByExt.set(t.external_ref, t);
    }

    let tasksCreated = 0;
    let tasksUpdated = 0;
    const taskIdByCode = new Map<string, number>();

    for (let idx = 0; idx < payload.tasks.length; idx += 1) {
      const t = payload.tasks[idx]!;
      const existing = taskByExt.get(t.external_ref) ?? taskByCode.get(t.code);
      const workStatus = normalizeWorkStatus(t.work_status ?? t.status);
      const { state, state_reason } = workStatusToOrmState(workStatus);
      const milestoneId = t.milestone_code ? (milestoneIdByCode.get(t.milestone_code) ?? null) : null;
      const scopeJson = JSON.stringify(t.scope_json);
      const acJson = JSON.stringify(t.acceptance_criteria);
      const priority = workPriorityToOrmPriority(t.priority);

      if (!existing) {
        maxNumber += 1;
        const [insertedId] = await trx(ProjectTask.tableName)
          .insert({
            project_id: projectId,
            author_id: authorId,
            milestone_id: milestoneId,
            number: maxNumber,
            code: t.code,
            display_code: t.display_code ?? t.code,
            external_ref: t.external_ref,
            title: t.title,
            type: 'task',
            state,
            state_reason: state_reason ?? null,
            work_status: workStatus,
            delivery_stage: t.delivery_stage ?? 'local',
            priority,
            model_tier: t.model_tier ?? null,
            risk_tier: t.risk_tier ?? null,
            attempts: t.attempts ?? 0,
            scope_json: scopeJson,
            acceptance_criteria_json: acJson,
            evidence_ref: t.evidence_ref ?? null,
            proof_sha256: t.proof_sha256 ?? null,
            commit_sha: t.commit_sha ?? null,
            position: idx + 1,
            last_synced_at: now,
            sync_status: 'synced',
            ...auditColumns(now, authorId),
          })
          .returning('id');
        const taskId =
          typeof insertedId === 'object' && insertedId !== null
            ? Number((insertedId as { id: number }).id)
            : Number(insertedId);
        taskIdByCode.set(t.code, taskId);
        tasksCreated += 1;
      } else {
        await trx(ProjectTask.tableName)
          .where({ id: existing.id })
          .update({
            milestone_id: milestoneId,
            code: t.code,
            display_code: t.display_code ?? existing.display_code ?? t.code,
            external_ref: t.external_ref,
            title: t.title,
            state,
            state_reason: state_reason ?? null,
            work_status: workStatus,
            delivery_stage: t.delivery_stage ?? existing.delivery_stage ?? 'local',
            priority: t.priority ? priority : (existing.priority ?? 'none'),
            model_tier: t.model_tier ?? existing.model_tier,
            risk_tier: t.risk_tier ?? existing.risk_tier,
            attempts: t.attempts ?? existing.attempts ?? 0,
            scope_json: scopeJson,
            acceptance_criteria_json: acJson,
            evidence_ref: t.evidence_ref ?? existing.evidence_ref,
            proof_sha256: t.proof_sha256 ?? existing.proof_sha256,
            commit_sha: t.commit_sha ?? existing.commit_sha,
            last_synced_at: now,
            sync_status: 'synced',
            write_date: now,
            write_uid: authorId,
          });
        taskIdByCode.set(t.code, existing.id);
        tasksUpdated += 1;
      }
    }

    // Reconcile DAG dependency edges for synced tasks
    const syncedTaskIds = [...taskIdByCode.values()];
    let dependenciesSynced = 0;
    if (syncedTaskIds.length > 0) {
      await trx(ProjectTaskDependency.tableName).whereIn('task_id', syncedTaskIds).delete();
      const depRows: Array<Record<string, unknown>> = [];
      for (const t of payload.tasks) {
        const taskId = taskIdByCode.get(t.code);
        if (!taskId) continue;
        const seenDeps = new Set<number>();
        for (const depCode of t.depends_on) {
          const depId = taskIdByCode.get(depCode);
          if (!depId || depId === taskId || seenDeps.has(depId)) continue;
          seenDeps.add(depId);
          depRows.push({
            task_id: taskId,
            depends_on_task_id: depId,
            kind: 'hard',
            ...auditColumns(now, authorId),
          });
        }
      }
      if (depRows.length > 0) {
        await trx(ProjectTaskDependency.tableName).insert(depRows);
        dependenciesSynced = depRows.length;
      }
    }

    const completedAt = nowIso();
    await trx(SyncLog.tableName).insert({
      project_id: projectId,
      type: 'incremental',
      status: 'completed',
      total_items: payload.milestones.length + payload.tasks.length,
      created_items: milestonesCreated + tasksCreated,
      updated_items: milestonesUpdated + tasksUpdated,
      deleted_items: 0,
      skipped_items: 0,
      error_items: 0,
      started_at: startedAt,
      completed_at: completedAt,
      duration_ms: Math.max(0, Date.now() - startedAtMs),
      triggered_by_id: options.triggeredById ?? authorId,
      trigger_reason: options.triggerReason ?? `plan-sync:${payload.project.code}`,
      ...auditColumns(completedAt, authorId),
    });

    return {
      project_id: projectId,
      project_code: payload.project.code,
      milestones_created: milestonesCreated,
      milestones_updated: milestonesUpdated,
      tasks_created: tasksCreated,
      tasks_updated: tasksUpdated,
      dependencies_synced: dependenciesSynced,
      total_tasks: payload.tasks.length,
    };
  });
}

/**
 * Read back a deterministic `OrmPlanSyncPayload` snapshot for a synced project.
 */
export async function exportOrmPlanSyncSnapshot(
  db: Knex,
  projectCodeOrRef: string
): Promise<OrmPlanSyncPayload | null> {
  const project = (await db(Project.tableName)
    .where({ code: projectCodeOrRef })
    .orWhere({ external_ref: projectCodeOrRef })
    .first()) as ExistingProjectRow | undefined;

  if (!project) return null;

  const milestonesRows = (await db(Milestone.tableName)
    .where({ project_id: project.id })
    .orderBy('sort_order', 'asc')
    .orderBy('id', 'asc')) as ExistingMilestoneRow[];

  const milestoneCodeById = new Map<number, string>();
  const milestones: OrmMilestoneSyncInput[] = milestonesRows.map((m) => {
    const code = m.code ?? `${project.code ?? projectCodeOrRef}:M${m.id}`;
    milestoneCodeById.set(m.id, code);
    return {
      code,
      name: m.title,
      external_ref: m.external_ref ?? `${project.external_ref ?? code}:${code}`,
      spec_file: m.spec_file ?? null,
      depends_on: safeJsonParse<string[]>(m.depends_on_json, []),
      sort_order: m.sort_order ?? 0,
    };
  });

  const taskRows = (await db(ProjectTask.tableName)
    .where({ project_id: project.id })
    .orderBy('position', 'asc')
    .orderBy('id', 'asc')) as ExistingTaskRow[];

  const codeByTaskId = new Map<number, string>();
  for (const t of taskRows) {
    codeByTaskId.set(t.id, t.code ?? String(t.id));
  }

  const depRows =
    taskRows.length > 0
      ? ((await db(ProjectTaskDependency.tableName)
          .whereIn(
            'task_id',
            taskRows.map((t) => t.id)
          )
          .orderBy('id', 'asc')) as Array<{ task_id: number; depends_on_task_id: number }>)
      : [];

  const depsByTaskId = new Map<number, string[]>();
  for (const d of depRows) {
    const depCode = codeByTaskId.get(d.depends_on_task_id);
    if (!depCode) continue;
    const list = depsByTaskId.get(d.task_id) ?? [];
    list.push(depCode);
    depsByTaskId.set(d.task_id, list);
  }

  const tasks: OrmTaskSyncInput[] = taskRows.map((t) => {
    const code = t.code ?? String(t.id);
    const workStatus = normalizeWorkStatus(t.work_status);
    const priority = ormPriorityToWorkPriority(t.priority) as WorkPriority | undefined;
    return {
      code,
      display_code: t.display_code ?? code,
      title: t.title,
      parent_code: null,
      milestone_code: t.milestone_id ? (milestoneCodeById.get(t.milestone_id) ?? null) : null,
      external_ref: t.external_ref ?? code,
      status: workStatus,
      work_status: workStatus,
      delivery_stage: (t.delivery_stage as DeliveryStage | null) ?? 'local',
      ...(priority ? { priority } : {}),
      ...(t.model_tier ? { model_tier: t.model_tier as OrmTaskSyncInput['model_tier'] } : {}),
      ...(t.risk_tier ? { risk_tier: t.risk_tier as OrmTaskSyncInput['risk_tier'] } : {}),
      attempts: t.attempts ?? 0,
      evidence_ref: t.evidence_ref ?? null,
      commit_sha: t.commit_sha ?? null,
      scope_json: safeJsonParse(t.scope_json, {
        owner_files: [],
        owner_globs: [],
        verify_commands: [],
        spec_ref: null,
      }),
      acceptance_criteria: safeJsonParse(t.acceptance_criteria_json, []),
      depends_on: depsByTaskId.get(t.id) ?? [],
    };
  });

  return {
    schema_version: project.schema_version ?? '2.0.0',
    project: {
      code: project.code ?? projectCodeOrRef,
      name: project.name,
      external_ref: project.external_ref ?? projectCodeOrRef,
      ...(project.source_kind
        ? { source_kind: project.source_kind as OrmPlanSyncPayload['project']['source_kind'] }
        : {}),
      ...(project.schema_version ? { schema_version: project.schema_version } : {}),
      ...(project.target_branch ? { target_branch: project.target_branch } : {}),
      adr_file: project.adr_file ?? null,
    },
    milestones,
    tasks,
  };
}

/**
 * Apply a single-task WorkContract lifecycle/proof update (`POST /api/projects/tasks/:code/work-contract`).
 */
export async function updateTaskWorkContract(
  db: Knex,
  taskIdentifier: string,
  payload: WorkContractPayload
): Promise<{
  readonly updated: boolean;
  readonly task_id: number;
  readonly code: string;
  readonly work_status: string;
  readonly attempts: number;
}> {
  const existing = (await db(ProjectTask.tableName)
    .where({ external_ref: payload.task_urn })
    .orWhere({ external_ref: taskIdentifier })
    .orWhere({ code: taskIdentifier })
    .orWhere({ display_code: taskIdentifier })
    .first()) as ExistingTaskRow | undefined;

  if (!existing) {
    throw new Error(`Project task not found for work-contract: ${taskIdentifier}`);
  }

  const workStatus = normalizeWorkStatus(payload.work_status ?? payload.status);
  const { state, state_reason } = workStatusToOrmState(workStatus);
  const now = nowIso();

  await db(ProjectTask.tableName)
    .where({ id: existing.id })
    .update({
      work_status: workStatus,
      state,
      state_reason: state_reason ?? null,
      delivery_stage: payload.delivery_stage ?? existing.delivery_stage ?? 'local',
      model_tier: payload.model_tier ?? existing.model_tier,
      attempts: payload.attempts,
      evidence_ref: payload.evidence_ref !== undefined ? payload.evidence_ref : existing.evidence_ref,
      proof_sha256: payload.proof_sha256 !== undefined ? payload.proof_sha256 : existing.proof_sha256,
      commit_sha: payload.commit_sha !== undefined ? payload.commit_sha : existing.commit_sha,
      last_synced_at: now,
      sync_status: 'synced',
      write_date: now,
    });

  return {
    updated: true,
    task_id: existing.id,
    code: existing.code ?? taskIdentifier,
    work_status: workStatus,
    attempts: payload.attempts,
  };
}
