import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// An upstream that answers HTTP 200 and then sends one error frame naming a rate limit has
// the same meaning as an HTTP 429. The account cools down and the request moves to the next
// account. These cases drive handleChat() directly (see chat-stream-early-eof-failover.test.ts
// for why not the route).

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-stream-200-ratelimit-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
delete process.env.JWT_SECRET;
if (!process.env.API_KEY_SECRET) {
  process.env.API_KEY_SECRET = `test-stream-200-ratelimit-${Date.now()}`;
}
delete process.env.STREAM_EARLY_EOF_SIBLING_FAILOVER_ENABLED;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");

const originalFetch = globalThis.fetch;

async function flushBackgroundWork() {
  await new Promise((resolve) => setTimeout(resolve, 50));
  await new Promise((resolve) => setImmediate(resolve));
}

async function resetStorage() {
  clearInflight();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  resetAllCircuitBreakers();
  initTranslators();
}

async function seedConnection(name: string, apiKey: string) {
  const row = (await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey,
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  return { id: row.id, apiKey };
}

function errorOnlyStreamResponse(error: Record<string, unknown>): Response {
  return new Response(`data: ${JSON.stringify({ error })}\n\n`, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}

function successStreamResponse(content: string): Response {
  const chunk = (delta: Record<string, unknown>, finish: string | null) =>
    `data: ${JSON.stringify({
      id: "chatcmpl-200-ratelimit",
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta, finish_reason: finish }],
    })}\n\n`;
  return new Response(
    `${chunk({ role: "assistant", content }, null)}${chunk({}, "stop")}data: [DONE]\n\n`,
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

function streamRequest() {
  const nonce = `stream-200-ratelimit-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
    body: JSON.stringify({
      model: "openai/gpt-4.1",
      messages: [{ role: "user", content: `Reply with OK only. ${nonce}` }],
      max_tokens: 16,
      stream: true,
      temperature: 0,
    }),
  });
}

function stubFetch(dispatches: string[], handler: (callIndex: number) => Response) {
  globalThis.fetch = (async (_url: unknown, init: { headers?: unknown }) => {
    const headers = new Headers((init?.headers ?? {}) as HeadersInit);
    const callIndex = dispatches.length;
    dispatches.push(headers.get("authorization") ?? "");
    return handler(callIndex);
  }) as typeof fetch;
}

function errorCodeOf(bodyText: string): string | undefined {
  try {
    return (JSON.parse(bodyText) as { error?: { code?: string } })?.error?.code;
  } catch {
    return undefined;
  }
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await resetStorage();
});

test.afterEach(async () => {
  await flushBackgroundWork();
  globalThis.fetch = originalFetch;
});

test.after(async () => {
  await flushBackgroundWork();
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a rate_limit error frame on a 200 stream moves the request to the next account and cools the first", async () => {
  const connA = await seedConnection("rl-stream-a", ["sk", "test", "0000", "a"].join("-"));
  const connB = await seedConnection("rl-stream-b", ["sk", "test", "0000", "b"].join("-"));

  const dispatches: string[] = [];
  stubFetch(dispatches, (callIndex) =>
    callIndex === 0
      ? errorOnlyStreamResponse({
          message: "Rate limit reached, try again later",
          type: "rate_limit_error",
          code: "rate_limit_exceeded",
        })
      : successStreamResponse("OK")
  );

  const response = await handleChat(streamRequest());
  const bodyText = await response.text();

  assert.equal(response.status, 200, `expected 200, got ${response.status}: ${bodyText}`);
  assert.match(bodyText, /OK/);
  assert.equal(dispatches.length, 2, `expected 2 dispatches, got ${dispatches.length}`);
  assert.notEqual(dispatches[0], dispatches[1], "the second call must use the other account");

  const first = dispatches[0] === `Bearer ${connA.apiKey}` ? connA : connB;
  const row = (await providersDb.getProviderConnectionById(first.id)) as Record<
    string,
    unknown
  > | null;
  const until = (row?.rateLimitedUntil as string | null | undefined) ?? null;
  assert.ok(
    until !== null && new Date(String(until)).getTime() > Date.now(),
    `the first account must be cooling down, got rateLimitedUntil=${until}`
  );
});

test("when no other account exists the client sees the 429, not STREAM_EARLY_EOF", async () => {
  await seedConnection("rl-stream-only", ["sk", "test", "0000", "only"].join("-"));

  const dispatches: string[] = [];
  stubFetch(dispatches, () =>
    errorOnlyStreamResponse({
      message: "You exceeded your current quota",
      type: "billing",
      code: "insufficient_quota",
    })
  );

  const response = await handleChat(streamRequest());
  const bodyText = await response.text();

  assert.equal(response.status, 429, `expected 429, got ${response.status}: ${bodyText}`);
  assert.notEqual(errorCodeOf(bodyText), "STREAM_EARLY_EOF");
  assert.equal(dispatches.length, 1, "a rate limit is not replayed on the same account");
});

test("an overloaded error frame on a 200 stream still ends as STREAM_EARLY_EOF", async () => {
  await seedConnection("rl-stream-overloaded", ["sk", "test", "0000", "ovl"].join("-"));

  const dispatches: string[] = [];
  stubFetch(dispatches, () =>
    errorOnlyStreamResponse({ message: "Overloaded", type: "overloaded_error" })
  );

  const response = await handleChat(streamRequest());
  const bodyText = await response.text();

  assert.equal(response.status, 502, `expected 502, got ${response.status}: ${bodyText}`);
  assert.equal(errorCodeOf(bodyText), "STREAM_EARLY_EOF");
});
