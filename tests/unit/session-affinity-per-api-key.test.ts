import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Session-affinity pins are scoped to the calling API key. Two keys that send the same
// session value (a client header, or the same first message) must not share one pin.
// These cases drive handleChat() end to end and read the pin from the connection each
// request is dispatched to.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-affinity-per-key-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.JWT_SECRET;
delete process.env.REDIS_URL;
delete process.env.OMNIROUTE_SESSION_AFFINITY_STORE;
if (!process.env.API_KEY_SECRET) {
  process.env.API_KEY_SECRET = `test-affinity-per-key-${Date.now()}`;
}

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const affinityDb = await import("../../src/lib/db/sessionAccountAffinity.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");

const originalFetch = globalThis.fetch;
const TTL = 60_000;
const SESSION = "shared-session-value";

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
  // Round-robin starts a new session pin on the least recently used account.
  await settingsDb.updateSettings({ fallbackStrategy: "round-robin", sessionAffinityTtlMs: TTL });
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

async function seedKey(name: string) {
  const created = (await createApiKey(name, "fixture-machine", [])) as { key: string };
  return created.key;
}

function okResponse() {
  return new Response(
    JSON.stringify({
      id: "chatcmpl-affinity-per-key",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

function stubFetch(dispatches: string[]) {
  globalThis.fetch = (async (_url: unknown, init: { headers?: unknown }) => {
    const headers = new Headers((init?.headers ?? {}) as HeadersInit);
    dispatches.push(headers.get("authorization") ?? "");
    return okResponse();
  }) as typeof fetch;
}

// Returns the upstream credential the request was dispatched with.
async function send(apiKey: string | null, dispatches: string[]) {
  const before = dispatches.length;
  const nonce = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-omniroute-session": SESSION,
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const response = await handleChat(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "openai/gpt-4.1",
        messages: [{ role: "user", content: `Reply with OK only. ${nonce}` }],
        max_tokens: 16,
        stream: false,
      }),
    })
  );
  assert.equal(response.status, 200, `expected 200, got ${response.status}`);
  await response.text();
  assert.equal(dispatches.length, before + 1, "exactly one upstream dispatch per request");
  return dispatches[dispatches.length - 1];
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

test("two API keys sending the same session value get separate pins", async () => {
  const a = await seedConnection("openai-affinity-a", "sk-aff...er-a");
  const b = await seedConnection("openai-affinity-b", "sk-aff...er-b");
  const keyOne = await seedKey("affinity key one");
  const keyTwo = await seedKey("affinity key two");
  const dispatches: string[] = [];
  stubFetch(dispatches);

  const first = await send(keyOne, dispatches);
  const second = await send(keyTwo, dispatches);

  assert.ok(
    [`Bearer ${a.apiKey}`, `Bearer ${b.apiKey}`].includes(first),
    "the first request is served by one of the two connections"
  );
  assert.notEqual(
    second,
    first,
    "the second key must start its own pin on the other connection, not reuse the first key's pin"
  );
});

test("each API key keeps its own pin across repeated requests", async () => {
  await seedConnection("openai-affinity-a", "sk-aff...er-a");
  await seedConnection("openai-affinity-b", "sk-aff...er-b");
  const keyOne = await seedKey("affinity key one");
  const keyTwo = await seedKey("affinity key two");
  const dispatches: string[] = [];
  stubFetch(dispatches);

  const oneFirst = await send(keyOne, dispatches);
  const twoFirst = await send(keyTwo, dispatches);
  const oneAgain = await send(keyOne, dispatches);
  const twoAgain = await send(keyTwo, dispatches);

  assert.equal(oneAgain, oneFirst, "key one stays on its pinned connection");
  assert.equal(twoAgain, twoFirst, "key two stays on its pinned connection");
});

test("a request with no API key keeps the unscoped session key", async () => {
  const a = await seedConnection("openai-affinity-a", "sk-aff...er-a");
  const b = await seedConnection("openai-affinity-b", "sk-aff...er-b");
  const idByAuth: Record<string, string> = {
    [`Bearer ${a.apiKey}`]: a.id,
    [`Bearer ${b.apiKey}`]: b.id,
  };
  const dispatches: string[] = [];
  stubFetch(dispatches);

  const first = await send(null, dispatches);
  const again = await send(null, dispatches);

  assert.equal(again, first, "keyless requests still reuse their pin");
  const pin = affinityDb.getSessionAccountAffinity(`header:${SESSION}`, "openai", TTL);
  assert.equal(
    pin?.connectionId,
    idByAuth[first],
    "the keyless pin is stored under the plain session key, so pins made before this change stay valid"
  );
});
