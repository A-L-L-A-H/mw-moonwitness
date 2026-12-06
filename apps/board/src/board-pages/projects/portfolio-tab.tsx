'use client';

import { Badge } from '@moonwitness/ui/components/badge';
import { Button } from '@moonwitness/ui/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@moonwitness/ui/components/card';
import { Progress } from '@moonwitness/ui/components/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@moonwitness/ui/components/table';
import { QuestScrollIcon } from '@moonwitness/ui/icons';
import type { DeliveryStage, MilestoneRecord, ProjectRecord, TaskRecord } from './projects-page';

interface PortfolioTabProps {
  projects: ProjectRecord[];
  selectedCode: string;
  onSelectProject: (code: string) => void;
  milestones: MilestoneRecord[];
  tasks: TaskRecord[];
  onInspectTask: (task: TaskRecord) => void;
}

interface MilestoneCounts {
  total: number;
  done: number;
  inProgress: number;
  blocked: number;
  open: number;
  byStage: Record<DeliveryStage, number>;
}

function emptyStageCounts(): Record<DeliveryStage, number> {
  return {
    local: 0,
    verified_dev: 0,
    in_main: 0,
    released: 0,
    na: 0,
  };
}

function computeMilestoneCounts(tasks: TaskRecord[]): MilestoneCounts {
  const byStage = emptyStageCounts();
  let done = 0;
  let inProgress = 0;
  let blocked = 0;
  let open = 0;

  for (const task of tasks) {
    const status = task.work_status ?? 'todo';
    if (status === 'done' || status === 'skipped' || status === 'cancelled') {
      done += 1;
    } else if (status === 'in_progress' || status === 'review') {
      inProgress += 1;
    } else if (status === 'blocked') {
      blocked += 1;
    } else {
      open += 1;
    }

    const stage = task.delivery_stage ?? 'local';
    if (stage in byStage) {
      byStage[stage] += 1;
    }
  }

  return {
    total: tasks.length,
    done,
    inProgress,
    blocked,
    open,
    byStage,
  };
}

export const DELIVERY_STAGE_VARIANTS: Record<string, 'default' | 'cyan' | 'warning' | 'success'> = {
  released: 'success',
  in_main: 'cyan',
  verified_dev: 'warning',
  local: 'default',
  na: 'default',
};

export const SOURCE_KIND_LABELS: Record<string, string> = {
  roadmap: 'roadmap',
  plan_taskos: '.plan/*',
  github: 'github',
  manual: 'manual',
};

export function PortfolioTab({
  projects,
  selectedCode,
  onSelectProject,
  milestones,
  tasks,
  onInspectTask,
}: PortfolioTabProps) {
  const activeTasks = tasks.filter((task) => !task.deleted_at);
  const activeMilestones = milestones.filter((milestone) => !milestone.deleted_at);

  const tasksByMilestone = new Map<number, TaskRecord[]>();
  const unassignedTasks: TaskRecord[] = [];
  for (const task of activeTasks) {
    if (typeof task.milestone_id === 'number') {
      const bucket = tasksByMilestone.get(task.milestone_id) ?? [];
      bucket.push(task);
      tasksByMilestone.set(task.milestone_id, bucket);
    } else {
      unassignedTasks.push(task);
    }
  }

  const overallCounts = computeMilestoneCounts(activeTasks);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-2">
            <span>Project Portfolio ({projects.length})</span>
            <span className="font-mono text-xs font-normal text-ink-faint">
              Select a synced WorkGraph project to inspect milestones &amp; runtime
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {projects.length === 0 ? (
            <p className="text-sm text-ink-soft">
              No <code className="font-mono">project.project</code> records found yet. Seed{' '}
              <code className="font-mono">project_moonwitness</code> or run{' '}
              <code className="font-mono">taskos sync --target orm --apply</code> to register a
              project.
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => {
                const projectCode = project.code || project.name;
                const isSelected = projectCode === selectedCode;
                return (
                  <div
                    key={project.id}
                    className={`flex flex-col justify-between gap-3 border-2 border-ink p-4 transition-colors ${
                      isSelected ? 'bg-lime/20 shadow-ink' : 'bg-paper-raised'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-base uppercase tracking-wide text-ink">
                          {project.name}
                        </span>
                        <Badge variant={isSelected ? 'success' : 'cyan'}>
                          {SOURCE_KIND_LABELS[project.source_kind ?? 'manual'] ??
                            project.source_kind ??
                            'manual'}
                        </Badge>
                      </div>
                      <div className="font-mono text-xs text-ink-faint">
                        code: <span className="text-ink">{projectCode}</span>
                        {project.target_branch ? ` · branch: ${project.target_branch}` : ''}
                      </div>
                      {project.description && (
                        <p className="line-clamp-2 text-xs text-ink-soft">{project.description}</p>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-dashed border-ink/20 pt-2">
                      <Badge
                        variant={
                          project.sync_status === 'synced'
                            ? 'success'
                            : project.sync_status === 'error'
                              ? 'destructive'
                              : 'warning'
                        }
                      >
                        sync: {project.sync_status ?? 'never'}
                      </Badge>
                      <Button
                        size="sm"
                        variant={isSelected ? 'default' : 'outline'}
                        aria-label={`Select project ${project.name}`}
                        onClick={() => onSelectProject(projectCode)}
                      >
                        {isSelected ? 'Selected' : 'Open Board'}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <QuestScrollIcon className="size-4" />
              Milestones &amp; Delivery Stages ({activeMilestones.length})
            </span>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-normal">
              {(['local', 'verified_dev', 'in_main', 'released', 'na'] as const).map((stage) => (
                <Badge key={stage} variant={DELIVERY_STAGE_VARIANTS[stage] ?? 'default'} size="sm">
                  {stage}: {overallCounts.byStage[stage]}
                </Badge>
              ))}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeMilestones.length === 0 && unassignedTasks.length === 0 ? (
            <p className="text-sm text-ink-soft">
              No milestones or tasks synced for <code className="font-mono">{selectedCode}</code>.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Milestone / Wave</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>WorkStatus Breakdown</TableHead>
                  <TableHead>Delivery Stages</TableHead>
                  <TableHead>Sample Tasks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeMilestones.map((milestone) => {
                  const bucket = tasksByMilestone.get(milestone.id) ?? [];
                  const counts = computeMilestoneCounts(bucket);
                  const pct = counts.total > 0 ? Math.round((counts.done / counts.total) * 100) : 0;
                  return (
                    <TableRow key={milestone.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {milestone.code && (
                              <Badge variant="primary" size="sm">
                                {milestone.code}
                              </Badge>
                            )}
                            <span className="font-semibold text-ink">{milestone.title}</span>
                          </div>
                          <div className="font-mono text-[11px] text-ink-faint">
                            state: {milestone.state ?? 'open'}
                            {milestone.due_on ? ` · due ${milestone.due_on}` : ''}
                            {milestone.spec_file ? ` · ${milestone.spec_file}` : ''}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="min-w-44">
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-xs">
                            <span>
                              {counts.done}/{counts.total} done
                            </span>
                            <span>{pct}%</span>
                          </div>
                          <Progress
                            value={pct}
                            max={100}
                            variant={counts.blocked > 0 ? 'warning' : 'success'}
                            size="sm"
                            aria-label={`${milestone.title} completion ${pct}%`}
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 font-mono text-[11px]">
                          <Badge variant="success" size="sm">
                            done {counts.done}
                          </Badge>
                          <Badge variant="cyan" size="sm">
                            in_progress {counts.inProgress}
                          </Badge>
                          <Badge variant={counts.blocked > 0 ? 'destructive' : 'default'} size="sm">
                            blocked {counts.blocked}
                          </Badge>
                          <Badge variant="default" size="sm">
                            open {counts.open}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {(['local', 'verified_dev', 'in_main', 'released', 'na'] as const)
                            .filter((stage) => counts.byStage[stage] > 0)
                            .map((stage) => (
                              <Badge
                                key={stage}
                                variant={DELIVERY_STAGE_VARIANTS[stage] ?? 'default'}
                                size="sm"
                              >
                                {stage}: {counts.byStage[stage]}
                              </Badge>
                            ))}
                          {counts.total === 0 && (
                            <span className="font-mono text-xs text-ink-faint">—</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {bucket.slice(0, 3).map((task) => (
                            <Button
                              key={task.id}
                              size="xs"
                              variant="outline"
                              onClick={() => onInspectTask(task)}
                              aria-label={`Inspect task ${task.display_code || task.code || task.title}`}
                            >
                              {task.display_code || task.code || `#${task.number ?? task.id}`}
                            </Button>
                          ))}
                          {bucket.length > 3 && (
                            <span className="self-center font-mono text-[11px] text-ink-faint">
                              +{bucket.length - 3} more
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {unassignedTasks.length > 0 && (
                  <TableRow>
                    <TableCell>
                      <div className="font-semibold text-ink">Unassigned Milestone</div>
                      <div className="font-mono text-[11px] text-ink-faint">
                        Tasks without a linked milestone
                      </div>
                    </TableCell>
                    <TableCell className="min-w-44">
                      {(() => {
                        const counts = computeMilestoneCounts(unassignedTasks);
                        const pct =
                          counts.total > 0 ? Math.round((counts.done / counts.total) * 100) : 0;
                        return (
                          <div className="space-y-1.5">
                            <div className="flex justify-between font-mono text-xs">
                              <span>
                                {counts.done}/{counts.total} done
                              </span>
                              <span>{pct}%</span>
                            </div>
                            <Progress
                              value={pct}
                              max={100}
                              variant="default"
                              size="sm"
                              aria-label={`Unassigned milestone completion ${pct}%`}
                            />
                          </div>
                        );
                      })()}
                    </TableCell>
                    <TableCell>
                      {(() => {
                        const counts = computeMilestoneCounts(unassignedTasks);
                        return (
                          <div className="flex flex-wrap gap-1 font-mono text-[11px]">
                            <Badge variant="success" size="sm">
                              done {counts.done}
                            </Badge>
                            <Badge variant="cyan" size="sm">
                              in_progress {counts.inProgress}
                            </Badge>
                            <Badge
                              variant={counts.blocked > 0 ? 'destructive' : 'default'}
                              size="sm"
                            >
                              blocked {counts.blocked}
                            </Badge>
                            <Badge variant="default" size="sm">
                              open {counts.open}
                            </Badge>
                          </div>
                        );
                      })()}
                    </TableCell>
                    <TableCell>
                      {(() => {
                        const counts = computeMilestoneCounts(unassignedTasks);
                        return (
                          <div className="flex flex-wrap gap-1">
                            {(['local', 'verified_dev', 'in_main', 'released', 'na'] as const)
                              .filter((stage) => counts.byStage[stage] > 0)
                              .map((stage) => (
                                <Badge
                                  key={stage}
                                  variant={DELIVERY_STAGE_VARIANTS[stage] ?? 'default'}
                                  size="sm"
                                >
                                  {stage}: {counts.byStage[stage]}
                                </Badge>
                              ))}
                          </div>
                        );
                      })()}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {unassignedTasks.slice(0, 3).map((task) => (
                          <Button
                            key={task.id}
                            size="xs"
                            variant="outline"
                            onClick={() => onInspectTask(task)}
                          >
                            {task.display_code || task.code || `#${task.number ?? task.id}`}
                          </Button>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
