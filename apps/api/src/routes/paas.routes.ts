import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from 'fastify';
import { isRecord } from '@moonwitness/types';
import {
  parseConnectorEndpoint,
  type PaasRetentionScope,
  type PaasScheme,
} from '@moonwitness/orm-paas';
import { noStore } from '../http/headers.js';
import { readPagination } from '../http/query.js';
import { ProviderVaultError } from '../ai/provider-vault.js';
import {
  createDefaultPaasDriverRegistry,
  PaasDriverError,
  presentConnector,
  presentWorkload,
  readPaasConfig,
  recordPaasActionLog,
  redactSensitiveText,
  resolveConnectorCredential,
  sealConnectorCredential,
  syncDiscoveredWorkloads,
  validateConnectorEgress,
  type PaasControlAction,
  type PaasDriverRegistry,
  type PaasEnvConfig,
  type PaasWorkloadKind,
  type StoredConnectorRow,
  type StoredWorkloadRow,
} from '../paas/index.js';

export interface PaasRoutesOptions {
  readonly config?: PaasEnvConfig;
  readonly vaultPath?: string;
  readonly drivers?: PaasDriverRegistry;
  readonly fetchImpl?: typeof fetch;
  readonly environment?: Readonly<Record<string, string | undefined>>;
}

const VALID_DRIVERS = new Set(['coolify', 'cloud_agent', 'dokploy', 'portainer', 'custom']);
const VALID_SCHEMES = new Set(['http', 'https']);
const VALID_RETENTION = new Set(['loopback', 'private_network', 'external']);
const VALID_ACTIONS = new Set<PaasControlAction>(['deploy', 'start', 'stop', 'restart']);
const CODE_PATTERN = /^[a-z][a-z0-9_-]{1,39}$/u;
const SECRET_REF_PATTERN = /^MW_PAAS_SECRET_[A-Z0-9_]{1,80}$/u;
const ENV_KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/u;

function requireAuth(request: FastifyRequest, reply: FastifyReply): boolean {
  if (!request.auth) {
    reply.code(401).send({ success: false, error: 'Authentication required' });
    return false;
  }
  return true;
}

function requireSuperadmin(request: FastifyRequest, reply: FastifyReply): boolean {
  if (!requireAuth(request, reply)) return false;
  if (request.auth!.role !== 'superadmin') {
    reply
      .code(403)
      .send({ success: false, error: 'PaaS connector administration requires superadmin' });
    return false;
  }
  return true;
}

function actorLogin(request: FastifyRequest): string {
  return request.auth ? `${request.auth.role}#${request.auth.userId}` : 'anonymous';
}

function canOperateWorkload(request: FastifyRequest, workload: StoredWorkloadRow): boolean {
  if (!request.auth) return false;
  if (request.auth.role === 'superadmin') return true;
  return (
    workload.company_id !== null &&
    typeof request.auth.companyId === 'number' &&
    Number(workload.company_id) === request.auth.companyId
  );
}

function badRequest(reply: FastifyReply, message: string): FastifyReply {
  return reply.code(400).send({ success: false, error: message });
}

function readOptionalString(body: Record<string, unknown>, key: string): string | undefined {
  const val = body[key];
  return typeof val === 'string' ? val.trim() : undefined;
}

export const paasRoutes: FastifyPluginAsync<PaasRoutesOptions> = async (fastify, options) => {
  const env = options.environment ?? process.env;
  const baseConfig = options.config ?? readPaasConfig(env);
  const config: PaasEnvConfig = options.vaultPath
    ? { ...baseConfig, vaultPath: options.vaultPath }
    : baseConfig;
  const drivers = options.drivers ?? createDefaultPaasDriverRegistry();
  const fetchImpl = options.fetchImpl ?? fetch;

  fastify.get('/api/paas/drivers', async (request, reply) => {
    noStore(reply);
    if (!requireAuth(request, reply)) return reply;
    return reply.send({
      success: true,
      data: {
        egress: config.egress,
        allow_private_network: config.allowPrivateNetwork,
        allowed_hosts: config.allowedHosts,
        drivers: drivers.list(),
      },
    });
  });

  fastify.get('/api/paas/connectors', async (request, reply) => {
    noStore(reply);
    if (!requireSuperadmin(request, reply)) return reply;
    const rows = await fastify.db('paas_connectors').orderBy('code', 'asc').orderBy('id', 'asc');
    return reply.send({
      success: true,
      data: {
        egress: config.egress,
        allow_private_network: config.allowPrivateNetwork,
        allowed_hosts: config.allowedHosts,
        items: (rows as StoredConnectorRow[]).map(presentConnector),
      },
    });
  });

  fastify.post('/api/paas/connectors', async (request, reply) => {
    noStore(reply);
    if (!requireSuperadmin(request, reply)) return reply;
    if (!isRecord(request.body)) return badRequest(reply, 'Request body must be a JSON object');

    const code = readOptionalString(request.body, 'code') ?? '';
    const label = readOptionalString(request.body, 'label') ?? '';
    const driver = readOptionalString(request.body, 'driver') ?? 'coolify';
    const scheme = (readOptionalString(request.body, 'scheme') ?? 'https') as PaasScheme;
    const endpointHost = readOptionalString(request.body, 'endpoint_host') ?? '';
    const endpointPort = Number(request.body.endpoint_port ?? (scheme === 'http' ? 80 : 443));
    const endpointPath = readOptionalString(request.body, 'endpoint_path') ?? '/api/v1';
    const retention = (readOptionalString(request.body, 'retention') ??
      'loopback') as PaasRetentionScope;
    const secretRef = readOptionalString(request.body, 'secret_ref') ?? null;
    const rawCredential =
      typeof request.body.credential === 'string' ? request.body.credential.trim() : '';
    const enabled = request.body.enabled === true;
    const companyId =
      request.body.company_id === null || request.body.company_id === undefined
        ? null
        : Number(request.body.company_id);
    const notes = readOptionalString(request.body, 'notes') ?? null;

    if (!CODE_PATTERN.test(code))
      return badRequest(reply, 'code must match ^[a-z][a-z0-9_-]{1,39}$');
    if (label.length === 0) return badRequest(reply, 'label is required');
    if (!VALID_DRIVERS.has(driver)) return badRequest(reply, `Unsupported driver '${driver}'`);
    if (!VALID_SCHEMES.has(scheme)) return badRequest(reply, 'scheme must be http or https');
    if (!VALID_RETENTION.has(retention))
      return badRequest(reply, 'retention must be loopback, private_network, or external');
    if (secretRef && !SECRET_REF_PATTERN.test(secretRef)) {
      return badRequest(reply, 'secret_ref must match ^MW_PAAS_SECRET_[A-Z0-9_]{1,80}$');
    }

    const endpointInput = {
      code,
      scheme,
      retention,
      endpoint_host: endpointHost,
      endpoint_port: endpointPort,
      endpoint_path: endpointPath,
    };
    try {
      if (enabled) validateConnectorEgress(endpointInput as StoredConnectorRow, config);
      else parseConnectorEndpoint(endpointInput);
    } catch (error) {
      return badRequest(
        reply,
        error instanceof Error ? error.message : 'Invalid connector endpoint'
      );
    }

    let secretVaultPath: string | null = null;
    if (rawCredential.length > 0) {
      try {
        secretVaultPath = await sealConnectorCredential(config.vaultPath, code, rawCredential, env);
      } catch (error) {
        return badRequest(
          reply,
          error instanceof ProviderVaultError || error instanceof Error
            ? error.message
            : 'Failed to seal connector credential'
        );
      }
    }

    const [inserted] = await fastify
      .db('paas_connectors')
      .insert({
        code,
        label,
        company_id: companyId,
        driver,
        scheme,
        endpoint_host: endpointHost.toLowerCase(),
        endpoint_port: endpointPort,
        endpoint_path: endpointPath,
        retention,
        secret_ref: secretRef,
        secret_vault_path: secretVaultPath,
        enabled,
        connection_status: 'untested',
        notes,
      })
      .returning('*');

    return reply
      .code(201)
      .send({ success: true, data: presentConnector(inserted as StoredConnectorRow) });
  });

  fastify.patch<{ Params: { code: string } }>(
    '/api/paas/connectors/:code',
    async (request, reply) => {
      noStore(reply);
      if (!requireSuperadmin(request, reply)) return reply;
      if (!isRecord(request.body)) return badRequest(reply, 'Request body must be a JSON object');

      const existing = await fastify
        .db('paas_connectors')
        .where({ code: request.params.code })
        .first<StoredConnectorRow>();
      if (!existing) return reply.code(404).send({ success: false, error: 'Connector not found' });

      const next: StoredConnectorRow = {
        ...existing,
        label: readOptionalString(request.body, 'label') ?? existing.label,
        driver: readOptionalString(request.body, 'driver') ?? existing.driver,
        scheme: (readOptionalString(request.body, 'scheme') ?? existing.scheme) as PaasScheme,
        endpoint_host: (
          readOptionalString(request.body, 'endpoint_host') ?? existing.endpoint_host
        ).toLowerCase(),
        endpoint_port:
          request.body.endpoint_port === undefined
            ? existing.endpoint_port
            : Number(request.body.endpoint_port),
        endpoint_path: readOptionalString(request.body, 'endpoint_path') ?? existing.endpoint_path,
        retention: (readOptionalString(request.body, 'retention') ??
          existing.retention) as PaasRetentionScope,
        secret_ref:
          request.body.secret_ref === undefined
            ? existing.secret_ref
            : request.body.secret_ref === null
              ? null
              : String(request.body.secret_ref).trim(),
        enabled:
          request.body.enabled === undefined ? existing.enabled : request.body.enabled === true,
        notes:
          request.body.notes === undefined
            ? existing.notes
            : request.body.notes === null
              ? null
              : String(request.body.notes),
      };

      if (!VALID_DRIVERS.has(next.driver))
        return badRequest(reply, `Unsupported driver '${next.driver}'`);
      if (next.secret_ref && !SECRET_REF_PATTERN.test(next.secret_ref)) {
        return badRequest(reply, 'secret_ref must match ^MW_PAAS_SECRET_[A-Z0-9_]{1,80}$');
      }

      const nextEnabled = next.enabled === true || next.enabled === 1;
      try {
        if (nextEnabled) validateConnectorEgress(next, config);
        else parseConnectorEndpoint({ ...next, enabled: false });
      } catch (error) {
        return badRequest(
          reply,
          error instanceof Error ? error.message : 'Invalid connector endpoint'
        );
      }

      let secretVaultPath = existing.secret_vault_path;
      const rawCredential =
        typeof request.body.credential === 'string' ? request.body.credential.trim() : '';
      if (rawCredential.length > 0) {
        try {
          secretVaultPath = await sealConnectorCredential(
            config.vaultPath,
            existing.code,
            rawCredential,
            env
          );
        } catch (error) {
          return badRequest(
            reply,
            error instanceof Error ? error.message : 'Failed to seal credential'
          );
        }
      }

      const [updated] = await fastify
        .db('paas_connectors')
        .where({ id: existing.id })
        .update({
          label: next.label,
          driver: next.driver,
          scheme: next.scheme,
          endpoint_host: next.endpoint_host,
          endpoint_port: next.endpoint_port,
          endpoint_path: next.endpoint_path,
          retention: next.retention,
          secret_ref: next.secret_ref,
          secret_vault_path: secretVaultPath,
          enabled: next.enabled === true || next.enabled === 1,
          notes: next.notes,
        })
        .returning('*');

      return reply.send({ success: true, data: presentConnector(updated as StoredConnectorRow) });
    }
  );

  fastify.delete<{ Params: { code: string } }>(
    '/api/paas/connectors/:code',
    async (request, reply) => {
      noStore(reply);
      if (!requireSuperadmin(request, reply)) return reply;

      const existing = await fastify
        .db('paas_connectors')
        .where({ code: request.params.code })
        .first<StoredConnectorRow>();
      if (!existing) return reply.code(404).send({ success: false, error: 'Connector not found' });

      await fastify.db.transaction(async (trx) => {
        await trx('paas_action_logs').where({ connector_id: existing.id }).delete();
        await trx('paas_workloads').where({ connector_id: existing.id }).delete();
        await trx('paas_connectors').where({ id: existing.id }).delete();
      });

      return reply.send({ success: true, data: { deleted: existing.code } });
    }
  );

  fastify.post<{ Params: { code: string } }>(
    '/api/paas/connectors/:code/test',
    async (request, reply) => {
      noStore(reply);
      if (!requireSuperadmin(request, reply)) return reply;

      const connector = await fastify
        .db('paas_connectors')
        .where({ code: request.params.code })
        .first<StoredConnectorRow>();
      if (!connector) return reply.code(404).send({ success: false, error: 'Connector not found' });

      const driver = drivers.get(connector.driver);
      if (!driver) return badRequest(reply, `No registered driver for '${connector.driver}'`);

      try {
        const baseUrl = validateConnectorEgress(connector, config);
        const credential = await resolveConnectorCredential(connector, env);
        const result = await driver.testConnection({
          baseUrl,
          credential,
          timeoutMs: config.timeoutMs,
          fetchImpl,
        });
        await fastify
          .db('paas_connectors')
          .where({ id: connector.id })
          .update({
            connection_status: result.ok ? 'connected' : 'degraded',
            driver_version: result.version,
            last_connected_at: new Date().toISOString(),
            last_error: null,
          });
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          companyId: connector.company_id,
          actorLogin: actorLogin(request),
          action: 'test_connection',
          outcome: 'succeeded',
          summary: result.message,
        });
        return reply.send({ success: true, data: result });
      } catch (error) {
        const statusCode = error instanceof PaasDriverError ? error.statusCode : 400;
        const safeError = redactSensitiveText(
          error instanceof Error ? error.message : 'Connection failed'
        );
        await fastify.db('paas_connectors').where({ id: connector.id }).update({
          connection_status: 'error',
          last_error: safeError,
        });
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          companyId: connector.company_id,
          actorLogin: actorLogin(request),
          action: 'test_connection',
          outcome: 'failed',
          summary: safeError,
        });
        return reply.code(statusCode).send({ success: false, error: safeError });
      }
    }
  );

  fastify.post<{ Params: { code: string } }>(
    '/api/paas/connectors/:code/sync',
    async (request, reply) => {
      noStore(reply);
      if (!requireSuperadmin(request, reply)) return reply;

      const connector = await fastify
        .db('paas_connectors')
        .where({ code: request.params.code })
        .first<StoredConnectorRow>();
      if (!connector) return reply.code(404).send({ success: false, error: 'Connector not found' });

      const driver = drivers.get(connector.driver);
      if (!driver) return badRequest(reply, `No registered driver for '${connector.driver}'`);

      try {
        const baseUrl = validateConnectorEgress(connector, config);
        const credential = await resolveConnectorCredential(connector, env);
        const discovered = await driver.discoverWorkloads({
          baseUrl,
          credential,
          timeoutMs: config.timeoutMs,
          fetchImpl,
        });
        const counts = await syncDiscoveredWorkloads(fastify.db, connector.id, discovered);
        await fastify.db('paas_connectors').where({ id: connector.id }).update({
          connection_status: 'connected',
          last_sync_at: new Date().toISOString(),
          last_error: null,
        });
        const summary = `Synced ${discovered.length} workload(s) (${counts.inserted} new, ${counts.updated} updated)`;
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          companyId: connector.company_id,
          actorLogin: actorLogin(request),
          action: 'sync',
          outcome: 'succeeded',
          summary,
        });
        return reply.send({
          success: true,
          data: { discovered: discovered.length, ...counts },
        });
      } catch (error) {
        const statusCode = error instanceof PaasDriverError ? error.statusCode : 400;
        const safeError = redactSensitiveText(
          error instanceof Error ? error.message : 'Sync failed'
        );
        await fastify.db('paas_connectors').where({ id: connector.id }).update({
          connection_status: 'error',
          last_error: safeError,
        });
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          companyId: connector.company_id,
          actorLogin: actorLogin(request),
          action: 'sync',
          outcome: 'failed',
          summary: safeError,
        });
        return reply.code(statusCode).send({ success: false, error: safeError });
      }
    }
  );

  fastify.get<{ Querystring: { connector?: string; kind?: string } }>(
    '/api/paas/workloads',
    async (request, reply) => {
      noStore(reply);
      if (!requireAuth(request, reply)) return reply;

      const connectors = (await fastify
        .db('paas_connectors')
        .select('id', 'code', 'label', 'driver')) as StoredConnectorRow[];
      const connectorById = new Map(connectors.map((c) => [Number(c.id), c]));

      const query = fastify.db('paas_workloads').orderBy('name', 'asc').orderBy('id', 'asc');
      if (request.auth!.role !== 'superadmin') {
        if (typeof request.auth!.companyId !== 'number') {
          return reply.send({ success: true, data: { items: [], total: 0 } });
        }
        query.where({ company_id: request.auth!.companyId });
      }
      if (request.query.connector) {
        const match = connectors.find((c) => c.code === request.query.connector);
        if (!match) return reply.send({ success: true, data: { items: [], total: 0 } });
        query.where({ connector_id: match.id });
      }
      if (request.query.kind) query.where({ external_kind: request.query.kind });

      const rows = (await query) as StoredWorkloadRow[];
      return reply.send({
        success: true,
        data: {
          items: rows.map((row) =>
            presentWorkload(row, connectorById.get(Number(row.connector_id)))
          ),
          total: rows.length,
        },
      });
    }
  );

  fastify.patch<{ Params: { id: string } }>('/api/paas/workloads/:id', async (request, reply) => {
    noStore(reply);
    if (!requireSuperadmin(request, reply)) return reply;
    if (!isRecord(request.body)) return badRequest(reply, 'Request body must be a JSON object');

    const workloadId = Number(request.params.id);
    const existing = await fastify
      .db('paas_workloads')
      .where({ id: workloadId })
      .first<StoredWorkloadRow>();
    if (!existing) return reply.code(404).send({ success: false, error: 'Workload not found' });

    const patch: Record<string, unknown> = {};
    if (request.body.company_id !== undefined) {
      patch.company_id = request.body.company_id === null ? null : Number(request.body.company_id);
    }
    if (request.body.protected_self !== undefined) {
      patch.protected_self = request.body.protected_self === true;
    }

    const [updated] =
      Object.keys(patch).length > 0
        ? await fastify.db('paas_workloads').where({ id: workloadId }).update(patch).returning('*')
        : [existing];
    const connector = await fastify
      .db('paas_connectors')
      .where({ id: existing.connector_id })
      .first<StoredConnectorRow>();

    return reply.send({
      success: true,
      data: presentWorkload(updated as StoredWorkloadRow, connector),
    });
  });

  fastify.post<{ Params: { id: string } }>(
    '/api/paas/workloads/:id/actions',
    async (request, reply) => {
      noStore(reply);
      if (!requireAuth(request, reply)) return reply;
      if (!isRecord(request.body)) return badRequest(reply, 'Request body must be a JSON object');

      const workload = await fastify
        .db('paas_workloads')
        .where({ id: Number(request.params.id) })
        .first<StoredWorkloadRow>();
      if (!workload) return reply.code(404).send({ success: false, error: 'Workload not found' });
      if (!canOperateWorkload(request, workload)) {
        return reply
          .code(403)
          .send({ success: false, error: 'Forbidden for this workload company scope' });
      }

      const action = readOptionalString(request.body, 'action') as PaasControlAction | undefined;
      if (!action || !VALID_ACTIONS.has(action)) {
        return badRequest(reply, 'action must be one of deploy, start, stop, restart');
      }

      if (
        (workload.protected_self === true || workload.protected_self === 1) &&
        action === 'stop'
      ) {
        const reason = `Refused to stop protected workload '${workload.name}' (anti-self-lockout guard active).`;
        await recordPaasActionLog(fastify.db, {
          connectorId: Number(workload.connector_id),
          workloadId: Number(workload.id),
          companyId: workload.company_id,
          actorLogin: actorLogin(request),
          action,
          outcome: 'rejected',
          summary: reason,
        });
        return reply.code(409).send({ success: false, error: reason });
      }

      const connector = await fastify
        .db('paas_connectors')
        .where({ id: workload.connector_id })
        .first<StoredConnectorRow>();
      if (!connector || !(connector.enabled === true || connector.enabled === 1)) {
        return badRequest(reply, 'Parent PaaS connector is missing or disabled');
      }
      const driver = drivers.get(connector.driver);
      if (!driver) return badRequest(reply, `No registered driver for '${connector.driver}'`);

      try {
        const baseUrl = validateConnectorEgress(connector, config);
        const credential = await resolveConnectorCredential(connector, env);
        const result = await driver.executeAction(
          { baseUrl, credential, timeoutMs: config.timeoutMs, fetchImpl },
          {
            externalUuid: workload.external_uuid,
            externalKind: workload.external_kind as PaasWorkloadKind,
          },
          action,
          { force: request.body.force === true }
        );
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          workloadId: Number(workload.id),
          companyId: workload.company_id,
          actorLogin: actorLogin(request),
          action,
          outcome: 'succeeded',
          externalRef: result.externalRef,
          summary: result.message,
        });
        return reply.send({ success: true, data: result });
      } catch (error) {
        const statusCode = error instanceof PaasDriverError ? error.statusCode : 400;
        const safeError = redactSensitiveText(
          error instanceof Error ? error.message : 'Action failed'
        );
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          workloadId: Number(workload.id),
          companyId: workload.company_id,
          actorLogin: actorLogin(request),
          action,
          outcome: 'failed',
          summary: safeError,
        });
        return reply.code(statusCode).send({ success: false, error: safeError });
      }
    }
  );

  fastify.get<{ Params: { id: string }; Querystring: { lines?: string } }>(
    '/api/paas/workloads/:id/logs',
    async (request, reply) => {
      noStore(reply);
      if (!requireAuth(request, reply)) return reply;

      const workload = await fastify
        .db('paas_workloads')
        .where({ id: Number(request.params.id) })
        .first<StoredWorkloadRow>();
      if (!workload) return reply.code(404).send({ success: false, error: 'Workload not found' });
      if (!canOperateWorkload(request, workload)) {
        return reply
          .code(403)
          .send({ success: false, error: 'Forbidden for this workload company scope' });
      }

      const connector = await fastify
        .db('paas_connectors')
        .where({ id: workload.connector_id })
        .first<StoredConnectorRow>();
      if (!connector || !(connector.enabled === true || connector.enabled === 1)) {
        return badRequest(reply, 'Parent PaaS connector is missing or disabled');
      }
      const driver = drivers.get(connector.driver);
      if (!driver || !driver.fetchLogs) {
        return badRequest(reply, `Driver '${connector.driver}' does not support API log streaming`);
      }

      try {
        const baseUrl = validateConnectorEgress(connector, config);
        const credential = await resolveConnectorCredential(connector, env);
        const linesCount = Number(request.query.lines ?? 100);
        const logs = await driver.fetchLogs(
          { baseUrl, credential, timeoutMs: config.timeoutMs, fetchImpl },
          {
            externalUuid: workload.external_uuid,
            externalKind: workload.external_kind as PaasWorkloadKind,
          },
          linesCount
        );
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          workloadId: Number(workload.id),
          companyId: workload.company_id,
          actorLogin: actorLogin(request),
          action: 'read_logs',
          outcome: 'succeeded',
          summary: `Fetched ${logs.lines.length} log line(s)`,
        });
        return reply.send({ success: true, data: logs });
      } catch (error) {
        const statusCode = error instanceof PaasDriverError ? error.statusCode : 400;
        const safeError = redactSensitiveText(
          error instanceof Error ? error.message : 'Failed to fetch logs'
        );
        return reply.code(statusCode).send({ success: false, error: safeError });
      }
    }
  );

  fastify.get<{ Params: { id: string } }>(
    '/api/paas/workloads/:id/envs',
    async (request, reply) => {
      noStore(reply);
      if (!requireSuperadmin(request, reply)) return reply;

      const workload = await fastify
        .db('paas_workloads')
        .where({ id: Number(request.params.id) })
        .first<StoredWorkloadRow>();
      if (!workload) return reply.code(404).send({ success: false, error: 'Workload not found' });

      const connector = await fastify
        .db('paas_connectors')
        .where({ id: workload.connector_id })
        .first<StoredConnectorRow>();
      if (!connector || !(connector.enabled === true || connector.enabled === 1)) {
        return badRequest(reply, 'Parent PaaS connector is missing or disabled');
      }
      const driver = drivers.get(connector.driver);
      if (!driver || !driver.listEnvs) {
        return badRequest(
          reply,
          `Driver '${connector.driver}' does not support environment listing`
        );
      }

      try {
        const baseUrl = validateConnectorEgress(connector, config);
        const credential = await resolveConnectorCredential(connector, env);
        const items = await driver.listEnvs(
          { baseUrl, credential, timeoutMs: config.timeoutMs, fetchImpl },
          {
            externalUuid: workload.external_uuid,
            externalKind: workload.external_kind as PaasWorkloadKind,
          }
        );
        return reply.send({ success: true, data: { items } });
      } catch (error) {
        const statusCode = error instanceof PaasDriverError ? error.statusCode : 400;
        return reply.code(statusCode).send({
          success: false,
          error: redactSensitiveText(
            error instanceof Error ? error.message : 'Failed to list envs'
          ),
        });
      }
    }
  );

  fastify.post<{ Params: { id: string } }>(
    '/api/paas/workloads/:id/envs',
    async (request, reply) => {
      noStore(reply);
      if (!requireSuperadmin(request, reply)) return reply;
      if (!isRecord(request.body)) return badRequest(reply, 'Request body must be a JSON object');

      const key = readOptionalString(request.body, 'key') ?? '';
      const value = typeof request.body.value === 'string' ? request.body.value : '';
      if (!ENV_KEY_PATTERN.test(key)) return badRequest(reply, 'Invalid environment variable key');

      const workload = await fastify
        .db('paas_workloads')
        .where({ id: Number(request.params.id) })
        .first<StoredWorkloadRow>();
      if (!workload) return reply.code(404).send({ success: false, error: 'Workload not found' });

      const connector = await fastify
        .db('paas_connectors')
        .where({ id: workload.connector_id })
        .first<StoredConnectorRow>();
      if (!connector || !(connector.enabled === true || connector.enabled === 1)) {
        return badRequest(reply, 'Parent PaaS connector is missing or disabled');
      }
      const driver = drivers.get(connector.driver);
      if (!driver || !driver.upsertEnv) {
        return badRequest(
          reply,
          `Driver '${connector.driver}' does not support environment updates`
        );
      }

      try {
        const baseUrl = validateConnectorEgress(connector, config);
        const credential = await resolveConnectorCredential(connector, env);
        const res = await driver.upsertEnv(
          { baseUrl, credential, timeoutMs: config.timeoutMs, fetchImpl },
          {
            externalUuid: workload.external_uuid,
            externalKind: workload.external_kind as PaasWorkloadKind,
          },
          {
            key,
            value,
            isBuildTime: request.body.is_build_time === true,
            isPreview: request.body.is_preview === true,
          }
        );
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          workloadId: Number(workload.id),
          companyId: workload.company_id,
          actorLogin: actorLogin(request),
          action: 'env_upsert',
          outcome: 'succeeded',
          summary: `Updated env key ${key} (value redacted)`,
        });
        return reply.send({ success: true, data: res });
      } catch (error) {
        const statusCode = error instanceof PaasDriverError ? error.statusCode : 400;
        const safeError = redactSensitiveText(
          error instanceof Error ? error.message : 'Env update failed'
        );
        await recordPaasActionLog(fastify.db, {
          connectorId: connector.id,
          workloadId: Number(workload.id),
          companyId: workload.company_id,
          actorLogin: actorLogin(request),
          action: 'env_upsert',
          outcome: 'failed',
          summary: `Failed env key ${key}: ${safeError}`,
        });
        return reply.code(statusCode).send({ success: false, error: safeError });
      }
    }
  );

  fastify.get<{ Querystring: { limit?: string; offset?: string } }>(
    '/api/paas/logs',
    async (request, reply) => {
      noStore(reply);
      if (!requireAuth(request, reply)) return reply;

      const page = readPagination(request, reply, { defaultLimit: 50, maxLimit: 200 });
      if (!page) return reply;
      const query = fastify
        .db('paas_action_logs')
        .orderBy('id', 'desc')
        .limit(page.limit)
        .offset(page.offset);
      if (request.auth!.role !== 'superadmin') {
        if (typeof request.auth!.companyId !== 'number') {
          return reply.send({ success: true, data: { items: [] } });
        }
        query.where({ company_id: request.auth!.companyId });
      }
      const items = await query;
      return reply.send({ success: true, data: { items } });
    }
  );
};
