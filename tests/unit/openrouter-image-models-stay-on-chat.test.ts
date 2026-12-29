/**
 * OpenRouter publishes image models that also answer text. Listing one in the image
 * catalog must not take it out of the chat endpoint, where it answered before.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("openrouter-image-models-stay-on-chat");
const { isImageOnlyModel, getImageModelEntry } =
  await import("../../open-sse/config/imageRegistry.ts");
const { targetSupportsEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");

const TEXT_AND_IMAGE = [
  "google/gemini-2.5-flash-image",
  "google/gemini-3-pro-image",
  "google/gemini-3.1-flash-image",
  "google/gemini-3.1-flash-lite-image",
];
const IMAGE_ONLY = "bytedance-seed/seedream-4.5";

const realFetch = globalThis.fetch;
test.beforeEach(() => h.resetStorage());
test.afterEach(() => {
  globalThis.fetch = realFetch;
});
test.after(() => h.cleanup());

async function chat(model: string) {
  await h.seedConnection("openrouter", { name: "or", apiKey: "sk-or-test" });
  const sent: string[] = [];
  globalThis.fetch = async (_url: unknown, init: RequestInit = {}) => {
    if (!init.body) return new Response("{}", { status: 404 });
    sent.push(JSON.parse(String(init.body)).model);
    return h.buildOpenAIResponse("ok");
  };
  const response = await chatRoute.POST(
    h.buildRequest({
      url: "http://localhost/api/v1/chat/completions",
      body: { model: "openrouter/" + model, messages: [{ role: "user", content: "hi" }] },
    })
  );
  return { status: response.status, sent };
}

for (const model of TEXT_AND_IMAGE) {
  test(`${model} answers on the chat endpoint and still serves images`, async () => {
    assert.deepEqual(await chat(model), { status: 200, sent: [model] });
    const target = "openrouter/" + model;
    assert.equal(isImageOnlyModel(target), false);
    assert.equal(targetSupportsEndpoint(target, "chat"), true);
    assert.equal(targetSupportsEndpoint(target, "images"), true);
    assert.deepEqual(getImageModelEntry(target)?.inputModalities, ["text", "image"]);
  });
}

test("a model that only makes images keeps pointing to the images endpoint", async () => {
  assert.deepEqual(await chat(IMAGE_ONLY), { status: 400, sent: [] });
  assert.equal(targetSupportsEndpoint("openrouter/" + IMAGE_ONLY, "chat"), false);
});

test("the model list names the chat endpoint only on the models that answer there", async () => {
  const connection = await h.seedConnection("openrouter", { name: "or", apiKey: "sk-or-test" });
  const synced = [TEXT_AND_IMAGE[0], IMAGE_ONLY].map((id) => ({ id, name: id }));
  await replaceSyncedAvailableModelsForConnection("openrouter", String(connection.id), synced);
  globalThis.fetch = async () => new Response("{}", { status: 404 });
  const response = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
  const { data } = (await response.json()) as {
    data: {
      id: string;
      type?: string;
      supported_endpoints?: string[];
      output_modalities?: string[];
    }[];
  };
  const rows = (id: string) =>
    data
      .filter((row) => row.id === "openrouter/" + id)
      .map((row) => ({
        type: row.type,
        endpoints: row.supported_endpoints,
        output: row.output_modalities,
      }));
  assert.deepEqual(rows(TEXT_AND_IMAGE[0]), [
    { type: "image", endpoints: ["chat", "images"], output: ["text", "image"] },
  ]);
  assert.deepEqual(rows(IMAGE_ONLY), [{ type: "image", endpoints: undefined, output: ["image"] }]);
});
