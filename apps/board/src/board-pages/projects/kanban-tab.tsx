'use client';

import { useMemo, useState } from 'react';
import { Badge } from '@moonwitness/ui/components/badge';
import { Button } from '@moonwitness/ui/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@moonwitness/ui/components/card';
import { Input } from '@moonwitness/ui/components/input';
import { SelectField } from '@moonwitness/ui/components/select-field';
import { WarningIcon } from '@moonwitness/ui/icons';
import { DELIVERY_STAGE_VARIANTS } from './portfolio-tab';
import type {
  EscalationDecision,
  EscalationRecord,
  EscalationResolutionInput,
  EscalationState,
  MilestoneRecord,
  TaskRecord,
} from './projects-page';

interface KanbanTabProps {
  tasks: TaskRecord[];
  milestones: MilestoneRecord[];
  escalations: EscalationRecord[];
  onInspectTask: (task: TaskRecord) => void;
  onResolveEscalation: (input: EscalationResolutionInput) => Promise<void>;
  isResolving: boolean;
}

const BOARD_COLUMNS = [
  { status: 'backlog', label: 'Backlog' },
  { status: 'todo', label: 'Todo' },
  { status: 'in_progress', label: 'In Progress' },
  { status: 'review', label: 'Review' },
  { status: 'blocked', label: 'Blocked' },
  { status: 'done', label: 'Done' },
] as const;

export const PRIORITY_CODE_MAP: Record<string, string> = {
  p0: 'p0',
  critical: 'p0',
  p1: 'p1',
  high: 'p1',
  p2: 'p2',
  medium: 'p2',
  p3: 'p3',
  low: 'p3',
  none: 'p3',
};

function priorityBadgeVariant(code: string): 'destructive' | 'warning' | 'cyan' | 'default' {
  if (code === 'p0') return 'destructive';
  if (code === 'p1') return 'warning';
  if (code === 'p2') return 'cyan';
  return 'default';
}

function riskBadgeVariant(risk: string | null | undefined): 'destructive' | 'warning' | 'default' {
  if (risk === 'R4' || risk === 'R3') return 'destructive';
  if (risk === 'R2') return 'warning';
  return 'default';
}

export function KanbanTab({
  tasks,
  milestones,
  escalations,
  onInspectTask,
  onResolveEscalation,
  isResolving,
}: KanbanTabProps) {
  const [search, setSearch] = useState('');
  const [milestoneFilter, setMilestoneFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [activeEscalationId, setActiveEscalationId] = useState<number | null>(null);
  const [inlineDecision, setInlineDecision] = useState<EscalationDecision>('retry');
  const [inlineState, setInlineState] = useState<EscalationState>('resolved');
  const [inlineNote, setInlineNote] = useState('');

  const activeTasks = useMemo(() => tasks.filter((task) => !task.deleted_at), [tasks]);

  const openEscalationsByTask = useMemo(() => {
    const byTask = new Map<number, EscalationRecord[]>();
    for (const esc of escalations) {
      if (esc.state === 'resolved' || esc.state === 'dismissed') continue;
      if (typeof esc.task_id !== 'number') continue;
      const list = byTask.get(esc.task_id) ?? [];
      list.push(esc);
      byTask.set(esc.task_id, list);
    }
    return byTask;
  }, [escalations]);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return activeTasks.filter((task) => {
      if (milestoneFilter !== 'all' && String(task.milestone_id ?? '') !== milestoneFilter) {
        return false;
      }
      const prio = PRIORITY_CODE_MAP[task.priority ?? 'none'] ?? 'p3';
      if (priorityFilter !== 'all' && prio !== priorityFilter) {
        return false;
      }
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        (task.code ?? '').toLowerCase().includes(query) ||
        (task.display_code ?? '').toLowerCase().includes(query)
      );
    });
  }, [activeTasks, milestoneFilter, priorityFilter, search]);

  const tasksByColumn = useMemo(() => {
    const map = new Map<string, TaskRecord[]>();
    for (const col of BOARD_COLUMNS) {
      map.set(col.status, []);
    }
    for (const task of filteredTasks) {
      const status = task.work_status ?? 'todo';
      const normalized =
        status === 'skipped' || status === 'cancelled' ? 'done' : map.has(status) ? status : 'todo';
      map.get(normalized)?.push(task);
    }
    return map;
  }, [filteredTasks]);

  async function submitInlineResolution(escalationId: number): Promise<void> {
    await onResolveEscalation({
      escalationId,
      state: inlineState,
      decision: inlineDecision,
      resolution_note: inlineNote.trim() || undefined,
    });
    setActiveEscalationId(null);
    setInlineNote('');
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
            <span>Status Board (Read-Only · Split-Authority Invariant I1)</span>
            <Badge variant="cyan">Brain/Git own work_status · Board owns HITL Escalations</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            <Input
              aria-label="Filter tasks by code or title"
              placeholder="Search task code or title…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <SelectField
              aria-label="Filter tasks by milestone"
              value={milestoneFilter}
              onChange={(event) => setMilestoneFilter(event.target.value)}
            >
              <option value="all">All milestones</option>
              {milestones
                .filter((milestone) => !milestone.deleted_at)
                .map((milestone) => (
                  <option key={milestone.id} value={String(milestone.id)}>
                    {milestone.code ? `${milestone.code} · ${milestone.title}` : milestone.title}
                  </option>
                ))}
            </SelectField>
            <SelectField
              aria-label="Filter tasks by priority"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
            >
              <option value="all">All priorities (p0–p3)</option>
              <option value="p0">p0 (critical)</option>
              <option value="p1">p1 (high)</option>
              <option value="p2">p2 (medium)</option>
              <option value="p3">p3 (low/none)</option>
            </SelectField>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 overflow-x-auto pb-2 md:grid-cols-2 xl:grid-cols-6">
        {BOARD_COLUMNS.map((column) => {
          const columnTasks = tasksByColumn.get(column.status) ?? [];
          return (
            <section
              key={column.status}
              aria-label={`${column.label} column`}
              className="flex min-w-60 flex-col border-2 border-ink bg-paper-raised shadow-ink-sm"
            >
              <header className="flex items-center justify-between border-b-2 border-ink bg-paper px-3 py-2">
                <span className="font-display text-sm uppercase tracking-wide text-ink">
                  {column.label}
                </span>
                <Badge variant={column.status === 'blocked' ? 'destructive' : 'default'} size="sm">
                  {columnTasks.length}
                </Badge>
              </header>

              <div className="flex-1 space-y-2.5 p-2.5">
                {columnTasks.length === 0 ? (
                  <p className="py-4 text-center font-mono text-xs text-ink-faint">Empty</p>
                ) : (
                  columnTasks.map((task) => {
                    const prio = PRIORITY_CODE_MAP[task.priority ?? 'none'] ?? 'p3';
                    const openEscs = openEscalationsByTask.get(task.id) ?? [];
                    const primaryEsc = openEscs[0] ?? null;
                    const taskCode = task.display_code || task.code || `#${task.number ?? task.id}`;

                    return (
                      <article
                        key={task.id}
                        className="space-y-2 border-2 border-ink bg-paper p-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="font-mono font-bold text-ink">{taskCode}</span>
                          <div className="flex flex-wrap gap-1">
                            <Badge variant={priorityBadgeVariant(prio)} size="sm">
                              {prio}
                            </Badge>
                            {task.risk_tier && (
                              <Badge variant={riskBadgeVariant(task.risk_tier)} size="sm">
                                {task.risk_tier}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <p className="font-medium leading-snug text-ink">{task.title}</p>

                        <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
                          {task.model_tier && (
                            <Badge variant="cyan" size="sm">
                              {task.model_tier}
                            </Badge>
                          )}
                          <Badge variant="default" size="sm">
                            att: {task.attempts ?? 0}
                          </Badge>
                          {task.delivery_stage && (
                            <Badge
                              variant={DELIVERY_STAGE_VARIANTS[task.delivery_stage] ?? 'default'}
                              size="sm"
                            >
                              {task.delivery_stage}
                            </Badge>
                          )}
                        </div>

                        {primaryEsc && (
                          <div className="space-y-1.5 border border-destructive/60 bg-destructive/10 p-2">
                            <div className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-destructive">
                              <WarningIcon className="size-3 shrink-0" />
                              <span>
                                {primaryEsc.severity} · {primaryEsc.state}
                              </span>
                            </div>
                            <p className="line-clamp-2 text-[11px] text-ink-soft">
                              {primaryEsc.reason}
                            </p>

                            {activeEscalationId === primaryEsc.id ? (
                              <div className="space-y-1.5 pt-1">
                                <SelectField
                                  size="sm"
                                  aria-label={`Resolution state for ${taskCode}`}
                                  value={inlineState}
                                  onChange={(event) =>
                                    setInlineState(event.target.value as EscalationState)
                                  }
                                >
                                  <option value="resolved">resolved</option>
                                  <option value="acknowledged">acknowledged</option>
                                  <option value="dismissed">dismissed</option>
                                </SelectField>
                                <SelectField
                                  size="sm"
                                  aria-label={`HITL decision for ${taskCode}`}
                                  value={inlineDecision}
                                  onChange={(event) =>
                                    setInlineDecision(event.target.value as EscalationDecision)
                                  }
                                >
                                  <option value="retry">retry</option>
                                  <option value="escalate">escalate</option>
                                  <option value="block">block</option>
                                  <option value="reassign">reassign</option>
                                  <option value="dismiss">dismiss</option>
                                </SelectField>
                                <Input
                                  size="sm"
                                  aria-label={`Resolution note for ${taskCode}`}
                                  placeholder="Operator note…"
                                  value={inlineNote}
                                  onChange={(event) => setInlineNote(event.target.value)}
                                />
                                <div className="flex gap-1">
                                  <Button
                                    size="xs"
                                    disabled={isResolving}
                                    onClick={() => void submitInlineResolution(primaryEsc.id)}
                                  >
                                    Save HITL
                                  </Button>
                                  <Button
                                    size="xs"
                                    variant="outline"
                                    onClick={() => setActiveEscalationId(null)}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-wrap gap-1 pt-1">
                                <Button
                                  size="xs"
                                  variant="destructive"
                                  disabled={isResolving}
                                  onClick={() => setActiveEscalationId(primaryEsc.id)}
                                >
                                  Resolve HITL
                                </Button>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-1 pt-0.5">
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => onInspectTask(task)}
                            aria-label={`Inspect work contract for ${taskCode}`}
                          >
                            Work Contract
                          </Button>
                          {openEscs.length > 1 && (
                            <span className="font-mono text-[10px] text-destructive">
                              +{openEscs.length - 1} HITL
                            </span>
                          )}
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
