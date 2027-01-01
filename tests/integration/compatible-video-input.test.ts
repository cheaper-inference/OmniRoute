import assert from "node:assert/strict";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const network = installOfflineCatalogNetwork();
const h = await createChatPipelineHarness("compatible-video-input");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { _setEgressProbeForTests, clearEgressCache } = await import("../../src/lib/proxyEgress.ts");

const NODE = "openai-compatible-chat-projector";

test.before(() => {
  clearEgressCache();
  _setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0, complete: true }));
});

test.beforeEach(async () => {
  await h.resetStorage();
  network.activate();
  const baseUrl = "https://projector.invalid/v1";
  await createProviderNode({
    id: NODE,
    type: "openai-compatible",
    name: "projector",
    prefix: "projector",
    apiType: "chat",
    baseUrl,
    chatPath: "/chat/completions",
    modelsPath: "/models",
  });
  const connection = await h.seedConnection(NODE, {
    providerSpecificData: { prefix: "projector", baseUrl },
  });
  await replaceSyncedAvailableModelsForConnection(NODE, String(connection.id), [
    { id: "sees-video", name: "Sees video", supportedInputTypes: ["text", "image", "video"] },
    { id: "no-video", name: "No video", supportedInputTypes: ["text", "image"] },
  ]);
});

test.after(async () => {
  try {
    await h.cleanup();
    assert.deepEqual(network.unexpectedRequests, []);
  } finally {
    clearEgressCache();
    _setEgressProbeForTests(null);
    await network.restore();
  }
});

async function sendVideo(model: string) {
  const upstream: string[][] = [];
  globalThis.fetch = async (_input, init) => {
    const body = JSON.parse(String(init?.body));
    upstream.push(body.messages[0].content.map((part: { type: string }) => part.type));
    return h.buildOpenAIResponse("ok", body.model);
  };
  const response = await h.handleChat(
    h.buildRequest({
      body: {
        model,
        stream: false,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "describe" },
              { type: "video_url", video_url: { url: "data:video/mp4;base64,AAAA" } },
            ],
          },
        ],
      },
    })
  );
  return { status: response.status, text: await response.text(), upstream };
}

async function createCombo(name: string, model: string, strategy = "priority") {
  await h.combosDb.createCombo({
    name,
    strategy,
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: [{ providerId: NODE, model, weight: 1 }],
  });
}

for (const strategy of ["priority", "round-robin"]) {
  test(`a ${strategy} combo sends the video to a custom node model that declares it`, async () => {
    await createCombo("video-combo", "projector/sees-video", strategy);
    const result = await sendVideo("video-combo");
    assert.equal(result.status, 200, result.text);
    assert.deepEqual(result.upstream, [["text", "video_url"]]);
  });
}

test("a direct request to the same model also keeps the video", async () => {
  const result = await sendVideo("projector/sees-video");
  assert.equal(result.status, 200, result.text);
  assert.deepEqual(result.upstream, [["text", "video_url"]]);
});

test("a combo whose model does not declare video is refused before any upstream call", async () => {
  await createCombo("image-combo", "projector/no-video");
  const result = await sendVideo("image-combo");
  assert.equal(result.status, 400);
  assert.match(result.text, /accepts video input/);
  assert.deepEqual(result.upstream, []);
});
