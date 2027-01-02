import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omni-custom-provider-video-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const { filterTargetsByRequestCompatibility } = await import("../../open-sse/services/combo.ts");
const { describeCapabilityFilterExhaustion } =
  await import("../../open-sse/services/combo/comboStructure.ts");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { DEFAULT_RESILIENCE_SETTINGS } = await import("../../src/lib/resilience/settings.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { buildTargetTimeoutRunner } =
  await import("../../open-sse/services/combo/targetTimeoutRunner.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const log = { info() {}, warn() {}, error() {}, debug() {} };
const PROVIDER_ID = "openai-compatible-chat-00000000-0000-4000-8000-000000000001";
const CONNECTION_ID = "00000000-0000-4000-8000-000000000002";
const MODEL = "local-vl-model";

// A combo target on a custom OpenAI-compatible node: `providerId` is the node's real
// id and `modelStr` is the bare model id. The per-target guard used to re-parse
// `modelStr` alone, lose the provider, and never find the node's declared modalities.
const target = {
  kind: "model" as const,
  stepId: "video-combo-step-1",
  executionKey: "video-combo-step-1",
  modelStr: MODEL,
  provider: "localnode",
  providerId: PROVIDER_ID,
  connectionId: CONNECTION_ID,
  weight: 0,
  label: "Local node",
};

const videoBody = {
  model: "video-combo",
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "describe the sequence" },
        { type: "video_url", video_url: { url: "data:video/mp4;base64,AAAA" } },
      ],
    },
  ],
};

test("a custom node model that declares video input is accepted by the combo filter and the target runner", async () => {
  await replaceSyncedAvailableModelsForConnection(PROVIDER_ID, CONNECTION_ID, [
    { id: MODEL, name: MODEL, supportedInputTypes: ["text", "image", "video"] },
  ]);
  try {
    assert.deepEqual(filterTargetsByRequestCompatibility([target], videoBody, log), [target]);

    let sent = 0;
    const run = buildTargetTimeoutRunner({
      comboTargetTimeoutMs: 0,
      log,
      handleSingleModel: async () => {
        sent++;
        return new Response("ok");
      },
    });
    const response = await run(videoBody, target.modelStr, target);
    assert.equal(
      response.status,
      200,
      "the per-target guard must use the target's real providerId"
    );
    assert.equal(sent, 1);
  } finally {
    await replaceSyncedAvailableModelsForConnection(PROVIDER_ID, CONNECTION_ID, []);
  }
});

test("a dashboard-built combo that names the node by prefix delivers the video", async () => {
  await createProviderNode({
    id: PROVIDER_ID,
    type: "openai-compatible",
    name: "Local vision node",
    prefix: "localnode",
    apiType: "chat",
    baseUrl: "http://192.0.2.1:8003/v1",
  });
  await replaceSyncedAvailableModelsForConnection(PROVIDER_ID, CONNECTION_ID, [
    { id: MODEL, name: MODEL, supportedInputTypes: ["text", "image", "video"] },
  ]);
  const combo = {
    id: "combo-1",
    name: "video-combo",
    strategy: "priority",
    config: {},
    models: [
      {
        id: "step-1",
        kind: "model",
        model: `localnode/${MODEL}`,
        providerId: PROVIDER_ID,
        connectionId: CONNECTION_ID,
        weight: 0,
      },
    ],
  };
  const delivered: boolean[] = [];
  try {
    const response = await handleComboChat({
      body: videoBody,
      combo,
      allCombos: [combo],
      log,
      settings: { resilienceSettings: DEFAULT_RESILIENCE_SETTINGS },
      isModelAvailable: async () => true,
      handleSingleModel: async (requestBody: Record<string, unknown>) => {
        delivered.push(JSON.stringify(requestBody.messages).includes("video_url"));
        return Response.json({
          choices: [
            { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
          ],
        });
      },
    } as Parameters<typeof handleComboChat>[0]);
    assert.equal(response.status, 200);
    assert.deepEqual(delivered, [true]);
  } finally {
    await replaceSyncedAvailableModelsForConnection(PROVIDER_ID, CONNECTION_ID, []);
  }
});

test("a custom node model without a video declaration is still rejected by the target runner", async () => {
  await replaceSyncedAvailableModelsForConnection(PROVIDER_ID, CONNECTION_ID, [
    { id: MODEL, name: MODEL, supportedInputTypes: ["text", "image"] },
  ]);
  try {
    let sent = 0;
    const run = buildTargetTimeoutRunner({
      comboTargetTimeoutMs: 0,
      log,
      handleSingleModel: async () => {
        sent++;
        return new Response("ok");
      },
    });
    const response = await run(videoBody, target.modelStr, target);
    assert.equal(response.status, 400);
    assert.equal(sent, 0);
  } finally {
    await replaceSyncedAvailableModelsForConnection(PROVIDER_ID, CONNECTION_ID, []);
  }
});

test("a missing video capability is reported as video, not as structured output", () => {
  const exhaustion = describeCapabilityFilterExhaustion([target], videoBody, "video-combo");
  assert.ok(exhaustion, "an unmet hard media requirement must produce an exhaustion report");
  assert.deepEqual(exhaustion.unmet, ["video"]);
  assert.match(exhaustion.message, /video/i);
  assert.doesNotMatch(exhaustion.message, /structured output/i);
});

test("an audio shortfall is named as audio, not as structured output", () => {
  const body = {
    model: "x",
    messages: [
      {
        role: "user",
        content: [{ type: "input_audio", input_audio: { data: "AAAA", format: "wav" } }],
      },
    ],
  };
  const exhaustion = describeCapabilityFilterExhaustion([target], body, "combo-x");
  assert.ok(exhaustion);
  assert.deepEqual(exhaustion.unmet, ["audio"]);
  assert.match(exhaustion.message, /audio/i);
  assert.doesNotMatch(exhaustion.message, /structured output/i);
});

test("a real structured-output shortfall keeps its message", () => {
  const exhaustion = describeCapabilityFilterExhaustion(
    [target],
    {
      model: "x",
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: "hi" }],
    },
    "combo-x"
  );
  // The custom model has no `structuredOutput === false` declaration here, so no
  // hard failure is attributable; the report must stay null rather than invent one.
  assert.equal(exhaustion, null);
});
