'use client';

import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@moonwitness/ui/components/tabs';
import { Button } from '@moonwitness/ui/components/button';
import { Input } from '@moonwitness/ui/components/input';
import { Label } from '@moonwitness/ui/components/label';
import { Card, CardContent, CardHeader, CardTitle } from '@moonwitness/ui/components/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@moonwitness/ui/components/table';
import { Badge } from '@moonwitness/ui/components/badge';
import { toast } from '@moonwitness/ui/components/toast';
import { CheckCircleIcon, ErrorIcon } from '@moonwitness/ui/icons';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { client } from '@/lib/client';
import { useAuth } from '@/hooks/use-auth-context';

interface DriverDescriptor {
  id: string;
  label: string;
  implemented: boolean;
  capabilities: string[];
  summary: string;
}

interface ConnectorItem {
  id: number;
  code: string;
  label: string;
  driver: string;
  scheme: 'http' | 'https';
  endpoint_host: string;
  endpoint_port: number;
  endpoint_path: string;
  endpoint: string | null;
  retention: 'loopback' | 'private_network' | 'external';
  secret_ref: string | null;
  has_vault_secret: boolean;
  enabled: boolean;
  connection_status: string;
  driver_version: string | null;
  last_connected_at: string | null;
  last_sync_at: string | null;
  last_error: string | null;
}

interface WorkloadItem {
  id: number;
  connector_id: number;
  connector_code: string | null;
  connector_label: string | null;
  connector_driver: string | null;
  company_id: number | null;
  external_uuid: string;
  external_kind: string;
  name: string;
  project_name: string | null;
  environment_name: string | null;
  fqdn: string | null;
  runtime_status: string;
  protected_self: boolean;
  capabilities: string[];
}

interface ActionLogItem {
  id: number;
  command_id: string;
  actor_login: string;
  action: string;
  outcome: string;
  external_ref: string | null;
  summary: string | null;
  executed_at: string;
}

interface BlueprintSpec {
  slug: string;
  label: string;
  category: string;
  driverCompatibility: string;
  capabilities: string[];
  defaultPort: number | null;
  parameters: { key: string; is_secret: boolean }[];
  healthcheck: Record<string, unknown>;
  enabled: boolean;
}

interface ProvisionJobItem {
  id: number;
  connector_id: number;
  connector_code: string | null;
  blueprint_id: number;
  blueprint_slug: string | null;
  company_id: number | null;
  target_project: string | null;
  target_environment: string | null;
  requested_by: string;
  status: string;
  command_id: string;
  workload_id: number | null;
  error_summary: string | null;
  started_at: string | null;
  completed_at: string | null;
  notes: string | null;
}

function statusBadgeVariant(status: string): 'success' | 'warning' | 'destructive' | 'cyan' {
  const lower = status.toLowerCase();
  if (
    lower.includes('connected') ||
    lower.includes('running') ||
    lower.includes('healthy') ||
    lower === 'succeeded'
  ) {
    return 'success';
  }
  if (
    lower.includes('error') ||
    lower.includes('fail') ||
    lower === 'rejected' ||
    lower.includes('stopped')
  ) {
    return 'destructive';
  }
  if (lower.includes('degraded') || lower.includes('untested') || lower === 'unknown') {
    return 'warning';
  }
  return 'cyan';
}

export function PaasPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const isSuperadmin = user?.role === 'superadmin';
  const [tab, setTab] = useState(isSuperadmin ? 'connectors' : 'services');
  const [kindFilter, setKindFilter] = useState('all');
  const [connectorFilter, setConnectorFilter] = useState('all');
  const [selectedLogs, setSelectedLogs] = useState<{ name: string; raw: string } | null>(null);

  const [code, setCode] = useState('');
  const [label, setLabel] = useState('');
  const [driver, setDriver] = useState('coolify');
  const [scheme, setScheme] = useState<'https' | 'http'>('https');
  const [host, setHost] = useState('');
  const [port, setPort] = useState('443');
  const [apiPath, setApiPath] = useState('/api/v1');
  const [retention, setRetention] = useState<'loopback' | 'private_network' | 'external'>(
    'external'
  );
  const [secretRef, setSecretRef] = useState('');
  const [credential, setCredential] = useState('');
  const [enabled, setEnabled] = useState(true);

  // Catalog provisioning state (superadmin-only)
  const [selectedConnector, setSelectedConnector] = useState('');
  const [selectedBlueprint, setSelectedBlueprint] = useState('');
  const [targetProject, setTargetProject] = useState('');
  const [targetEnvironment, setTargetEnvironment] = useState('production');
  const [provisionName, setProvisionName] = useState('');
  const [provisionParams, setProvisionParams] = useState<Record<string, string>>({});
  const [provisionJob, setProvisionJob] = useState<ProvisionJobItem | null>(null);

  const driversQuery = useQuery({
    queryKey: ['paas', 'drivers'],
    queryFn: async () =>
      (
        await client.request<{
          data: { egress: string; allow_private_network: boolean; drivers: DriverDescriptor[] };
        }>('/api/paas/drivers')
      ).data,
    enabled: Boolean(user),
  });

  const connectorsQuery = useQuery({
    queryKey: ['paas', 'connectors'],
    queryFn: async () =>
      (await client.request<{ data: { items: ConnectorItem[] } }>('/api/paas/connectors')).data,
    enabled: Boolean(user) && isSuperadmin,
  });

  const workloadsQuery = useQuery({
    queryKey: ['paas', 'workloads'],
    queryFn: async () =>
      (await client.request<{ data: { items: WorkloadItem[] } }>('/api/paas/workloads')).data,
    enabled: Boolean(user),
  });

  const logsQuery = useQuery({
    queryKey: ['paas', 'logs'],
    queryFn: async () =>
      (await client.request<{ data: { items: ActionLogItem[] } }>('/api/paas/logs?limit=50')).data,
    enabled: Boolean(user),
  });

  const blueprintsQuery = useQuery({
    queryKey: ['paas', 'blueprints'],
    queryFn: async () =>
      (
        await client.request<{ data: { items: BlueprintSpec[]; total: number } }>(
          '/api/paas/blueprints?limit=200'
        )
      ).data,
    enabled: Boolean(user) && isSuperadmin,
  });

  const provisionJobsQuery = useQuery({
    queryKey: ['paas', 'provision-jobs'],
    queryFn: async () =>
      (
        await client.request<{ data: { items: ProvisionJobItem[]; total: number } }>(
          '/api/paas/provision-jobs?limit=20'
        )
      ).data,
    enabled: Boolean(user) && isSuperadmin,
    refetchInterval: (query) => {
      const active = query.state.data?.items.some(
        (job) => job.status === 'queued' || job.status === 'running'
      );
      return active ? 3000 : false;
    },
  });

  const createConnector = useMutation({
    mutationFn: async () =>
      client.request('/api/paas/connectors', {
        method: 'POST',
        body: {
          code,
          label,
          driver,
          scheme,
          endpoint_host: host,
          endpoint_port: Number(port),
          endpoint_path: apiPath,
          retention,
          ...(secretRef.trim() ? { secret_ref: secretRef.trim() } : {}),
          ...(credential.trim() ? { credential: credential.trim() } : {}),
          enabled,
        },
      }),
    onSuccess: () => {
      toast.success('PaaS connector saved');
      setCode('');
      setLabel('');
      setHost('');
      setCredential('');
      setSecretRef('');
      queryClient.invalidateQueries({ queryKey: ['paas', 'connectors'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const testConnector = useMutation({
    mutationFn: async (targetCode: string) =>
      client.request<{ data: { message: string } }>(
        `/api/paas/connectors/${encodeURIComponent(targetCode)}/test`,
        {
          method: 'POST',
        }
      ),
    onSuccess: (res) => {
      toast.success(res.data.message);
      queryClient.invalidateQueries({ queryKey: ['paas'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const syncConnector = useMutation({
    mutationFn: async (targetCode: string) =>
      client.request<{ data: { discovered: number; inserted: number; updated: number } }>(
        `/api/paas/connectors/${encodeURIComponent(targetCode)}/sync`,
        { method: 'POST' }
      ),
    onSuccess: (res) => {
      toast.success(
        `Synced ${res.data.discovered} service(s) (${res.data.inserted} new, ${res.data.updated} updated)`
      );
      queryClient.invalidateQueries({ queryKey: ['paas'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const runAction = useMutation({
    mutationFn: async (input: { id: number; action: 'deploy' | 'start' | 'stop' | 'restart' }) =>
      client.request<{ data: { message: string } }>(`/api/paas/workloads/${input.id}/actions`, {
        method: 'POST',
        body: { action: input.action },
      }),
    onSuccess: (res) => {
      toast.success(res.data.message);
      queryClient.invalidateQueries({ queryKey: ['paas'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const provisionBlueprint = useMutation({
    mutationFn: async () => {
      if (!selectedConnector || !selectedBlueprint)
        throw new Error('Select a connector and blueprint');
      return client.request<{ data: ProvisionJobItem }>(
        `/api/paas/connectors/${encodeURIComponent(selectedConnector)}/provision`,
        {
          method: 'POST',
          body: {
            blueprint_slug: selectedBlueprint,
            target_project: targetProject,
            target_environment: targetEnvironment,
            ...(provisionName.trim() ? { name: provisionName.trim() } : {}),
            parameters: provisionParams,
          },
        }
      );
    },
    onSuccess: (res) => {
      setProvisionJob(res.data);
      queryClient.invalidateQueries({ queryKey: ['paas', 'provision-jobs'] });
      toast.success(`Provision job ${res.data.status}`);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  async function handleInspectLogs(item: WorkloadItem): Promise<void> {
    try {
      const res = await client.request<{ data: { raw: string } }>(
        `/api/paas/workloads/${item.id}/logs?lines=100`
      );
      setSelectedLogs({ name: item.name, raw: res.data.raw || '(no logs returned)' });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not fetch logs');
    }
  }

  function handleCreateSubmit(event: FormEvent): void {
    event.preventDefault();
    createConnector.mutate();
  }

  const connectors = connectorsQuery.data?.items ?? [];
  const allWorkloads = workloadsQuery.data?.items ?? [];
  const workloads = allWorkloads.filter((item) => {
    if (kindFilter !== 'all' && item.external_kind !== kindFilter) return false;
    if (connectorFilter !== 'all' && item.connector_code !== connectorFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Board' }, { label: 'PaaS Control' }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">PaaS Control Plane</h1>
        <div className="flex items-center gap-2">
          <Badge variant="cyan">Egress: {driversQuery.data?.egress ?? 'loopback'}</Badge>
          {driversQuery.data?.allow_private_network && (
            <Badge variant="success">Private IP Allowed</Badge>
          )}
        </div>
      </div>

      {connectorsQuery.error && (
        <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          <ErrorIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{(connectorsQuery.error as Error).message}</span>
        </div>
      )}

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          {isSuperadmin && <TabsTrigger value="connectors">Connectors</TabsTrigger>}
          <TabsTrigger value="services">Services ({allWorkloads.length})</TabsTrigger>
          {isSuperadmin && <TabsTrigger value="catalog">Service Catalog</TabsTrigger>}
          <TabsTrigger value="logs">Audit Log</TabsTrigger>
        </TabsList>

        {isSuperadmin && (
          <TabsContent value="connectors" className="mt-4 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configured PaaS Connectors</CardTitle>
              </CardHeader>
              <CardContent>
                {connectors.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No PaaS connectors configured.</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead>Endpoint</TableHead>
                        <TableHead>Auth</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {connectors.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell className="font-mono text-sm">
                            <div>{row.code}</div>
                            <div className="text-xs text-muted-foreground">{row.label}</div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="cyan">{row.driver}</Badge>
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {row.endpoint ?? 'invalid'}
                          </TableCell>
                          <TableCell className="text-xs">
                            {row.has_vault_secret ? (
                              <Badge variant="success">
                                <CheckCircleIcon className="mr-1 h-3 w-3" />
                                Vault
                              </Badge>
                            ) : row.secret_ref ? (
                              <Badge variant="success">{row.secret_ref}</Badge>
                            ) : (
                              <Badge variant="warning">Missing</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant={statusBadgeVariant(row.connection_status)}>
                              {row.connection_status}
                            </Badge>
                            {row.driver_version && (
                              <div className="mt-1 font-mono text-xs text-muted-foreground">
                                {row.driver_version}
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={testConnector.isPending}
                                onClick={() => testConnector.mutate(row.code)}
                              >
                                Test
                              </Button>
                              <Button
                                size="sm"
                                disabled={syncConnector.isPending}
                                onClick={() => syncConnector.mutate(row.code)}
                              >
                                Sync Services
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Connect New PaaS Server (Coolify / Driver)</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateSubmit} className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="paas-code">Connector Code</Label>
                    <Input
                      id="paas-code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="prod_coolify"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="paas-label">Display Label</Label>
                    <Input
                      id="paas-label"
                      value={label}
                      onChange={(e) => setLabel(e.target.value)}
                      placeholder="Production Coolify VPS"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="paas-driver">Connector Driver</Label>
                    <select
                      id="paas-driver"
                      className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 text-sm"
                      value={driver}
                      onChange={(e) => setDriver(e.target.value)}
                    >
                      {(
                        driversQuery.data?.drivers ?? [
                          { id: 'coolify', label: 'Coolify v4', implemented: true },
                        ]
                      ).map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label} {!d.implemented ? '(planned)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="paas-scheme">Scheme</Label>
                    <select
                      id="paas-scheme"
                      className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 text-sm"
                      value={scheme}
                      onChange={(e) => setScheme(e.target.value as 'http' | 'https')}
                    >
                      <option value="https">https</option>
                      <option value="http">http</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="paas-host">Host or IP</Label>
                    <Input
                      id="paas-host"
                      value={host}
                      onChange={(e) => setHost(e.target.value)}
                      placeholder="10.10.0.5 or coolify.example.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="paas-port">Port</Label>
                    <Input
                      id="paas-port"
                      type="number"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="paas-path">API Base Path</Label>
                    <Input
                      id="paas-path"
                      value={apiPath}
                      onChange={(e) => setApiPath(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="paas-retention">Network Scope</Label>
                    <select
                      id="paas-retention"
                      className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 text-sm"
                      value={retention}
                      onChange={(e) =>
                        setRetention(e.target.value as 'loopback' | 'private_network' | 'external')
                      }
                    >
                      <option value="loopback">loopback</option>
                      <option value="private_network">private_network</option>
                      <option value="external">external</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="paas-secret-ref">Env Ref (optional)</Label>
                    <Input
                      id="paas-secret-ref"
                      value={secretRef}
                      onChange={(e) => setSecretRef(e.target.value)}
                      placeholder="MW_PAAS_SECRET_COOLIFY_PROD"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="paas-cred">API Token (sealed in AES-256-GCM vault)</Label>
                    <Input
                      id="paas-cred"
                      type="password"
                      value={credential}
                      onChange={(e) => setCredential(e.target.value)}
                      placeholder="Paste Coolify API bearer token"
                    />
                  </div>
                  <div className="flex items-end gap-4">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) => setEnabled(e.target.checked)}
                      />
                      Enabled immediately
                    </label>
                    <Button type="submit" disabled={createConnector.isPending}>
                      Add Connector
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="services" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Synced PaaS Services & Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <select
                  aria-label="Filter by resource kind"
                  className="border-2 border-ink bg-paper px-3 py-1.5 text-sm"
                  value={kindFilter}
                  onChange={(e) => setKindFilter(e.target.value)}
                >
                  <option value="all">All kinds</option>
                  <option value="application">Application</option>
                  <option value="service">Service</option>
                  <option value="database">Database</option>
                  <option value="project">Project</option>
                  <option value="server">Server</option>
                </select>
                {isSuperadmin && (
                  <select
                    aria-label="Filter by connector"
                    className="border-2 border-ink bg-paper px-3 py-1.5 text-sm"
                    value={connectorFilter}
                    onChange={(e) => setConnectorFilter(e.target.value)}
                  >
                    <option value="all">All connectors</option>
                    {connectors.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {workloads.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No workloads match the current filter. Sync a Coolify connector first.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Kind</TableHead>
                      <TableHead>Connector</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Domain / UUID</TableHead>
                      <TableHead>Controls</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {workloads.map((w) => (
                      <TableRow key={w.id}>
                        <TableCell>
                          <div className="font-medium">{w.name}</div>
                          {w.protected_self && <Badge variant="warning">Protected</Badge>}
                        </TableCell>
                        <TableCell>
                          <Badge variant="cyan">{w.external_kind}</Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {w.connector_code ?? '—'}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusBadgeVariant(w.runtime_status)}>
                            {w.runtime_status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          <div>{w.fqdn ?? '—'}</div>
                          <div className="text-muted-foreground">{w.external_uuid}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1.5">
                            {w.capabilities.includes('deploy') && (
                              <Button
                                size="sm"
                                disabled={runAction.isPending}
                                onClick={() => runAction.mutate({ id: w.id, action: 'deploy' })}
                              >
                                Deploy
                              </Button>
                            )}
                            {w.capabilities.includes('restart') && (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={runAction.isPending}
                                onClick={() => runAction.mutate({ id: w.id, action: 'restart' })}
                              >
                                Restart
                              </Button>
                            )}
                            {w.capabilities.includes('start') && (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={runAction.isPending}
                                onClick={() => runAction.mutate({ id: w.id, action: 'start' })}
                              >
                                Start
                              </Button>
                            )}
                            {w.capabilities.includes('stop') && (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={runAction.isPending || w.protected_self}
                                title={
                                  w.protected_self
                                    ? 'Protected against self-lockout'
                                    : 'Stop service'
                                }
                                onClick={() => runAction.mutate({ id: w.id, action: 'stop' })}
                              >
                                Stop
                              </Button>
                            )}
                            {w.capabilities.includes('logs') && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => void handleInspectLogs(w)}
                              >
                                Logs
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {selectedLogs && (
            <Card>
              <CardHeader>
                <CardTitle>Logs: {selectedLogs.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="max-h-96 overflow-auto border-2 border-ink bg-paper p-3 font-mono text-xs">
                  {selectedLogs.raw}
                </pre>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Operator Action Audit Log</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Actor</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Outcome</TableHead>
                    <TableHead>Summary</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(logsQuery.data?.items ?? []).map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs">{item.executed_at}</TableCell>
                      <TableCell className="font-mono text-xs">{item.actor_login}</TableCell>
                      <TableCell className="font-mono text-xs">{item.action}</TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant(item.outcome)}>{item.outcome}</Badge>
                      </TableCell>
                      <TableCell className="text-xs">{item.summary ?? '—'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="catalog" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>1-Click Service Catalog</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="catalog-connector">Target Connector</Label>
                  <select
                    id="catalog-connector"
                    className="border-2 border-ink bg-paper px-3 py-2 text-sm w-full"
                    value={selectedConnector}
                    onChange={(e) => setSelectedConnector(e.target.value)}
                  >
                    <option value="">Select a connector...</option>
                    {connectors.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} ({c.driver})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="catalog-blueprint">Blueprint</Label>
                  <select
                    id="catalog-blueprint"
                    className="border-2 border-ink bg-paper px-3 py-2 text-sm w-full"
                    value={selectedBlueprint}
                    onChange={(e) => setSelectedBlueprint(e.target.value)}
                  >
                    <option value="">Select a blueprint...</option>
                    {(blueprintsQuery.data?.items ?? []).map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.label} ({b.category})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="catalog-project">Target Project</Label>
                  <Input
                    id="catalog-project"
                    value={targetProject}
                    onChange={(e) => setTargetProject(e.target.value)}
                    placeholder="my-project"
                  />
                </div>
                <div>
                  <Label htmlFor="catalog-environment">Environment</Label>
                  <Input
                    id="catalog-environment"
                    value={targetEnvironment}
                    onChange={(e) => setTargetEnvironment(e.target.value)}
                    placeholder="production"
                  />
                </div>
                <div>
                  <Label htmlFor="catalog-name">Stack Name (optional)</Label>
                  <Input
                    id="catalog-name"
                    value={provisionName}
                    onChange={(e) => setProvisionName(e.target.value)}
                    placeholder="auto-generated"
                  />
                </div>
              </div>

              {(blueprintsQuery.data?.items ?? [])
                .find((b) => b.slug === selectedBlueprint)
                ?.parameters.map((param) => (
                  <div
                    key={param.key}
                    className="flex items-center gap-3 p-3 rounded-lg border border-muted/30 bg-muted/20"
                  >
                    <Label
                      htmlFor={`catalog-param-${param.key}`}
                      className="font-medium min-w-[150px]"
                    >
                      {param.key}
                    </Label>
                    <Input
                      id={`catalog-param-${param.key}`}
                      type={param.is_secret ? 'password' : 'text'}
                      value={provisionParams[param.key] ?? ''}
                      onChange={(e) =>
                        setProvisionParams({ ...provisionParams, [param.key]: e.target.value })
                      }
                      placeholder={param.is_secret ? 'Enter secret value' : 'Enter parameter value'}
                      className="flex-1"
                    />
                  </div>
                ))}

              <Button
                type="button"
                disabled={provisionBlueprint.isPending || !selectedConnector || !selectedBlueprint}
                onClick={() => provisionBlueprint.mutate()}
              >
                {provisionBlueprint.isPending ? 'Provisioning...' : 'Deploy Blueprint'}
              </Button>

              {provisionJob && (
                <Card className="border-l-4 border-blue">
                  <CardHeader>
                    <CardTitle>Provision Job #{provisionJob.id}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant={
                          provisionJob.status === 'succeeded'
                            ? 'success'
                            : provisionJob.status === 'failed'
                              ? 'destructive'
                              : 'cyan'
                        }
                      >
                        {provisionJob.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        {provisionJob.command_id}
                      </span>
                    </div>
                    <div className="mt-2 text-sm">
                      {provisionJob.target_project}/{provisionJob.target_environment}
                    </div>
                    {provisionJob.error_summary && (
                      <div className="mt-2 text-xs text-destructive">
                        {provisionJob.error_summary}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Provision Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Blueprint</TableHead>
                    <TableHead>Connector</TableHead>
                    <TableHead>Project / Env</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Command ID</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(provisionJobsQuery.data?.items ?? []).map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>{job.blueprint_slug ?? '—'}</TableCell>
                      <TableCell className="font-mono text-xs">
                        {job.connector_code ?? '—'}
                      </TableCell>
                      <TableCell className="text-sm font-mono text-muted-foreground">
                        {job.target_project ?? '—'} / {job.target_environment ?? '—'}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            job.status === 'succeeded'
                              ? 'success'
                              : job.status === 'failed'
                                ? 'destructive'
                                : 'cyan'
                          }
                        >
                          {job.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{job.command_id}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
