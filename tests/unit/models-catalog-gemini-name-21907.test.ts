import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";
import { SignJWT } from "jose";

const network = installOfflineCatalogNetwork();
const dataDir = mkdtempSync(join(tmpdir(), "omniroute-gemini-catalog-label-"));
process.env.DATA_DIR = dataDir;
const managementJwtSecret = "synthetic-gemini-catalog-test-jwt";
process.env.JWT_SECRET = managementJwtSecret;
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { addCustomModel, removeCustomModel, replaceSyncedAvailableModelsForConnection } =
  await import("../../src/lib/db/models.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createCombo, deleteComboByName } = await import("../../src/lib/db/combos.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateModelCatalogCache } = await import("../../src/lib/db/readCache.ts");
const { __flushCatalogBackgroundRefreshForTest, __resetCatalogBuilderRunsForTest } =
  await import("../../src/app/api/v1/models/catalog.ts");
const { PUT } = await import("../../src/app/api/provider-models/route.ts");
const { GET } = await import("../../src/app/api/v1/models/handler.ts");

network.activate();

const visible = "gemini-3.8-flash";
const unchanged = "gemini-catalog-default-fixture";
const imported = "gemini-catalog-imported-fixture";
const hidden = "gemini-catalog-hidden-fixture";
const excluded = "gemini-catalog-excluded-fixture";
const missing = "gemini-catalog-missing-fixture";
const customLabel = "Operator-selected Gemini name";

type Row = {
  id: string;
  name?: string;
  created?: number;
  owned_by?: string;
};

let connectionId: string;

async function rows() {
  invalidateModelCatalogCache();
  __resetCatalogBuilderRunsForTest();
  const response = await GET(new Request("http://localhost/api/v1/models?prefix=dual"));
  const body = (await response.json()) as { data: Row[] };
  assert.equal(response.status, 200, JSON.stringify(body));
  return body.data.filter((row) => row.id.startsWith("gemini/"));
}

function row(list: Row[], id: string) {
  const matches = list.filter((entry) => entry.id === `gemini/${id}`);
  assert.equal(matches.length, 1, id);
  return matches[0];
}

async function updateModel(id: string, updates: Record<string, unknown>) {
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(managementJwtSecret));
  const response = await PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      headers: { "content-type": "application/json", cookie: `auth_token=${token}` },
      body: JSON.stringify({ provider: "gemini", modelId: id, ...updates }),
    })
  );
  assert.equal(response.status, 200, await response.text());
}

async function restoreDiscovery() {
  await replaceSyncedAvailableModelsForConnection("gemini", connectionId, [
    { id: visible, name: "Discovered Gemini", inputTokenLimit: 123456, outputTokenLimit: 2048 },
    { id: unchanged, name: "Discovered default label" },
    { id: imported, name: "Discovered imported label" },
    { id: hidden, name: "Hidden discovery" },
    { id: excluded, name: "Excluded discovery" },
  ]);
}

test.before(async () => {
  await updateSettings({ hideAutoCombos: true, modelVisibilityDenylist: [`gemini/${hidden}`] });
  const connection = await createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "Gemini offline catalog fixture",
    apiKey: "synthetic-gemini-fixture-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { excludedModels: [excluded] },
  });
  assert.ok(typeof connection.id === "string");
  connectionId = connection.id;
  await restoreDiscovery();
});

test.after(async () => {
  try {
    await __flushCatalogBackgroundRefreshForTest();
    assert.deepEqual(network.unexpectedRequests, []);
  } finally {
    resetDbInstance();
    rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    await network.restore();
  }
});

test("Gemini publishes the operator name without changing discovered row metadata or membership", async () => {
  const before = await rows();
  const baseline = row(before, visible);
  assert.equal(baseline.owned_by, "gemini");
  assert.notEqual(baseline.name, customLabel);

  await updateModel(visible, { modelName: customLabel });
  await updateModel(unchanged, { supportsVision: true });
  await addCustomModel("gemini", imported, "Stale imported label", "imported");
  for (const id of [hidden, excluded, missing]) {
    await updateModel(id, { modelName: "This label must not publish a row" });
  }

  const after = await rows();
  assert.deepEqual(after.map(({ id }) => id).sort(), before.map(({ id }) => id).sort());
  for (const id of [hidden, excluded, missing]) {
    assert.ok(!after.some((entry) => entry.id === `gemini/${id}`), id);
  }
  const { created: _afterCreated, ...afterRow } = row(after, visible);
  const { created: _beforeCreated, ...beforeRow } = baseline;
  assert.deepEqual(afterRow, { ...beforeRow, name: customLabel });
  assert.equal(row(after, unchanged).name, row(before, unchanged).name);
  assert.equal(row(after, imported).name, row(before, imported).name);
});

test("a matching catalog ID alone does not apply a Gemini label to another owner", async (t) => {
  t.after(async () => {
    await removeCustomModel("gemini", visible);
  });
  await updateModel(visible, { modelName: customLabel });
  assert.equal(row(await rows(), visible).name, customLabel);

  const comboName = `gemini/${visible}`;
  await createCombo({ name: comboName, strategy: "priority", models: [`gemini/${unchanged}`] });
  try {
    const collision = row(await rows(), visible);
    assert.equal(collision.owned_by, "combo");
    assert.notEqual(collision.name, customLabel);
  } finally {
    await deleteComboByName(comboName);
  }
});

test("removing live discovery does not apply a label to a fallback or create a row", async (t) => {
  t.after(async () => {
    await restoreDiscovery();
    await removeCustomModel("gemini", visible);
  });
  await updateModel(visible, { modelName: customLabel });
  assert.equal(row(await rows(), visible).name, customLabel);

  await replaceSyncedAvailableModelsForConnection("gemini", connectionId, []);
  assert.ok(!(await rows()).some((entry) => entry.name === customLabel));
});
