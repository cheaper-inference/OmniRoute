import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vision-16765-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const models = await import("../../src/lib/db/models.ts");
const route = await import("../../src/app/api/provider-models/route.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { createProviderNode } = await import("../../src/lib/db/providers.ts");
const provider = "openai-compatible-chat-16765";
const modelId = "ali/text-only-fixture-16765";
const input = { provider, model: modelId };
const put = (supportsVision: boolean | null) =>
  route.PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, modelId, supportsVision }),
    })
  );

async function resetOverride(providerId: string, id: string, removed: boolean): Promise<void> {
  const query = new URLSearchParams({ provider: providerId, model: id, resetOverride: "true" });
  const response = await route.DELETE(
    new Request(`http://localhost/api/provider-models?${query}`, { method: "DELETE" })
  );
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.resetOverride, true);
  assert.equal(body.removed, removed);
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("DELETE reset clears both stored vision IDs without deleting the synced alias", async () => {
  await createProviderNode({
    id: provider,
    type: "openai-compatible",
    name: "Node",
    prefix: "node",
  });
  const prefixed = `node/${modelId}`;
  await models.replaceSyncedAvailableModelsForConnection(provider, "synced", [
    { id: modelId, name: "Synced model" },
  ]);
  await models.setModelAlias("keep", `${provider}/${modelId}`);
  models.mergeModelCompatOverride(provider, prefixed, { supportsVision: true });
  models.mergeModelCompatOverride(provider, modelId, { supportsVision: false });

  await resetOverride(provider, prefixed, true);
  await resetOverride(provider, prefixed, false);
  core.resetDbInstance();
  assert.deepEqual(models.getModelCompatOverrides(provider), []);
  assert.equal((await models.getModelAliases()).keep, `${provider}/${modelId}`);
  assert.equal((await models.getSyncedAvailableModels(provider))[0]?.id, modelId);
});

for (const legacy of [true, false]) {
  test(`clearing the manual vision override also clears legacy ${legacy}, preserving other flags`, async () => {
    const original = getResolvedModelCapabilities(input).supportsVision;
    models.mergeModelCompatOverride(provider, modelId, {
      supportsVision: legacy,
      normalizeToolCallId: true,
    });
    assert.equal(getResolvedModelCapabilities(input).supportsVision, legacy);
    assert.equal((await put(true)).status, 200);
    assert.equal(getResolvedModelCapabilities(input).supportsVision, true);
    assert.equal((await put(null)).status, 200);
    const compat = models.getModelCompatOverrides(provider).find((row) => row.id === modelId);
    assert.equal(compat?.supportsVision, undefined);
    assert.equal(compat?.normalizeToolCallId, true);
    assert.equal(getResolvedModelCapabilities(input).supportsVision, original);
  });
}

test("PUT resets a nested model ID to its synced vision setting after a database reopen", async () => {
  await models.replaceSyncedAvailableModelsForConnection(provider, "synced", [
    { id: modelId, name: "Synced model", supportsVision: true },
  ]);
  assert.equal(getResolvedModelCapabilities(input).supportsVision, true);

  for (const value of [false, true, false, null]) {
    assert.equal((await put(value)).status, 200);
    assert.equal(getResolvedModelCapabilities(input).supportsVision, value ?? true);
    core.resetDbInstance();
    const rows = await models.getCustomModels(provider);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].id, modelId);
    assert.equal(rows[0].supportsVision, value ?? undefined);
    const compat = models.getModelCompatOverrides(provider).find((row) => row.id === modelId);
    assert.equal(compat?.supportsVision, value ?? undefined);
    const catalog = await models.getSyncedAvailableModels(provider);
    assert.equal(catalog.find((row) => row.id === modelId)?.supportsVision, true);
    assert.equal(getResolvedModelCapabilities(input).supportsVision, value ?? true);
  }
});
