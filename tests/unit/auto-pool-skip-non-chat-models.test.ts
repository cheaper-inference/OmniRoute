import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Credentialed providers whose synced/custom catalog mixes chat and media models
// (x.ai /v1/models lists grok-imagine-* next to grok-4.x; local nodes sync TTS/ASR/video)
// must not put the media models into auto/* chat pools: they can only ever fail there.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auto-non-chat-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const virtualFactory = await import("../../open-sse/services/autoCombo/virtualFactory.ts");
const autoRouting = await import("../../src/sse/handlers/autoRouting.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { expandAutoComboCandidatePool } =
  await import("../../open-sse/services/combo/autoStrategy.ts");
const { resolveComboTargets } = await import("../../open-sse/services/combo.ts");
const { XAI_MODELS_CONFIG } =
  await import("../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts");

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(() => resetStorage());

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

test("isDeclaredNonChatModel only flags models that declare no chat-capable surface", () => {
  const { isDeclaredNonChatModel } = virtualFactory;
  assert.equal(isDeclaredNonChatModel({}), false);
  assert.equal(isDeclaredNonChatModel({ supportedEndpoints: ["chat"] }), false);
  assert.equal(isDeclaredNonChatModel({ supportedEndpoints: ["responses"] }), false);
  assert.equal(isDeclaredNonChatModel({ supportedEndpoints: ["chat", "images"] }), false);
  assert.equal(isDeclaredNonChatModel({ modelType: "chat" }), false);
  assert.equal(isDeclaredNonChatModel({ supportedEndpoints: ["images"] }), true);
  assert.equal(isDeclaredNonChatModel({ supportedEndpoints: ["videos"] }), true);
  assert.equal(isDeclaredNonChatModel({ modelType: "embedding" }), true);
});

test("auto pool drops synced/custom models that declare only non-chat surfaces", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "OpenRouter",
    apiKey: "sk-test-openrouter",
  });
  const connectionId = (conn as { id?: string }).id;
  assert.ok(connectionId);
  await modelsDb.replaceSyncedAvailableModelsForConnection("openrouter", connectionId, [
    { id: "chat-model", name: "Chat", source: "imported" as const },
    {
      id: "responses-model",
      name: "Responses",
      source: "imported" as const,
      supportedEndpoints: ["responses"],
    },
    {
      id: "image-model",
      name: "Image",
      source: "imported" as const,
      supportedEndpoints: ["images"],
    },
    { id: "embed-model", name: "Embed", source: "imported" as const, modelType: "embedding" },
  ]);
  await modelsDb.addCustomModel("openrouter", "video-custom", "Video", "manual", "video", [
    "videos",
  ]);

  const prepared = await virtualFactory.prepareVirtualAutoComboInputs();
  const ids = prepared.regularCandidates
    .filter((c) => c.provider === "openrouter")
    .map((c) => c.model)
    .sort();
  assert.deepEqual(ids, ["chat-model", "responses-model"]);
});

test("an image-only sync does not fall back to the static catalog", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "OpenRouter",
    apiKey: "sk-test-openrouter",
  });
  const connectionId = (conn as { id?: string }).id;
  assert.ok(connectionId);
  await modelsDb.replaceSyncedAvailableModelsForConnection("openrouter", connectionId, [
    {
      id: "image-model",
      name: "Image",
      source: "imported" as const,
      supportedEndpoints: ["images"],
    },
  ]);

  const prepared = await virtualFactory.prepareVirtualAutoComboInputs();
  assert.equal(prepared.regularCandidates.filter((c) => c.provider === "openrouter").length, 0);
});

test("known tool-call-only models stay out of automatic routes but remain explicitly addressable (#24233)", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "OpenRouter tool-call fixture",
    apiKey: "fixture-openrouter-key",
  });
  const connectionId = (conn as { id?: string }).id;
  assert.ok(connectionId);
  const toolOnly = [
    "scaledown/toolcall:free",
    "scaledown/toolcall-20261201:free",
    "scaledown/toolcall-fast",
    "scaledown/toolcall-fast:free",
  ];
  const chat = "google/gemma-4-31b-it:free";
  const unrelated = "scaledown/toolcall-text-fixture";
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    "openrouter",
    connectionId,
    [...toolOnly, chat, unrelated].map((id) => ({
      id,
      name: id,
      source: "imported" as const,
      supportedEndpoints: ["chat"],
    }))
  );

  for (const model of ["auto", "auto/best-free"]) {
    const state = await autoRouting.resolveAutoRoutingState(model);
    assert.equal(state.recognizedBuiltInAuto, true);
    const route = await autoRouting.createVirtualAutoCombo(state, null);
    assert.ok(route && !(route instanceof Response));
    const ids = route.models.map((target: { model: string }) => target.model);
    assert.ok(ids.includes(`openrouter/${chat}`), model);
    for (const id of toolOnly) assert.ok(!ids.includes(`openrouter/${id}`), `${model}: ${id}`);
    if (model === "auto") assert.ok(ids.includes(`openrouter/${unrelated}`));
  }

  const prepared = await virtualFactory.prepareVirtualAutoComboInputs();
  const familyIds = prepared.familyCandidates
    .filter((c) => c.provider === "openrouter")
    .map((c) => c.model);
  assert.deepEqual(familyIds.sort(), [chat, unrelated].sort());

  for (const id of toolOnly) {
    const direct = await getModelInfo(`openrouter/${id}`);
    assert.equal(direct.provider, "openrouter");
    assert.equal(direct.model, id);
  }
});

test("the Kilo Code tool-call-only model stays out of automatic routes but can be asked for by name", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: "kilocode",
    authType: "apikey",
    name: "Kilo Code tool-call fixture",
    apiKey: "fixture-kilocode-key",
  });
  const connectionId = (conn as { id?: string }).id;
  assert.ok(connectionId);
  const toolOnly = "scaledown/toolcall:free";
  const chat = "z-ai/glm-5.3:free";
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    "kilocode",
    connectionId,
    [toolOnly, chat].map((id) => ({ id, name: id, source: "imported" as const }))
  );

  for (const model of ["auto", "auto/best-free"]) {
    const state = await autoRouting.resolveAutoRoutingState(model);
    const route = await autoRouting.createVirtualAutoCombo(state, null);
    assert.ok(route && !(route instanceof Response));
    const ids = route.models.map((target: { model: string }) => target.model);
    assert.ok(ids.includes(`kilocode/${chat}`), `${model}: ${ids.join(", ")}`);
    assert.ok(!ids.includes(`kilocode/${toolOnly}`), `${model}: ${toolOnly}`);
  }

  for (const scope of [null, [connectionId]]) {
    const expanded = await expandAutoComboCandidatePool([], { config: {} }, scope);
    assert.ok(!expanded.some((target) => target.modelStr === `kilocode/${toolOnly}`));
  }

  const direct = await getModelInfo(`kilocode/${toolOnly}`);
  assert.equal(direct.provider, "kilocode");
  assert.equal(direct.model, toolOnly);
});

test("empty automatic pools cannot reintroduce a tool-call-only model through catalog expansion", async () => {
  const conn = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "OpenRouter only tool-call fixture",
    apiKey: "fixture-openrouter-key",
  });
  const connectionId = (conn as { id?: string }).id;
  assert.ok(connectionId);
  await modelsDb.replaceSyncedAvailableModelsForConnection("openrouter", connectionId, [
    {
      id: "scaledown/toolcall:free",
      name: "Toolcall only",
      source: "imported" as const,
      supportedEndpoints: ["chat"],
    },
  ]);

  const state = await autoRouting.resolveAutoRoutingState("auto");
  const route = await autoRouting.createVirtualAutoCombo(state, null);
  assert.ok(route && !(route instanceof Response));
  assert.ok(
    !route.models.some((target: { model: string }) => target.model.startsWith("openrouter/"))
  );
  // Both broad and caller-scoped automatic catalog expansion must respect the
  // exclusion without replacing the explicitly synced catalog with static models.
  for (const scope of [null, [connectionId]]) {
    const fallback = await expandAutoComboCandidatePool([], { config: {} }, scope);
    assert.ok(!fallback.some((target) => target.providerId === "openrouter"));
  }
  const direct = await getModelInfo("openrouter/scaledown/toolcall:free");
  assert.equal(direct.provider, "openrouter");
  assert.equal(direct.model, "scaledown/toolcall:free");

  const modelStr = "openrouter/scaledown/toolcall:free";
  const explicit = { name: "explicit-toolcall", strategy: "auto", config: {}, models: [modelStr] };
  for (const scope of [null, [connectionId]]) {
    const targets = await expandAutoComboCandidatePool(
      resolveComboTargets(explicit, null),
      explicit,
      scope
    );
    assert.deepEqual(
      targets.map((target) => [target.modelStr, target.connectionId]),
      [[modelStr, scope ? connectionId : null]]
    );
  }
});

test("xAI discovery tags grok-imagine media models and leaves chat models untouched", () => {
  const parsed = XAI_MODELS_CONFIG.parseResponse({
    data: [
      { id: "grok-4.7" },
      { id: "grok-imagine-image" },
      { id: "grok-imagine-image-quality" },
      { id: "grok-imagine-video-1.5" },
    ],
  }) as Array<Record<string, unknown>>;
  assert.deepEqual(parsed[0], { id: "grok-4.7" });
  assert.deepEqual(parsed[1].supportedEndpoints, ["images"]);
  assert.deepEqual(parsed[2].supportedEndpoints, ["images"]);
  assert.deepEqual(parsed[3].supportedEndpoints, ["videos"]);
  assert.deepEqual(XAI_MODELS_CONFIG.parseResponse({}), []);
});
