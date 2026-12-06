import { spawnSync } from 'node:child_process';
import { stderr } from 'node:process';

const TEST_DATABASE = 'moonwitness_test';

function compose(args) {
  const result = spawnSync('docker', ['compose', ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    stderr.write(
      `${result.stderr || result.stdout || `docker compose ${args.join(' ')} failed`}\n`
    );
    process.exit(result.status ?? 1);
  }
  return result.stdout.trim();
}

compose(['up', '-d', 'postgres']);
const exists = compose([
  'exec',
  '-T',
  'postgres',
  'psql',
  '-U',
  'postgres',
  '-d',
  'postgres',
  '-tAc',
  `SELECT 1 FROM pg_database WHERE datname = '${TEST_DATABASE}'`,
]);
if (!exists.includes('1')) {
  compose(['exec', '-T', 'postgres', 'createdb', '-U', 'postgres', TEST_DATABASE]);
}
stderr.write(`Postgres test database ${TEST_DATABASE} is ready.\n`);
