'use client';

import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { NotFoundError } from '@moonwitness/client';
import { Badge } from '@moonwitness/ui/components/badge';
import { Button } from '@moonwitness/ui/components/button';
import { MetricTile } from '@moonwitness/ui/components/metric-tile';
import { SelectField } from '@moonwitness/ui/components/select-field';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@moonwitness/ui/components/sheet';
import { Skeleton } from '@moonwitness/ui/components/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@moonwitness/ui/components/tabs';
import { toast } from '@moonwitness/ui/components/toast';
import { ErrorIcon, RefreshIcon, WorkflowIcon } from '@moonwitness/ui/icons';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { useAuth } from '@/hooks/use-auth-context';
import { client } from '@/lib/client';
import { scopedQueryKey } from '@/lib/query-scope';
import { DagTab } from './dag-tab';
import { KanbanTab, PRIORITY_CODE_MAP } from './kanban-tab';
import { DELIVERY_STAGE_VARIANTS, PortfolioTab, SOURCE_KIND_LABELS } from './portfolio-tab';
import { TelemetryInspector } from './telemetry-inspector';

export type DeliveryStage = 'local' | 'verified_dev' | 'in_main' | 'released' | 'na';
export type EscalationState = 'open' | 'acknowledged' | 'resolved' | 'dismissed';
export type EscalationDecision = 'retry' | 'escalate' | 'block' | 'reassign' | 'dismiss';

export interface ProjectRecord {
  id: number;
  name: string;
  code: string | null;
  external_ref: string | null;
  source_kind: string | null;
  target_branch: string | null;
  description: string | null;
  sync_status: string | null;
  last_synced_at: string | null;
}

export interface MilestoneRecord {
  id: number;
  code: string | null;
  title: string;
  state: string | null;
  spec_file: string | null;
  due_on: string | null;
  deleted_at: string | null;
}

export interface TaskRecord {
  id: number;
  number: number | null;
  code: string | null;
  display_code: string | null;
  external_ref: string | null;
  title: string;
  work_status: string | null;
  delivery_stage: DeliveryStage | null;
  priority: string | null;
  model_tier: string | null;
  risk_tier: string | null;
  attempts: number | null;
  milestone_id: number | null;
  position: number | null;
  scope_json: string | Record<string, unknown> | null;
  acceptance_criteria_json: string | string[] | null;
  evidence_ref: string | null;
  proof_sha256: string | null;
  commit_sha: string | null;
  sync_origin: string | null;
  spec_rev: string | null;
  runtime_rev: string | null;
  board_rev: string | null;
  deleted_at: string | null;
}

export interface DependencyRecord {
  id?: number;
  task_id: number;
  depends_on_task_id: number;
  kind: string;
}

export interface AgentSessionRecord {
  id: number;
  task_id: number | null;
  session_key: string;
  parent_session_key: string | null;
  agent_name: string;
  model_tier: string | null;
  model_id: string | null;
  status: string;
  attempt: number | null;
  tokens_in: number | null;
  tokens_out: number | null;
  cost_usd: string | null;
  pid: number | null;
  host_id: string | null;
  started_at: string | null;
  heartbeat_at: string | null;
  ended_at: string | null;
  summary: string | null;
}

export interface EscalationRecord {
  id: number;
  task_id: number | null;
  session_id: number | null;
  severity: string;
  reason: string;
  from_tier: string | null;
  to_tier: string | null;
  state: EscalationState;
  decision: EscalationDecision | null;
  resolved_at: string | null;
  resolution_note: string | null;
}

export interface ProjectBoardSnapshot {
  project: ProjectRecord | null;
  milestones: MilestoneRecord[];
  tasks: TaskRecord[];
  dependencies: DependencyRecord[];
  sessions: AgentSessionRecord[];
  escalations: EscalationRecord[];
}

export interface EscalationResolutionInput {
  escalationId: number;
  state: EscalationState;
  decision: EscalationDecision;
  resolution_note?: string;
}

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readFkId(row: Record<string, unknown>, idKey: string, relKey: string): number | null {
  const direct = row[idKey];
  if (typeof direct === 'number') return direct;
  const rel = row[relKey];
  if (typeof rel === 'number') return rel;
  if (isObjectRecord(rel) && typeof rel.id === 'number') return rel.id;
  return null;
}

function normalizeTask(row: Record<string, unknown>): TaskRecord {
  return {
    id: typeof row.id === 'number' ? row.id : 0,
    number: typeof row.number === 'number' ? row.number : null,
    code: typeof row.code === 'string' ? row.code : null,
    display_code: typeof row.display_code === 'string' ? row.display_code : null,
    external_ref: typeof row.external_ref === 'string' ? row.external_ref : null,
    title: typeof row.title === 'string' ? row.title : 'Untitled task',
    work_status: typeof row.work_status === 'string' ? row.work_status : 'todo',
    delivery_stage:
      typeof row.delivery_stage === 'string' ? (row.delivery_stage as DeliveryStage) : 'local',
    priority: typeof row.priority === 'string' ? row.priority : 'none',
    model_tier: typeof row.model_tier === 'string' ? row.model_tier : null,
    risk_tier: typeof row.risk_tier === 'string' ? row.risk_tier : null,
    attempts: typeof row.attempts === 'number' ? row.attempts : 0,
    milestone_id: readFkId(row, 'milestone_id', 'milestone'),
    position: typeof row.position === 'number' ? row.position : null,
    scope_json:
      typeof row.scope_json === 'string' || isObjectRecord(row.scope_json) ? row.scope_json : null,
    acceptance_criteria_json:
      typeof row.acceptance_criteria_json === 'string' ||
      Array.isArray(row.acceptance_criteria_json)
        ? (row.acceptance_criteria_json as string | string[])
        : null,
    evidence_ref: typeof row.evidence_ref === 'string' ? row.evidence_ref : null,
    proof_sha256: typeof row.proof_sha256 === 'string' ? row.proof_sha256 : null,
    commit_sha: typeof row.commit_sha === 'string' ? row.commit_sha : null,
    sync_origin: typeof row.sync_origin === 'string' ? row.sync_origin : null,
    spec_rev: typeof row.spec_rev === 'string' ? row.spec_rev : null,
    runtime_rev: typeof row.runtime_rev === 'string' ? row.runtime_rev : null,
    board_rev: typeof row.board_rev === 'string' ? row.board_rev : null,
    deleted_at: typeof row.deleted_at === 'string' ? row.deleted_at : null,
  };
}

function normalizeBoardSnapshot(raw: unknown): ProjectBoardSnapshot {
  const envelope = isObjectRecord(raw) && isObjectRecord(raw.data) ? raw.data : raw;
  if (!isObjectRecord(envelope)) {
    return {
      project: null,
      milestones: [],
      tasks: [],
      dependencies: [],
      sessions: [],
      escalations: [],
    };
  }

  const milestonesRaw = Array.isArray(envelope.milestones) ? envelope.milestones : [];
  const tasksRaw = Array.isArray(envelope.tasks) ? envelope.tasks : [];
  const depsRaw = Array.isArray(envelope.dependencies) ? envelope.dependencies : [];
  const sessionsRaw = Array.isArray(envelope.sessions) ? envelope.sessions : [];
  const escalationsRaw = Array.isArray(envelope.escalations) ? envelope.escalations : [];

  return {
    project: isObjectRecord(envelope.project)
      ? (envelope.project as unknown as ProjectRecord)
      : null,
    milestones: milestonesRaw.filter(isObjectRecord) as unknown as MilestoneRecord[],
    tasks: tasksRaw.filter(isObjectRecord).map(normalizeTask),
    dependencies: depsRaw.filter(isObjectRecord).map((row) => ({
      id: typeof row.id === 'number' ? row.id : undefined,
      task_id: readFkId(row, 'task_id', 'task') ?? 0,
      depends_on_task_id: readFkId(row, 'depends_on_task_id', 'depends_on_task') ?? 0,
      kind: typeof row.kind === 'string' ? row.kind : 'hard',
    })),
    sessions: sessionsRaw.filter(isObjectRecord).map((row) => ({
      ...(row as unknown as AgentSessionRecord),
      task_id: readFkId(row, 'task_id', 'task'),
    })),
    escalations: escalationsRaw.filter(isObjectRecord).map((row) => ({
      ...(row as unknown as EscalationRecord),
      task_id: readFkId(row, 'task_id', 'task'),
      session_id: readFkId(row, 'session_id', 'session'),
    })),
  };
}

interface ParsedScope {
  owner_files: string[];
  verify_commands: string[];
}

function parseScope(scope: string | Record<string, unknown> | null): ParsedScope {
  let obj: Record<string, unknown> | null = null;
  if (typeof scope === 'string') {
    try {
      const parsed: unknown = JSON.parse(scope);
      if (isObjectRecord(parsed)) obj = parsed;
    } catch {
      return { owner_files: [], verify_commands: [] };
    }
  } else if (isObjectRecord(scope)) {
    obj = scope;
  }
  if (!obj) return { owner_files: [], verify_commands: [] };
  const ownerFiles = Array.isArray(obj.owner_files)
    ? obj.owner_files.filter((item): item is string => typeof item === 'string')
    : [];
  const verifyCommands = Array.isArray(obj.verify_commands)
    ? obj.verify_commands.filter((item): item is string => typeof item === 'string')
    : [];
  return { owner_files: ownerFiles, verify_commands: verifyCommands };
}

function parseCriteria(raw: string | string[] | null): string[] {
  if (Array.isArray(raw)) return raw.filter((item): item is string => typeof item === 'string');
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string');
      }
    } catch {
      return raw ? [raw] : [];
    }
  }
  return [];
}

export function ProjectsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('portfolio');
  const [chosenCode, setChosenCode] = useState<string>('');
  const [inspectedTask, setInspectedTask] = useState<TaskRecord | null>(null);

  const projectsQuery = useQuery({
    queryKey: scopedQueryKey(['projects', 'list']),
    queryFn: async () =>
      client.model<ProjectRecord>('project.project').searchRead({
        limit: 100,
        order: 'name asc',
      }),
    enabled: Boolean(user),
  });

  const projects = useMemo(() => projectsQuery.data?.records ?? [], [projectsQuery.data?.records]);

  const selectedCode = useMemo(() => {
    if (chosenCode) return chosenCode;
    const moonwitness = projects.find(
      (project) => project.code === 'project_moonwitness' || project.name === 'project_moonwitness'
    );
    if (moonwitness) return moonwitness.code || moonwitness.name;
    const first = projects[0];
    return first ? first.code || first.name : 'project_moonwitness';
  }, [chosenCode, projects]);

  const boardQuery = useQuery({
    queryKey: scopedQueryKey(['projects', 'board', selectedCode]),
    queryFn: async (): Promise<ProjectBoardSnapshot | null> => {
      try {
        const raw = await client.request<unknown>(
          `/api/projects/${encodeURIComponent(selectedCode)}/board`
        );
        return normalizeBoardSnapshot(raw);
      } catch (err) {
        if (err instanceof NotFoundError) return null;
        throw err;
      }
    },
    enabled: Boolean(user) && Boolean(selectedCode),
  });

  const resolveEscalationMutation = useMutation({
    mutationFn: async (input: EscalationResolutionInput) =>
      client.request<{ success: boolean }>(
        `/api/projects/escalations/${encodeURIComponent(String(input.escalationId))}/resolve`,
        {
          method: 'POST',
          body: {
            state: input.state,
            decision: input.decision,
            ...(input.resolution_note ? { resolution_note: input.resolution_note } : {}),
          },
        }
      ),
    onSuccess: (_data, variables) => {
      toast.success(`Escalation #${variables.escalationId} marked ${variables.state}`);
      void queryClient.invalidateQueries({
        queryKey: scopedQueryKey(['projects', 'board', selectedCode]),
      });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const snapshot = boardQuery.data ?? {
    project: projects.find((p) => (p.code || p.name) === selectedCode) ?? null,
    milestones: [],
    tasks: [],
    dependencies: [],
    sessions: [],
    escalations: [],
  };

  const activeTasks = snapshot.tasks.filter((task) => !task.deleted_at);
  const doneCount = activeTasks.filter(
    (task) => task.work_status === 'done' || task.work_status === 'skipped'
  ).length;
  const blockedCount = activeTasks.filter((task) => task.work_status === 'blocked').length;
  const openEscalationsCount = snapshot.escalations.filter(
    (esc) => esc.state === 'open' || esc.state === 'acknowledged'
  ).length;
  const activeSessionsCount = snapshot.sessions.filter(
    (session) => session.status === 'running' || session.status === 'waiting'
  ).length;

  const inspectedScope = inspectedTask ? parseScope(inspectedTask.scope_json) : null;
  const inspectedCriteria = inspectedTask
    ? parseCriteria(inspectedTask.acceptance_criteria_json)
    : [];

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Projects' }]} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <WorkflowIcon className="size-6 text-ink" />
            <h1 className="font-display text-2xl uppercase tracking-wide text-ink">
              Projects &amp; WorkGraph
            </h1>
            {snapshot.project && (
              <Badge variant="cyan">
                {SOURCE_KIND_LABELS[snapshot.project.source_kind ?? 'manual'] ??
                  snapshot.project.source_kind ??
                  'manual'}
              </Badge>
            )}
            {snapshot.project?.target_branch && (
              <Badge variant="default">branch: {snapshot.project.target_branch}</Badge>
            )}
          </div>
          <p className="font-mono text-xs text-ink-faint">
            Portfolio milestones, read-only WorkStatus board, topological DAG, and live agent
            telemetry
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="min-w-56">
            <SelectField
              size="sm"
              aria-label="Select project"
              value={selectedCode}
              onChange={(event) => setChosenCode(event.target.value)}
            >
              {projects.length === 0 ? (
                <option value="project_moonwitness">project_moonwitness (default)</option>
              ) : (
                projects.map((project) => {
                  const code = project.code || project.name;
                  return (
                    <option key={project.id} value={code}>
                      {project.name} (
                      {SOURCE_KIND_LABELS[project.source_kind ?? 'manual'] ??
                        project.source_kind ??
                        'manual'}
                      )
                    </option>
                  );
                })
              )}
            </SelectField>
          </div>
          <Button
            size="sm"
            variant="outline"
            disabled={boardQuery.isFetching}
            onClick={() => {
              void projectsQuery.refetch();
              void boardQuery.refetch();
            }}
          >
            <RefreshIcon className="mr-1.5 size-3.5" />
            Refresh
          </Button>
        </div>
      </div>

      {(projectsQuery.error || boardQuery.error) && (
        <div
          role="alert"
          className="flex items-start gap-2 border-2 border-destructive bg-destructive/10 p-4 text-sm text-destructive"
        >
          <ErrorIcon className="mt-0.5 size-4 shrink-0" />
          <span>
            {((projectsQuery.error || boardQuery.error) as Error).message ||
              'Unable to load project board data.'}
          </span>
        </div>
      )}

      {boardQuery.isSuccess && boardQuery.data === null && (
        <div className="border-2 border-ink bg-paper-raised p-4 font-mono text-xs text-ink-soft shadow-ink-sm">
          Project <span className="font-bold text-ink">{selectedCode}</span> has not synced a
          WorkGraph bundle to ORM yet. Seed <code className="text-ink">project_moonwitness</code> or
          run <code className="text-ink">taskos sync --target orm --apply</code>.
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile
          label="Tasks"
          value={activeTasks.length}
          detail={`${snapshot.milestones.length} milestone(s)`}
          accent="cyan"
        />
        <MetricTile
          label="Completed"
          value={
            activeTasks.length > 0 ? `${Math.round((doneCount / activeTasks.length) * 100)}%` : '0%'
          }
          detail={`${doneCount} of ${activeTasks.length} done`}
          accent="green"
        />
        <MetricTile
          label="Blockers & HITL"
          value={openEscalationsCount}
          detail={`${blockedCount} blocked task(s)`}
          accent="magenta"
        />
        <MetricTile
          label="Active Agents"
          value={activeSessionsCount}
          detail={`${snapshot.sessions.length} total session(s)`}
          accent="yellow"
        />
      </div>

      {boardQuery.isLoading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Loading project board">
          <Skeleton className="h-10 w-96 bg-ink/10" />
          <Skeleton className="h-64 w-full bg-ink/10" />
        </div>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="portfolio">Portfolio &amp; Milestones</TabsTrigger>
            <TabsTrigger value="board">Status Board ({activeTasks.length})</TabsTrigger>
            <TabsTrigger value="dag">Dependency DAG</TabsTrigger>
            <TabsTrigger value="telemetry">
              Telemetry &amp; Inbox ({openEscalationsCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="mt-4">
            <PortfolioTab
              projects={projects}
              selectedCode={selectedCode}
              onSelectProject={setChosenCode}
              milestones={snapshot.milestones}
              tasks={snapshot.tasks}
              onInspectTask={setInspectedTask}
            />
          </TabsContent>

          <TabsContent value="board" className="mt-4">
            <KanbanTab
              tasks={snapshot.tasks}
              milestones={snapshot.milestones}
              escalations={snapshot.escalations}
              onInspectTask={setInspectedTask}
              onResolveEscalation={async (input) => {
                await resolveEscalationMutation.mutateAsync(input);
              }}
              isResolving={resolveEscalationMutation.isPending}
            />
          </TabsContent>

          <TabsContent value="dag" className="mt-4">
            <DagTab
              tasks={snapshot.tasks}
              dependencies={snapshot.dependencies}
              milestones={snapshot.milestones}
              onInspectTask={setInspectedTask}
            />
          </TabsContent>

          <TabsContent value="telemetry" className="mt-4">
            <TelemetryInspector
              sessions={snapshot.sessions}
              escalations={snapshot.escalations}
              tasks={snapshot.tasks}
              onInspectTask={setInspectedTask}
              onResolveEscalation={async (input) => {
                await resolveEscalationMutation.mutateAsync(input);
              }}
              isResolving={resolveEscalationMutation.isPending}
            />
          </TabsContent>
        </Tabs>
      )}

      <Sheet open={inspectedTask !== null} onOpenChange={(open) => !open && setInspectedTask(null)}>
        <SheetContent
          side="right"
          className="w-[min(32rem,92vw)] overflow-y-auto bg-paper text-ink"
        >
          {inspectedTask && (
            <div className="space-y-4">
              <SheetHeader>
                <SheetTitle className="font-display text-lg uppercase">
                  {inspectedTask.display_code || inspectedTask.code || `#${inspectedTask.id}`} ·{' '}
                  {inspectedTask.title}
                </SheetTitle>
                <SheetDescription className="font-mono text-xs text-ink-faint">
                  Work-Contract &amp; Split-Authority Provenance Inspector
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-wrap gap-1.5">
                <Badge variant="cyan">{inspectedTask.work_status ?? 'todo'}</Badge>
                <Badge
                  variant={
                    DELIVERY_STAGE_VARIANTS[inspectedTask.delivery_stage ?? 'local'] ?? 'default'
                  }
                >
                  {inspectedTask.delivery_stage ?? 'local'}
                </Badge>
                <Badge variant="default">
                  {PRIORITY_CODE_MAP[inspectedTask.priority ?? 'none'] ?? 'p3'}
                </Badge>
                {inspectedTask.model_tier && (
                  <Badge variant="primary">{inspectedTask.model_tier}</Badge>
                )}
                {inspectedTask.risk_tier && (
                  <Badge variant="warning">{inspectedTask.risk_tier}</Badge>
                )}
                <Badge variant="default">attempts: {inspectedTask.attempts ?? 0}</Badge>
              </div>

              <dl className="space-y-2 border-2 border-ink bg-paper-raised p-3 font-mono text-xs">
                <div>
                  <dt className="text-ink-faint">work_urn</dt>
                  <dd className="break-all text-ink">{inspectedTask.external_ref ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-ink-faint">evidence_ref</dt>
                  <dd className="break-all text-ink">{inspectedTask.evidence_ref ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-ink-faint">commit_sha</dt>
                  <dd className="break-all text-ink">{inspectedTask.commit_sha ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-ink-faint">proof_sha256</dt>
                  <dd className="break-all text-ink">{inspectedTask.proof_sha256 ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-ink-faint">
                    revs (origin: {inspectedTask.sync_origin ?? '—'})
                  </dt>
                  <dd className="break-all text-[11px] text-ink-soft">
                    spec={inspectedTask.spec_rev ?? '—'} · runtime=
                    {inspectedTask.runtime_rev ?? '—'} · board={inspectedTask.board_rev ?? '—'}
                  </dd>
                </div>
              </dl>

              <div className="space-y-1.5">
                <h3 className="font-mono text-xs font-bold uppercase text-ink">owner_files</h3>
                {inspectedScope && inspectedScope.owner_files.length > 0 ? (
                  <ul className="space-y-1 border-2 border-ink bg-paper-raised p-2 font-mono text-xs">
                    {inspectedScope.owner_files.map((file) => (
                      <li key={file} className="break-all">
                        {file}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-mono text-xs text-ink-faint">No owner_files declared.</p>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="font-mono text-xs font-bold uppercase text-ink">verify_commands</h3>
                {inspectedScope && inspectedScope.verify_commands.length > 0 ? (
                  <ul className="space-y-1 border-2 border-ink bg-paper-raised p-2 font-mono text-xs">
                    {inspectedScope.verify_commands.map((cmd) => (
                      <li key={cmd} className="break-all">
                        {cmd}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-mono text-xs text-ink-faint">No verify_commands declared.</p>
                )}
              </div>

              {inspectedCriteria.length > 0 && (
                <div className="space-y-1.5">
                  <h3 className="font-mono text-xs font-bold uppercase text-ink">
                    acceptance_criteria
                  </h3>
                  <ul className="list-inside list-disc space-y-1 border-2 border-ink bg-paper-raised p-2 text-xs">
                    {inspectedCriteria.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
