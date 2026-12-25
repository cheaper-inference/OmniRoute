/**
 * KEA-6305: a bare model id that only synced model lists carry went to the provider whose id
 * sorts first, because the database returned those providers in alphabetical order. They now
 * come back in the order the user connected them, so the provider connected first serves the id
 * and the others become failover targets.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-6305-synced-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const deletion = await import("../../src/lib/db/providers/deletion.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const MODEL = "kea-6305-fixture-model";
const PROVIDERS = ["openrouter", "together", "groq"];

// A connection with the same name or key as an existing one updates it, so each gets its own.
async function connect(provider: string, { synced = true, label = "main", models = [MODEL] } = {}) {
  const connection = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-${label}`,
    apiKey: `sk-test-${label}`,
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  if (synced) {
    await modelsDb.replaceSyncedAvailableModelsForConnection(
      provider,
      connection.id,
      models.map((id) => ({ id, name: id, source: "imported" }))
    );
  }
  // Keep creation timestamps apart so the connection order is unambiguous.
  await new Promise((resolve) => setTimeout(resolve, 5));
  return connection.id;
}

async function reset() {
  for (const provider of PROVIDERS) {
    await deletion.deleteProviderConnectionsByProvider(provider);
    await modelsDb.removeCustomModel(provider, MODEL);
  }
}

async function connectInOrder(providers: string[]) {
  await reset();
  for (const provider of providers) await connect(provider);
}

async function resolve() {
  const info = (await getModelInfoCore(MODEL, null)) as Record<string, unknown>;
  return {
    provider: info.provider,
    errorType: info.errorType,
    failoverTargets: info.failoverTargets,
  };
}

test("the database lists the synced servers of a model in the order they were connected", async () => {
  await connectInOrder(["together", "openrouter"]);
  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(MODEL), [
    "together",
    "openrouter",
  ]);
  await connectInOrder(["together", "groq", "openrouter"]);
  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(MODEL), [
    "together",
    "groq",
    "openrouter",
  ]);
});

test("the provider connected first serves a bare id that only synced lists carry", async () => {
  await connectInOrder(["together", "groq", "openrouter"]);
  assert.deepEqual(await resolve(), {
    provider: "together",
    errorType: undefined,
    failoverTargets: [`groq/${MODEL}`, `openrouter/${MODEL}`],
  });
});

test("only active connections count toward the order", async () => {
  await reset();
  const older = await connect("openrouter", { label: "older" });
  await providersDb.updateProviderConnection(older, { isActive: false });
  await connect("together");
  await connect("openrouter", { label: "newer" });
  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(MODEL), [
    "together",
    "openrouter",
  ]);
});

test("a custom model entry follows the same order as a synced one", async () => {
  await reset();
  await connect("together", { synced: false });
  await modelsDb.addCustomModel("together", MODEL, MODEL);
  await connect("openrouter");
  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(MODEL), [
    "together",
    "openrouter",
  ]);
});

test("a provider's age comes from all its active connections, not only those that list the model", async () => {
  await reset();
  await connect("together", { label: "first", models: ["kea-6305-other-model"] });
  await connect("groq");
  await connect("together", { label: "second" });
  assert.deepEqual(await modelsDb.getActiveProvidersWithSyncedModel(MODEL), ["together", "groq"]);
});
