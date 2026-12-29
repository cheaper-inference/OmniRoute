import assert from "node:assert/strict";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

// Catalog metadata assertions also run on busy shared test hosts.
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";
const network = installOfflineCatalogNetwork();
const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../src/lib/db/providers.ts");
const { getSyncedAvailableModelsForConnection, mergeModelCompatOverride } =
  await import("../../src/lib/db/models.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { normalizeDiscoveredModels, persistDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { filterTargetsByRequestCompatibility } =
  await import("../../open-sse/services/combo/comboStructure.ts");
const { getUnifiedModelsResponse, __flushCatalogBackgroundRefreshForTest } =
  await import("../../src/app/api/v1/models/catalog.ts");

const provider = "openai-compatible-chat-local-models-5900";
const prefix = "local-models-5900";
const textOnly = "local-vision-text-only";
const imageCapable = "local-image-capable";
const unknown = "local-model-metadata-missing";
const inferred = "local-vision-undeclared";
const entries = [
  { id: textOnly, architecture: { input_modalities: ["text"] } },
  { id: `${prefix}/${imageCapable}`, architecture: { input_modalities: ["text", "image"] } },
  { id: unknown },
  { id: inferred, architecture: { input_modalities: "text" } },
];

let connectionId: string;
test.before(async () => {
  network.activate();
  await updateSettings({ hideAutoCombos: true });
  await createProviderNode({
    id: provider,
    type: "openai-compatible",
    prefix,
    name: "Local models",
    baseUrl: "https://proxy.example.com/v1",
  });
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof connection.id === "string");
  connectionId = connection.id;
  await persistDiscoveredModels(provider, connectionId, entries);
});

test.after(async () => {
  try {
    await __flushCatalogBackgroundRefreshForTest();
    assert.deepEqual(network.unexpectedRequests, []);
  } finally {
    core.resetDbInstance();
    await network.restore();
  }
});

test("discovery and the synced cache preserve explicit vision booleans and omit unknown values", async () => {
  const stored = await getSyncedAvailableModelsForConnection(provider, connectionId);
  for (const models of [normalizeDiscoveredModels(entries, provider), stored]) {
    const byId = new Map(models.map((model) => [model.id, model]));
    assert.equal(byId.get(textOnly)?.supportsVision, false);
    assert.equal(byId.get(`${prefix}/${imageCapable}`)?.supportsVision, true);
    assert.equal(byId.get(unknown)?.supportsVision, undefined);
    assert.equal(byId.get(inferred)?.supportsVision, undefined);
  }
});

async function listVision() {
  const response = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as {
    data: Array<{ id: string; capabilities?: { vision?: boolean } }>;
  };
  const byId = new Map(data.map((model) => [model.id, model]));
  return [textOnly, imageCapable, unknown, inferred].map((id) => {
    const entry = byId.get(`${prefix}/${id}`);
    assert.ok(entry, `expected ${prefix}/${id} in the catalog`);
    return entry.capabilities?.vision;
  });
}

test("the public catalog distinguishes denied, confirmed, unknown and inferred vision", async () => {
  assert.deepEqual(await listVision(), [false, true, undefined, true]);
});

const imageRequest = {
  messages: [
    {
      role: "user",
      content: [{ type: "image_url", image_url: { url: "data:image/png;base64,AAAA" } }],
    },
  ],
};
const log = { info() {}, warn() {}, error() {}, debug() {} };

function imageTargets() {
  const targets = [unknown, textOnly, imageCapable].map((id) => ({
    kind: "model" as const,
    stepId: id,
    executionKey: id,
    modelStr: `${prefix}/${id}`,
    provider: prefix,
    providerId: provider,
    connectionId: null,
    weight: 1,
    label: null,
  }));
  return filterTargetsByRequestCompatibility(targets, imageRequest, log).map(
    (target) => target.stepId
  );
}

test("image dispatch excludes an explicit denial and tries unknowns after confirmed vision", () => {
  assert.equal(getResolvedModelCapabilities(`${prefix}/${unknown}`).supportsVision, null);
  assert.deepEqual(imageTargets(), [imageCapable, unknown]);
});

test("operator overrides take precedence over either upstream vision verdict", async () => {
  mergeModelCompatOverride(provider, textOnly, { supportsVision: true });
  mergeModelCompatOverride(provider, imageCapable, { supportsVision: false });
  assert.deepEqual(imageTargets(), [textOnly, unknown]);
  assert.deepEqual(await listVision(), [true, false, undefined, true]);
});
