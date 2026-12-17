import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// KEA-10934: Best Fast spent latency on models that could not serve a chat request.
// Hidden and media-only models must never enter an auto/* chat pool, so neither the
// first pick nor any fallback step can try them.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-10934-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const virtualFactory = await import("../../open-sse/services/autoCombo/virtualFactory.ts");

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(() => resetStorage());

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

async function syncModels(provider: string, models: Array<Record<string, unknown>>) {
  const conn = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "sk-test-" + provider,
  });
  const connectionId = (conn as { id?: string }).id;
  assert.ok(connectionId);
  await modelsDb.replaceSyncedAvailableModelsForConnection(
    provider,
    connectionId,
    models.map((m) => ({ name: String(m.id), source: "imported" as const, ...m })) as never
  );
}

async function poolIds(provider: string): Promise<string[]> {
  const prepared = await virtualFactory.prepareVirtualAutoComboInputs();
  return prepared.regularCandidates
    .filter((c) => c.provider === provider)
    .map((c) => c.model)
    .sort();
}

test("control: a globally hidden model and a declared media model stay out of the pool", async () => {
  await syncModels("openrouter", [
    { id: "visible-text" },
    { id: "hidden-text" },
    { id: "image-only", supportedEndpoints: ["images"] },
  ]);
  modelsDb.mergeModelCompatOverride("openrouter", "hidden-text", { isHidden: true });
  assert.deepEqual(await poolIds("openrouter"), ["visible-text"]);
});

test("a saved isHidden row with a chat-scoped unhide follows the chat visibility read", async () => {
  await syncModels("openrouter", [{ id: "visible-text" }, { id: "scoped-text" }]);
  modelsDb.mergeModelCompatOverride("openrouter", "scoped-text", { isHidden: true });
  modelsDb.mergeModelCompatOverride("openrouter", "scoped-text", {
    isHidden: false,
    modality: "chat",
  });
  const chatHidden = modelsDb
    .getHiddenModelsByProvider("chat")
    .get("openrouter")
    ?.has("scoped-text");
  const ids = await poolIds("openrouter");
  assert.equal(ids.includes("scoped-text"), chatHidden !== true);
});

test("OpenAI media models synced without endpoint metadata stay out of the pool", async () => {
  await syncModels("openai", [
    { id: "gpt-4.1-mini" },
    { id: "gpt-image-1", supportedEndpoints: ["chat"] },
    { id: "dall-e-3" },
    { id: "sora-2" },
    { id: "text-embedding-3-small" },
  ]);
  assert.deepEqual(await poolIds("openai"), ["gpt-4.1-mini"]);
});

test("OpenRouter Batch-API-only variants stay out of the pool", async () => {
  await syncModels("openrouter", [{ id: "vendor/model" }, { id: "vendor/model:batch" }]);
  assert.deepEqual(await poolIds("openrouter"), ["vendor/model"]);
});
