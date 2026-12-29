import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeDiscoveredModels,
  persistDiscoveredModels,
} from "../../src/lib/providerModels/modelDiscovery.ts";
import { declaredInputModalities } from "../../src/lib/providerModels/inputModalities.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { getSyncedAvailableModelsForConnection } from "../../src/lib/db/models.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { getResolvedModelCapabilities } from "../../src/lib/modelCapabilities.ts";
import { supportsNativeVision } from "../../src/lib/providerModels/nativeVision.ts";
import { nonImageMediaFailures } from "../../open-sse/services/combo/mediaCompatibility.ts";

const provider = "opencode-go";
const imageModel = {
  id: "deepseek-v4.1-flash",
  modalities: { input: ["text", "image/png", "image/jpeg"], output: ["text"] },
};

test.after(() => resetDbInstance());

test("OpenCode Go model discovery recognizes image MIME input declarations", () => {
  const [model] = normalizeDiscoveredModels([imageModel], provider);
  assert.equal(model.supportsVision, true);
  assert.deepEqual(model.supportedInputTypes, ["text", "image"]);
});

test("image MIME input declarations are normalized consistently with older input shapes", () => {
  const records = [
    { id: "nested", modalities: { input: ["text", " IMAGE/PNG ", "image/jpeg"] } },
    { id: "top", input_modalities: ["text", "image/webp"] },
    { id: "architecture", architecture: { input_modalities: ["text", "image/png"] } },
  ];
  const models = normalizeDiscoveredModels(records, provider);
  assert.equal(models.length, records.length);
  assert.deepEqual(
    models.map((model) => model.id).sort(),
    records.map((record) => record.id).sort()
  );
  for (const model of models) {
    assert.equal(model.supportsVision, true, model.id);
    assert.deepEqual(model.supportedInputTypes, ["text", "image"], model.id);
  }
});

test("missing, malformed, text-only and output-only declarations never prove vision", () => {
  const records = [
    { id: "missing" },
    { id: "non-object-modalities", modalities: [] },
    { id: "not-a-list", modalities: { input: "image/png" } },
    { id: "malformed-list", modalities: { input: ["image/png", null] } },
    {
      id: "unknown-mime",
      modalities: { input: ["text", "image/", "application/image/png", "image/png junk"] },
    },
    { id: "output-only", modalities: { input: ["text"], output: ["image/png"] } },
  ];
  const models = normalizeDiscoveredModels(records, provider);
  assert.equal(models.length, records.length);
  assert.deepEqual(
    models.map((model) => model.id).sort(),
    records.map((record) => record.id).sort()
  );
  for (const model of models) {
    assert.notEqual(model.supportsVision, true, model.id);
    assert.ok(!model.supportedInputTypes?.includes("image"), model.id);
  }
});

test("nested input is only a fallback to established explicit input declarations", () => {
  const record = { modalities: { input: ["text", "image/png"] } };
  assert.deepEqual(declaredInputModalities(record, provider), ["text", "image"]);
  assert.deepEqual(declaredInputModalities({ ...record, supportedInputTypes: [] }, provider), []);
  assert.deepEqual(declaredInputModalities({ ...record, input_modalities: ["text"] }, provider), [
    "text",
  ]);
  assert.deepEqual(
    declaredInputModalities({ ...record, architecture: { input_modalities: ["text"] } }, provider),
    ["text"]
  );
  for (const explicit of [
    { supportedInputTypes: [] },
    { input_modalities: ["text"] },
    { architecture: { input_modalities: ["text"] } },
  ]) {
    const [model] = normalizeDiscoveredModels(
      [{ id: "explicit", ...record, ...explicit }],
      provider
    );
    assert.notEqual(model.supportsVision, true);
    assert.ok(!model.supportedInputTypes?.includes("image"));
  }
});

test("new MIME support only uses validated, winning input declarations", () => {
  const rejected = [
    { id: "malformed-top", input_modalities: ["image/png", null] },
    { id: "malformed-architecture", architecture: { input_modalities: ["image/png", null] } },
    { id: "explicit-denial", supportedInputTypes: ["text"], input_modalities: ["image/png"] },
    {
      id: "explicit-empty",
      supportedInputTypes: [],
      architecture: { input_modalities: ["image/png"] },
    },
  ];
  const models = normalizeDiscoveredModels(rejected, provider);
  assert.equal(models.length, rejected.length);
  assert.deepEqual(
    models.map((model) => model.id).sort(),
    rejected.map((record) => record.id).sort()
  );
  for (const model of models) {
    assert.notEqual(model.supportsVision, true, model.id);
    assert.ok(!model.supportedInputTypes?.includes("image"), model.id);
  }
  const [explicit] = normalizeDiscoveredModels(
    [{ id: "direct-explicit", supportedInputTypes: ["text", "image/png"] }],
    provider
  );
  assert.equal(explicit.supportsVision, true);
  assert.deepEqual(explicit.supportedInputTypes, ["text", "image"]);
});

test("legacy flat input metadata keeps its existing vision flag and input types", () => {
  const records = [
    { id: "legacy-flat", supportedInputTypes: ["text", "image", "audio", "video", "pdf"] },
    { id: "legacy-spaced", supportedInputTypes: ["text", " image ", " audio "] },
    { id: "legacy-top", input_modalities: ["text", "image"] },
    { id: "legacy-architecture", architecture: { input_modalities: ["text", "image"] } },
    { id: "nested-literal", modalities: { input: ["text", "image"] } },
    {
      id: "flat-wins-over-nested",
      supportedInputTypes: ["text", "image"],
      modalities: { input: ["image/png"] },
    },
  ];
  const models = normalizeDiscoveredModels(records, provider);
  assert.equal(models.length, records.length);
  assert.deepEqual(models, [
    {
      id: "legacy-flat",
      name: "legacy-flat",
      source: "imported",
      supportedInputTypes: ["text", "image", "audio", "video", "pdf"],
    },
    {
      id: "legacy-spaced",
      name: "legacy-spaced",
      source: "imported",
      supportedInputTypes: ["text"],
    },
    {
      id: "legacy-top",
      name: "legacy-top",
      source: "imported",
      supportedInputTypes: ["text", "image"],
      supportsVision: true,
    },
    {
      id: "legacy-architecture",
      name: "legacy-architecture",
      source: "imported",
      supportedInputTypes: ["text", "image"],
      supportsVision: true,
    },
    {
      id: "nested-literal",
      name: "nested-literal",
      source: "imported",
      supportedInputTypes: ["text", "image"],
      supportsVision: true,
    },
    {
      id: "flat-wins-over-nested",
      name: "flat-wins-over-nested",
      source: "imported",
      supportedInputTypes: ["text", "image"],
    },
  ]);
});

test("a compatible provider retains its authoritative architecture vision verdict", () => {
  const compatible = "openai-compatible-chat-test-24624";
  const records = [
    {
      id: "denied",
      architecture: { input_modalities: ["text"] },
      supportedInputTypes: ["image/png"],
    },
    { id: "legacy-literal", architecture: { input_modalities: ["image"] } },
    { id: "confirmed-mime", architecture: { input_modalities: ["text", "image/png"] } },
    {
      id: "mime-conflict",
      architecture: { input_modalities: ["image/png"] },
      supportedInputTypes: ["text"],
    },
  ];
  const models = normalizeDiscoveredModels(records, compatible);
  assert.deepEqual(
    models.map((model) => model.supportsVision),
    [false, true, true, false]
  );
});

test("synced OpenCode Go image support survives SQLite and resolves as native vision", async () => {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: "synthetic-go-test-key",
    name: "OpenCode Go synthetic test",
    isActive: true,
    testStatus: "active",
  });
  await persistDiscoveredModels(provider, connection.id, [
    imageModel,
    { id: "local-text-only", modalities: { input: ["text"], output: ["image/png"] } },
  ]);
  const stored = await getSyncedAvailableModelsForConnection(provider, connection.id);
  const byId = new Map(stored.map((model) => [model.id, model]));
  assert.equal(byId.get(imageModel.id)?.supportsVision, true);
  assert.deepEqual(byId.get(imageModel.id)?.supportedInputTypes, ["text", "image"]);
  assert.equal(getResolvedModelCapabilities(`${provider}/${imageModel.id}`).supportsVision, true);
  assert.equal(supportsNativeVision(provider, imageModel.id), true);
  assert.notEqual(byId.get("local-text-only")?.supportsVision, true);
  assert.equal(supportsNativeVision(provider, "local-text-only"), false);
});

// Input lists as the OpenCode Go and OpenCode Zen catalogs publish them: every format is a MIME type.
const goCatalog = [
  { id: "deepseek-v4.1-flash", input: ["text", "image/jpeg", "image/png", "image/gif"] },
  { id: "claude-haiku-5-5", input: ["text", "image/jpeg", "image/png", "application/pdf"] },
  { id: "minimax-m4", input: ["text", "image/jpeg", "video/mp4", "video/x-matroska"] },
  { id: "mimo-v2.6-pro", input: ["text", "image/png", "audio/mpeg", "audio/wav", "video/mp4"] },
].map(({ id, input }) => ({ id, modalities: { input, output: ["text"] } }));
const zenCatalog = [
  { id: "claude-opus-5-5", input: ["text", "image/png", "application/pdf"] },
  {
    id: "gemini-4-argon",
    input: ["text", "image/png", "video/3gpp", "audio/l16", "application/pdf"],
  },
].map(({ id, input }) => ({ id, modalities: { input, output: ["text"] } }));

test("video, audio and PDF MIME inputs are kept next to image", () => {
  const inputTypes = (records: unknown[], id: string) =>
    Object.fromEntries(
      normalizeDiscoveredModels(records, id).map((model) => [model.id, model.supportedInputTypes])
    );
  assert.deepEqual(inputTypes(goCatalog, "opencode-go"), {
    "deepseek-v4.1-flash": ["text", "image"],
    "claude-haiku-5-5": ["text", "image", "pdf"],
    "minimax-m4": ["text", "image", "video"],
    "mimo-v2.6-pro": ["text", "image", "audio", "video"],
  });
  assert.deepEqual(inputTypes(zenCatalog, "opencode-zen"), {
    "claude-opus-5-5": ["text", "image", "pdf"],
    "gemini-4-argon": ["text", "image", "video", "audio", "pdf"],
  });
  // A MIME type outside these families, or a broken one, is not a known input type.
  assert.deepEqual(
    declaredInputModalities({
      modalities: { input: ["text", "application/json", "video/", "audio/mpeg junk"] },
    }),
    ["text"]
  );
});

test("a combo still sends PDF, video and audio to a synced model that declares them", async () => {
  const failuresFor = async (
    providerId: string,
    catalog: Array<{ id: string }>,
    model: string,
    media: Parameters<typeof nonImageMediaFailures>[1]
  ) => {
    const connection = await createProviderConnection({
      provider: providerId,
      authType: "apikey",
      apiKey: `synthetic-${providerId}-${model}`,
      name: `${providerId} ${model}`,
      isActive: true,
      testStatus: "active",
    });
    await persistDiscoveredModels(providerId, connection.id, catalog);
    return nonImageMediaFailures(
      {
        provider: providerId,
        providerId,
        modelStr: `${providerId}/${model}`,
        connectionId: connection.id,
      },
      media
    );
  };

  const go = (model: string, media: Parameters<typeof nonImageMediaFailures>[1]) =>
    failuresFor("opencode-go", goCatalog, model, media);
  assert.deepEqual(await go("claude-haiku-5-5", { requiresPdf: true }), []);
  assert.deepEqual(await go("minimax-m4", { requiresVideo: true }), []);
  assert.deepEqual(await go("mimo-v2.6-pro", { requiresAudio: true, requiresVideo: true }), []);
  assert.deepEqual(
    await failuresFor("opencode-zen", zenCatalog, "claude-opus-5-5", { requiresPdf: true }),
    []
  );
  // What the catalog does not list stays refused.
  assert.deepEqual(await go("deepseek-v4.1-flash", { requiresPdf: true, requiresVideo: true }), [
    "video",
    "pdf",
  ]);
});
