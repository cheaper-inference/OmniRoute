// A combo with no target that accepts the media and calls tools: what the refusal says, and the
// opt-out in the Auto strategy.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-media-tools-refusal");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { saveModelsDevCapabilities } = await import("../../src/lib/modelsDevSync.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

let calls: string[] = [];
const fakeFetch = (async (_input: string | URL | Request, init?: RequestInit) => {
  const model = typeof init?.body === "string" ? JSON.parse(init.body).model : undefined;
  if (!model) return Response.json({});
  calls.push(model);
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

function capabilities(toolCall: boolean, inputs: string[]) {
  return {
    tool_call: toolCall,
    reasoning: null,
    attachment: inputs.length > 1,
    structured_output: null,
    temperature: null,
    modalities_input: JSON.stringify(inputs),
    modalities_output: JSON.stringify(["text"]),
    knowledge_cutoff: null,
    release_date: null,
    last_updated: null,
    status: null,
    family: null,
    open_weights: null,
    limit_context: 128000,
    limit_input: null,
    limit_output: null,
    interleaved_field: null,
  };
}

const IMAGE = { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } };
const AUDIO = { type: "input_audio", input_audio: { data: "UklGRg==", format: "wav" } };

async function askWithTools(
  models: string[],
  media: unknown,
  { strategy = "priority", config = {} as Record<string, unknown> } = {}
) {
  saveModelsDevCapabilities({
    openai: {
      "sees-only": capabilities(false, ["text", "image"]),
      "hears-only": capabilities(false, ["text", "audio"]),
      "acts-only": capabilities(true, ["text"]),
    },
  });
  await harness.settingsDb.updateSettings({
    modalityBridgeVisionEnabled: false,
    modalityBridgeAudioEnabled: false,
  });
  await harness.seedConnection("openai", { apiKey: "sk-test-0000" });
  await harness.combosDb.createCombo({
    name: "mixed",
    strategy,
    config: { maxRetries: 0, ...config },
    models: models.map((model) => `openai/${model}`),
  });
  calls = [];
  const response = await route.POST(
    harness.buildRequest({
      body: {
        model: "mixed",
        stream: false,
        messages: [{ role: "user", content: [{ type: "text", text: "what is this" }, media] }],
        tools: [{ type: "function", function: { name: "lookup", parameters: { type: "object" } } }],
      },
    })
  );
  const body = await response.json();
  return { status: response.status, message: String(body.error?.message ?? ""), calls };
}

test("the refusal names the media that the tool-calling target cannot read", async () => {
  const image = await askWithTools(["sees-only", "acts-only"], IMAGE);
  assert.equal(image.status, 400, image.message);
  assert.match(image.message, /supports both tool calling and image input/);
});

test("the refusal names audio when the request carries audio", async () => {
  const audio = await askWithTools(["hears-only", "acts-only"], AUDIO);
  assert.equal(audio.status, 400, audio.message);
  assert.match(audio.message, /supports both tool calling and audio input/);
  assert.deepEqual(audio.calls, []);
});

test("the refusal names only tool calling when no target calls tools", async () => {
  const alone = await askWithTools(["sees-only"], IMAGE);
  assert.equal(alone.status, 400, alone.message);
  assert.match(alone.message, /supports tool calling; request carried 1 tools/);
});

test("Auto with compatFilterFailOpen still sends the image to the target that sees", async () => {
  const answer = await askWithTools(["sees-only"], IMAGE, {
    strategy: "auto",
    config: { compatFilterFailOpen: true },
  });
  assert.equal(answer.status, 200, answer.message);
  assert.deepEqual(answer.calls, ["sees-only"]);
});
