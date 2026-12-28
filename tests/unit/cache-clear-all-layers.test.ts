import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-clear-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getCachedResponse, setCachedResponse } = await import("../../src/lib/semanticCache.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { SemanticCacheManager, getSemanticCacheManager, resetSemanticCacheManager } =
  await import("../../open-sse/services/cache/semanticCacheManager.ts");
const { MemoryVectorStore } = await import("../../open-sse/services/cache/memoryVectorStore.ts");
const { DELETE } = await import("../../src/app/api/cache/route.ts");

const manager = new SemanticCacheManager({ enabled: true }, new MemoryVectorStore());
const cached = (model: string) => ({
  model,
  provider: "openai",
  body: { model, temperature: 0, messages: [{ role: "user", content: "hello" }] },
  headers: {},
});
const hit = async (model: string) => (await manager.lookup(cached(model))).hit;
const clear = (query = "") =>
  DELETE(new NextRequest(`http://localhost/api/cache${query}`, { method: "DELETE" }));

test.before(() => updateSettings({ requireLogin: false }));
test.beforeEach(async () => {
  resetSemanticCacheManager(manager);
  const response = { choices: [{ message: { role: "assistant", content: "hi" } }] };
  for (const model of ["gpt-4o", "gpt-4o-mini"]) {
    await manager.store({ ...cached(model), response });
    setCachedResponse(`signature-${model}`, model, response);
    assert.equal(await hit(model), true);
  }
});
test.after(() => {
  resetSemanticCacheManager();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a clear as the first request uses the saved cache settings", async () => {
  updateDatabaseSettings({ cache: { semanticCacheVectorEnabled: true } });
  resetSemanticCacheManager();
  try {
    assert.equal((await clear()).status, 200);
    assert.equal(getSemanticCacheManager().getConfig().enabled, true);
  } finally {
    updateDatabaseSettings({ cache: { semanticCacheVectorEnabled: false } });
  }
});

test("a full clear empties the semantic cache manager too", async () => {
  assert.equal((await clear()).status, 200);
  assert.equal(await hit("gpt-4o"), false);
  assert.equal(await hit("gpt-4o-mini"), false);
});

test("clearing one model removes it from the semantic cache manager too", async () => {
  assert.equal((await clear("?model=gpt-4o")).status, 200);
  assert.equal(await hit("gpt-4o"), false);
  assert.equal(await hit("gpt-4o-mini"), true);
});

test("a full clear that the database refuses is not reported as a success", async () => {
  const db = core.getDbInstance();
  db.exec(
    "CREATE TRIGGER refuse BEFORE DELETE ON semantic_cache BEGIN SELECT RAISE(ABORT, 'locked'); END"
  );
  try {
    assert.equal((await clear()).status, 500);
  } finally {
    db.exec("DROP TRIGGER refuse");
  }
  assert.equal((await clear()).status, 200);
  assert.equal(getCachedResponse("signature-gpt-4o"), null);
});
