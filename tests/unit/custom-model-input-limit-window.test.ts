// A custom input limit caps the input only, and reading it does not decode the rows per request.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("custom-model-input-limit");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { addCustomModel, getCustomModelTokenLimits, removeCustomModel } =
  await import("../../src/lib/db/models.ts");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { getModelContextLimit, getResolvedModelCapabilities, resolveInputTokenCapForGate } =
  await import("../../src/lib/modelCapabilities.ts");
const { resolveTokenLimit } = await import("../../open-sse/services/tokenLimit.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

// Background reads of the chat route can run past a test: the fake fetch stays until the cleanup ends.
const realFetch = globalThis.fetch;
let sentMaxTokens: unknown[] = [];
const fakeFetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const body = typeof init?.body === "string" ? JSON.parse(init.body) : null;
  if (!body?.model) return Response.json({});
  sentMaxTokens.push(body.max_tokens);
  const claude = String(input instanceof Request ? input.url : input).includes("anthropic");
  return claude
    ? harness.buildClaudeResponse("ok", body.model)
    : harness.buildOpenAIResponse("ok", body.model);
}) as typeof fetch;
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(async () => {
  try {
    await keepFakeFetch(harness.cleanup);
  } finally {
    globalThis.fetch = realFetch;
  }
});

const MODEL = { provider: "openai", model: "gpt-4.1" };
const custom = (model: string, inputTokenLimit: number, provider = MODEL.provider) =>
  addCustomModel(provider, model, model, "manual", "chat-completions", ["chat"], undefined, {
    inputTokenLimit,
  });

async function ask(words: number, maxTokens?: number, { provider, model } = MODEL) {
  sentMaxTokens = [];
  const response = await route.POST(
    harness.buildRequest({
      body: {
        model: `${provider}/${model}`,
        stream: false,
        max_tokens: maxTokens,
        messages: [{ role: "user", content: "word ".repeat(words) }],
      },
    })
  );
  await response.text();
  return response.status;
}

test("a custom input limit below the window keeps the room for the answer", async () => {
  const builtIn = getResolvedModelCapabilities(MODEL).contextWindow;
  await harness.seedConnection(MODEL.provider, { apiKey: "sk-test-0000" });
  await custom(MODEL.model, 200_000);
  assert.ok(builtIn && builtIn > 200_000);
  assert.equal(getModelContextLimit(MODEL), builtIn);
  assert.equal(resolveInputTokenCapForGate(MODEL), 200_000);
  // About 190k input tokens: under the limit, and the 16000 asked for still fit in the window.
  assert.equal(await ask(152_000, 16_000), 200);
  assert.deepEqual(sentMaxTokens, [16_000]);
});

test("a custom input limit below the window still refuses a longer request", async () => {
  await harness.seedConnection(MODEL.provider, { apiKey: "sk-test-0000" });
  await custom(MODEL.model, 32_000);
  assert.equal(await ask(48_000, 1_000), 400);
  assert.deepEqual(sentMaxTokens, []);
});

test("a small custom input limit does not take the default answer room of a Claude upstream", async () => {
  const id = { provider: "anthropic", model: "my-claude-model" };
  await harness.seedConnection(id.provider, { apiKey: "sk-test-0000" });
  await custom(id.model, 32_000, id.provider);
  // The translator asks for 64000 output tokens when the client sends no max_tokens.
  assert.equal(await ask(3, undefined, id), 200);
  assert.deepEqual(sentMaxTokens, [64_000]);
  assert.equal(await ask(48_000, undefined, id), 400);
});

test("a custom input limit raises a provider default and never becomes an unknown window", async () => {
  const node = "openai-compatible-chat-test";
  const window = resolveTokenLimit("mistral", "my-model").limit;
  assert.equal(resolveTokenLimit("mistral", "my-model").specific, true);
  for (const [limit, expected] of [
    [32_000, window],
    [500_000, 500_000],
  ]) {
    await custom("my-model", limit, "mistral");
    assert.equal(resolveTokenLimit("mistral", "my-model").limit, expected);
    await removeCustomModel("mistral", "my-model");

    await custom("my-model", limit, node);
    const own = resolveTokenLimit(node, "my-model");
    assert.deepEqual([own.specific, own.placeholder], [false, true]);
    assert.equal(getModelContextLimit(node, "my-model"), null);
    assert.equal(resolveInputTokenCapForGate({ provider: node, model: "my-model" }), limit);
    await removeCustomModel(node, "my-model");
  }
});

test("the stored rows are decoded once, and a change counts at once", async (t) => {
  await custom("other-model", 50_000);
  await custom(MODEL.model, 300_000);
  const stored = getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = 'customModels' AND key = ?")
    .get(MODEL.provider) as { value: string };
  const parse = t.mock.method(JSON, "parse");
  for (let i = 0; i < 5; i += 1) {
    assert.equal(getCustomModelTokenLimits([MODEL.provider], MODEL.model).input, 300_000);
  }
  const decodes = parse.mock.calls.filter((call) => call.arguments[0] === stored.value).length;
  parse.mock.restore();
  assert.equal(decodes, 1);

  await removeCustomModel(MODEL.provider, MODEL.model);
  await custom(MODEL.model, 400_000);
  assert.equal(resolveInputTokenCapForGate(MODEL), 400_000);
});
