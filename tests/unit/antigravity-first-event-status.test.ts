// A first-event failure that is not a deadline keeps its own status and cause on the chat route.
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("antigravity-first-event-status");
const providersDb = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { seedAntigravityIdeVersionCache, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { BaseExecutor, buildRequest, resetStorage, settingsDb } = harness;

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
  // No cooldown wait and restart: the answer under test is the first one.
  await settingsDb.updateSettings({ requestRetry: 0 });
  seedAntigravityIdeVersionCache("2026.10.24-test");
  seedAntigravityCliVersionCache("2026.10.24-test");
  await providersDb.createProviderConnection({
    provider: "agy",
    authType: "oauth",
    name: "first-event",
    email: "first-event@example.test",
    accessToken: "test-access-token",
    refreshToken: "test-refresh-token",
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { projectId: "project-test" },
  });
});

test.after(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await harness.cleanup();
});

/** Each generation call takes the next body; the last one repeats. */
async function chat(bodies: string | string[], stream = false) {
  const queue = [bodies].flat();
  let calls = 0;
  globalThis.fetch = async (url) => {
    if (!String(url).includes(":streamGenerateContent")) {
      return new Response("{}", { status: 404 });
    }
    const body = queue[Math.min(calls++, queue.length - 1)];
    const wire =
      body === RESET
        ? new ReadableStream({ start: (c) => c.error(new TypeError("socket reset")) })
        : new TextEncoder().encode(body);
    return new Response(wire, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  };
  const response = await POST(
    buildRequest({
      body: {
        model: "agy/gemini-3.8-flash-high",
        stream,
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );
  return { status: response.status, text: await response.text(), calls };
}

const RESET = "reset";
const sse = (payload: object) => `data: ${JSON.stringify(payload)}\n\n`;
const ANSWER = sse({
  response: {
    candidates: [{ content: { parts: [{ text: "full answer" }] }, finishReason: "STOP" }],
  },
});

test("an error frame as the first event is not reported as a silent upstream", async () => {
  const frame = sse({ error: { code: 500, message: "backend exploded", status: "INTERNAL" } });
  const { status, text } = await chat(frame);
  assert.doesNotMatch(text, /sent no SSE event/);
  assert.match(text, /backend exploded/);
  assert.equal(status, 502, text);
});

test("a stream that closes with no event is not reported as a silent upstream", async () => {
  const { status, text } = await chat("");
  assert.doesNotMatch(text, /sent no SSE event/);
  assert.match(text, /ended before producing/);
  assert.equal(status, 502);
});

test("an early close is retried once on the same account, like other early 502s", async () => {
  const { status, text, calls } = await chat(["", ANSWER]);
  assert.equal(calls, 2);
  assert.equal(status, 200);
  assert.match(text, /full answer/);
});

test("a complete stream ends as before", async () => {
  const { status, text, calls } = await chat(ANSWER);
  assert.equal(calls, 1);
  assert.equal(status, 200);
  assert.match(text, /full answer/);
  assert.match(text, /"finish_reason":"stop"/);
});

test("a streaming request gets the cause in its error frame", async () => {
  const frame = sse({ error: { code: 500, message: "backend exploded", status: "INTERNAL" } });
  const { text } = await chat(frame, true);
  assert.doesNotMatch(text, /sent no SSE event/);
  assert.match(text, /backend exploded/);
});

test("a socket reset before the first event is not reported as a silent upstream", async () => {
  const { text } = await chat(RESET);
  assert.doesNotMatch(text, /sent no SSE event/);
  assert.match(text, /socket reset/);
});
