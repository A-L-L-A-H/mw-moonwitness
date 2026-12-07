#!/usr/bin/env node
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const HELP = `Usage: bun scripts/paas-smoke.mjs [options]

Read-only PaaS smoke probe. It never provisions or restarts workloads. The only
mutating-looking request is a stop attempt against a workload marked
protected_self; the API is required to reject it with HTTP 409.

Options:
  --base-url <url>      MoonWitness API base URL (default: http://127.0.0.1:3000)
  --token-env <name>    Environment variable containing an admin bearer token
  --connector-code <code>
                        Connector code used for test and sync probes; defaults to
                        PAAS_SMOKE_CONNECTOR_CODE when set
  --protected-id <id>   Internal workload id known to be protected_self; defaults
                        to PAAS_SMOKE_PROTECTED_ID when set
  --dry-run             Print the planned requests without contacting the API
  --help                Show this help

The connector test and sync endpoints are real API probes. Sync refreshes the
connector's workload catalog; use an operator-approved test connector if drift
is unacceptable. The protected stop probe is expected to be rejected and logged
by the API's anti-self-lockout guard.
`;

function parseArgs(argv) {
  const options = {
    baseUrl: 'http://127.0.0.1:3000',
    tokenEnv: '',
    connectorCode: process.env.PAAS_SMOKE_CONNECTOR_CODE ?? '',
    protectedId: process.env.PAAS_SMOKE_PROTECTED_ID ?? '',
    dryRun: false,
    help: false,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--help' || argument === '-h') options.help = true;
    else if (argument === '--dry-run') options.dryRun = true;
    else if (argument === '--base-url') options.baseUrl = argv[++index] ?? '';
    else if (argument === '--token-env') options.tokenEnv = argv[++index] ?? '';
    else if (argument === '--connector-code') options.connectorCode = argv[++index] ?? '';
    else if (argument === '--protected-id') options.protectedId = argv[++index] ?? '';
    else throw new Error(`Unknown option: ${argument}`);
  }
  return options;
}

function requestsFor(options) {
  const token = options.tokenEnv ? process.env[options.tokenEnv] : undefined;
  const headers = {
    accept: 'application/json',
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };
  const requests = [
    {
      label: 'list connectors',
      method: 'GET',
      url: `${options.baseUrl}/api/paas/connectors`,
      headers,
      expected: 200,
    },
  ];
  if (options.connectorCode) {
    const code = encodeURIComponent(options.connectorCode);
    requests.push(
      {
        label: 'test connector connection',
        method: 'POST',
        url: `${options.baseUrl}/api/paas/connectors/${code}/test`,
        headers,
        expected: 200,
      },
      {
        label: 'sync connector workloads',
        method: 'POST',
        url: `${options.baseUrl}/api/paas/connectors/${code}/sync`,
        headers,
        expected: 200,
      }
    );
  }
  if (options.protectedId) {
    const id = encodeURIComponent(options.protectedId);
    requests.push({
      label: 'verify protected_self stop guard',
      method: 'POST',
      url: `${options.baseUrl}/api/paas/workloads/${id}/actions`,
      headers: { ...headers, 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'stop' }),
      expected: 409,
    });
  }
  return requests;
}

function requestInit(request) {
  return {
    method: request.method,
    headers: request.headers,
    ...(request.body === undefined ? {} : { body: request.body }),
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(HELP);
    return;
  }
  if (!options.baseUrl) throw new Error('--base-url must not be empty');
  const requests = requestsFor(options);
  if (options.dryRun) {
    process.stdout.write(`${JSON.stringify(requests, null, 2)}\n`);
    return;
  }
  if (!options.tokenEnv || !process.env[options.tokenEnv]) {
    throw new Error('--token-env must name a non-empty environment variable');
  }
  if (!options.connectorCode) {
    throw new Error('--connector-code or PAAS_SMOKE_CONNECTOR_CODE is required outside --dry-run');
  }
  if (!options.protectedId) {
    throw new Error('--protected-id or PAAS_SMOKE_PROTECTED_ID is required outside --dry-run');
  }
  let failures = 0;
  for (const request of requests) {
    const response = await fetch(request.url, requestInit(request));
    const ok = response.status === request.expected;
    if (!ok) failures += 1;
    process.stdout.write(
      `${ok ? 'PASS' : 'FAIL'} ${request.label}: HTTP ${response.status} (expected ${request.expected})\n`
    );
  }
  if (failures > 0) process.exitCode = 1;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  main().catch((error) => {
    process.stderr.write(
      `${error instanceof Error ? error.message : 'PaaS smoke check failed.'}\n`
    );
    process.exitCode = 1;
  });
}
