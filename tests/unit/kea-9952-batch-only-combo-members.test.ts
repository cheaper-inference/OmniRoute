import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-batch-only-combo-members-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const combosRoute = await import("../../src/app/api/combos/route.ts");
const comboByIdRoute = await import("../../src/app/api/combos/[id]/route.ts");

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

test.beforeEach(async () => {
  resetStorage();
  fs.mkdirSync(dataDir, { recursive: true });
  await settingsDb.updateSettings({ requireLogin: false });
});

test.after(resetStorage);

type ListedCombo = {
  id: string;
  batchOnlyMembers?: Array<{ stepId: string | null; model: string; endpoint: "chat" }>;
};

async function getListedCombo(id: unknown) {
  const response = await combosRoute.GET(new Request("http://localhost/api/combos"));
  assert.equal(response.status, 200);
  const body = (await response.json()) as { combos: ListedCombo[] };
  const combo = body.combos.find((entry) => entry.id === id);
  assert.ok(combo, `missing combo ${String(id)}`);
  return combo;
}

test("combo list and detail flag unverified Cheaper Inference batch steps", async () => {
  const saved = await combosDb.createCombo({
    name: "batch-mix",
    models: [
      { kind: "model", id: "alias-batch", model: "cinf/fixture-batch" },
      { kind: "model", id: "provider-batch", model: "cheaperinference/fixture-batch" },
      { kind: "model", id: "chat", model: "cinf/fixture-chat" },
      { kind: "model", id: "other-provider", model: "openai/foo-batch" },
    ],
    routes: {
      images: {
        strategy: "priority",
        models: [{ kind: "model", id: "image", model: "cinf/image-batch" }],
      },
    },
  });

  const listed = await getListedCombo(saved.id);
  const expected = [
    { stepId: "alias-batch", model: "cinf/fixture-batch", endpoint: "chat" },
    { stepId: "provider-batch", model: "cheaperinference/fixture-batch", endpoint: "chat" },
  ];
  assert.deepEqual(listed.batchOnlyMembers, expected);

  const response = await comboByIdRoute.GET(
    new Request(`http://localhost/api/combos/${listed.id}`),
    { params: Promise.resolve({ id: listed.id }) }
  );
  assert.equal(response.status, 200);
  const detail = (await response.json()) as ListedCombo;
  assert.deepEqual(detail.batchOnlyMembers, expected);
  assert.equal((await combosDb.getComboById(listed.id))?.batchOnlyMembers, undefined);
});

test("synced chat support clears the batch mark for both provider names", async () => {
  const modelId = "fixture-batch";
  const saved = await combosDb.createCombo({
    name: "verified-batch",
    models: [`cheaperinference/${modelId}`, `cinf/${modelId}`],
  });
  assert.equal((await getListedCombo(saved.id)).batchOnlyMembers?.length, 2);

  const connection = await providersDb.createProviderConnection({
    provider: "cheaperinference",
    name: "Cheaper Inference fixture",
    authType: "apikey",
    apiKey: "fixture-key",
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof connection?.id === "string");
  await modelsDb.replaceSyncedAvailableModelsForConnection("cheaperinference", connection.id, [
    { id: modelId, name: modelId, supportedInApi: true },
  ]);

  assert.deepEqual((await getListedCombo(saved.id)).batchOnlyMembers, []);
});

test("the collector deduplicates explicit batch steps by step id and model", async () => {
  const { collectBatchOnlyComboMembers } =
    await import("../../src/lib/combos/batchOnlyComboMembers.ts");
  const batchStep = { kind: "model", id: "batch", providerId: "cinf", model: "fixture-BATCH" };
  const combo = {
    models: [
      batchStep,
      { ...batchStep },
      { ...batchStep, id: "fallback" },
      { ...batchStep, kind: "combo-ref", comboName: "cinf/fixture-BATCH" },
      { kind: "model", id: "missing", providerId: "cinf" },
      { kind: "provider-wildcard", providerId: "cinf", modelPattern: "*-batch" },
      "cinf/*-batch",
      "cinf/verified-batch",
      "cinf/legacy-batch",
      "cinf/legacy-batch",
    ],
  };

  assert.deepEqual(
    collectBatchOnlyComboMembers(
      combo,
      (providerId, modelId) => providerId === "cinf" && modelId === "verified-batch"
    ),
    [
      { stepId: "batch", model: "cinf/fixture-BATCH", endpoint: "chat" },
      { stepId: "fallback", model: "cinf/fixture-BATCH", endpoint: "chat" },
      { stepId: null, model: "cinf/legacy-batch", endpoint: "chat" },
    ]
  );
});
