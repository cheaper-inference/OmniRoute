import assert from "node:assert/strict";
import test from "node:test";

import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";

const chat = {
  id: "fixture-chat",
  name: "Fixture Chat",
  input_modalities: ["text", "image"],
  context_length: 128_000,
  supported_endpoints: ["/v1/chat/completions", "/v4/ai/batch/start"],
};
const responses = { id: "fixture-responses", supported_endpoints: ["POST /v1/responses"] };
const messages = { id: "fixture-messages", supported_endpoints: ["POST /v1/messages"] };
const legacy = { id: "fixture-legacy" };
const batch = { id: "fixture-chat-batch", supported_endpoints: ["/v4/ai/batch/start"] };
const image = { id: "fixture-image", supported_endpoints: ["POST /v1/images/generations"] };

test("Cheaper Inference discovery keeps synchronous, legacy and image rows with their upstream metadata", () => {
  const config = deriveConfigFromRegistryModelsUrl("cheaperinference");
  assert.ok(config);
  assert.equal(config.url, "https://api.cheaperinference.com/v1/models");
  assert.deepEqual(
    config.parseResponse({
      object: "list",
      data: [
        chat,
        batch,
        responses,
        messages,
        legacy,
        image,
        { id: "fixture-empty", supported_endpoints: [] },
        { id: "fixture-async", supported_endpoints: ["POST /v1/responses/submit"] },
      ],
    }),
    [
      { ...chat, supportedEndpoints: ["chat"] },
      { ...responses, supportedEndpoints: ["responses"] },
      { ...messages, supportedEndpoints: ["messages"] },
      legacy,
      { ...image, supportedEndpoints: ["images-generations"] },
    ]
  );
});

test("Cheaper Inference explains excluded rows and exposes model IDs only when enabled", async () => {
  const { createDiscoveryReconciliation } =
    await import("../../src/lib/providerModels/discoveryReconciliation.ts");
  const { parseCheaperInferenceModels } =
    await import("../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts");
  const summary = createDiscoveryReconciliation(false);
  const supportSummary = createDiscoveryReconciliation(true);
  const rows = [
    chat,
    batch,
    null,
    image,
    { id: "fixture-unsupported", supported_endpoints: ["POST /v1/responses/submit"] },
    { id: "https://example.invalid/?token=fixture", supported_endpoints: [] },
  ];

  for (const counter of [summary, supportSummary]) {
    assert.deepEqual(parseCheaperInferenceModels({ data: rows }, counter), [
      { ...chat, supportedEndpoints: ["chat"] },
      { ...image, supportedEndpoints: ["images-generations"] },
    ]);
    assert.deepEqual(parseCheaperInferenceModels({ data: [legacy] }, counter), [legacy]);
  }

  const expected = {
    providerModelCount: 7,
    discoveredModelCount: 3,
    excludedByPolicy: { "batch-api": 1, "unsupported-api-surface": 2 },
    unusableModelCount: 1,
  };
  assert.deepEqual(summary.result(3), expected);
  assert.deepEqual(supportSummary.result(3), {
    ...expected,
    excludedModelIds: ["fixture-chat-batch", "fixture-unsupported"],
  });
});

test("generic discovery only reconciles arrays observed in upstream pages", async () => {
  const { createDiscoveryReconciliation } =
    await import("../../src/lib/providerModels/discoveryReconciliation.ts");
  const { parseRegistryModelsResponse } =
    await import("../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts");
  const counter = createDiscoveryReconciliation(false);
  assert.deepEqual(parseRegistryModelsResponse({ models: [chat, null] }, counter), [chat, null]);
  assert.deepEqual(counter.result(1), {
    providerModelCount: 2,
    discoveredModelCount: 1,
    excludedByPolicy: {},
    unusableModelCount: 1,
  });
  assert.deepEqual(parseRegistryModelsResponse({ unusualEnvelope: [] }, counter), []);
  assert.equal(counter.result(1), null);
});

test("Cheaper Inference image rows are imported for images, never as chat targets", async () => {
  const config = deriveConfigFromRegistryModelsUrl("cheaperinference");
  assert.ok(config);
  const { normalizeDiscoveredModels } =
    await import("../../src/lib/providerModels/modelDiscovery.ts");
  const { isChatSelectableModel } = await import("../../open-sse/services/modelEndpointPolicy.ts");
  const discovered = normalizeDiscoveredModels(
    config.parseResponse({ object: "list", data: [chat, image] }),
    "cheaperinference"
  ) as Array<{ id: string; supportedEndpoints?: string[] }>;
  const imageRow = discovered.find((model) => model.id === "fixture-image");
  const chatRow = discovered.find((model) => model.id === "fixture-chat");
  assert.ok(imageRow);
  assert.ok(chatRow);
  assert.equal(isChatSelectableModel("cheaperinference", imageRow), false);
  assert.equal(isChatSelectableModel("cheaperinference", chatRow), true);
});

test("Cheaper Inference keeps a batch-suffixed id when fresh discovery allows it", async () => {
  const config = deriveConfigFromRegistryModelsUrl("cinf");
  assert.ok(config);
  const permitted = [
    { id: "fixture-dual-batch", supported_endpoints: ["POST /v1/chat/completions"] },
    { id: "fixture-legacy-batch" },
  ];
  const { normalizeDiscoveredModels } =
    await import("../../src/lib/providerModels/modelDiscovery.ts");
  const { normalizeSyncedAvailableModels } = await import("../../src/lib/db/models/synced.ts");
  const parsed = config.parseResponse({ models: [...permitted, batch] });
  const synced = normalizeSyncedAvailableModels(
    normalizeDiscoveredModels(parsed, "cheaperinference"),
    "cheaperinference"
  );
  assert.deepEqual(
    synced.map((model) => model.id),
    permitted.map((model) => model.id)
  );
});

test("Cheaper Inference hides previously synced batch rows from the public catalog, picker and dispatch", async () => {
  process.env.CATALOG_BUILD_TIMEOUT_MS ||= "120000";
  const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
  try {
    const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
    const { addCustomModel, replaceSyncedAvailableModelsForConnection, setModelAlias } =
      await import("../../src/lib/db/models.ts");
    const { updateSettings } = await import("../../src/lib/db/settings.ts");
    const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
    const { GET: getPickerModels } = await import("../../src/app/api/provider-models/route.ts");
    const { GET: getPickerAliases } = await import("../../src/app/api/models/alias/route.ts");
    const { getModelInfo } = await import("../../src/sse/services/model.ts");

    await updateSettings({ requireLogin: false });
    const connection = await createProviderConnection({
      provider: "cheaperinference",
      name: "Cheaper Inference fixture",
      authType: "apikey",
      apiKey: "fixture-key",
      isActive: true,
      testStatus: "active",
    });
    assert.ok(typeof connection?.id === "string");
    await replaceSyncedAvailableModelsForConnection("cheaperinference", connection.id, [
      { id: chat.id, name: chat.name },
    ]);
    getDbInstance()
      .prepare(
        "UPDATE key_value SET value = ? WHERE namespace = 'syncedAvailableModels' AND key = ?"
      )
      .run(
        JSON.stringify([
          { id: chat.id, name: chat.name },
          { id: batch.id, name: "Old synced batch row" },
        ]),
        `cheaperinference:${connection.id}`
      );
    await addCustomModel(
      "cheaperinference",
      "fixture-custom-batch",
      "Old imported batch",
      "imported"
    );
    await addCustomModel("cheaperinference", "fixture-custom-chat", "Fixture custom chat");
    await setModelAlias("fixture-batch-alias", "cheaperinference/fixture-alias-batch");
    await setModelAlias("fixture-chat-alias", `cheaperinference/${chat.id}`);

    const catalog = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
    const picker = await getPickerModels(new Request("http://localhost/api/provider-models"));
    const aliases = await getPickerAliases(new Request("http://localhost/api/models/alias"));
    assert.equal(catalog.status, 200);
    assert.equal(picker.status, 200);
    assert.equal(aliases.status, 200);
    const catalogBody = (await catalog.json()) as { data: Array<{ id: string }> };
    const pickerBody = (await picker.json()) as {
      models: { cheaperinference: Array<{ id: string }> };
    };
    const aliasesBody = (await aliases.json()) as { aliases: Record<string, string> };
    const catalogIds = catalogBody.data.map((model) => model.id);
    const pickerIds = pickerBody.models.cheaperinference.map((model) => model.id);

    assert.ok(catalogIds.includes(`cinf/${chat.id}`));
    assert.ok(pickerIds.includes("fixture-custom-chat"));
    assert.equal(aliasesBody.aliases["fixture-chat-alias"], `cheaperinference/${chat.id}`);
    assert.deepEqual(
      {
        catalog: catalogIds.filter((id) => id.includes("/fixture-") && id.endsWith("-batch")),
        picker: pickerIds.filter((id) => id.endsWith("-batch")),
        alias: aliasesBody.aliases["fixture-batch-alias"],
        dispatch: (await getModelInfo(`cinf/${batch.id}`)).errorType,
      },
      { catalog: [], picker: [], alias: undefined, dispatch: "model_not_found" }
    );
  } finally {
    resetDbInstance();
  }
});
