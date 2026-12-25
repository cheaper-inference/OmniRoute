/**
 * An automated probe never takes the emergency model swap.
 *
 * The dashboard's account test ("Test message"), the combo live test and assessments
 * check one provider/account. When that account answered 402 (out of credit), the
 * emergency fallback used to reroute the probe to the free fallback model and the test
 * showed that model's answer as the account's, so an exhausted account looked healthy.
 * Ordinary traffic keeps the swap.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("emergency-fallback-skips-probes");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { buildInternalChatRequest } = await import("../../src/lib/api/modelTestRunner.ts");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedConnection, settingsDb } =
  harness;

const MODEL = "fireworks/gpt-oss-120b";
const calls: string[] = [];

function upstreamOf(url: unknown): string | null {
  const target = String(url);
  if (target.includes("fireworks")) return "fireworks";
  if (target.includes("nvidia")) return "nvidia"; // the emergency fallback provider
  return null;
}

function stubUpstreams() {
  calls.length = 0;
  globalThis.fetch = (async (url: unknown) => {
    const upstream = upstreamOf(url);
    if (!upstream) return Response.json({ data: [] });
    calls.push(upstream);
    if (upstream === "fireworks") {
      return Response.json(
        { error: { message: "Insufficient credits", type: "insufficient_quota" } },
        { status: 402 }
      );
    }
    return Response.json({
      id: "chatcmpl-nvidia",
      object: "chat.completion",
      choices: [
        { index: 0, message: { role: "assistant", content: "nvidia" }, finish_reason: "stop" },
      ],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    });
  }) as typeof fetch;
}

const body = () => ({
  model: MODEL,
  messages: [{ role: "user", content: `What is 1 + 1? ${crypto.randomUUID()}` }],
  max_tokens: 16,
  stream: false,
});

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({ requestRetry: 0 });
});

test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("ordinary traffic still takes the emergency model swap on 402", async () => {
  await seedConnection("fireworks");
  await seedConnection("nvidia");
  stubUpstreams();
  const response = await handleChat(buildRequest({ body: body() }));
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.equal(JSON.parse(text).choices[0].message.content, "nvidia");
  assert.ok(response.headers.get("x-omniroute-emergency-fallback"));
});

test("an account test pinned to an out-of-credit connection reports the 402", async () => {
  const pinned = await seedConnection("fireworks");
  await seedConnection("nvidia");
  stubUpstreams();
  const request = buildInternalChatRequest(body(), new AbortController().signal, pinned.id);
  const response = await handleChat(request);
  const text = await response.text();
  assert.equal(response.status, 402, text);
  assert.equal(response.headers.get("x-omniroute-emergency-fallback"), null);
  assert.ok(calls.includes("fireworks"), `fireworks upstream was not called: ${calls.join(",")}`);
  assert.ok(!calls.includes("nvidia"), `probe was served by the fallback: ${calls.join(",")}`);
});
