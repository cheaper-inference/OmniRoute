/**
 * #23895: OmniRoute's own upstream deadline locks a model only from the second slow answer in a
 * row, and for two minutes at most. One slow answer changes nothing, and a second account keeps
 * answering.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("23895-second-in-row");
const { buildOpenAIResponse, buildRequest, handleChat, resetStorage, seedConnection, settingsDb } =
  harness;
const fallback = await import("../../open-sse/services/accountFallback.ts");
const auth = await import("../../src/sse/services/auth.ts");
const { PROVIDER_PROFILES } = await import("../../open-sse/config/constants.ts");

const PROVIDER = "nvidia";
const MODEL = "minimaxai/minimax-m3.1-flash";
const TWO_MINUTES_MS = 120_000;
const originalFetch = globalThis.fetch;
const originalNow = Date.now;

test.beforeEach(async () => {
  fallback.clearAllModelLockouts();
  await resetStorage();
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  Date.now = originalNow;
});

test.after(async () => {
  fallback.clearAllModelLockouts();
  await harness.cleanup();
});

function sseAnswer(): Response {
  const chunk = (delta: object, finish: string | null) =>
    `data: ${JSON.stringify({
      id: "chatcmpl-23895",
      object: "chat.completion.chunk",
      model: MODEL,
      choices: [{ index: 0, delta, finish_reason: finish }],
    })}\n\n`;
  return new Response(
    `${chunk({ role: "assistant", content: "ok" }, null)}${chunk({}, "stop")}data: [DONE]\n\n`,
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

function neverAnswers(init: RequestInit): Promise<Response> {
  return new Promise<Response>((_resolve, reject) => {
    const abort = () => reject(new DOMException("aborted", "AbortError"));
    if (init.signal?.aborted) return abort();
    init.signal?.addEventListener("abort", abort, { once: true });
  });
}

/** Records who was called ("account-1", "openai", ...) and stalls the callers in `slow`. */
function mockUpstream(slow: Set<string>): string[] {
  const calls: string[] = [];
  globalThis.fetch = async (_url, init = {}) => {
    const caller = String(new Headers(init.headers).get("authorization") ?? "").replace(
      /^Bearer sk-23895-/,
      ""
    );
    calls.push(caller);
    if (slow.has(caller)) return neverAnswers(init);
    return JSON.parse(String(init.body)).stream ? sseAnswer() : buildOpenAIResponse("ok", MODEL);
  };
  return calls;
}

async function seedAccount(n: number): Promise<{ id: string }> {
  return seedConnection(PROVIDER, {
    apiKey: `sk-23895-account-${n}`,
    name: `account-${n}`,
    priority: n,
    providerSpecificData: { timeoutMs: 60 },
  });
}

async function ask(model: string, stream: boolean): Promise<number> {
  const response = await handleChat(
    buildRequest({ body: { model, stream, messages: [{ role: "user", content: "hello" }] } })
  );
  await response.text();
  return response.status;
}

const askDirect = (stream: boolean) => ask(`${PROVIDER}/${MODEL}`, stream);
const lockOf = (connection: { id: string }) =>
  fallback.getModelLockoutInfo(PROVIDER, connection.id, MODEL);

test("streaming: the first slow answer locks nothing, the second in a row locks the model", async () => {
  // A lock longer than the cooldown wait (90s) is answered at once; a shorter one is waited out.
  await settingsDb.updateSettings({
    resilienceSettings: { connectionCooldown: { apikey: { baseCooldownMs: 100_000 } } },
  });
  const account = await seedAccount(1);
  const calls = mockUpstream(new Set(["account-1"]));

  assert.equal(await askDirect(true), 504);
  assert.equal(lockOf(account), null, "one slow answer must not block the next request");

  assert.equal(await askDirect(true), 504, "the second request still reached the provider");
  const lock = lockOf(account);
  assert.ok(lock, "the second slow answer in a row locks the model");
  assert.ok(lock.remainingMs <= TWO_MINUTES_MS);
  assert.equal(fallback.isModelLocked(PROVIDER, account.id, "another-model"), false);

  const callsBefore = calls.length;
  assert.equal(await askDirect(true), 429);
  assert.equal(calls.length, callsBefore, "a locked model is not called");
});

test("streaming: an answer in between starts the count over", async () => {
  const account = await seedAccount(1);
  const slow = new Set(["account-1"]);
  mockUpstream(slow);

  assert.equal(await askDirect(true), 504);
  slow.clear();
  assert.equal(await askDirect(true), 200);
  slow.add("account-1");
  assert.equal(await askDirect(true), 504);
  assert.equal(lockOf(account), null);
});

test("non-streaming: the second account answers on the first and on the second slow answer", async () => {
  await seedAccount(1);
  await seedAccount(2);
  const calls = mockUpstream(new Set(["account-1"]));

  assert.equal(await askDirect(false), 200);
  assert.equal(calls.at(-1), "account-2");

  // Past the short lock of the first slow answer, the first account is tried again.
  Date.now = () => originalNow() + 60_000;
  const callsBefore = calls.length;
  assert.equal(await askDirect(false), 200);
  assert.ok(calls.slice(callsBefore).includes("account-1"));
  assert.equal(calls.at(-1), "account-2");
});

const timeoutAfter = (ms: number) =>
  `[504]: Upstream request did not return response headers after ${ms}ms (${PROVIDER}/${MODEL})`;

/** One slow answer with the given deadline; streaming ones carry the `upstream_timeout` type. */
function markSlowAnswer(connectionId: string, deadlineMs: number, streaming: boolean) {
  return auth.markAccountUnavailable(
    connectionId,
    504,
    timeoutAfter(deadlineMs),
    PROVIDER,
    MODEL,
    null,
    streaming ? { structuredError: { type: "upstream_timeout" } } : {}
  );
}

function setClock(ms: number) {
  Date.now = () => ms;
}

test("requests that are slow together count as one slow answer", async () => {
  const account = await seedAccount(1);
  const start = originalNow();

  setClock(start + 20_000);
  await markSlowAnswer(account.id, 20_000, true);
  setClock(start + 21_000);
  await markSlowAnswer(account.id, 20_000, true);
  assert.equal(lockOf(account), null, "the second request was already running");

  setClock(start + 41_000);
  await markSlowAnswer(account.id, 20_000, true);
  assert.equal(lockOf(account)?.remainingMs, 20_000, "this one started after the first timeout");
});

test("non-streaming: a repeated slow answer rotates only while another account is free", async () => {
  const first = await seedAccount(1);
  const start = originalNow();

  setClock(start + 20_000);
  const once = await markSlowAnswer(first.id, 20_000, false);
  assert.equal(once.shouldFallback, true, "the first slow answer keeps today's retry");
  assert.ok(once.cooldownMs > 0 && once.cooldownMs <= 5_000, `got ${once.cooldownMs}ms`);

  setClock(start + 60_000);
  const alone = await markSlowAnswer(first.id, 20_000, false);
  assert.equal(alone.shouldFallback, false, "no other account: answer the 504 now");
  assert.equal(alone.cooldownMs, 20_000, "the lock starts at the deadline that passed");

  const second = await seedAccount(2);
  setClock(start + 160_000);
  assert.equal((await markSlowAnswer(first.id, 20_000, false)).shouldFallback, true);

  // The second account becomes slow too, while the first one is locked.
  setClock(start + 165_000);
  await markSlowAnswer(second.id, 20_000, false);
  setClock(start + 190_000);
  assert.equal((await markSlowAnswer(second.id, 20_000, false)).shouldFallback, false);
});

test("a deadline longer than two minutes still locks for two minutes", async () => {
  const account = await seedAccount(1);
  const start = originalNow();
  await markSlowAnswer(account.id, 600_000, true);
  setClock(start + 700_000);
  assert.equal((await markSlowAnswer(account.id, 600_000, true)).cooldownMs, TWO_MINUTES_MS);
});

test("a local endpoint keeps its own limit of a few seconds", async () => {
  const local = await seedConnection(PROVIDER, {
    apiKey: "sk-23895-local",
    name: "local",
    providerSpecificData: { baseUrl: "http://127.0.0.1:11434/v1" },
  });
  const start = originalNow();
  await markSlowAnswer(local.id, 20_000, true);
  setClock(start + 60_000);
  const { cooldownMs } = await markSlowAnswer(local.id, 20_000, true);
  assert.ok(
    cooldownMs > 0 && cooldownMs <= PROVIDER_PROFILES.local.rateLimitCooldown,
    `got ${cooldownMs}ms`
  );
});
