import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-voight-prefix-routing-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { voightProvider } = await import("../../open-sse/config/providers/registry/voight/index.ts");

const CATALOG = voightProvider.models.map(({ id }) => id);

test.before(async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "voight",
    authType: "apikey",
    name: "voight-routing-test",
    apiKey: "unit-test-key",
    isActive: true,
  });
  assert.ok(connection?.id, "voight connection must be created");
  await modelsDb.replaceSyncedAvailableModelsForConnection("voight", String(connection.id), [
    ...CATALOG.map((id) => ({ id, name: id, supportedEndpoints: ["chat"] })),
  ]);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a bare catalog id does not route to Voight, a prefixed one does", async () => {
  assert.ok(CATALOG.includes("openai/gpt-oss-20b"));
  for (const id of CATALOG) {
    assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(id), ["voight"], id);

    const bare = (await getModelInfoCore(id, null)) as {
      provider: string | null;
      failoverTargets?: Array<{ provider: string }>;
    };
    assert.notEqual(bare.provider, "voight", id);
    assert.equal(
      (bare.failoverTargets ?? []).some(({ provider }) => provider === "voight"),
      false,
      id
    );

    const prefixed = await getModelInfoCore(`voight/${id}`, null);
    assert.equal(prefixed.provider, "voight", id);
    assert.equal(prefixed.model, id);
  }
});
