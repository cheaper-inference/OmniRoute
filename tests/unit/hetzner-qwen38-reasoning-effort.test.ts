import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

const testDataDir = mkdtempSync(join(tmpdir(), "omni-hetzner-qwen38-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getProviderModels } = await import("../../open-sse/config/providerModels.ts");
const { CloudflareAIExecutor } = await import("../../open-sse/executors/cloudflare-ai.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");

test.after(() => {
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true });
});

const MODEL = "Qwen3.8-27B";
const MESSAGES = [{ role: "user", content: "Hello" }];

async function captureOutbound(
  t: TestContext,
  provider: string,
  model: string,
  reasoning: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const credentials = { apiKey: "test-key", providerSpecificData: { accountId: "test-account" } };
  const body = await prepareUpstreamBody({
    translatedBody: { model, messages: MESSAGES, ...reasoning },
    modelToCall: model,
    provider,
    targetFormat: "openai",
    credentials,
    rawBody: { messages: MESSAGES },
  });
  const requests: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    requests.push(JSON.parse(String(init.body)) as Record<string, unknown>);
    return Response.json({ choices: [] });
  });
  const executor =
    provider === "cloudflare-ai" ? new CloudflareAIExecutor() : new DefaultExecutor(provider);
  const result = await executor.execute({ model, stream: false, credentials, body });
  assert.equal(result.response.status, 200);
  assert.equal(requests.length, 1);
  assert.deepEqual(requests[0].messages, MESSAGES);
  return requests[0];
}

for (const [requested, expected] of [
  ["high", "xhigh"],
  ["minimal", "low"],
  ["max", "xhigh"],
  ["ultra", "xhigh"],
  ["none", "none"],
  ["low", "low"],
  ["medium", "medium"],
  ["xhigh", "xhigh"],
]) {
  test(`Hetzner Qwen3.8-27B sends ${expected} for ${requested}`, async (t) => {
    const sent = await captureOutbound(t, "hetzner", MODEL, { reasoning_effort: requested });
    assert.equal(sent.reasoning_effort, expected);
    assert.equal(Object.hasOwn(sent, "enable_thinking"), false);
    assert.equal(Object.hasOwn(sent, "thinking_budget"), false);
  });
}

test("Hetzner Qwen3.8-27B uses the upstream default for auto", async (t) => {
  const sent = await captureOutbound(t, "hetzner", MODEL, { reasoning_effort: "auto" });
  assert.equal(Object.hasOwn(sent, "reasoning_effort"), false, JSON.stringify(sent));
});

test("Hetzner Qwen3.8-27B omits auto with surrounding whitespace", async (t) => {
  const sent = await captureOutbound(t, "hetzner", MODEL, { reasoning_effort: " auto " });
  assert.equal(Object.hasOwn(sent, "reasoning_effort"), false, JSON.stringify(sent));
});

test("Hetzner Qwen3.8-27B leaves an unspecified effort absent", async (t) => {
  const sent = await captureOutbound(t, "hetzner", MODEL, {});
  assert.equal(Object.hasOwn(sent, "reasoning_effort"), false);
});

test("Hetzner Qwen3.8-27B sends none for the legacy off switch", async (t) => {
  const sent = await captureOutbound(t, "hetzner", MODEL, {
    enable_thinking: false,
    thinking_budget: 8192,
  });
  assert.equal(sent.reasoning_effort, "none");
  assert.equal(Object.hasOwn(sent, "enable_thinking"), false);
  assert.equal(Object.hasOwn(sent, "thinking_budget"), false);
});

test("Hetzner maps a vendor-qualified Qwen3.8-27B ID and camel-case effort", async (t) => {
  const sent = await captureOutbound(t, "hetzner", "Qwen/qwen3.8-27b", { reasoningEffort: "high" });
  assert.equal(sent.reasoning_effort, "xhigh");
  assert.equal(Object.hasOwn(sent, "reasoningEffort"), false);
});

test("Cloudflare Qwen3.8-27B still sends low for none", async (t) => {
  const sent = await captureOutbound(t, "cloudflare-ai", "@cf/qwen/qwen3.8-27b", {
    reasoning_effort: "none",
  });
  assert.equal(sent.reasoning_effort, "low");
});

test("Hetzner keeps high for its Qwen3.6 model", async (t) => {
  const sent = await captureOutbound(t, "hetzner", "Qwen/Qwen3.6-35B-A3B-FP8", {
    reasoning_effort: "high",
  });
  assert.equal(sent.reasoning_effort, "high");
});

test("Hetzner advertises the Qwen3.8-27B's vision, limits and native reasoning levels", () => {
  const entry = getProviderModels("hetzner").find(({ id }) => id === MODEL);
  assert.ok(entry);
  assert.equal(entry.supportsVision, true);
  assert.equal(entry.contextLength, 262144);
  assert.equal(entry.maxOutputTokens, 262144);
  assert.equal(entry.supportsReasoning, true);
  assert.deepEqual(entry.supportedThinkingEfforts, ["none", "low", "medium", "xhigh"]);
});
