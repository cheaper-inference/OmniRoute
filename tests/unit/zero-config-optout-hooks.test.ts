import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-zero-config-hooks-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.NODE_ENV = "development";
delete process.env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const zeroConfig = await import("../../src/lib/providers/zeroConfigAutoEnable.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("updateProviderConnection with priority=0 triggers opt-out for zero-config provider", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  // Verify kilo-gateway was seeded.
  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Now update the kilo-gateway connection with priority=0 (disable).
  const connections = await providersDb.getProviderConnections({ provider: "kilo-gateway" });
  assert.ok(connections.length > 0, "kilo-gateway connection should exist");

  const connectionId = connections[0].id;
  await providersDb.updateProviderConnection(connectionId, { priority: 0 });

  // The opt-out should now be set.
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    true,
    "Opt-out should be triggered by updateProviderConnection with priority=0"
  );

  // Verify bootstrap does not re-seed.
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  assert.strictEqual(zeroConfig.isOptedOut(), true, "Should remain opted out after bootstrap");
});

test("deleteProviderConnection triggers opt-out for zero-config provider", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  // Verify kilocode was seeded.
  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Now delete the kilocode connection.
  const connections = await providersDb.getProviderConnections({ provider: "kilocode" });
  assert.ok(connections.length > 0, "kilocode connection should exist");

  const connectionId = connections[0].id;
  await providersDb.deleteProviderConnection(connectionId);

  // The opt-out should now be set.
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    true,
    "Opt-out should be triggered by deleteProviderConnection"
  );

  // Verify bootstrap does not re-seed.
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  assert.strictEqual(zeroConfig.isOptedOut(), true, "Should remain opted out after bootstrap");
});

test("updateProviderConnection with apiKey=null triggers opt-out for zero-config provider", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Update aihorde connection with apiKey=null.
  const connections = await providersDb.getProviderConnections({ provider: "aihorde" });
  assert.ok(connections.length > 0, "aihorde connection should exist");

  const connectionId = connections[0].id;
  await providersDb.updateProviderConnection(connectionId, { apiKey: null });

  // The opt-out should now be set.
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    true,
    "Opt-out should be triggered by updateProviderConnection with apiKey=null"
  );

  // Verify bootstrap does not re-seed.
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  assert.strictEqual(zeroConfig.isOptedOut(), true, "Should remain opted out after bootstrap");
});

test("deleteProviderConnections bulk delete triggers opt-out for each provider", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Get connections for kilo-gateway and kilocode.
  const kgConnections = await providersDb.getProviderConnections({ provider: "kilo-gateway" });
  const kcConnections = await providersDb.getProviderConnections({ provider: "kilocode" });
  assert.ok(kgConnections.length > 0, "kilo-gateway connection should exist");
  assert.ok(kcConnections.length > 0, "kilocode connection should exist");

  const ids = [kgConnections[0].id, kcConnections[0].id];
  await providersDb.deleteProviderConnections(ids);

  // The opt-out should now be set (at least one of them triggered it).
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    true,
    "Opt-out should be triggered by bulk deleteProviderConnections"
  );

  // Verify bootstrap does not re-seed.
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  assert.strictEqual(zeroConfig.isOptedOut(), true, "Should remain opted out after bootstrap");
});

test("deleteProviderConnectionsByProvider triggers opt-out", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Delete all bilibili-index-translate connections.
  await providersDb.deleteProviderConnectionsByProvider("bilibili-index-translate");

  // The opt-out should now be set.
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    true,
    "Opt-out should be triggered by deleteProviderConnectionsByProvider"
  );

  // Verify bootstrap does not re-seed.
  await zeroConfig.bootstrapZeroConfigAutoEnable();
  assert.strictEqual(zeroConfig.isOptedOut(), true, "Should remain opted out after bootstrap");
});

test("updateProviderConnection does not trigger opt-out for non-zero-config provider", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Create a non-zero-config provider connection (openai).
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    priority: 1000,
    apiKey: "sk-test",
    label: "Test OpenAI",
    isActive: true,
  });

  const connections = await providersDb.getProviderConnections({ provider: "openai" });
  assert.ok(connections.length > 0, "openai connection should exist");

  const connectionId = connections[0].id;
  await providersDb.updateProviderConnection(connectionId, { priority: 0 });

  // The opt-out should NOT be set for non-zero-config provider.
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    false,
    "Opt-out should NOT be triggered for non-zero-config provider"
  );
});

test("deleteProviderConnection does not trigger opt-out for non-zero-config provider", async () => {
  await resetStorage();

  // First, seed the zero-config providers.
  await zeroConfig.seedZeroConfigProviders();

  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  // Create a non-zero-config provider connection (anthropic).
  await providersDb.createProviderConnection({
    provider: "anthropic",
    authType: "apikey",
    priority: 1000,
    apiKey: "sk-test",
    label: "Test Anthropic",
    isActive: true,
  });

  const connections = await providersDb.getProviderConnections({ provider: "anthropic" });
  assert.ok(connections.length > 0, "anthropic connection should exist");

  const connectionId = connections[0].id;
  await providersDb.deleteProviderConnection(connectionId);

  // The opt-out should NOT be set for non-zero-config provider.
  assert.strictEqual(
    zeroConfig.isOptedOut(),
    false,
    "Opt-out should NOT be triggered for non-zero-config provider"
  );
});

test("updateProviderConnection partial patch without apiKey or priority=0 does not trigger opt-out", async () => {
  await resetStorage();

  await zeroConfig.seedZeroConfigProviders();
  assert.strictEqual(zeroConfig.isOptedOut(), false, "Should not be opted out initially");

  const connections = await providersDb.getProviderConnections({ provider: "kilo-gateway" });
  assert.ok(connections.length > 0, "kilo-gateway connection should exist");

  await providersDb.updateProviderConnection(connections[0].id, { testStatus: "active" });

  assert.strictEqual(
    zeroConfig.isOptedOut(),
    false,
    "Partial patch omitting apiKey must not trigger global opt-out"
  );
});
