// An image request with tools must not go to a combo target that sees images but cannot call tools.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-image-and-tools");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { saveModelsDevCapabilities } = await import("../../src/lib/modelsDevSync.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

// Background reads of the chat route can run past a test: the fake fetch stays for the whole file.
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

function capabilities(toolCall: boolean, image: boolean) {
  return {
    tool_call: toolCall,
    reasoning: null,
    attachment: image,
    structured_output: null,
    temperature: null,
    modalities_input: JSON.stringify(image ? ["text", "image"] : ["text"]),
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

const TOOLS = [{ type: "function", function: { name: "lookup", parameters: { type: "object" } } }];
const IMAGE = [
  { type: "text", text: "what is this" },
  { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
];

async function ask(
  models: string[],
  { image = true, tools = true, config = {} as Record<string, unknown> } = {}
) {
  saveModelsDevCapabilities({
    openai: {
      "sees-only": capabilities(false, true),
      "acts-only": capabilities(true, false),
      "does-both": capabilities(true, true),
    },
  });
  await harness.seedConnection("openai", { apiKey: "sk-test-0000" });
  await harness.combosDb.createCombo({
    name: "mixed",
    strategy: "priority",
    config: { maxRetries: 0, ...config },
    models: models.map((model) => `openai/${model}`),
  });
  calls = [];
  const response = await route.POST(
    harness.buildRequest({
      body: {
        model: "mixed",
        stream: false,
        messages: [{ role: "user", content: image ? IMAGE : "hi" }],
        ...(tools ? { tools: TOOLS } : {}),
      },
    })
  );
  const body = await response.json();
  return { status: response.status, message: String(body.error?.message ?? ""), calls };
}

test("image with tools is refused when no target can do both", async () => {
  const answer = await ask(["sees-only", "acts-only"]);
  assert.deepEqual(answer.calls, []);
  assert.equal(answer.status, 400, answer.message);
  assert.match(answer.message, /supports both tool calling and image input/);
});

test("image with tools goes to the target that can do both", async () => {
  const answer = await ask(["sees-only", "acts-only", "does-both"]);
  assert.equal(answer.status, 200, answer.message);
  assert.deepEqual(answer.calls, ["does-both"]);
});

test("image without tools still goes to the target that sees", async () => {
  const answer = await ask(["sees-only", "acts-only"], { tools: false });
  assert.deepEqual(answer.calls, ["sees-only"]);
});

test("tools without image still go to the target that calls tools", async () => {
  const answer = await ask(["sees-only", "acts-only"], { image: false });
  assert.deepEqual(answer.calls, ["acts-only"]);
});

test("compatFilterFailOpen keeps the target that sees", async () => {
  const answer = await ask(["sees-only", "acts-only"], { config: { compatFilterFailOpen: true } });
  assert.deepEqual(answer.calls, ["sees-only"]);
});
