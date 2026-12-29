/**
 * The memory settings API accepts a retention of up to 365 days. The clean-up job deleted memories
 * after `retention.memoryEntries` (180 days) whatever that value was.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-memory-retention-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "memory-retention-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const cleanup = await import("../../src/lib/db/cleanup.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const route = await import("../../src/app/api/settings/memory/route.ts");

async function setPageRetention(days: number) {
  const response = await route.PUT(
    new Request("http://127.0.0.1/api/settings/memory", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ retentionDays: days }),
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
}

function insertMemory(id: string, ageDays: number) {
  const created = new Date(Date.now() - ageDays * 86_400_000).toISOString();
  core
    .getDbInstance()
    .prepare(
      "INSERT INTO memories (id, api_key_id, session_id, type, key, content, created_at, updated_at) VALUES (?, 'k1', 's1', 'factual', ?, 'c', ?, ?)"
    )
    .run(id, id, created, created);
}

async function survivors(): Promise<string[]> {
  const result = await cleanup.cleanupMemoryEntries();
  assert.equal(result.errors, 0);
  const rows = core.getDbInstance().prepare("SELECT id FROM memories ORDER BY id").all();
  return (rows as Array<{ id: string }>).map((row) => row.id);
}

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await updateSettings({ requireLogin: false });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("clean-up keeps a memory inside the retention set on the memory page", async () => {
  await setPageRetention(365);
  insertMemory("aged-200", 200);
  insertMemory("aged-400", 400);

  assert.deepEqual(await survivors(), ["aged-200"]);
});

test("a shorter page retention does not delete earlier than the database retention", async () => {
  await setPageRetention(30);
  insertMemory("aged-100", 100);
  insertMemory("aged-200", 200);

  assert.deepEqual(await survivors(), ["aged-100"]);
});

test("a longer database retention still wins", async () => {
  updateDatabaseSettings({ retention: { memoryEntries: 500 } });
  await setPageRetention(365);
  insertMemory("aged-400", 400);

  assert.deepEqual(await survivors(), ["aged-400"]);
});

function insertOldProxyLog() {
  core
    .getDbInstance()
    .prepare("INSERT INTO proxy_logs (id, timestamp) VALUES ('old', '2000-01-01T00:00:00.000Z')")
    .run();
}

// A backup import writes settings with no range check.
test("a very large page value is limited to 365 and the pass runs to the end", async () => {
  await updateSettings({ memoryRetentionDays: 1e15 });
  insertMemory("aged-200", 200);
  insertMemory("aged-400", 400);
  insertOldProxyLog();

  const { results } = await cleanup.runAutoCleanup();

  assert.equal(results.memoryEntries.errors, 0);
  assert.equal(results.proxyLogs.deleted, 1); // the proxy log step comes after the memory step
  assert.deepEqual(await survivors(), ["aged-200"]);
});

test("a database retention that gives no valid date does not stop the pass", async () => {
  updateDatabaseSettings({ retention: { memoryEntries: 1e15 } });
  insertOldProxyLog();

  const { results } = await cleanup.runAutoCleanup();

  assert.equal(results.memoryEntries.errors, 1);
  assert.equal(results.proxyLogs.deleted, 1);
});

test("without a saved page value the database retention applies alone", async () => {
  updateDatabaseSettings({ retention: { memoryEntries: 10 } });
  insertMemory("aged-20", 20);
  insertMemory("aged-5", 5);

  assert.deepEqual(await survivors(), ["aged-5"]);
});
