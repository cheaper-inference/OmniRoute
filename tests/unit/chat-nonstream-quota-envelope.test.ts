import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-nonstream-quota-envelope");
const { buildRequest, handleChat, seedConnection, settingsDb } = harness;
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const model = "gpt-4.1";

test.after(async () => {
  flushProxyLogsSync();
  await harness.cleanup();
});

function chatRequest(prompt: string) {
  return buildRequest({
    body: {
      model: `openai/${model}`,
      stream: false,
      messages: [{ role: "user", content: prompt }],
    },
  });
}

function completion(content: string) {
  return Response.json({
    id: "chatcmpl-quota-test",
    object: "chat.completion",
    model,
    choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
  });
}

test("HTTP 200 quota errors cool only the failing account until its upstream reset", async (t) => {
  await settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  const first = await seedConnection("openai", {
    name: "first",
    apiKey: "sk-quota-first",
    priority: 1,
  });
  const second = await seedConnection("openai", {
    name: "second",
    apiKey: "sk-quota-second",
    priority: 2,
  });
  assert.ok(typeof first.id === "string" && typeof second.id === "string");
  const start = Date.now();
  let now = start;
  t.mock.method(Date, "now", () => now);
  const resetTime = new Date(start + 2 * 60 * 60 * 1000).toISOString();
  const calls: (string | null)[] = [];
  const normalText = "Quota exhausted is a message you might see after reaching your plan limit.";

  t.mock.method(globalThis, "fetch", async (_input: RequestInfo | URL, init?: RequestInit) => {
    const key = new Headers(init?.headers).get("authorization");
    calls.push(key);
    if (key === "Bearer sk-quota-first" && now < Date.parse(resetTime)) {
      return Response.json({
        error: { message: "Daily free quota exceeded", resetAt: resetTime },
      });
    }
    return completion(normalText);
  });

  const firstResponse = await handleChat(chatRequest("first"));
  assert.equal(firstResponse.status, 200);
  assert.deepEqual(calls, ["Bearer sk-quota-first", "Bearer sk-quota-second"]);
  assert.equal((await firstResponse.json()).choices[0].message.content, normalText);

  const cooled = await getProviderConnectionById(first.id);
  assert.equal(cooled?.rateLimitedUntil, resetTime);
  assert.equal(cooled?.isActive, true);
  assert.equal((await getProviderConnectionById(second.id))?.rateLimitedUntil ?? null, null);

  now = Date.parse(resetTime) - 1_000;
  calls.length = 0;
  assert.equal((await handleChat(chatRequest("before reset"))).status, 200);
  assert.deepEqual(calls, ["Bearer sk-quota-second"]);

  now = Date.parse(resetTime) + 1_000;
  calls.length = 0;
  const afterReset = await handleChat(chatRequest("after reset"));
  assert.equal(afterReset.status, 200);
  assert.deepEqual(calls, ["Bearer sk-quota-first"]);
  assert.equal((await afterReset.json()).choices[0].message.content, normalText);
});
