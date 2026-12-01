import type { ProviderConfig } from '@moonwitness/ai-routing';

/**
 * A catalog row as stored. Only the endpoint is split into parts; the rest is flat because the
 * table is deliberately narrow: a provider that needs more configuration than this is a provider
 * this deployment is not ready to route to.
 */
export interface AiProviderRow {
  readonly code: string;
  readonly label?: string;
  readonly retention: 'loopback' | 'third_party';
  readonly endpoint_host: string;
  readonly endpoint_port: number;
  readonly endpoint_path: string;
  readonly model?: string | null;
  readonly priority: number;
  readonly cost_per_request: number;
  readonly enabled: boolean;
}

export interface ResolvedProviderEndpoint {
  readonly url: URL;
  /** True when the host is one of the loopback names `ai-routing` accepts. */
  readonly loopback: boolean;
}

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);
const DEFAULT_HTTPS_PORT = 443;
const DEFAULT_HTTP_PORT = 80;

export function isCatalogLoopbackHost(host: string): boolean {
  return LOOPBACK_HOSTS.has(host.replace(/^\[|\]$/gu, '').toLowerCase());
}

/**
 * Rebuilds a URL from the three stored endpoint columns.
 *
 * The table stores host, port, and path instead of one URL string so that credentials, query
 * strings, and fragments cannot be smuggled in through a single free-text field: there is no
 * column that could hold them. The scheme is derived from the retention class, which is the same
 * rule `ai-routing` enforces, so an invalid row fails here rather than at request time.
 */
export function parseProviderEndpoint(row: AiProviderRow): ResolvedProviderEndpoint {
  const host = row.endpoint_host.trim().toLowerCase();
  if (host.length === 0) throw new TypeError(`provider ${row.code} has no endpoint host`);
  if (!Number.isInteger(row.endpoint_port) || row.endpoint_port < 1 || row.endpoint_port > 65535) {
    throw new TypeError(`provider ${row.code} endpoint port is out of range`);
  }
  if (!Number.isInteger(row.priority)) {
    throw new TypeError(`provider ${row.code} priority must be an integer`);
  }
  if (!Number.isInteger(row.cost_per_request) || row.cost_per_request < 0) {
    throw new TypeError(`provider ${row.code} cost must be a non-negative integer`);
  }
  const loopback = isCatalogLoopbackHost(host);
  if (row.retention === 'loopback' && !loopback) {
    throw new TypeError(
      `provider ${row.code} claims loopback retention but ${host} is not a loopback host`
    );
  }
  const scheme = row.retention === 'loopback' ? 'http:' : 'https:';
  const port = row.endpoint_port;
  const defaultPort =
    row.retention === 'loopback' ? DEFAULT_HTTP_PORT : DEFAULT_HTTPS_PORT;
  const path = row.endpoint_path.startsWith('/') ? row.endpoint_path : `/${row.endpoint_path}`;
  const authority = `${host.includes(':') ? `[${host}]` : host}${
    port === defaultPort ? '' : `:${port}`
  }`;
  return { url: new URL(`${scheme}//${authority}${path || '/'}`), loopback };
}

/** Converts one enabled catalog row into the routing contract's provider shape. */
export function providerConfigFromRow(row: AiProviderRow): ProviderConfig {
  const { url } = parseProviderEndpoint(row);
  return {
    id: row.code,
    endpoint: url,
    ...(row.model ? { model: row.model } : {}),
    priority: row.priority,
    costPerRequest: row.cost_per_request,
  };
}

/** Alias kept readable at call sites that already hold a row. */
export const providerRowToConfig = providerConfigFromRow;

/**
 * A human-readable endpoint without credentials or query, for logs and API responses. The catalog
 * cannot store either, but the display value is derived here so no caller re-implements it.
 */
export function describeProviderEndpoint(row: AiProviderRow): string {
  return parseProviderEndpoint(row).url.toString();
}

/** True when any enabled row would send prompts off this machine. */
export function needsAllowlist(rows: readonly AiProviderRow[]): boolean {
  return rows.some((row) => row.enabled && row.retention === 'third_party');
}
