import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-flexai-prefix-routing-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { flexaiProvider } = await import("../../open-sse/config/providers/registry/flexai/index.ts");

const SEEDED_MODEL = flexaiProvider.models[0]?.id ?? "";
const UNSEEDED_MODEL = "unit-test-flexai-unseeded-model";

async function seedFlexaiCatalog(modelIds: string[]) {
  const connection = await providersDb.createProviderConnection({
    provider: "flexai",
    authType: "apikey",
    name: "flexai-routing-test",
    apiKey: ["sk", "flexai", "routing-test"].join("-"),
    isActive: true,
  });
  assert.ok(connection?.id, "flexai connection must be created");
  await modelsDb.replaceSyncedAvailableModelsForConnection("flexai", String(connection.id), [
    ...modelIds.map((id) => ({ id, name: id, supportedEndpoints: ["chat"] })),
  ]);
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a bare id the FlexAI seed marks prefix-only does not infer FlexAI from its synced catalog", async () => {
  assert.ok(SEEDED_MODEL, "FlexAI seeds at least one chat model");
  assert.equal(
    flexaiProvider.models.find((model) => model.id === SEEDED_MODEL)?.requiresProviderPrefix,
    true
  );
  await seedFlexaiCatalog([SEEDED_MODEL]);

  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(SEEDED_MODEL), ["flexai"]);
  const info = (await getModelInfoCore(SEEDED_MODEL, null)) as {
    provider: string | null;
    failoverTargets?: Array<{ provider: string }>;
  };
  assert.notEqual(info.provider, "flexai");
  assert.equal(
    (info.failoverTargets ?? []).some(({ provider }) => provider === "flexai"),
    false,
    "FlexAI is not a failover target for the bare id"
  );
});

test("the explicit flexai/ prefix still routes a synced prefix-only model to FlexAI", async () => {
  await seedFlexaiCatalog([SEEDED_MODEL]);

  const info = await getModelInfoCore(`flexai/${SEEDED_MODEL}`, null);

  assert.equal(info.provider, "flexai");
  assert.equal(info.model, SEEDED_MODEL);
});

test("a synced FlexAI id without a prefix-only seed entry keeps bare synced inference", async () => {
  assert.equal(
    flexaiProvider.models.some((model) => model.id === UNSEEDED_MODEL),
    false
  );
  await seedFlexaiCatalog([UNSEEDED_MODEL]);

  const info = await getModelInfoCore(UNSEEDED_MODEL, null);

  assert.equal(info.provider, "flexai");
  assert.equal(info.model, UNSEEDED_MODEL);
});
