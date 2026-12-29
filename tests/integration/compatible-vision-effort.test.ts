import assert from "node:assert/strict";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const network = installOfflineCatalogNetwork();
const h = await createChatPipelineHarness("compatible-vision-effort");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { persistDiscoveredModels } = await import("../../src/lib/providerModels/modelDiscovery.ts");
const { _setEgressProbeForTests, clearEgressCache } = await import("../../src/lib/proxyEgress.ts");

const PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const BASE = "vendor/canvas";
const BRIDGE = "vendor/reader";
const TOOL = { name: "sample", parameters: { type: "object", properties: {} } };
const CALL_ID = "call_sample";

async function seedNode(prefix: string) {
  const id = `openai-compatible-chat-${prefix}`;
  const baseUrl = `https://${prefix}.invalid/v1`;
  await createProviderNode({
    id,
    type: "openai-compatible",
    name: prefix,
    prefix,
    apiType: "chat",
    baseUrl,
    chatPath: "/chat/completions",
    modelsPath: "/models",
  });
  const connection = await h.seedConnection(id, { providerSpecificData: { prefix, baseUrl } });
  assert.ok(typeof connection.id === "string");
  await persistDiscoveredModels(id, connection.id, [
    {
      id: BASE,
      supportsVision: true,
      supportsTools: true,
      reasoning: { supported_efforts: ["medium", "xhigh"] },
    },
    { id: BRIDGE, supportsVision: true, supportsTools: true },
    {
      id: prefix + "/vendor/qualified",
      supportsVision: true,
      supportsTools: true,
      supportedThinkingEfforts: ["medium"],
    },
    { id: "vendor/literal", supportsVision: false, supportedThinkingEfforts: ["medium"] },
    { id: "vendor/literal-medium", supportsVision: true, supportsTools: true },
    { id: "vendor/plain", supportsVision: false },
  ]);
}

test.before(() => {
  clearEgressCache();
  _setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0, complete: true }));
});

test.beforeEach(async () => {
  await h.resetStorage();
  network.activate();
  await seedNode("palette");
  await seedNode("swatch");
  await h.settingsDb.updateSettings({
    modalityBridgeVisionEnabled: true,
    modalityBridgeVisionMode: "reroute",
    modalityBridgeVisionModel: `palette/${BRIDGE}`,
  });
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

type UpstreamBody = {
  model: string;
  reasoning_effort?: string;
  messages: { role: string; tool_call_id?: string; tool_calls?: { id: string }[] }[];
  tools?: { function: { name: string } }[];
};

type Step = { providerId: string; model: string };

async function dispatch(models: (string | Step)[], failFirst = false, clientEffort?: string) {
  const name = "canvas-priority";
  await h.combosDb.createCombo({
    name,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: models.map((step) => {
      if (typeof step !== "string") return { ...step, weight: 1 };
      return { providerId: `openai-compatible-chat-${step.split("/")[0]}`, model: step, weight: 1 };
    }),
  });
  const calls: { url: string; body: UpstreamBody }[] = [];
  globalThis.fetch = async (input, init) => {
    const body: UpstreamBody = JSON.parse(String(init?.body));
    calls.push({ url: String(input), body });
    if (failFirst && calls.length === 1) {
      return Response.json(
        { error: { message: "Rate limit exceeded" } },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }
    return h.buildOpenAIResponse("Sample received.", body.model);
  };
  const response = await h.handleChat(
    h.buildRequest({
      body: {
        model: name,
        reasoning_effort: clientEffort,
        stream: false,
        tools: [{ type: "function", function: TOOL }],
        messages: [
          { role: "user", content: "Describe the sample." },
          {
            role: "assistant",
            tool_calls: [
              { id: CALL_ID, type: "function", function: { name: TOOL.name, arguments: "{}" } },
            ],
          },
          {
            role: "tool",
            tool_call_id: CALL_ID,
            content: [{ type: "image_url", image_url: { url: PIXEL } }],
          },
        ],
      },
    })
  );
  assert.equal(response.status, 200, await response.text());
  for (const { body } of calls) {
    assert.ok(JSON.stringify(body.messages).includes(PIXEL));
    assert.equal(body.tools?.[0].function.name, TOOL.name);
    assert.equal(body.messages.find((m) => m.role === "assistant")?.tool_calls?.[0].id, CALL_ID);
    assert.equal(body.messages.find((m) => m.role === "tool")?.tool_call_id, CALL_ID);
  }
  return calls.map(({ url, body }) => [url, body.model, body.reasoning_effort]);
}

test("a known effort variant keeps priority over an exact vision model", async () => {
  const calls = await dispatch([`palette/${BASE}-medium`, `swatch/${BASE}`]);
  assert.deepEqual(calls, [["https://palette.invalid/v1/chat/completions", BASE, "medium"]]);
});

test("a real suffixed SKU is sent literally without adding an effort", async () => {
  const calls = await dispatch(["palette/vendor/literal-medium"]);
  assert.deepEqual(calls, [
    ["https://palette.invalid/v1/chat/completions", "vendor/literal-medium", undefined],
  ]);
});

test("a prefixed catalog base dispatches the image and the requested effort", async () => {
  const calls = await dispatch(["palette/vendor/qualified-medium"]);
  assert.deepEqual(calls, [
    ["https://palette.invalid/v1/chat/completions", "palette/vendor/qualified", "medium"],
  ]);
});

test("a client effort still wins over the synthetic default", async () => {
  const calls = await dispatch([`palette/${BASE}-medium`], false, "xhigh");
  assert.deepEqual(calls, [["https://palette.invalid/v1/chat/completions", BASE, "xhigh"]]);
});

test("a raw vendor path uses the combo step's explicit provider and effort", async () => {
  const calls = await dispatch([
    { providerId: "openai-compatible-chat-palette", model: `${BASE}-medium` },
  ]);
  assert.deepEqual(calls, [["https://palette.invalid/v1/chat/completions", BASE, "medium"]]);
});

test("a tool image follows both variant attempts with each node's own effort", async () => {
  const calls = await dispatch([`palette/${BASE}-medium`, `swatch/${BASE}-xhigh`], true);
  assert.deepEqual(calls, [
    ["https://palette.invalid/v1/chat/completions", BASE, "medium"],
    ["https://swatch.invalid/v1/chat/completions", BASE, "xhigh"],
  ]);
});

test("control: the enabled bridge still reroutes a text-only combo", async () => {
  const calls = await dispatch(["swatch/vendor/plain"]);
  assert.deepEqual(calls, [["https://palette.invalid/v1/chat/completions", BRIDGE, undefined]]);
});
