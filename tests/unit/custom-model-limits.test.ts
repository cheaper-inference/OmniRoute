// The token limits set on a custom model count in the request path, not only in the model list.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("custom-model-limits");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { addCustomModel } = await import("../../src/lib/db/models.ts");
const { setModelContextOverride } = await import("../../src/lib/db/modelContextOverrides.ts");
const { getModelContextLimit, getExplicitModelOutputCap, resolveInputTokenCapForGate } =
  await import("../../src/lib/modelCapabilities.ts");
const { getResolvedModelCapabilitiesWithLimitSources, getResolvedModelCapabilities } =
  await import("../../src/lib/modelCapabilities.ts");
const { createModelCapabilityResolutionSnapshot } =
  await import("../../src/lib/modelCapabilityResolutionSnapshot.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

// Background reads of the chat route can run past a test: the fake fetch stays for the whole file.
let calls = 0;
const fakeFetch = (async (_input: string | URL | Request, init?: RequestInit) => {
  const model = typeof init?.body === "string" ? JSON.parse(init.body).model : undefined;
  if (!model) return Response.json({});
  calls += 1;
  return harness.buildOpenAIResponse("ok", model);
}) as typeof fetch;
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(() => keepFakeFetch(harness.cleanup));

const custom = (provider: string, model: string, limits: Record<string, number>) =>
  addCustomModel(provider, model, model, "manual", "chat-completions", ["chat"], undefined, limits);

async function ask(model: string, words: number) {
  await harness.seedConnection("mistral", { apiKey: "sk-test-0000" });
  calls = 0;
  const response = await route.POST(
    harness.buildRequest({
      body: {
        model,
        stream: false,
        messages: [{ role: "user", content: "word ".repeat(words) }],
      },
    })
  );
  const body = await response.json();
  return { status: response.status, message: String(body.error?.message ?? ""), calls };
}

test("a custom input limit of 500000 lets a 330k token chat go upstream", async () => {
  await custom("mistral", "my-long-model", { inputTokenLimit: 500000 });
  const answer = await ask("mistral/my-long-model", 270_000);
  assert.equal(answer.status, 200, answer.message);
  assert.equal(answer.calls, 1);
});

test("the custom limits win over the built-in ones", async () => {
  const id = { provider: "openai", model: "gpt-4o-mini" };
  const builtIn = getResolvedModelCapabilities(id);
  await custom(id.provider, id.model, { inputTokenLimit: 500000, outputTokenLimit: 1234 });
  assert.notEqual(builtIn.contextWindow, 500000);
  assert.equal(getModelContextLimit(id), 500000);
  assert.equal(resolveInputTokenCapForGate(id), 500000);
  assert.equal(getExplicitModelOutputCap(id), 1234);
  const { capabilities, limitSources } = getResolvedModelCapabilitiesWithLimitSources(id);
  assert.equal(capabilities.maxOutputTokens, 1234);
  assert.equal(limitSources.maxInputTokens, "custom:openai/gpt-4o-mini");
  const snapshot = createModelCapabilityResolutionSnapshot();
  assert.equal(getResolvedModelCapabilities(id, undefined, snapshot).maxInputTokens, 500000);
});

test("a persisted override wins over the custom limit", async () => {
  const id = { provider: "mistral", model: "my-long-model" };
  await custom(id.provider, id.model, { inputTokenLimit: 500000 });
  setModelContextOverride(id.provider, id.model, 200000, "manual");
  assert.equal(getModelContextLimit(id), 200000);
  assert.equal(resolveInputTokenCapForGate(id), 200000);
});

test("the override-free view does not use the custom limit", async () => {
  const id = { provider: "openai", model: "gpt-4o-mini" };
  const builtIn = getResolvedModelCapabilities(id);
  await custom(id.provider, id.model, { inputTokenLimit: 500000 });
  const catalogView = getResolvedModelCapabilities(id, { persistedOverrides: false });
  assert.equal(catalogView.contextWindow, builtIn.contextWindow);
});

test("a row from a model import does not replace the built-in limit", async () => {
  const id = { provider: "openai", model: "gpt-4o-mini" };
  const builtIn = getResolvedModelCapabilities(id);
  await addCustomModel(
    id.provider,
    id.model,
    id.model,
    "imported",
    "chat-completions",
    ["chat"],
    undefined,
    {
      inputTokenLimit: 500000,
    }
  );
  assert.equal(getModelContextLimit(id), builtIn.contextWindow);
});

test("a row saved under the provider alias counts too", async () => {
  await custom("cx", "my-codex-model", { inputTokenLimit: 500000 });
  assert.equal(resolveInputTokenCapForGate({ provider: "codex", model: "my-codex-model" }), 500000);
});
