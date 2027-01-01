import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Rule 3 of `pickApiKeyForInternalUse` picks the active key with the most recent `lastUsedAt`. The column holds an ISO
// date string (`markApiKeyUsed` writes one), but the sort only read a numeric `lastUsedAt`, so every key scored 0 and
// the rule changed nothing: the first usable key won.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-pick-internal-key-recency-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");

test.beforeEach(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function restrictedKey(name: string) {
  const key = await apiKeysDb.createApiKey(name, "machine-a", ["self:usage"]);
  await apiKeysDb.updateApiKeyPermissions(key.id, {
    modelAccessMode: "restricted",
    allowedModels: ["only/this"],
  });
  return key;
}

function setLastUsed(id: string, value: string | number | null) {
  core.getDbInstance().prepare("UPDATE api_keys SET last_used_at = ? WHERE id = ?").run(value, id);
  apiKeysDb.resetApiKeyState();
}

test("rule 3: of two restricted keys, the most recently used one is picked", async () => {
  const older = await restrictedKey("older");
  const newer = await restrictedKey("newer");
  setLastUsed(older.id, "2026-12-01T10:00:00.000Z");
  setLastUsed(newer.id, "2026-12-05T10:00:00.000Z");
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), newer.key);
});

test("rule 3: the order of creation does not decide, the last use does", async () => {
  const newer = await restrictedKey("created-first");
  const older = await restrictedKey("created-second");
  setLastUsed(newer.id, "2026-12-05T10:00:00.000Z");
  setLastUsed(older.id, "2026-12-01T10:00:00.000Z");
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), newer.key);
});

test("rule 3: a key used through the real request path is the one picked", async () => {
  const older = await restrictedKey("older");
  const newer = await restrictedKey("newer");
  assert.ok(await apiKeysDb.validateApiKey(older.key, { bypassCache: true }));
  await new Promise((resolve) => setTimeout(resolve, 15));
  assert.ok(await apiKeysDb.validateApiKey(newer.key, { bypassCache: true }));
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), newer.key);
});

test("rule 3: a key that was used beats a key that never was", async () => {
  await restrictedKey("never-used");
  const used = await restrictedKey("used");
  setLastUsed(used.id, "2026-12-01T10:00:00.000Z");
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), used.key);
});

test("rule 3: an epoch number and an ISO string compare on the same clock", async () => {
  const isoKey = await restrictedKey("iso");
  const epochKey = await restrictedKey("epoch");
  setLastUsed(isoKey.id, "2026-12-01T10:00:00.000Z");
  setLastUsed(epochKey.id, Date.parse("2026-12-05T10:00:00.000Z"));
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), epochKey.key);
});

test("rule 3: a last use that is not a date reads as never used", async () => {
  await restrictedKey("garbage");
  const used = await restrictedKey("used");
  const rows = await apiKeysDb.getApiKeys();
  setLastUsed(rows.find((row: { name: string }) => row.name === "garbage").id, "not-a-date");
  setLastUsed(used.id, "2026-12-01T10:00:00.000Z");
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), used.key);
});

test("rule 1 still wins: a management key beats a more recently used restricted key", async () => {
  const restricted = await restrictedKey("recent");
  const manager = await apiKeysDb.createApiKey("manager", "machine-a", ["manage"]);
  setLastUsed(restricted.id, "2026-12-05T10:00:00.000Z");
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), manager.key);
});

test("rule 4 still holds: with no last use anywhere, the first usable key is picked", async () => {
  const first = await restrictedKey("first");
  await restrictedKey("second");
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), first.key);
});
