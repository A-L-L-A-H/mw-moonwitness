#!/usr/bin/env node
/**
 * Manual SSE conformance probe for live provider endpoints.
 *
 * The vitest suite in packages/ai-routing/tests/provider-sse-conformance.test.ts covers wire
 * *shapes* offline. This script covers the other half: what a specific endpoint actually sends
 * today. It never holds a provider key in a file — the key is read from an environment variable
 * named by the operator and is only ever placed in an outbound Authorization header.
 *
 * Usage:
 *   node scripts/test-provider-sse.mjs --dry-run
 *   OPENAI_KEY=... ANTHROPIC_KEY=... node scripts/test-provider-sse.mjs --providers openai,anthropic
 */

import process from 'node:process';

const PROVIDERS = {
  openai: {
    endpoint: 'https://api.openai.com/v1/chat/completions',
    env: 'OPENAI_KEY',
    model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
  },
  anthropic: {
    endpoint: 'https://api.anthropic.com/v1/chat/completions',
    env: 'ANTHROPIC_KEY',
    model: process.env.ANTHROPIC_MODEL ?? 'claude-3-5-haiku-latest',
  },
  gemini: {
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    env: 'GEMINI_KEY',
    model: process.env.GEMINI_MODEL ?? 'gemini-2.0-flash',
  },
  deepseek: {
    endpoint: 'https://api.deepseek.com/v1/chat/completions',
    env: 'DEEPSEEK_KEY',
    model: process.env.DEEPSEEK_MODEL ?? 'deepseek-chat',
  },
};

function usage(code = 0) {
  process.stdout.write(
    [
      'Usage: node scripts/test-provider-sse.mjs [--dry-run] [--providers a,b,c]',
      `Known providers: ${Object.keys(PROVIDERS).join(', ')}`,
      'Keys are read from OPENAI_KEY, ANTHROPIC_KEY, GEMINI_KEY, DEEPSEEK_KEY. Never pass a key as an argument.',
      '',
    ].join('\n')
  );
  process.exit(code);
}

const args = process.argv.slice(2);
let dryRun = false;
let names = Object.keys(PROVIDERS);
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--dry-run') dryRun = true;
  else if (args[i] === '--providers' && args[i + 1]) names = args[++i].split(',');
  else if (args[i] === '--help') usage(0);
  else usage(2);
}
for (const name of names) {
  if (!PROVIDERS[name]) usage(2);
}

const matrix = names.map((name) => {
  const provider = PROVIDERS[name];
  return {
    provider: name,
    endpoint: provider.endpoint,
    model: provider.model,
    keyEnv: provider.env,
    keyPresent: Boolean(process.env[provider.env]),
  };
});

if (dryRun) {
  process.stdout.write(`${JSON.stringify({ mode: 'dry-run', matrix }, null, 2)}\n`);
  process.exit(0);
}

const missing = matrix.filter((row) => !row.keyPresent).map((row) => row.keyEnv);
if (missing.length > 0) {
  process.stderr.write(`Missing environment variables: ${missing.join(', ')}\n`);
  process.exit(2);
}

let failures = 0;
for (const row of matrix) {
  const provider = PROVIDERS[row.provider];
  const result = {
    provider: row.provider,
    model: row.model,
    frames: 0,
    deltas: 0,
    usage: false,
    done: false,
    error: null,
  };
  try {
    const response = await fetch(provider.endpoint, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${process.env[provider.env]}`,
        'content-type': 'application/json',
        accept: 'text/event-stream',
      },
      body: JSON.stringify({
        model: provider.model,
        stream: true,
        stream_options: { include_usage: true },
        messages: [{ role: 'user', content: 'Reply with one short word.' }],
      }),
    });
    if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let boundary = buffer.indexOf('\n\n');
      while (boundary >= 0) {
        const frame = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);
        const data = frame
          .split('\n')
          .filter((line) => line.startsWith('data:'))
          .map((line) => line.slice(5).trim())
          .join('\n');
        if (data) {
          result.frames += 1;
          if (data === '[DONE]') result.done = true;
          else {
            try {
              const payload = JSON.parse(data);
              if (payload.usage) result.usage = true;
              if (payload.choices?.[0]?.delta?.content) result.deltas += 1;
            } catch {
              // A keepalive or non-JSON frame is not a conformance failure by itself.
            }
          }
        }
        boundary = buffer.indexOf('\n\n');
      }
    }
    if (!result.done || result.deltas === 0) result.error = 'missing [DONE] or deltas';
  } catch (error) {
    result.error = error instanceof Error ? error.message : String(error);
  }
  if (result.error) failures += 1;
  process.stdout.write(`${JSON.stringify(result)}\n`);
}
process.exit(failures === 0 ? 0 : 1);
