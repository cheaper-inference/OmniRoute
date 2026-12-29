// A request that already called the provider and is restarted after a short cooldown must not
// repeat the executor's own same-URL 429 retries. A request that has only waited so far keeps
// them. Every other retry of the executor stays as it is.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-restart-pass-429");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { POST: POST_MESSAGES } = await import("../../src/app/api/v1/messages/route.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { upstreamRetryOptions } = await import("../../src/sse/handlers/chatDispatch.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const {
  BaseExecutor,
  buildOpenAIResponse,
  buildRequest,
  resetStorage,
  seedConnection,
  settingsDb,
} = harness;
const originalWafDelayMs = BaseExecutor.WAF_RETRY_CONFIG.delayMs;

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  BaseExecutor.WAF_RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
});

test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  BaseExecutor.WAF_RETRY_CONFIG.delayMs = originalWafDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

type Sent = { url: string; key: string; speed: unknown; at: number };

const rateLimited = () =>
  Response.json({ error: { message: "Rate limit reached" } }, { status: 429 });

async function seedKeys(provider: string, keys: number) {
  for (let i = 1; i <= keys; i++) {
    await seedConnection(provider, { name: `${provider}-${i}`, apiKey: `sk-test-000${i}` });
  }
}

/** Records every upstream chat call. `reply` gets the 1-based number of the call. */
function fakeUpstream(reply: (call: number) => Response) {
  const sent: Sent[] = [];
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const body = typeof init?.body === "string" ? JSON.parse(init.body) : {};
    if (!body.messages) return Response.json({ data: [] });
    const headers = new Headers(init?.headers);
    sent.push({
      url: String(url),
      key: headers.get("authorization") ?? headers.get("x-api-key") ?? "",
      speed: body.speed,
      at: performance.now(),
    });
    return reply(sent.length);
  }) as typeof fetch;
  return sent;
}

async function send(model: string, stream = false) {
  return post(POST, {
    body: {
      model,
      stream,
      messages: [{ role: "user", content: `hi ${crypto.randomUUID()}` }],
    },
  });
}

async function post(route: typeof POST, request: Parameters<typeof buildRequest>[0]) {
  const response = await route(buildRequest(request));
  await response.text();
  return response.status;
}

/** Calls after the first cooldown wait: the calls of the restarted passes. */
function afterFirstWait(sent: Sent[]) {
  const first = sent.findIndex((call, i) => i > 0 && call.at - sent[i - 1].at > 1000);
  return first < 0 ? [] : sent.slice(first);
}

/** A restarted pass must send a key once, so two calls of one key are a cooldown apart. */
function assertNoQuickRepeat(calls: Sent[]) {
  for (const key of new Set(calls.map((call) => call.key))) {
    const times = calls.filter((call) => call.key === key).map((call) => call.at);
    for (let i = 1; i < times.length; i++) {
      assert.ok(times[i] - times[i - 1] > 1000, `a restarted pass sent ${key} twice in a row`);
    }
  }
}

for (const stream of [false, true]) {
  test(`one key: 3 calls on the first pass, then one call for each restart (stream: ${stream})`, async (t) => {
    await seedKeys("openai", 1);
    const sent = fakeUpstream(rateLimited);
    const status = await send("openai/gpt-4.1", stream);
    if (!stream) assert.equal(status, 429);
    t.diagnostic(`calls with 1 key, stream ${stream}: ${sent.length}`);
    assert.equal(sent.length, 6);
    assertNoQuickRepeat(afterFirstWait(sent));
  });
}

test("three keys: 9 calls on the first pass, then one call per key and restart", async (t) => {
  await seedKeys("openai", 3);
  const sent = fakeUpstream(rateLimited);
  assert.equal(await send("openai/gpt-4.1"), 429);
  t.diagnostic(`calls with 3 keys: ${sent.length}`);
  const restarted = afterFirstWait(sent);
  assert.equal(sent.length - restarted.length, 9);
  assert.equal(new Set(restarted.map((call) => call.key)).size, 3);
  assert.ok(restarted.length <= 9, `${restarted.length} calls after the first pass`);
  assertNoQuickRepeat(restarted);
});

test("a first pass keeps the same-URL retries", async () => {
  await settingsDb.updateSettings({ requestRetry: 0 });
  await seedKeys("openai", 3);
  const sent = fakeUpstream(rateLimited);
  assert.equal(await send("openai/gpt-4.1"), 429);
  assert.equal(sent.length, 3 * (BaseExecutor.RETRY_CONFIG.maxAttempts + 1));
});

test("three keys cooling down: the first pass that calls the provider keeps its retries", async (t) => {
  await settingsDb.updateSettings({ requestRetry: 2 });
  const rateLimitedUntil = new Date(Date.now() + 2000).toISOString();
  for (let i = 1; i <= 3; i++) {
    await seedConnection("openai", {
      name: `openai-${i}`,
      apiKey: `sk-test-000${i}`,
      rateLimitedUntil,
    });
  }
  const sent = fakeUpstream(rateLimited);
  const start = performance.now();
  assert.equal(await send("openai/gpt-4.1"), 429);
  const seconds = ((performance.now() - start) / 1000).toFixed(1);
  t.diagnostic(`3 keys cooling down: ${sent.length} calls, gave up after ${seconds} s`);
  assert.ok(sent[0].at - start > 500, "the request did not wait before its first call");
  // Wait 1 of 2 had no call before it, wait 2 did.
  const restarted = afterFirstWait(sent);
  assert.equal(sent.length - restarted.length, 3 * (BaseExecutor.RETRY_CONFIG.maxAttempts + 1));
  assert.ok(restarted.length >= 1 && restarted.length <= 3, `${restarted.length} calls`);
  assertNoQuickRepeat(restarted);
});

test("a dispatch that sent nothing does not count as a call", () => {
  const request = {};
  const skip = (pass: number, upstreamDispatchedAt: number | null) =>
    upstreamRetryOptions(request, pass, { upstreamDispatchedAt }).skipSameUrl429Retry;
  assert.equal(skip(0, null), false);
  assert.equal(skip(1, 1), false);
  assert.equal(skip(1, 1), false);
  assert.equal(skip(2, 1), true);
});

test("a restarted pass still falls back to the next base URL", async () => {
  await settingsDb.updateSettings({ requestRetry: 1 });
  await seedKeys("pollinations", 1);
  const executor = await getExecutor("pollinations");
  const config = executor.config;
  const [first, second] = ["https://one.example/v1", "https://two.example/v1"];
  executor.config = { ...config, baseUrls: [first, second] };
  try {
    // First pass: 3 calls to each URL. Restarted pass: the first URL, then the second.
    const sent = fakeUpstream((call) => (call === 8 ? buildOpenAIResponse("ok") : rateLimited()));
    assert.equal(await send("pollinations/openai"), 200);
    assert.deepEqual(
      afterFirstWait(sent).map((call) => call.url),
      [first, second]
    );
  } finally {
    executor.config = config;
  }
});

test("a restarted pass still retries a content-blocked 400 on the same URL", async () => {
  await settingsDb.updateSettings({ requestRetry: 1 });
  await seedKeys("agentrouter", 1);
  const blocked = () => Response.json({ error: { message: "content_blocked" } }, { status: 400 });
  const sent = fakeUpstream((call) =>
    call <= 3 ? rateLimited() : call === 4 ? blocked() : buildOpenAIResponse("ok")
  );
  assert.equal(await send("agentrouter/claude-opus-4-6"), 200);
  assert.equal(sent.length, 5);
  assert.equal(afterFirstWait(sent).length, 2);
});

test("a restarted pass still drops a refused Claude feature and sends again", async () => {
  await settingsDb.updateSettings({ requestRetry: 1 });
  await seedKeys("anthropic", 1);
  const claudeOk = () =>
    Response.json({
      id: "msg_1",
      type: "message",
      role: "assistant",
      model: "claude-sonnet-4-5",
      content: [{ type: "text", text: "ok" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 1, output_tokens: 1 },
    });
  // First pass: fast speed, then standard speed 3 times. Call 6 is the restarted pass's resend.
  const sent = fakeUpstream((call) => (call === 6 ? claudeOk() : rateLimited()));
  const status = await post(POST_MESSAGES, {
    url: "http://localhost/v1/messages",
    headers: { "anthropic-version": "2023-06-01" },
    body: {
      model: "anthropic/claude-sonnet-4-5",
      max_tokens: 16,
      speed: "fast",
      stream: false,
      messages: [{ role: "user", content: "hi" }],
    },
  });
  assert.equal(status, 200);
  assert.deepEqual(
    afterFirstWait(sent).map((call) => call.speed),
    ["fast", undefined]
  );
});
