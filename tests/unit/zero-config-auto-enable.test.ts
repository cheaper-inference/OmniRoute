import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-zero-config-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.NODE_ENV = "test";
delete process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG;

const core = await import("../../src/lib/db/core.ts");
const readCache = await import("../../src/lib/db/readCache.ts");
const zeroConfigState = await import("../../src/lib/db/zeroConfigState.ts");
const zeroConfig = await import("../../src/lib/providers/zeroConfigAutoEnable.ts");

async function resetStorage() {
  core.resetDbInstance();
  readCache.invalidateDbCache("settings");
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("isDisabled returns true under NODE_ENV=test", () => {
  process.env.NODE_ENV = "test";
  assert.strictEqual(zeroConfig.isDisabled(), true);
});

test("isDisabled returns true when OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG=false", () => {
  process.env.NODE_ENV = "development";
  process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG = "false";
  assert.strictEqual(zeroConfig.isDisabled(), true);
  delete process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG;
});

test("isDisabled returns false by default", () => {
  process.env.NODE_ENV = "development";
  delete process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG;
  assert.strictEqual(zeroConfig.isDisabled(), false);
});

test("isOptedOut returns false when no opt-out is persisted", async () => {
  await resetStorage();
  assert.strictEqual(zeroConfig.isOptedOut(), false);
});

test("setOptedOut(true) then isOptedOut returns true", async () => {
  await resetStorage();
  zeroConfig.setOptedOut(true);
  assert.strictEqual(zeroConfig.isOptedOut(), true);
});

test("setOptedOut(false) then isOptedOut returns false", async () => {
  await resetStorage();
  zeroConfig.setOptedOut(true);
  zeroConfig.setOptedOut(false);
  assert.strictEqual(zeroConfig.isOptedOut(), false);
});

test("seedZeroConfigProviders seeds all 4 providers idempotently", async () => {
  await resetStorage();
  const result = await zeroConfig.seedZeroConfigProviders();
  assert.strictEqual(
    result.seeded.length,
    4,
    `Expected 4 seeded, got ${result.seeded.length}: ${JSON.stringify(result.seeded)}`
  );
  assert.strictEqual(result.skipped.length, 0, `Expected 0 skipped, got ${result.skipped.length}`);

  const result2 = await zeroConfig.seedZeroConfigProviders();
  assert.strictEqual(
    result2.seeded.length,
    0,
    `Expected 0 seeded on second call, got ${result2.seeded.length}`
  );
  assert.strictEqual(
    result2.skipped.length,
    4,
    `Expected 4 skipped on second call, got ${result2.skipped.length}`
  );
  for (const id of result2.skipped) {
    assert.strictEqual(
      result2.reason[id],
      "already_seeded",
      `Expected ${id} to be skipped as already_seeded`
    );
  }
});

test("seedZeroConfigProviders respects blockedProviders", async () => {
  await resetStorage();

  const db = core.getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'blockedProviders', ?)"
  ).run(JSON.stringify(["kilo-gateway", "aihorde"]));

  const result = await zeroConfig.seedZeroConfigProviders();
  assert.strictEqual(result.seeded.length, 2, `Expected 2 seeded, got ${result.seeded.length}`);
  assert.ok(result.seeded.includes("kilocode"), `Expected kilocode to be seeded`);
  assert.ok(
    result.seeded.includes("bilibili-index-translate"),
    `Expected bilibili-index-translate to be seeded`
  );
  assert.ok(result.skipped.includes("kilo-gateway"), `Expected kilo-gateway to be skipped`);
  assert.ok(result.skipped.includes("aihorde"), `Expected aihorde to be skipped`);
  assert.strictEqual(result.reason["kilo-gateway"], "blocked_by_settings");
  assert.strictEqual(result.reason["aihorde"], "blocked_by_settings");
});

test("seedZeroConfigProviders skips providers with existing connections", async () => {
  await resetStorage();

  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  await createProviderConnection({
    provider: "kilo-gateway",
    authType: "optional",
    priority: 1000,
    apiKey: null,
    label: "Manual kilo-gateway",
    isActive: true,
  });

  const result = await zeroConfig.seedZeroConfigProviders();
  assert.ok(
    result.skipped.includes("kilo-gateway"),
    `Expected kilo-gateway to be skipped (connection exists)`
  );
  assert.strictEqual(result.reason["kilo-gateway"], "connection_exists");
  assert.strictEqual(result.seeded.length, 3, `Expected 3 seeded, got ${result.seeded.length}`);
});

test("onDeleteProviderConnection sets opt-out for zero-config provider", async () => {
  await resetStorage();
  assert.strictEqual(zeroConfig.isOptedOut(), false);

  await zeroConfig.onDeleteProviderConnection("kilo-gateway");
  assert.strictEqual(zeroConfig.isOptedOut(), true);
});

test("onDeleteProviderConnection does not opt-out for non-zero-config provider", async () => {
  await resetStorage();
  assert.strictEqual(zeroConfig.isOptedOut(), false);

  await zeroConfig.onDeleteProviderConnection("openai");
  assert.strictEqual(zeroConfig.isOptedOut(), false);
});

test("onUpdateProviderConnection sets opt-out when priority set to 0", async () => {
  await resetStorage();
  assert.strictEqual(zeroConfig.isOptedOut(), false);

  await zeroConfig.onUpdateProviderConnection("kilocode", { priority: 0 });
  assert.strictEqual(zeroConfig.isOptedOut(), true);
});

test("onUpdateProviderConnection sets opt-out when apiKey removed", async () => {
  await resetStorage();
  assert.strictEqual(zeroConfig.isOptedOut(), false);

  await zeroConfig.onUpdateProviderConnection("aihorde", { apiKey: null });
  assert.strictEqual(zeroConfig.isOptedOut(), true);
});

test("onUpdateProviderConnection does not opt-out for non-zero-config provider", async () => {
  await resetStorage();
  assert.strictEqual(zeroConfig.isOptedOut(), false);

  await zeroConfig.onUpdateProviderConnection("openai", { priority: 0 });
  assert.strictEqual(zeroConfig.isOptedOut(), false);
});

test("bootstrapZeroConfigAutoEnable is non-blocking and does not throw", async () => {
  await resetStorage();
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  assert.strictEqual(zeroConfig.isOptedOut(), false);
});

test("seedZeroConfigProviders skips providers blocked or fallback-disabled by alias", async () => {
  await resetStorage();
  process.env.NODE_ENV = "development";
  delete process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG;

  const db = core.getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'blockedProviders', ?)"
  ).run(JSON.stringify(["horde"]));
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'noAuthFallbackDisabledProviders', ?)"
  ).run(JSON.stringify(["kc"]));

  const result = await zeroConfig.seedZeroConfigProviders();
  assert.strictEqual(result.seeded.includes("aihorde"), false, "alias 'horde' must block aihorde");
  assert.strictEqual(
    result.seeded.includes("kilocode"),
    false,
    "alias 'kc' in noAuthFallbackDisabledProviders must block kilocode"
  );
  assert.strictEqual(result.reason["aihorde"], "blocked_by_settings");
  assert.strictEqual(result.reason["kilocode"], "blocked_by_settings");
});

test("seedZeroConfigProviders propagates settings read failures and bootstrapZeroConfigAutoEnable creates no rows", async () => {
  await resetStorage();
  process.env.NODE_ENV = "development";
  delete process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG;

  const db = core.getDbInstance();
  db.exec("DROP TABLE key_value");
  readCache.invalidateDbCache("settings");

  await assert.rejects(
    () => zeroConfig.seedZeroConfigProviders(),
    /key_value/i,
    "getBlockedProviderLists must propagate settings read errors instead of returning empty blocklists"
  );

  // bootstrapZeroConfigAutoEnable must still catch and log non-fatally without seeding any rows.
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  const countRow = db.prepare("SELECT COUNT(*) AS count FROM provider_connections").get() as {
    count: number;
  };
  assert.strictEqual(
    countRow.count,
    0,
    "No active provider_connections rows may be created when policy read fails"
  );
});

test("setZeroConfigOptedOut propagates SQLite write failures instead of swallowing them", async () => {
  await resetStorage();
  const db = core.getDbInstance();
  db.exec(`
    CREATE TRIGGER block_zero_config_opt_out
    BEFORE INSERT ON key_value
    WHEN NEW.namespace = 'zero_config_auto_enable' AND NEW.key = 'optedOut'
    BEGIN
      SELECT RAISE(ABORT, 'simulated opt-out write failure');
    END;
  `);

  assert.throws(
    () => zeroConfigState.setZeroConfigOptedOut(true),
    /simulated opt-out write failure/,
    "setZeroConfigOptedOut must not swallow SQLite errors"
  );
});
