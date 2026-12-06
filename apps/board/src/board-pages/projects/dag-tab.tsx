'use client';

import { useMemo, useState } from 'react';
import { Badge } from '@moonwitness/ui/components/badge';
import { Button } from '@moonwitness/ui/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@moonwitness/ui/components/card';
import { SelectField } from '@moonwitness/ui/components/select-field';
import type { DependencyRecord, MilestoneRecord, TaskRecord } from './projects-page';

interface DagTabProps {
  tasks: TaskRecord[];
  dependencies: DependencyRecord[];
  milestones: MilestoneRecord[];
  onInspectTask: (task: TaskRecord) => void;
}

interface DagLayoutNode {
  task: TaskRecord;
  layer: number;
  row: number;
  x: number;
  y: number;
  isReady: boolean;
  isCriticalBlocker: boolean;
  downstreamCount: number;
}

const NODE_WIDTH = 216;
const NODE_HEIGHT = 82;
const COL_GAP = 72;
const ROW_GAP = 22;
const PAD_X = 24;
const PAD_Y = 24;

function isFinishedStatus(status: string | null | undefined): boolean {
  return status === 'done' || status === 'skipped' || status === 'cancelled';
}

export function DagTab({ tasks, dependencies, milestones, onInspectTask }: DagTabProps) {
  const [milestoneFilter, setMilestoneFilter] = useState('all');
  const [focusMode, setFocusMode] = useState<'all' | 'frontier_blockers'>('all');
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);

  const activeTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (task.deleted_at) return false;
      if (milestoneFilter !== 'all' && String(task.milestone_id ?? '') !== milestoneFilter) {
        return false;
      }
      return true;
    });
  }, [tasks, milestoneFilter]);

  const dag = useMemo(() => {
    const taskById = new Map(activeTasks.map((task) => [task.id, task]));
    const upstreamMap = new Map<number, number[]>();
    const downstreamMap = new Map<number, number[]>();
    const edgeList: DependencyRecord[] = [];

    for (const dep of dependencies) {
      if (!taskById.has(dep.task_id) || !taskById.has(dep.depends_on_task_id)) continue;
      if (dep.task_id === dep.depends_on_task_id) continue;
      edgeList.push(dep);
      const up = upstreamMap.get(dep.task_id) ?? [];
      up.push(dep.depends_on_task_id);
      upstreamMap.set(dep.task_id, up);
      const down = downstreamMap.get(dep.depends_on_task_id) ?? [];
      down.push(dep.task_id);
      downstreamMap.set(dep.depends_on_task_id, down);
    }

    // Kahn topological layering with cycle fallback so cyclic graphs still render deterministically.
    const inDegree = new Map<number, number>();
    for (const task of activeTasks) {
      inDegree.set(task.id, (upstreamMap.get(task.id) ?? []).length);
    }

    const layerOf = new Map<number, number>();
    const queue: number[] = [];
    for (const task of activeTasks) {
      if ((inDegree.get(task.id) ?? 0) === 0) {
        queue.push(task.id);
        layerOf.set(task.id, 0);
      }
    }

    const visited = new Set<number>();
    while (queue.length > 0) {
      const current = queue.shift()!;
      visited.add(current);
      const currentLayer = layerOf.get(current) ?? 0;
      for (const nextId of downstreamMap.get(current) ?? []) {
        const prevLayer = layerOf.get(nextId) ?? 0;
        if (currentLayer + 1 > prevLayer) {
          layerOf.set(nextId, currentLayer + 1);
        }
        const rem = (inDegree.get(nextId) ?? 1) - 1;
        inDegree.set(nextId, rem);
        if (rem <= 0 && !visited.has(nextId)) {
          queue.push(nextId);
        }
      }
    }

    let hasCycle = false;
    for (const task of activeTasks) {
      if (!visited.has(task.id)) {
        hasCycle = true;
        layerOf.set(task.id, 0);
      }
    }

    const statusMeta = new Map<
      number,
      { isReady: boolean; isCriticalBlocker: boolean; downstreamCount: number }
    >();
    for (const task of activeTasks) {
      const upIds = upstreamMap.get(task.id) ?? [];
      const downIds = downstreamMap.get(task.id) ?? [];
      const incompleteDownstream = downIds.filter(
        (id) => !isFinishedStatus(taskById.get(id)?.work_status)
      );
      const allDepsDone = upIds.every((id) => isFinishedStatus(taskById.get(id)?.work_status));
      const status = task.work_status ?? 'todo';
      const isReady = (status === 'todo' || status === 'backlog') && allDepsDone;
      const isCriticalBlocker =
        status === 'blocked' || (!isFinishedStatus(status) && incompleteDownstream.length >= 2);
      statusMeta.set(task.id, {
        isReady,
        isCriticalBlocker,
        downstreamCount: incompleteDownstream.length,
      });
    }

    const visibleTasks =
      focusMode === 'frontier_blockers'
        ? activeTasks.filter((task) => {
            const meta = statusMeta.get(task.id);
            return Boolean(meta?.isReady || meta?.isCriticalBlocker);
          })
        : activeTasks;

    const visibleSet = new Set(visibleTasks.map((t) => t.id));
    const layers = new Map<number, TaskRecord[]>();
    for (const task of visibleTasks) {
      const layer = layerOf.get(task.id) ?? 0;
      const bucket = layers.get(layer) ?? [];
      bucket.push(task);
      layers.set(layer, bucket);
    }

    const sortedLayerKeys = [...layers.keys()].sort((a, b) => a - b);
    const nodes: DagLayoutNode[] = [];
    const nodeById = new Map<number, DagLayoutNode>();
    let maxRows = 1;

    sortedLayerKeys.forEach((layerKey, colIdx) => {
      const bucket = layers.get(layerKey) ?? [];
      bucket.sort((a, b) => (a.position ?? a.id) - (b.position ?? b.id));
      if (bucket.length > maxRows) maxRows = bucket.length;
      bucket.forEach((task, rowIdx) => {
        const meta = statusMeta.get(task.id) ?? {
          isReady: false,
          isCriticalBlocker: false,
          downstreamCount: 0,
        };
        const node: DagLayoutNode = {
          task,
          layer: colIdx,
          row: rowIdx,
          x: PAD_X + colIdx * (NODE_WIDTH + COL_GAP),
          y: PAD_Y + rowIdx * (NODE_HEIGHT + ROW_GAP),
          isReady: meta.isReady,
          isCriticalBlocker: meta.isCriticalBlocker,
          downstreamCount: meta.downstreamCount,
        };
        nodes.push(node);
        nodeById.set(task.id, node);
      });
    });

    const visibleEdges = edgeList.filter(
      (edge) => visibleSet.has(edge.task_id) && visibleSet.has(edge.depends_on_task_id)
    );

    const readyCount = activeTasks.filter((t) => statusMeta.get(t.id)?.isReady).length;
    const blockerCount = activeTasks.filter((t) => statusMeta.get(t.id)?.isCriticalBlocker).length;
    const width = Math.max(
      640,
      PAD_X * 2 + sortedLayerKeys.length * (NODE_WIDTH + COL_GAP) - COL_GAP
    );
    const height = Math.max(240, PAD_Y * 2 + maxRows * (NODE_HEIGHT + ROW_GAP) - ROW_GAP);

    return {
      nodes,
      nodeById,
      edges: visibleEdges,
      layerCount: sortedLayerKeys.length,
      width,
      height,
      readyCount,
      blockerCount,
      hasCycle,
      upstreamMap,
      downstreamMap,
    };
  }, [activeTasks, dependencies, focusMode]);

  const relatedSet = useMemo(() => {
    const related = new Set<number>();
    if (selectedTaskId === null) return related;
    related.add(selectedTaskId);
    for (const id of dag.upstreamMap.get(selectedTaskId) ?? []) related.add(id);
    for (const id of dag.downstreamMap.get(selectedTaskId) ?? []) related.add(id);
    return related;
  }, [dag, selectedTaskId]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
          <span>Topological Dependency DAG (Pure SVG · Zero External Graph Libs)</span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-normal">
            <Badge variant="success">Ready Frontier: {dag.readyCount}</Badge>
            <Badge variant={dag.blockerCount > 0 ? 'destructive' : 'default'}>
              Critical Blockers: {dag.blockerCount}
            </Badge>
            {dag.hasCycle && <Badge variant="warning">Cycle detected (fallback wave 0)</Badge>}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-64">
            <SelectField
              aria-label="Filter DAG by milestone"
              value={milestoneFilter}
              onChange={(event) => setMilestoneFilter(event.target.value)}
            >
              <option value="all">All milestones ({tasks.length})</option>
              {milestones
                .filter((milestone) => !milestone.deleted_at)
                .map((milestone) => (
                  <option key={milestone.id} value={String(milestone.id)}>
                    {milestone.code ? `${milestone.code} · ${milestone.title}` : milestone.title}
                  </option>
                ))}
            </SelectField>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={focusMode === 'all' ? 'default' : 'outline'}
              onClick={() => setFocusMode('all')}
            >
              Full Wave Graph
            </Button>
            <Button
              size="sm"
              variant={focusMode === 'frontier_blockers' ? 'default' : 'outline'}
              onClick={() => setFocusMode('frontier_blockers')}
            >
              Ready + Blockers Only
            </Button>
            {selectedTaskId !== null && (
              <Button size="sm" variant="ghost" onClick={() => setSelectedTaskId(null)}>
                Clear Highlight
              </Button>
            )}
          </div>
        </div>

        {dag.nodes.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-soft">
            No tasks match the current DAG filter.
          </p>
        ) : (
          <div
            className="relative overflow-auto border-2 border-ink bg-paper"
            style={{ maxHeight: '34rem' }}
          >
            <div className="relative" style={{ width: dag.width, height: dag.height }}>
              <svg
                width={dag.width}
                height={dag.height}
                viewBox={`0 0 ${dag.width} ${dag.height}`}
                aria-label="Task dependency graph edges"
                className="pointer-events-none absolute inset-0"
              >
                <defs>
                  <marker
                    id="mw-dag-arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
                  </marker>
                </defs>
                {dag.edges.map((edge) => {
                  const from = dag.nodeById.get(edge.depends_on_task_id);
                  const to = dag.nodeById.get(edge.task_id);
                  if (!from || !to) return null;

                  const x1 = from.x + NODE_WIDTH;
                  const y1 = from.y + NODE_HEIGHT / 2;
                  const x2 = to.x;
                  const y2 = to.y + NODE_HEIGHT / 2;
                  const dx = Math.max(28, Math.abs(x2 - x1) * 0.45);
                  const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
                  const isHighlighted =
                    selectedTaskId !== null &&
                    (edge.task_id === selectedTaskId || edge.depends_on_task_id === selectedTaskId);

                  return (
                    <path
                      key={`${edge.depends_on_task_id}-${edge.task_id}`}
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={isHighlighted ? 2.6 : 1.5}
                      strokeDasharray={edge.kind === 'soft' ? '4 4' : undefined}
                      markerEnd="url(#mw-dag-arrow)"
                      className={
                        isHighlighted
                          ? 'text-pink'
                          : from.isCriticalBlocker
                            ? 'text-destructive/80'
                            : 'text-ink/40'
                      }
                    />
                  );
                })}
              </svg>

              {dag.nodes.map((node) => {
                const { task } = node;
                const taskCode = task.display_code || task.code || `#${task.number ?? task.id}`;
                const isSelected = selectedTaskId === task.id;
                const dimmed = selectedTaskId !== null && !relatedSet.has(task.id);

                return (
                  <div
                    key={task.id}
                    style={{
                      left: node.x,
                      top: node.y,
                      width: NODE_WIDTH,
                      height: NODE_HEIGHT,
                    }}
                    className={`absolute flex flex-col justify-between border-2 p-2 text-xs transition-opacity ${
                      node.isCriticalBlocker
                        ? 'border-destructive bg-destructive/10 shadow-ink-sm'
                        : node.isReady
                          ? 'border-ink bg-lime/25 shadow-ink-sm'
                          : isSelected
                            ? 'border-pink bg-paper-raised shadow-ink'
                            : 'border-ink bg-paper-raised'
                    } ${dimmed ? 'opacity-35' : 'opacity-100'}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate font-mono text-[11px] font-bold text-ink">
                        {taskCode}
                      </span>
                      <div className="flex items-center gap-1">
                        {node.isReady && (
                          <Badge variant="success" size="sm">
                            READY
                          </Badge>
                        )}
                        {node.isCriticalBlocker && (
                          <Badge variant="destructive" size="sm">
                            BLOCKER
                          </Badge>
                        )}
                        {!node.isReady && !node.isCriticalBlocker && (
                          <Badge variant="default" size="sm">
                            {task.work_status ?? 'todo'}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="truncate font-medium text-ink" title={task.title}>
                      {task.title}
                    </div>

                    <div className="flex items-center justify-between gap-1">
                      <Button
                        size="xs"
                        variant={isSelected ? 'default' : 'ghost'}
                        onClick={() =>
                          setSelectedTaskId((prev) => (prev === task.id ? null : task.id))
                        }
                      >
                        {isSelected ? 'Focused' : `W${node.layer}`}
                      </Button>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => onInspectTask(task)}
                        aria-label={`Inspect contract for ${taskCode}`}
                      >
                        Contract
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
