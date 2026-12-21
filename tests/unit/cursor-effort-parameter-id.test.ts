// Cursor names the effort control per model in AvailableModels.parameterDefinitions:
// `effort` (Claude Opus 5.5, Fable 5.2), `reasoning` (GPT) or `reasoning_effort`
// (Claude Sonnet 5.5, Haiku 5.5, Grok 4.7, Gemini). Without the legacy ModelDetails
// envelope Cursor rejects the wrong id with "Model name is not valid".
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "cursor-effort-parameter-"));

const { encodeAgentRunRequest } = await import("../../open-sse/utils/cursorAgentProtobuf.ts");
const { decodeFields } = await import("../../open-sse/utils/cursorAgentProtobuf/wire.ts");
const { loadCursorWireCatalog } = await import("../../open-sse/executors/cursor.ts");
const { normalizeCursorAvailableModelsPayload } =
  await import("../../src/lib/providerModels/cursorAvailableModels.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { normalizeSyncedAvailableModels } = await import("../../src/lib/db/models/synced.ts");

const EFFORTS = ["low", "medium", "high", "xhigh", "max"];

function enumDefinition(id: string, values: string[]) {
  return { id, parameterType: { enumParameter: { values: values.map((value) => ({ value })) } } };
}

const AVAILABLE_MODELS = {
  models: [
    {
      name: "claude-opus-5-5",
      parameterDefinitions: [
        enumDefinition("context", ["300k", "1m"]),
        enumDefinition("effort", EFFORTS),
        { id: "fast", parameterType: { booleanParameter: {} } },
      ],
    },
    {
      name: "claude-sonnet-5-5",
      parameterDefinitions: [
        enumDefinition("context", ["300k", "1m"]),
        enumDefinition("reasoning_effort", EFFORTS),
      ],
    },
    { name: "composer-2.5", parameterDefinitions: [] },
  ],
};

function runRequest(payload: Buffer) {
  const run = decodeFields(payload).find((field) => field.fieldNumber === 1);
  assert.ok(run);
  return decodeFields(run.bytes);
}

function requestedParameters(payload: Buffer) {
  const requested = runRequest(payload).find((field) => field.fieldNumber === 9);
  assert.ok(requested);
  return decodeFields(requested.bytes)
    .filter((field) => field.fieldNumber === 3)
    .map((field) => {
      const parameter = decodeFields(field.bytes);
      return {
        id: parameter.find((value) => value.fieldNumber === 1)?.bytes.toString(),
        value: parameter.find((value) => value.fieldNumber === 2)?.bytes.toString(),
      };
    });
}

test("discovery records the effort parameter id each Cursor model declares", () => {
  const discovered = normalizeCursorAvailableModelsPayload(AVAILABLE_MODELS);
  const byId = new Map(discovered.map((model) => [model.id, model]));
  assert.equal(byId.get("claude-opus-5-5")?.effortParameterId, "effort");
  assert.equal(byId.get("claude-sonnet-5-5")?.effortParameterId, "reasoning_effort");
  assert.deepEqual(byId.get("claude-sonnet-5-5")?.supportedThinkingEfforts, EFFORTS);
  assert.equal(byId.get("composer-2.5")?.effortParameterId, undefined);
});

test("the effort parameter id survives discovery and synced-catalog normalization", () => {
  const synced = normalizeSyncedAvailableModels(
    normalizeDiscoveredModels(normalizeCursorAvailableModelsPayload(AVAILABLE_MODELS)),
    "cursor-api"
  );
  const byId = new Map(synced.map((model) => [model.id, model]));
  assert.equal(byId.get("claude-opus-5-5")?.effortParameterId, "effort");
  assert.equal(byId.get("claude-sonnet-5-5")?.effortParameterId, "reasoning_effort");
  assert.equal(
    normalizeSyncedAvailableModels([{ id: "x", effortParameterId: "bogus" }])[0]?.effortParameterId,
    undefined
  );
});

test("the executor maps synced rows to their effort parameters", async () => {
  const catalog = await loadCursorWireCatalog("cursor-api", async () => ({
    models: [
      {
        id: "claude-sonnet-5-5",
        effortParameterId: "reasoning_effort",
        supportedThinkingEfforts: EFFORTS,
      },
      { id: "composer-2.5" },
    ],
  }));
  assert.deepEqual([...(catalog.ids ?? [])], ["claude-sonnet-5-5", "composer-2.5"]);
  assert.deepEqual(catalog.effortParameters?.get("claude-sonnet-5-5"), {
    id: "reasoning_effort",
    values: EFFORTS,
  });
  assert.equal(catalog.effortParameters?.has("composer-2.5"), false);
});

test("the catalog parameter id wins, including families the fallback does not know", () => {
  const effortParameters = new Map([
    ["claude-opus-5-5", { id: "effort", values: EFFORTS }],
    ["claude-sonnet-5-5", { id: "reasoning_effort", values: EFFORTS }],
    ["gemini-4-argon", { id: "reasoning_effort", values: ["low", "high"] }],
  ]);
  for (const [modelId, parameterId] of [
    ["claude-opus-5-5", "effort"],
    ["claude-sonnet-5-5", "reasoning_effort"],
    ["gemini-4-argon", "reasoning_effort"],
  ]) {
    const payload = encodeAgentRunRequest({
      modelId,
      userText: "hi",
      reasoningEffort: "high",
      effortParameters,
    });
    assert.deepEqual(requestedParameters(payload), [{ id: parameterId, value: "high" }], modelId);
  }
});

test("an effort the catalog does not offer is not sent", () => {
  const payload = encodeAgentRunRequest({
    modelId: "gemini-4-argon",
    userText: "hi",
    reasoningEffort: "xhigh",
    effortParameters: new Map([
      ["gemini-4-argon", { id: "reasoning_effort", values: ["low", "high"] }],
    ]),
  });
  assert.deepEqual(requestedParameters(payload), []);
});

test("Haiku 5.5 does not send an effort its catalog does not offer", () => {
  const payload = encodeAgentRunRequest({
    modelId: "claude-haiku-5-5",
    userText: "hi",
    reasoningEffort: "max",
    effortParameters: new Map([
      ["claude-haiku-5-5", { id: "reasoning_effort", values: ["low", "medium", "high"] }],
    ]),
  });
  assert.deepEqual(requestedParameters(payload), []);
});

test("the run request carries RequestedModel without the ModelDetails envelope", () => {
  const fields = runRequest(
    encodeAgentRunRequest({ modelId: "claude-opus-5-5", userText: "hi", reasoningEffort: "high" })
  );
  assert.equal(
    fields.find((field) => field.fieldNumber === 3),
    undefined
  );
  assert.ok(fields.find((field) => field.fieldNumber === 9));
});
