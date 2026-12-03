import { MAX_RESPONSE_LENGTH, type WireDialect } from './types.js';

/**
 * Where a provider's chat completion lives, and how the response is read back.
 *
 * Two dialects cover everything in use here. `moonwitness` is the shape this repository's own
 * local runtime serves; `openai` is what every hosted provider speaks. Keeping the difference in
 * one module means adding a provider does not require touching the routing loop.
 */
export type DialectName = WireDialect;

export const DIALECTS: readonly DialectName[] = ['moonwitness', 'openai'];

/**
 * Builds the request URL for one provider.
 *
 * The provider endpoint is the *origin* (`http://127.0.0.1:11434`, `https://api.example.test`)
 * and the dialect appends its path. Composing in one place matters: a provider row stores a
 * path segment for the local runner, and appending `/chat/completions` to a stored
 * `/v1/generate` would produce `/v1/generate/chat/completions`, which no server serves.
 */
export function dialectRequestUrl(endpoint: URL, dialect: DialectName): URL {
  const path = dialect === 'openai' ? '/v1/chat/completions' : '/v1/generate';
  // `new URL(path, base)` would discard a base path, and string concatenation double-slashes
  // when the base already ends in `/`. Resolve against the origin explicitly instead.
  return new URL(path, `${endpoint.protocol}//${endpoint.host}/`);
}

export interface RequestPayload {
  readonly body: Record<string, unknown>;
  readonly headers: Record<string, string>;
}

/**
 * Builds the JSON body and headers for one attempt.
 *
 * The API key is placed on this object rather than passed separately so it cannot be
 * forgotten by a caller, and so the caller never needs to know the header name.
 */
export function dialectRequest(
  dialect: DialectName,
  request: { readonly prompt: string; readonly model?: string; readonly apiKey?: string },
  options: { readonly maxTokens?: number; readonly stream?: boolean }
): RequestPayload {
  const headers: Record<string, string> = {
    accept: 'application/json',
    'content-type': 'application/json',
  };
  if (request.apiKey !== undefined && request.apiKey.length > 0) {
    headers.authorization = `Bearer ${request.apiKey}`;
  }

  if (dialect === 'openai') {
    const body: Record<string, unknown> = {
      messages: [{ role: 'user', content: request.prompt }],
      // Default stays false: existing callers must keep receiving a JSON body until a route
      // explicitly opts into SSE. An opt-in flag cannot break a caller that never sets it.
      stream: options.stream === true,
    };
    if (request.model !== undefined && request.model.length > 0) body.model = request.model;
    if (options.maxTokens !== undefined) body.max_tokens = options.maxTokens;
    return { body, headers };
  }

  const body: Record<string, unknown> = { prompt: request.prompt };
  if (request.model !== undefined && request.model.length > 0) body.model = request.model;
  return { body, headers };
}

/**
 * Token counts reported by a provider, copied through verbatim.
 *
 * They are optional: a provider that omits `usage` must not make the request fail, and a missing
 * count must stay missing all the way to the ledger. Reporting zero for an unknown count would
 * make "not measured" indistinguishable from "measured none", which is exactly the mistake that
 * makes a bill impossible to defend.
 */
export interface ProviderUsage {
  readonly prompt_tokens?: number;
  readonly completion_tokens?: number;
  readonly total_tokens?: number;
}

export type ExtractedText =
  | { readonly text: string; readonly usage?: ProviderUsage }
  | { readonly error: string };

function bounded(text: string, usage?: ProviderUsage): ExtractedText {
  if (text.length === 0) return { error: 'provider returned empty text' };
  if (text.length > MAX_RESPONSE_LENGTH) return { error: 'provider response exceeded the limit' };
  return usage === undefined ? { text } : { text, usage };
}

/** Reads the `usage` block without trusting its values to be numbers. */
function readUsage(value: unknown): ProviderUsage | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
  const record = value as Record<string, unknown>;
  const count = (key: string): number | undefined =>
    typeof record[key] === 'number' && Number.isFinite(record[key]) && (record[key] as number) >= 0
      ? (record[key] as number)
      : undefined;
  const prompt = count('prompt_tokens');
  const completion = count('completion_tokens');
  const total = count('total_tokens') ?? (prompt !== undefined && completion !== undefined ? prompt + completion : undefined);
  if (prompt === undefined && completion === undefined && total === undefined) return undefined;
  return {
    ...(prompt === undefined ? {} : { prompt_tokens: prompt }),
    ...(completion === undefined ? {} : { completion_tokens: completion }),
    ...(total === undefined ? {} : { total_tokens: total }),
  };
}

/**
 * Reads the generated text out of a provider response.
 *
 * Returns a reason instead of throwing. The routing loop treats every failure as one settled
 * attempt and tries the next provider, so a malformed body must be a value it can record, not
 * an exception that escapes the loop and skips the breaker accounting.
 */
export function dialectExtract(dialect: DialectName, body: unknown): ExtractedText {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { error: 'provider response is not a JSON object' };
  }
  const record = body as Record<string, unknown>;

  if (dialect === 'openai') {
    const choices = record.choices;
    if (!Array.isArray(choices) || choices.length === 0) {
      return { error: 'provider response has no choices' };
    }
    const first: unknown = choices[0];
    if (typeof first !== 'object' || first === null) {
      return { error: 'provider response choice is not an object' };
    }
    const message = (first as Record<string, unknown>).message;
    if (typeof message !== 'object' || message === null) {
      return { error: 'provider response choice has no message' };
    }
    const content = (message as Record<string, unknown>).content;
    if (typeof content !== 'string') return { error: 'provider response content is not text' };
    return bounded(content, readUsage(record.usage));
  }

  const text = record.text;
  if (typeof text !== 'string') return { error: 'provider response has no text' };
  return bounded(text, readUsage(record.usage));
}

/** Never logs the value: only whether a key is present. Used in error messages and reviews. */
export function describeCredential(apiKey: string | undefined): string {
  return apiKey === undefined || apiKey.length === 0 ? 'no credential' : 'credential configured';
}
