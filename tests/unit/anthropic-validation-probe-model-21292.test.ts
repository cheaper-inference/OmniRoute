/**
 * #21292: the Anthropic-format key-validation probe must not fall back to the retired
 * Claude 3.5 models (Anthropic answers them with 404). The fallback is claude-haiku-5-5,
 * and a connection's validationModelId still wins.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { validateAnthropicCompatibleProvider, validateAnthropicLikeProvider } =
  await import("../../src/lib/providers/validation/anthropicFormat.ts");

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

/** Answers every GET with 404 and records the `model` of every POST probe. */
function recordProbeModels(): string[] {
  const models: string[] = [];
  globalThis.fetch = (async (_url: string, init: RequestInit = {}) => {
    if (String(init.method || "GET").toUpperCase() !== "POST") {
      return new Response("not found", { status: 404 });
    }
    models.push(JSON.parse(String(init.body)).model);
    return Response.json({ type: "message", content: [{ type: "text", text: "ok" }] });
  }) as typeof fetch;
  return models;
}

test("anthropic-compatible probe defaults to claude-haiku-5-5 (#21292)", async () => {
  const models = recordProbeModels();
  const result = await validateAnthropicCompatibleProvider({
    apiKey: "sk-test",
    providerSpecificData: { baseUrl: "https://gw.example.com/v1" },
  });
  assert.equal(result.valid, true, String(result.error));
  assert.deepEqual(models, ["claude-haiku-5-5"]);
});

test("anthropic-compatible probe still uses the connection's validationModelId (#21292)", async () => {
  const models = recordProbeModels();
  const result = await validateAnthropicCompatibleProvider({
    apiKey: "sk-test",
    providerSpecificData: { baseUrl: "https://gw.example.com/v1", validationModelId: "my-claude" },
  });
  assert.equal(result.valid, true, String(result.error));
  assert.deepEqual(models, ["my-claude"]);
});

test("anthropic-like probe falls back to claude-haiku-5-5 when no model is set (#21292)", async () => {
  const models = recordProbeModels();
  const baseUrl = "https://api.example.com/v1/messages";
  // validation.ts passes null when the registry entry has no model; a direct call may omit it.
  for (const modelId of [undefined, null]) {
    const result = await validateAnthropicLikeProvider({ apiKey: "sk-test", baseUrl, modelId });
    assert.equal(result.valid, true, String(result.error));
  }
  assert.deepEqual(models, ["claude-haiku-5-5", "claude-haiku-5-5"]);
});

test("anthropic-like probe: validationModelId wins over the registry model (#21292)", async () => {
  const models = recordProbeModels();
  const result = await validateAnthropicLikeProvider({
    apiKey: "sk-test",
    baseUrl: "https://api.example.com/v1/messages",
    modelId: "registry-model",
    providerSpecificData: { validationModelId: "my-claude" },
  });
  assert.equal(result.valid, true, String(result.error));
  assert.deepEqual(models, ["my-claude"]);
});
