import { expect, test } from 'bun:test';
import { buildAutomationPlan, parseAutomateArgs, selectNextTask } from './automate.mjs';

test('parseAutomateArgs requires exactly one task selector', () => {
  expect(parseAutomateArgs(['--next', '--dry-run'])).toEqual({
    next: true,
    taskId: undefined,
    dirty: false,
    dryRun: true,
    json: false,
    inspect: false,
  });
  expect(() => parseAutomateArgs(['--next', '--task', 'M1.08'])).toThrow();
  expect(() => parseAutomateArgs(['--task', 'bad-id'])).toThrow();
  expect(parseAutomateArgs(['--task', 'K3-005', '--dry-run']).taskId).toBe('K3-005');
  expect(parseAutomateArgs(['--next', '--inspect']).inspect).toBe(true);
  expect(parseAutomateArgs(['--next', '--dirty']).dirty).toBe(true);
});

test('selectNextTask prefers in-progress, then priority, then dependency readiness', () => {
  const tasks = [
    { id: 'M1.08', status: 'todo', priority: 'p1', dependsOn: ['M1.07'] },
    { id: 'M2.11', status: 'todo', priority: 'p0', dependsOn: ['M1.08'] },
    { id: 'M3.01', status: 'todo', priority: 'p2', dependsOn: [] },
  ];
  const states = new Map([
    ['M1.08', { status: 'todo' }],
    ['M2.11', { status: 'todo' }],
    ['M3.01', { status: 'todo' }],
  ]);
  expect(selectNextTask(tasks, states).id).toBe('M3.01');
  states.set('M1.07', { status: 'done' });
  expect(selectNextTask(tasks, states).id).toBe('M1.08');
  states.set('M1.08', { status: 'skipped' });
  expect(selectNextTask(tasks, states).id).toBe('M2.11');
});

test('selectNextTask orders milestones numerically before K-series and skips cancelled/blocked', () => {
  const tasks = [
    { id: 'K0-001', milestone: 'K0', status: 'todo', priority: 'p1', dependsOn: [] },
    { id: 'M10.01', milestone: 'M10', status: 'todo', priority: 'p1', dependsOn: [] },
    { id: 'M2.01', milestone: 'M2', status: 'todo', priority: 'p1', dependsOn: [] },
    { id: 'M1.01', milestone: 'M1', status: 'cancelled', priority: 'p0', dependsOn: [] },
    { id: 'M1.02', milestone: 'M1', status: 'blocked', priority: 'p0', dependsOn: [] },
  ];
  const states = new Map(tasks.map((t) => [t.id, { status: t.status }]));
  expect(selectNextTask(tasks, states).id).toBe('M2.01');
  states.set('M2.01', { status: 'done' });
  expect(selectNextTask(tasks, states).id).toBe('M10.01');
  states.set('M10.01', { status: 'done' });
  expect(selectNextTask(tasks, states).id).toBe('K0-001');
});

test('buildAutomationPlan emits a task-scoped handoff plan', () => {
  const task = {
    id: 'M1.08',
    title: 'Promotion policy',
    milestone: 'M1',
    evidence: 'docs/roadmap/evidence/M1.08.md',
  };
  const plan = buildAutomationPlan({
    task,
    branch: 'dev',
    sha: 'a'.repeat(40),
    dirty: false,
    generatedAt: '2026-01-01T00:00:00.000Z',
  });
  expect(plan.mode).toBe('task');
  expect(plan.task.id).toBe('M1.08');
  expect(plan.steps.join('\n')).toContain('docs/roadmap/evidence/M1.08.md');
});
