import { describe, expect, it } from 'bun:test';
import {
  layerOf,
  layerIssues,
  isUntrackedOrmProject,
  collectWorkspaceManifests,
  runArchitectureCheck,
} from '../check-architecture-boundaries.mjs';

describe('architecture boundary contract', () => {
  it('derives layer order from workspace package names', () => {
    expect(layerOf('@moonwitness/types')).toBe(0);
    expect(layerOf('@moonwitness/orm')).toBe(1);
    expect(layerOf('@moonwitness/orm-base')).toBe(2);
    expect(layerOf('@moonwitness/orm-request')).toBe(3);
    expect(layerOf('@moonwitness/api')).toBe(4);
    expect(layerOf('@moonwitness/board')).toBe(4);
    expect(layerOf('@moonwitness/unknown')).toBeUndefined();
  });

  it('flags higher-layer dependencies and board direct api/orm dependencies', () => {
    const manifests = [
      {
        name: '@moonwitness/orm-base',
        json: { dependencies: { '@moonwitness/api': 'workspace:*' } },
      },
      {
        name: '@moonwitness/board',
        json: {
          dependencies: {
            '@moonwitness/api': 'workspace:*',
            '@moonwitness/orm-request': 'workspace:*',
          },
        },
      },
      {
        name: '@moonwitness/api',
        json: { dependencies: { '@moonwitness/orm-base': 'workspace:*' } },
      },
    ];
    const issues = layerIssues(manifests);
    expect(
      issues.some((issue) => issue.includes('orm-base') && issue.includes('higher-layer'))
    ).toBe(true);
    expect(
      issues.some((issue) => issue.includes('board') && issue.includes('must not depend'))
    ).toBe(true);
    expect(
      issues.some((issue) => issue.startsWith('@moonwitness/api') && issue.includes('higher-layer'))
    ).toBe(false);
  });

  it('treats the user WIP orm-project as advisory, never blocking', () => {
    expect(isUntrackedOrmProject('packages/orm-project/package.json')).toBe(true);
    expect(isUntrackedOrmProject('packages/orm-request/package.json')).toBe(false);
  });

  it('accepts the live repository architecture', { timeout: 30000 }, async () => {
    const manifests = await collectWorkspaceManifests();
    expect(manifests.length).toBeGreaterThan(10);
    const { issues } = await runArchitectureCheck();
    expect(issues).toEqual([]);
  });
});
