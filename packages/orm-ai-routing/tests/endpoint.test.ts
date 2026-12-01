import { describe, expect, it } from 'vitest';
import {
  describeProviderEndpoint,
  needsAllowlist,
  parseProviderEndpoint,
  providerConfigFromRow,
  type AiProviderRow,
} from '../src/index.js';

function row(overrides: Partial<AiProviderRow> = {}): AiProviderRow {
  return {
    code: 'local_loopback',
    label: 'Loopback runner',
    retention: 'loopback',
    endpoint_host: '127.0.0.1',
    endpoint_port: 11434,
    endpoint_path: '/',
    model: null,
    priority: 100,
    cost_per_request: 0,
    enabled: false,
    ...overrides,
  };
}

describe('catalog endpoint reconstruction', () => {
  it('rebuilds a plain HTTP loopback endpoint and omits the default port', () => {
    expect(describeProviderEndpoint(row())).toBe('http://127.0.0.1:11434/');
    expect(describeProviderEndpoint(row({ endpoint_port: 80 }))).toBe('http://127.0.0.1/');
    for (const host of ['localhost', '127.0.0.1']) {
      expect(parseProviderEndpoint(row({ endpoint_host: host })).loopback).toBe(true);
    }
  });

  it('brackets an IPv6 loopback host instead of emitting an ambiguous authority', () => {
    expect(describeProviderEndpoint(row({ endpoint_host: '::1', endpoint_port: 8080 }))).toBe(
      'http://[::1]:8080/'
    );
  });

  it('rebuilds an HTTPS endpoint for a reviewed third-party provider', () => {
    const resolved = parseProviderEndpoint(
      row({ retention: 'third_party', endpoint_host: 'api.example.test', endpoint_port: 443 })
    );
    expect(resolved.url.toString()).toBe('https://api.example.test/');
    expect(resolved.loopback).toBe(false);
    expect(
      describeProviderEndpoint(
        row({ retention: 'third_party', endpoint_host: 'api.example.test', endpoint_port: 8443 })
      )
    ).toBe('https://api.example.test:8443/');
  });

  it('rejects a row that claims loopback retention for a public host', () => {
    expect(() => parseProviderEndpoint(row({ endpoint_host: 'example.com' }))).toThrow(
      /claims loopback retention/u
    );
  });

  it('rejects out-of-range ports, negative cost, and non-integer priority', () => {
    expect(() => parseProviderEndpoint(row({ endpoint_port: 0 }))).toThrow(/port is out of range/u);
    expect(() => parseProviderEndpoint(row({ endpoint_port: 70_000 }))).toThrow(
      /port is out of range/u
    );
    expect(() => parseProviderEndpoint(row({ cost_per_request: -1 }))).toThrow(
      /non-negative integer/u
    );
    expect(() => parseProviderEndpoint(row({ priority: 1.5 }))).toThrow(/priority/u);
    expect(() => parseProviderEndpoint(row({ endpoint_host: '   ' }))).toThrow(
      /no endpoint host/u
    );
  });

  it('adds a leading slash to a stored path that lost it', () => {
    expect(
      describeProviderEndpoint(row({ endpoint_host: 'localhost', endpoint_path: 'inference' }))
    ).toBe('http://localhost:11434/inference');
  });
});

describe('routing provider projection', () => {
  it('maps a row onto the routing contract without inventing fields', () => {
    expect(
      providerConfigFromRow(
        row({ code: 'primary', model: 'llama3', priority: 10, cost_per_request: 3 })
      )
    ).toEqual({
      id: 'primary',
      endpoint: new URL('http://127.0.0.1:11434/'),
      model: 'llama3',
      priority: 10,
      costPerRequest: 3,
    });
  });

  it('omits model when the row has none, so the runtime never sends model: null', () => {
    expect(providerConfigFromRow(row())).not.toHaveProperty('model');
  });

  it('reports when an enabled row would leave the machine', () => {
    const thirdParty = row({
      code: 'remote',
      retention: 'third_party',
      endpoint_host: 'api.example.test',
    });
    expect(needsAllowlist([row(), { ...thirdParty, enabled: true }])).toBe(true);
    expect(needsAllowlist([row(), thirdParty])).toBe(false);
  });
});
