import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Arena has no remote model list: its catalog ships with the registry. The models route
// served the list stored by an earlier import instead, so importing again returned the
// same old models and the registry's changes never reached an existing connection.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-arena-import-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "arena-import-test-secret";

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");
const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");

type ModelRow = { id: string; name?: string; source?: string };

const RETIRED = "retired-arena-model";
const originalFetch = globalThis.fetch;
const registryIds = (getRegistryEntry("lmarena")?.models ?? []).map((model) => model.id);

const sorted = (ids: string[]) => [...ids].sort();
const idsOf = (models: ModelRow[]) => sorted(models.map((model) => model.id));

async function seedConnection(provider: string, storedIds: string[]) {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-main`,
    apiKey: "test-credential",
  });
  const connectionId = String(connection?.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    provider,
    connectionId,
    storedIds.map((id) => ({ id, name: id, source: "imported" as const }))
  );
  return connectionId;
}

async function readModels(connectionId: string, search = "") {
  const response = await modelsRoute.GET(
    new Request(`http://localhost/api/providers/${connectionId}/models${search}`),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200);
  return (await response.json()) as { source: string; models: ModelRow[] };
}

/** Runs the import the dashboard button runs, with the internal request served in process. */
async function importModels(connectionId: string, search: string) {
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes("__readiness_probe__")) return new Response(null, { status: 404 });
    assert.ok(url.includes(`/api/providers/${connectionId}/models`), `unexpected fetch: ${url}`);
    return modelsRoute.GET(new Request(url, { headers: init?.headers }), {
      params: { id: connectionId },
    });
  };
  const response = await syncRoute.POST(
    new Request(`http://localhost/api/providers/${connectionId}/sync-models${search}`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200);
}

test.beforeEach(() => {
  globalThis.fetch = originalFetch;
  syncRoute.__resetLoopbackReadinessForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("refreshing Arena models answers with the registry, not the stored list", async () => {
  const connectionId = await seedConnection("lmarena", [RETIRED, registryIds[0]]);

  const body = await readModels(connectionId, "?refresh=true&excludeCustom=true");

  assert.equal(body.source, "local_catalog");
  assert.deepEqual(idsOf(body.models), sorted(registryIds));
});

// Routing checks models against the stored list, so model pickers must keep showing it
// until an import replaces it.
test("a plain read of Arena models still answers with the stored list", async () => {
  const connectionId = await seedConnection("lmarena", [RETIRED, registryIds[0]]);

  const body = await readModels(connectionId);

  assert.deepEqual(idsOf(body.models), sorted([RETIRED, registryIds[0]]));
});

for (const [label, search] of [
  ["importing from the dashboard", "?mode=import"],
  ["a scheduled sync", ""],
]) {
  test(`${label} replaces an old Arena list with the registry`, async () => {
    const connectionId = await seedConnection("lmarena", [RETIRED, registryIds[0]]);

    await importModels(connectionId, search);

    const stored = await modelsDb.getSyncedAvailableModels("lmarena");
    assert.deepEqual(idsOf(stored), sorted(registryIds));
  });
}

test("an Arena import keeps hidden, renamed and manually added models", async () => {
  const [renamed, hidden] = registryIds;
  const connectionId = await seedConnection("lmarena", [RETIRED, renamed, hidden]);
  modelsDb.setModelIsHidden("lmarena", hidden, true);
  modelsDb.setModelIsHidden("lmarena", RETIRED, true);
  await modelsDb.addCustomModel("lmarena", renamed, "My favorite", "manual");
  await modelsDb.addCustomModel("lmarena", "my-own-arena-model", "My own", "manual");

  await importModels(connectionId, "?mode=import");

  assert.equal(modelsDb.getModelIsHidden("lmarena", hidden), true);
  assert.equal(modelsDb.getModelIsHidden("lmarena", RETIRED), true);
  const { models } = await readModels(connectionId);
  const names = new Map(models.map((model) => [model.id, model.name]));
  assert.equal(names.get(renamed), "My favorite");
  assert.equal(names.get("my-own-arena-model"), "My own");
  assert.equal(names.has(RETIRED), false);
});

test("another provider with a local catalog still reads its stored list", async () => {
  const connectionId = await seedConnection("reka", ["stored-reka-model"]);

  const body = await readModels(connectionId, "?refresh=true&excludeCustom=true");

  assert.equal(body.source, "local_catalog");
  assert.deepEqual(idsOf(body.models), ["stored-reka-model"]);
});
