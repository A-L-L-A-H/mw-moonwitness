'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Badge } from '@moonwitness/ui/components/badge';
import { Button } from '@moonwitness/ui/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@moonwitness/ui/components/card';
import { SelectField } from '@moonwitness/ui/components/select-field';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@moonwitness/ui/components/table';
import { Textarea } from '@moonwitness/ui/components/textarea';
import { ActivityIcon, ExternalLinkIcon, WarningIcon } from '@moonwitness/ui/icons';
import type {
  AgentSessionRecord,
  EscalationDecision,
  EscalationRecord,
  EscalationResolutionInput,
  EscalationState,
  TaskRecord,
} from './projects-page';

interface TelemetryInspectorProps {
  sessions: AgentSessionRecord[];
  escalations: EscalationRecord[];
  tasks: TaskRecord[];
  onInspectTask: (task: TaskRecord) => void;
  onResolveEscalation: (input: EscalationResolutionInput) => Promise<void>;
  isResolving: boolean;
}

function sessionStatusVariant(
  status: string
): 'success' | 'warning' | 'destructive' | 'cyan' | 'default' {
  if (status === 'running') return 'success';
  if (status === 'waiting' || status === 'queued') return 'cyan';
  if (status === 'stalled') return 'warning';
  if (status === 'errored' || status === 'failed') return 'destructive';
  return 'default';
}

function severityVariant(severity: string): 'destructive' | 'warning' | 'cyan' {
  if (severity === 'critical') return 'destructive';
  if (severity === 'warn') return 'warning';
  return 'cyan';
}

export function TelemetryInspector({
  sessions,
  escalations,
  tasks,
  onInspectTask,
  onResolveEscalation,
  isResolving,
}: TelemetryInspectorProps) {
  const [sessionFilter, setSessionFilter] = useState<'all' | 'active' | 'attention'>('all');
  const [escalationFilter, setEscalationFilter] = useState<'open' | 'all'>('open');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formState, setFormState] = useState<EscalationState>('resolved');
  const [formDecision, setFormDecision] = useState<EscalationDecision>('retry');
  const [formNote, setFormNote] = useState('');

  const taskById = useMemo(() => new Map(tasks.map((task) => [task.id, task])), [tasks]);

  const visibleSessions = useMemo(() => {
    return sessions.filter((session) => {
      if (sessionFilter === 'active') {
        return (
          session.status === 'running' ||
          session.status === 'waiting' ||
          session.status === 'queued'
        );
      }
      if (sessionFilter === 'attention') {
        return (
          session.status === 'stalled' ||
          session.status === 'errored' ||
          session.status === 'failed'
        );
      }
      return true;
    });
  }, [sessions, sessionFilter]);

  const visibleEscalations = useMemo(() => {
    if (escalationFilter === 'all') return escalations;
    return escalations.filter((esc) => esc.state === 'open' || esc.state === 'acknowledged');
  }, [escalations, escalationFilter]);

  async function handleSubmitResolution(escalationId: number): Promise<void> {
    await onResolveEscalation({
      escalationId,
      state: formState,
      decision: formDecision,
      resolution_note: formNote.trim() || undefined,
    });
    setEditingId(null);
    setFormNote('');
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
            <span>Observatory &amp; Infrastructure Deep-Links</span>
            <span className="font-mono text-xs font-normal text-ink-faint">
              Jump across MoonWitness Control Plane &amp; local TaskOS Observatory
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild variant="outline" size="sm">
            <Link href="/board/ai-gateway">AI Gateway (/board/ai-gateway)</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/board/paas">PaaS Control (/board/paas)</Link>
          </Button>
          <Button asChild variant="default" size="sm">
            <a href="http://127.0.0.1:4550" target="_blank" rel="noreferrer">
              <ExternalLinkIcon className="mr-1.5 size-3.5" />
              Local Observatory (127.0.0.1:4550)
            </a>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <ActivityIcon className="size-4" />
              Live Agent Sessions ({visibleSessions.length})
            </span>
            <div className="w-52">
              <SelectField
                size="sm"
                aria-label="Filter agent sessions"
                value={sessionFilter}
                onChange={(event) =>
                  setSessionFilter(event.target.value as 'all' | 'active' | 'attention')
                }
              >
                <option value="all">All sessions ({sessions.length})</option>
                <option value="active">Active (running/waiting)</option>
                <option value="attention">Needs attention (stalled/errored)</option>
              </SelectField>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {visibleSessions.length === 0 ? (
            <p className="text-sm text-ink-soft">
              No <code className="font-mono">project.agent_session</code> telemetry received yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agent / Session</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Model Tier</TableHead>
                  <TableHead>PID / Host</TableHead>
                  <TableHead>Heartbeat</TableHead>
                  <TableHead>Tokens / Cost</TableHead>
                  <TableHead>Task</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleSessions.map((session) => {
                  const linkedTask =
                    typeof session.task_id === 'number' ? taskById.get(session.task_id) : undefined;
                  return (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div className="space-y-0.5">
                          <div className="font-semibold text-ink">
                            {session.parent_session_key ? '↳ ' : ''}
                            {session.agent_name}
                          </div>
                          <div className="font-mono text-[11px] text-ink-faint">
                            {session.session_key}
                          </div>
                          {session.summary && (
                            <p className="line-clamp-1 max-w-64 text-xs text-ink-soft">
                              {session.summary}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={sessionStatusVariant(session.status)}>
                          {session.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        <div>{session.model_tier ?? '—'}</div>
                        <div className="text-[11px] text-ink-faint">{session.model_id ?? ''}</div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        <div>{session.pid ? `PID ${session.pid}` : '—'}</div>
                        <div className="text-[11px] text-ink-faint">{session.host_id ?? '—'}</div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        <div>{session.heartbeat_at ?? session.started_at ?? '—'}</div>
                        <div className="text-[11px] text-ink-faint">
                          attempt #{session.attempt ?? 1}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        <div>
                          {session.tokens_in ?? 0} in / {session.tokens_out ?? 0} out
                        </div>
                        <div className="text-[11px] text-ink-faint">
                          ${session.cost_usd ?? '0.0000'}
                        </div>
                      </TableCell>
                      <TableCell>
                        {linkedTask ? (
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => onInspectTask(linkedTask)}
                          >
                            {linkedTask.display_code || linkedTask.code || `#${linkedTask.id}`}
                          </Button>
                        ) : (
                          <span className="font-mono text-xs text-ink-faint">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <WarningIcon className="size-4" />
              HITL Escalation Inbox ({visibleEscalations.length})
            </span>
            <div className="w-48">
              <SelectField
                size="sm"
                aria-label="Filter escalations"
                value={escalationFilter}
                onChange={(event) => setEscalationFilter(event.target.value as 'open' | 'all')}
              >
                <option value="open">Open / Acknowledged</option>
                <option value="all">All Escalations ({escalations.length})</option>
              </SelectField>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {visibleEscalations.length === 0 ? (
            <p className="text-sm text-ink-soft">No matching escalations in the inbox.</p>
          ) : (
            visibleEscalations.map((esc) => {
              const linkedTask =
                typeof esc.task_id === 'number' ? taskById.get(esc.task_id) : undefined;
              const isOpen = esc.state === 'open' || esc.state === 'acknowledged';
              const isEditing = editingId === esc.id;

              return (
                <div
                  key={esc.id}
                  className="space-y-3 border-2 border-ink bg-paper-raised p-4 shadow-ink-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant={severityVariant(esc.severity)}>{esc.severity}</Badge>
                        <Badge variant={isOpen ? 'warning' : 'success'}>{esc.state}</Badge>
                        {(esc.from_tier || esc.to_tier) && (
                          <Badge variant="cyan">
                            {esc.from_tier ?? '?'} → {esc.to_tier ?? '?'}
                          </Badge>
                        )}
                        {esc.decision && <Badge variant="default">decision: {esc.decision}</Badge>}
                      </div>
                      <p className="text-sm font-medium text-ink">{esc.reason}</p>
                      {esc.resolution_note && (
                        <p className="font-mono text-xs text-ink-soft">
                          Note: {esc.resolution_note}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {linkedTask && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onInspectTask(linkedTask)}
                        >
                          {linkedTask.display_code || linkedTask.code || `#${linkedTask.id}`}
                        </Button>
                      )}
                      {isOpen && !isEditing && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setEditingId(esc.id);
                            setFormState('resolved');
                            setFormDecision('retry');
                            setFormNote('');
                          }}
                        >
                          Resolve / Dismiss
                        </Button>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="grid gap-3 border-t border-dashed border-ink/30 pt-3 md:grid-cols-3">
                      <SelectField
                        aria-label={`Escalation state for #${esc.id}`}
                        value={formState}
                        onChange={(event) => setFormState(event.target.value as EscalationState)}
                      >
                        <option value="resolved">resolved</option>
                        <option value="acknowledged">acknowledged</option>
                        <option value="dismissed">dismissed</option>
                      </SelectField>
                      <SelectField
                        aria-label={`Escalation decision for #${esc.id}`}
                        value={formDecision}
                        onChange={(event) =>
                          setFormDecision(event.target.value as EscalationDecision)
                        }
                      >
                        <option value="retry">retry</option>
                        <option value="escalate">escalate</option>
                        <option value="block">block</option>
                        <option value="reassign">reassign</option>
                        <option value="dismiss">dismiss</option>
                      </SelectField>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          disabled={isResolving}
                          onClick={() => void handleSubmitResolution(esc.id)}
                        >
                          Confirm HITL
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                          Cancel
                        </Button>
                      </div>
                      <div className="md:col-span-3">
                        <Textarea
                          aria-label={`Resolution note for escalation #${esc.id}`}
                          placeholder="Add operator resolution note or handoff instructions…"
                          value={formNote}
                          onChange={(event) => setFormNote(event.target.value)}
                          rows={2}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}
