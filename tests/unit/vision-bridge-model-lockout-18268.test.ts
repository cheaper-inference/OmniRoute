import test from "node:test";
import assert from "node:assert/strict";
import { createProviderConnection } from "@/lib/db/providers";
import { resetDbInstance } from "@/lib/db/core";
import { callVisionModel, type VisionModelConfig } from "@/lib/guardrails/visionBridgeHelpers";
import { isModelLocked } from "@omniroute/open-sse/services/accountFallback.ts";
// With a key or a URL here, the bridge calls the provider itself and sends the bare model id.
for (const name of [
  "OPENAI_API_KEY",
  "VISION_BRIDGE_API_KEY",
  "OPENAI_API_URL",
  "VISION_BRIDGE_BASE_URL",
]) {
  delete process.env[name];
}
test.after(() => resetDbInstance());
test("#18268: model-scoped 400 locks the Vision Bridge model and fallback continues", async () => {
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "vision-lockout",
    apiKey: "sk-vision-lockout",
  });
  const attemptedModels: string[] = [];
  const fetchImpl: typeof fetch = async (_input, init) => {
    const body = JSON.parse(String(init?.body)) as { model: string };
    attemptedModels.push(body.model);
    if (body.model === "openai/gpt-4o-mini")
      return new Response(
        JSON.stringify({
          error: { code: "model_not_supported", message: "The requested model is not supported." },
        }),
        { status: 400, headers: { "x-omniroute-selected-connection-id": connection.id } }
      );
    return Response.json({
      choices: [{ message: { content: "fallback description" } }],
      content: [{ type: "text", text: "fallback description" }],
    });
  };
  const deps = { hasUsableCredentials: async () => true, isModelLocked };
  const config: VisionModelConfig = {
    model: "openai/gpt-4o-mini",
    prompt: "Describe",
    timeoutMs: 30000,
    maxImages: 1,
    fetchImpl,
  };
  assert.equal(
    await callVisionModel(
      "data:image/png;base64,iVBORw0KGgo",
      config,
      undefined,
      { maxFallbackAttempts: 2 },
      deps
    ),
    "fallback description"
  );
  assert.equal(isModelLocked("openai", connection.id, "gpt-4o-mini"), true);
  // The connection's key is saved in the dashboard, so the call goes through OmniRoute itself.
  assert.equal(attemptedModels[0], "openai/gpt-4o-mini");
  assert.equal(attemptedModels.length, 2);
  attemptedModels.length = 0;
  assert.equal(
    await callVisionModel(
      "data:image/png;base64,iVBORw0KGgo",
      config,
      undefined,
      { maxFallbackAttempts: 1 },
      deps
    ),
    "fallback description"
  );
  assert.equal(attemptedModels.length, 1);
  assert.notEqual(attemptedModels[0], "openai/gpt-4o-mini");
});

for (const [refused, message, locked, details] of [
  [
    "parameter",
    "[400]: Unsupported parameter: 'max_tokens' is not supported with this model. Use 'max_completion_tokens' instead.",
    false,
  ],
  ["image", "[400]: This model does not support image input.", false],
  [
    "model name",
    "[400]: The model 'gpt-4o' is not available. Choose one of 'gpt-4.1', 'o3'.",
    true,
  ],
  [
    "model in the upstream details",
    "[400]: Provider returned error",
    true,
    { error: { metadata: { raw: '{"error":{"message":"The model `gpt-4o` does not exist"}}' } } },
  ],
] as const) {
  const effect = locked ? "locks" : "does not lock";
  test(`a refused ${refused} of the describe call ${effect} the Vision Bridge model`, async () => {
    const connection = await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: `vision-refused-${refused}`,
      apiKey: `sk-vision-refused-${refused}`,
    });
    const attemptedModels: string[] = [];
    const fetchImpl: typeof fetch = async (_input, init) => {
      const body = JSON.parse(String(init?.body)) as { model: string };
      attemptedModels.push(body.model);
      if (body.model !== "openai/gpt-4o") {
        return Response.json({
          choices: [{ message: { content: "fallback description" } }],
          content: [{ type: "text", text: "fallback description" }],
        });
      }
      return Response.json(
        { error: { message, type: "invalid_request_error" }, upstream_details: details },
        { status: 400, headers: { "x-omniroute-selected-connection-id": connection.id } }
      );
    };

    assert.equal(
      await callVisionModel(
        "data:image/png;base64,iVBORw0KGgo",
        { model: "openai/gpt-4o", prompt: "Describe", timeoutMs: 30000, maxImages: 1, fetchImpl },
        undefined,
        { maxFallbackAttempts: 2 },
        { hasUsableCredentials: async () => true, isModelLocked }
      ),
      "fallback description"
    );
    assert.equal(attemptedModels[0], "openai/gpt-4o");
    assert.equal(isModelLocked("openai", connection.id, "gpt-4o"), locked);
  });
}
