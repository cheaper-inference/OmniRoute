import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-v1beta-hidden-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "v1beta-hidden-test-secret";

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { cancelPendingPostSyncReconcile } =
  await import("../../src/lib/db/models/syncedAvailableModelPersistence.ts");
const v1betaRoute = await import("../../src/app/api/v1beta/models/route.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");

const NODE_ID = "openai-compatible-chat-5b0d6c52-3c57-4f0e-9a43-1f1f0c6a7e11";

// Nothing here may reach the network. Installed after the imports, which patch the global fetch.
globalThis.fetch = (async () => {
  throw new Error("no network in this test");
}) as typeof fetch;

async function connect(provider: string, synced: string[] = []) {
  const { id } = await createProviderConnection({
    provider,
    name: `${provider} account`,
    authType: "apikey",
    apiKey: "synthetic-key",
    isActive: true,
    testStatus: "active",
  });
  if (synced.length === 0) return;
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    provider,
    String(id),
    synced.map((model) => ({ id: model, name: model, source: "imported" }))
  );
}

test.before(async () => {
  await createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    name: "Own gateway",
    prefix: "mygw",
    apiType: "chat",
    baseUrl: "https://gateway.invalid/v1",
  });
  await connect("openai");
  await connect("gemini", ["gemini-hidden", "gemini-kept"]);
  await connect(NODE_ID, ["synced-hidden", "synced-kept"]);
  await modelsDb.addCustomModel(NODE_ID, "manual-hidden", "Manual Hidden");
  await modelsDb.addCustomModel(NODE_ID, "manual-kept", "Manual Kept");
  // A sync also writes in the background 5 s later, after the database of this file is closed.
  cancelPendingPostSyncReconcile();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function v1betaNames(): Promise<string[]> {
  const response = await v1betaRoute.GET(new Request("http://localhost/v1beta/models"));
  assert.equal(response.status, 200);
  const { models } = (await response.json()) as { models: Array<{ name: string }> };
  return models.map((model) => model.name.slice("models/".length)).sort();
}

async function v1Ids(): Promise<string[]> {
  const response = await getUnifiedModelsResponse(new Request("http://localhost/v1/models"));
  assert.equal(response.status, 200);
  return ((await response.json()) as { data: Array<{ id: string }> }).data.map((row) => row.id);
}

const CASES = [
  { kind: "a built-in model", provider: "openai", model: "gpt-4o", name: "openai/gpt-4o" },
  {
    kind: "a synced Gemini model",
    provider: "gemini",
    model: "gemini-hidden",
    name: "gemini/gemini-hidden",
  },
  {
    kind: "a synced model of a custom provider",
    provider: NODE_ID,
    model: "synced-hidden",
    name: "mygw/synced-hidden",
  },
  {
    kind: "a manual model of a custom provider",
    provider: NODE_ID,
    model: "manual-hidden",
    name: "mygw/manual-hidden",
  },
];

for (const { kind, provider, model, name } of CASES) {
  test(`/v1beta/models leaves out ${kind} that is hidden, as /v1/models does`, async () => {
    const before = await v1betaNames();
    assert.ok(before.includes(name));

    modelsDb.setModelIsHidden(provider, model, true);
    assert.equal((await v1Ids()).includes(name), false);
    assert.deepEqual(
      await v1betaNames(),
      before.filter((listed) => listed !== name)
    );

    modelsDb.setModelIsHidden(provider, model, false);
    assert.deepEqual(await v1betaNames(), before);
  });
}
