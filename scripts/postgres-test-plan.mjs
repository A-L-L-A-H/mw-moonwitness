import { resolve } from 'node:path';

export function createPostgresTestCommands({ built, reportDirectory }) {
  return [
    ...(built ? [] : [['run', 'build']]),
    [
      '--filter',
      '@moonwitness/orm-knowledge',
      'test:postgres',
      '--',
      'tests/postgres.integration.test.ts',
      'tests/research-actor-identity.postgres.integration.test.ts',
      'tests/privacy-revocation.postgres.integration.test.ts',
      'tests/research-suggestion-store.postgres.integration.test.ts',
      '--reporter=default',
    ],
    ['--filter', '@moonwitness/api', 'typecheck:integration'],
    // These suites share one PostgreSQL server; serial files avoid lock-test timeout contention.
    [
      '--filter',
      '@moonwitness/api',
      'test:postgres',
      '--',
      'tests/postgres.integration.test.ts',
      'tests/whatsapp-attachments-job.postgres.integration.test.ts',
      'tests/postgres.performance.integration.test.ts',
      'tests/local-retrieval.postgres.integration.test.ts',
      'tests/local-ai-suggestion.postgres.integration.test.ts',
      '--no-file-parallelism',
      '--reporter=default',
      '--reporter=junit',
      `--outputFile.junit=${resolve(reportDirectory, 'postgres.xml')}`,
    ],
  ];
}
