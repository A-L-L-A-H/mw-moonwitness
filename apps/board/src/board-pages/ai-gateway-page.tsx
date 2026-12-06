'use client';

import { useState, type FormEvent } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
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
import { CheckCircleIcon, ErrorIcon, UploadIcon, WarningIcon } from '@moonwitness/ui/icons';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { client } from '@/lib/client';
import { useAuth } from '@/hooks/use-auth-context';

type ProviderRow = {
  code: string;
  label: string;
  retention: 'loopback' | 'third_party';
  endpoint_host: string;
  endpoint_port: number;
  endpoint_path: string;
  endpoint: string;
  dialect: string;
  model: string | null;
  priority: number;
  cost_per_request: number;
  secret_ref: string | null;
  enabled: boolean;
  configuration_error: string | null;
};

type RuntimeStatus = {
  mode: string;
  egress: string;
  strategy: string;
  providerCount: number;
  rejectedConfigurations: number;
  lastError?: string;
};

type AiProviderListResponse = {
  success: boolean;
  data: {
    egress: string;
    allowed_hosts: string[];
    runtime: RuntimeStatus;
    items: ProviderRow[];
  };
};

type ImportResult = {
  success: boolean;
  data: {
    inserted: string[];
    already_present: string[];
    warnings: string[];
    skipped: string[];
    groups: { id: string; members: string[] }[];
  };
};

/** The provider rows an import staged, kept aside so the tab can show what just landed. */
type ImportSummary = {
  inserted: string[];
  already_present: string[];
  warnings: string[];
  skipped: string[];
  groups: { id: string; members: string[] }[];
};

export function AiGatewayPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('providers');
  const [passphrase, setPassphrase] = useState('');
  const [backupFile, setBackupFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<ImportSummary | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['ai-gateway', 'providers'],
    queryFn: async () => {
      const response = await client.request<AiProviderListResponse>('/api/ai/providers', {
        method: 'GET',
      });
      return response.data;
    },
    enabled: Boolean(user),
  });

  const importMutation = useMutation({
    mutationFn: async (form: FormData) => {
      const response = await client.request<ImportResult>('/api/ai/magpie/import', {
        method: 'POST',
        body: form,
      });
      return response.data;
    },
    onSuccess: (result) => {
      setSummary(result);
      queryClient.invalidateQueries({ queryKey: ['ai-gateway', 'providers'] });
      toast.success(`Imported ${result.inserted.length} provider(s) as disabled rows.`);
      for (const warning of result.warnings) toast.warning(warning);
    },
    onError: (mutationError: Error) => {
      toast.error(mutationError.message);
    },
  });

  async function handleImport(event: FormEvent): Promise<void> {
    event.preventDefault();
    if (!backupFile || passphrase.length === 0) {
      toast.error('Choose a .magpie-backup file and enter its passphrase.');
      return;
    }
    const form = new FormData();
    form.set('backup', backupFile);
    form.set('passphrase', passphrase);
    await importMutation.mutateAsync(form);
    setBackupFile(null);
    setPassphrase('');
  }

  const providers = data?.items ?? [];

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Board' }, { label: 'AI Gateway' }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">AI Gateway</h1>
        <div className="flex items-center gap-2">
          <Badge variant={data?.runtime.mode === 'routed' ? 'success' : 'warning'}>
            {data?.runtime.mode === 'routed' ? 'Routed' : 'Routing off'}
          </Badge>
          <Badge variant="cyan">{data?.runtime.strategy ?? 'priority'}</Badge>
        </div>
      </div>

      {error !== null && error !== undefined && (
        <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          <ErrorIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{(error as Error).message}</span>
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="providers">Providers</TabsTrigger>
          <TabsTrigger value="keys">Keys</TabsTrigger>
          <TabsTrigger value="routing">Routing</TabsTrigger>
          <TabsTrigger value="import">Import</TabsTrigger>
        </TabsList>

        <TabsContent value="providers" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Provider catalog</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Loading the catalog…</p>
              ) : providers.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No providers yet. Import a Magpie backup from the Import tab, or add one through
                  the API.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Label</TableHead>
                      <TableHead>Endpoint</TableHead>
                      <TableHead>Model</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {providers.map((row) => (
                      <TableRow key={`${row.code}-${row.retention}`}>
                        <TableCell className="font-mono text-sm">{row.code}</TableCell>
                        <TableCell>{row.label}</TableCell>
                        <TableCell className="font-mono text-xs">{row.endpoint}</TableCell>
                        <TableCell className="text-sm">{row.model ?? '—'}</TableCell>
                        <TableCell>{row.priority}</TableCell>
                        <TableCell>
                          {row.configuration_error !== null ? (
                            <Badge variant="destructive">{row.configuration_error}</Badge>
                          ) : row.enabled ? (
                            <Badge variant="success">Enabled</Badge>
                          ) : (
                            <Badge variant="warning">Disabled</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keys" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Credentials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                A key never lives in the database. Each row names either an environment variable or
                an encrypted vault file the operator owns; MoonWitness reads the key at runtime and
                never writes it to a log or a response.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Provider</TableHead>
                    <TableHead>Secret reference</TableHead>
                    <TableHead>Has credential</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {providers.map((row) => (
                    <TableRow key={row.code}>
                      <TableCell className="font-mono text-sm">{row.code}</TableCell>
                      <TableCell className="font-mono text-xs">{row.secret_ref ?? '—'}</TableCell>
                      <TableCell>
                        {row.secret_ref ? (
                          <Badge variant="success">
                            <CheckCircleIcon className="mr-1 h-3 w-3" />
                            Named
                          </Badge>
                        ) : (
                          <Badge variant="warning">None</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="routing" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Runtime</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <dl className="grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted-foreground">Mode</dt>
                  <dd className="font-medium">{data?.runtime.mode ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Strategy</dt>
                  <dd className="font-medium">{data?.runtime.strategy ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Egress</dt>
                  <dd className="font-medium">{data?.runtime.egress ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Active providers</dt>
                  <dd className="font-medium">{data?.runtime.providerCount ?? 0}</dd>
                </div>
              </dl>
              {data?.allowed_hosts.length ? (
                <p className="text-sm text-muted-foreground">
                  Allowed hosts: {data.allowed_hosts.join(', ')}
                </p>
              ) : null}
              {data?.runtime.lastError ? (
                <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                  <WarningIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{data.runtime.lastError}</span>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="import" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Import a Magpie backup</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleImport} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="magpie-backup-file">Backup file</Label>
                  <Input
                    id="magpie-backup-file"
                    type="file"
                    accept=".magpie-backup"
                    onChange={(event) => setBackupFile(event.target.files?.[0] ?? null)}
                    disabled={importMutation.isPending}
                  />
                  <p className="text-xs text-muted-foreground">
                    {backupFile ? backupFile.name : 'Choose the .magpie-backup file Magpie wrote.'}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="magpie-backup-passphrase">Passphrase</Label>
                  <Input
                    id="magpie-backup-passphrase"
                    type="password"
                    autoComplete="off"
                    value={passphrase}
                    onChange={(event) => setPassphrase(event.target.value)}
                    disabled={importMutation.isPending}
                  />
                  <p className="text-xs text-muted-foreground">
                    The passphrase is sent once over the request that reads the file. It is never
                    stored, logged, or written back.
                  </p>
                </div>

                <Button type="submit" disabled={importMutation.isPending}>
                  <UploadIcon className="mr-2 h-4 w-4" />
                  {importMutation.isPending ? 'Importing…' : 'Import backup'}
                </Button>
              </form>

              {summary !== null && (
                <div className="mt-6 space-y-3 border-t pt-4">
                  <div>
                    <h3 className="text-sm font-semibold">Imported</h3>
                    <p className="text-sm text-muted-foreground">
                      {summary.inserted.length > 0
                        ? summary.inserted.join(', ')
                        : 'Nothing new was inserted.'}
                    </p>
                  </div>
                  {summary.already_present.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold">Already in the catalog</h3>
                      <p className="text-sm text-muted-foreground">
                        {summary.already_present.join(', ')}
                      </p>
                    </div>
                  )}
                  {summary.warnings.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold">Warnings</h3>
                      <ul className="list-inside list-disc text-sm text-muted-foreground">
                        {summary.warnings.map((warning) => (
                          <li key={warning}>{warning}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {summary.skipped.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold">Not imported</h3>
                      <ul className="list-inside list-disc text-sm text-muted-foreground">
                        {summary.skipped.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
