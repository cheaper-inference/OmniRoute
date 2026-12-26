import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

const testDataDir = mkdtempSync(join(tmpdir(), "omni-hetzner-qwen38-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getProviderModels } = await import("../../open-sse/config/providerModels.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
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

// Hetzner answers 400 to a level Qwen4 35B does not list, so every other level has to be mapped.
for (const [requested, expected] of [
  ["none", "none"],
  ["minimal", "low"],
  ["low", "low"],
  ["medium", "high"],
  ["high", "high"],
  ["xhigh", "xhigh"],
  ["max", "xhigh"],
]) {
  test(`Hetzner Qwen4 35B sends ${expected} for ${requested}`, async (t) => {
    const sent = await captureOutbound(t, "hetzner", "Qwen/Qwen4-35B-A3B", {
      reasoning_effort: requested,
    });
    assert.equal(sent.reasoning_effort, expected);
  });
}

test("Hetzner Qwen4 35B sends none for the legacy off switch", async (t) => {
  const sent = await captureOutbound(t, "hetzner", "Qwen/Qwen4-35B-A3B", {
    enable_thinking: false,
    thinking_budget: 8192,
  });
  assert.equal(sent.reasoning_effort, "none");
  assert.equal(Object.hasOwn(sent, "enable_thinking"), false);
  assert.equal(Object.hasOwn(sent, "thinking_budget"), false);
});

test("Hetzner Qwen4 35B keeps an explicit effort over the legacy off switch", async (t) => {
  const sent = await captureOutbound(t, "hetzner", "Qwen/Qwen4-35B-A3B", {
    enable_thinking: false,
    reasoning_effort: "low",
  });
  assert.equal(sent.reasoning_effort, "low");
  assert.equal(Object.hasOwn(sent, "enable_thinking"), false);
});

for (const effort of ["none", "minimal", "low", "medium", "high", "xhigh", "max"]) {
  test(`Hetzner Bienenelfe 1 keeps ${effort}`, async (t) => {
    const sent = await captureOutbound(t, "hetzner", "Aleph-Alpha/Bienenelfe-1", {
      reasoning_effort: effort,
    });
    assert.equal(sent.reasoning_effort, effort);
  });
}

for (const [requested, expected] of [
  ["none", "low"],
  ["medium", "high"],
  ["xhigh", "max"],
]) {
  test(`Hetzner GLM 5.3 Flash sends ${expected} for ${requested}`, async (t) => {
    const sent = await captureOutbound(t, "hetzner", "zai-org/GLM-5.3-Flash", {
      reasoning_effort: requested,
    });
    assert.equal(sent.reasoning_effort, expected);
  });
}

for (const model of ["Qwen/Qwen4-35B-A3B", "Aleph-Alpha/Bienenelfe-1"]) {
  test(`Hetzner ${model} never turns auto into no reasoning`, async (t) => {
    const sent = await captureOutbound(t, "hetzner", model, { reasoning_effort: "auto" });
    assert.notEqual(sent.reasoning_effort, "none");
    assert.notEqual(sent.reasoning_effort, "auto");
  });
}

// https://docs.hetzner.com/ai/inference-api/models/models-and-licences/ (names, reasoning levels)
// https://docs.hetzner.com/ai/inference-api/api-usage/limits/ (context window, output tokens)
// https://docs.hetzner.com/ai/inference-api/api-usage/compatibility/ (image and video input)
test("Hetzner lists the chat models of its current documentation", () => {
  const catalog = getProviderModels("hetzner").map((model) => ({
    id: model.id,
    contextLength: model.contextLength,
    maxOutputTokens: model.maxOutputTokens,
    vision: model.supportsVision,
    video: model.supportsVideo === true,
    reasoning: model.supportsReasoning,
    efforts: model.supportedThinkingEfforts,
    prefixOnly: model.requiresProviderPrefix,
  }));
  const shared = { maxOutputTokens: 65536, reasoning: true, prefixOnly: true };
  assert.deepEqual(catalog, [
    {
      ...shared,
      id: "zai-org/GLM-5.3",
      contextLength: 1048576,
      vision: false,
      video: false,
      efforts: ["low", "high", "max"],
    },
    {
      ...shared,
      id: "zai-org/GLM-5.3-Flash",
      contextLength: 1048576,
      vision: true,
      video: false,
      efforts: ["low", "high", "max"],
    },
    {
      ...shared,
      id: "Qwen/Qwen4-35B-A3B",
      contextLength: 1048576,
      vision: true,
      video: true,
      efforts: ["none", "low", "high", "xhigh"],
    },
    {
      ...shared,
      id: "Aleph-Alpha/Bienenelfe-1",
      contextLength: 262144,
      vision: false,
      video: false,
      efforts: ["none", "minimal", "low", "medium", "high", "xhigh", "max"],
    },
  ]);
});

test("a bare id never selects Hetzner, even when its imported list has the model", async () => {
  const ids = getProviderModels("hetzner").map(({ id }) => id);
  const connection = await providersDb.createProviderConnection({
    provider: "hetzner",
    authType: "apikey",
    name: "hetzner-routing-test",
    apiKey: "test-key",
    isActive: true,
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    "hetzner",
    String(connection.id),
    ids.map((id) => ({ id, name: id, supportedEndpoints: ["chat"] }))
  );

  for (const id of ids) {
    assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(id), ["hetzner"]);
    const bare = (await getModelInfoCore(id, null)) as {
      provider: string | null;
      failoverTargets?: unknown[];
    };
    assert.notEqual(bare.provider, "hetzner", id);
    assert.doesNotMatch(JSON.stringify(bare.failoverTargets ?? []), /hetzner/, id);

    const prefixed = await getModelInfoCore(`hetzner/${id}`, null);
    assert.equal(prefixed.provider, "hetzner", id);
    assert.equal(prefixed.model, id);
  }
});
