import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-exact-key-health-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_CREDENTIAL_HEALTH_CHECK = "true";

const originalFetch = globalThis.fetch;
const { __test_resetCredentialHealthCache, isCredentialHealthy, setCredentialHealth } =
  await import("../../src/lib/credentialHealth/cache.ts");

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { selfFetchWithRetry } =
  await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const { getAllKeyHealth, recordKeyFailure, removeConnectionHealth, syncHealthFromDB } =
  await import("../../open-sse/services/apiKeyRotator.ts");

type StoredKeyHealth = {
  status: "active" | "warning" | "invalid";
  failures: number;
  lastFailure: string | null;
  lastSuccess: string | null;
  totalRequests: number;
  totalFailures: number;
};

const WARNING_HEALTH: StoredKeyHealth = {
  status: "warning",
  failures: 1,
  lastFailure: "2026-08-26T01:00:00.000Z",
  lastSuccess: null,
  totalRequests: 1,
  totalFailures: 1,
};

async function resetStorage(): Promise<void> {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function createConnection(args: {
  name: string;
  rateLimitedUntil?: string | null;
  primary?: StoredKeyHealth;
  extra?: StoredKeyHealth;
}) {
  const created = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: args.name,
    apiKey: `test-key-${args.name}`,
    testStatus: args.rateLimitedUntil ? "unavailable" : "active",
    rateLimitedUntil: args.rateLimitedUntil ?? null,
    providerSpecificData: {
      extraApiKeys: [`test-extra-${args.name}`],
      apiKeyHealth: {
        ...(args.primary ? { primary: args.primary } : {}),
        ...(args.extra ? { extra_0: args.extra } : {}),
      },
    },
  });
  assert.ok(created?.id);
  return created as { id: string };
}

test.beforeEach(async () => {
  __test_resetCredentialHealthCache();
  await resetStorage();
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ data: [{ id: "available-model" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  __test_resetCredentialHealthCache();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("authoritative validation clears only the exact primary credential during a quota cooldown", async () => {
  const cooldown = new Date(Date.now() + 60_000).toISOString();
  const connection = await createConnection({
    name: "primary-recovery",
    rateLimitedUntil: cooldown,
    primary: WARNING_HEALTH,
    extra: WARNING_HEALTH,
  });

  setCredentialHealth(connection.id, "openai", "error", "Rejected", "upstream_auth_error");
  assert.equal(isCredentialHealthy(connection.id), false);
  const result = await testSingleConnection(connection.id);
  assert.equal(result.valid, true);
  assert.equal(isCredentialHealthy(connection.id), true, "manual validation must recover the gate");

  const updated = await providersDb.getProviderConnectionById(connection.id);
  const health = updated.providerSpecificData?.apiKeyHealth as Record<string, StoredKeyHealth>;

  assert.equal(health.primary.status, "active");
  assert.equal(health.primary.failures, 0);
  assert.equal(health.extra_0.status, "warning");
  assert.equal(health.extra_0.failures, 1);
  assert.equal(
    updated.rateLimitedUntil,
    cooldown,
    "credential success must preserve quota cooldown"
  );

  const inMemory = getAllKeyHealth();
  assert.equal(inMemory[`${connection.id}:primary`]?.status, "active");
  assert.equal(inMemory[`${connection.id}:extra_0`]?.status, "warning");
  removeConnectionHealth(connection.id);
});

test("validating the primary key cannot clear a warning on another key", async () => {
  const connection = await createConnection({
    name: "other-key-isolation",
    extra: WARNING_HEALTH,
  });

  setCredentialHealth(connection.id, "openai", "error", "Rejected", "upstream_auth_error");
  assert.equal(isCredentialHealthy(connection.id), false);
  const result = await testSingleConnection(connection.id);
  assert.equal(result.valid, true);
  assert.equal(isCredentialHealthy(connection.id), true, "manual validation must recover the gate");

  const updated = await providersDb.getProviderConnectionById(connection.id);
  const health = updated.providerSpecificData?.apiKeyHealth as Record<string, StoredKeyHealth>;
  assert.equal(health.primary, undefined);
  assert.equal(health.extra_0.status, "warning");
  assert.equal(health.extra_0.failures, 1);
  removeConnectionHealth(connection.id);
});

test("model-sync 409 remains model telemetry and cannot mutate API-key health", async () => {
  const connectionId = "model-sync-conflict";
  const before = recordKeyFailure(connectionId, "primary");

  const response = await selfFetchWithRetry("http://127.0.0.1/models", {
    fetch: async () =>
      new Response(JSON.stringify({ error: "Model discovery deferred" }), { status: 409 }),
    maxRetries: 1,
    skipReadinessGate: true,
  });

  assert.equal(response.status, 409);
  assert.deepEqual(getAllKeyHealth()[`${connectionId}:primary`], before);
  removeConnectionHealth(connectionId);
});

test("a passing probe commits recovery when only the connection name changes in flight", async (t) => {
  const connection = await createConnection({
    name: "before-probe-rename",
    primary: WARNING_HEALTH,
  });
  const successfulProbe = globalThis.fetch;
  const keyId = `${connection.id}:primary`;
  syncHealthFromDB(connection.id, { primary: WARNING_HEALTH });
  setCredentialHealth(connection.id, "openai", "error", "Rejected", "upstream_auth_error");
  const fetch = t.mock.method(globalThis, "fetch", async (...args: Parameters<typeof fetch>) => {
    await providersDb.updateProviderConnection(connection.id, { name: "during-probe-rename" });
    return successfulProbe(...args);
  });

  try {
    const result = await testSingleConnection(connection.id);

    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(result.valid, true);
    assert.notEqual(result.skipped, true);
    const updated = await providersDb.getProviderConnectionById(connection.id);
    assert.equal(updated.name, "during-probe-rename");
    assert.ok(updated.lastTested);
    assert.equal(updated.lastTested, result.testedAt);
    const primary = updated.providerSpecificData.apiKeyHealth.primary;
    assert.equal(primary.status, "active");
    assert.equal(primary.failures, 0);
    assert.deepEqual(getAllKeyHealth()[keyId], primary);
    assert.equal(isCredentialHealthy(connection.id), true);
  } finally {
    removeConnectionHealth(connection.id);
  }
});

test("probe recovery preserves an operator setting changed during validation", async (t) => {
  const connection = await createConnection({
    name: "edited-during-probe",
    primary: WARNING_HEALTH,
  });
  const successfulProbe = globalThis.fetch;
  syncHealthFromDB(connection.id, { primary: WARNING_HEALTH });
  const fetch = t.mock.method(globalThis, "fetch", async (...args: Parameters<typeof fetch>) => {
    const row = await providersDb.getProviderConnectionById(connection.id);
    await providersDb.updateProviderConnection(connection.id, {
      providerSpecificData: { ...row.providerSpecificData, reasoningControl: "openai" },
    });
    return successfulProbe(...args);
  });
  try {
    const result = await testSingleConnection(connection.id);
    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(result.valid, true);
    const updated = await providersDb.getProviderConnectionById(connection.id);
    assert.equal(updated.providerSpecificData.reasoningControl, "openai");
    assert.equal(updated.providerSpecificData.apiKeyHealth.primary.status, "active");
    assert.deepEqual(
      getAllKeyHealth()[`${connection.id}:primary`],
      updated.providerSpecificData.apiKeyHealth.primary
    );
    assert.ok(updated.lastTested);
  } finally {
    removeConnectionHealth(connection.id);
  }
});

test("probe writeback refuses settings changed after the payload was prepared", async (t) => {
  const connection = await createConnection({ name: "edited-at-commit", primary: WARNING_HEALTH });
  syncHealthFromDB(connection.id, { primary: WARNING_HEALTH });
  const db = core.getDbInstance();
  const transaction = db.transaction.bind(db);
  const successfulProbe = globalThis.fetch;
  let changedAtWrite = false;
  const fetch = t.mock.method(globalThis, "fetch", async (...args: Parameters<typeof fetch>) => {
    t.mock.method(db, "transaction", (callback: (...params: unknown[]) => unknown) => {
      if (!changedAtWrite) {
        // Model a completed operator write just before the health-write transaction,
        // after the route's latest-row read and payload preparation.
        db.prepare(
          "UPDATE provider_connections SET provider_specific_data = json_set(provider_specific_data, '$.reasoningControl', ?) WHERE id = ?"
        ).run("openai", connection.id);
        changedAtWrite = true;
      }
      return transaction(callback);
    });
    return successfulProbe(...args);
  });

  try {
    const result = await testSingleConnection(connection.id);
    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(changedAtWrite, true);
    assert.equal(result.diagnosis?.code, "connection_changed");
    const updated = await providersDb.getProviderConnectionById(connection.id);
    assert.equal(updated.providerSpecificData.reasoningControl, "openai");
    assert.deepEqual(updated.providerSpecificData.apiKeyHealth.primary, WARNING_HEALTH);
    assert.deepEqual(getAllKeyHealth()[`${connection.id}:primary`], WARNING_HEALTH);
    assert.equal(updated.lastTested ?? null, null);
  } finally {
    removeConnectionHealth(connection.id);
  }
});

test("a passing probe cannot recover a primary key rejected while it was in flight", async () => {
  const connection = await createConnection({ name: "late-rejection", primary: WARNING_HEALTH });
  const successfulProbe = globalThis.fetch;
  const rejectedAt = new Date().toISOString();
  const newerHealth = {
    ...WARNING_HEALTH,
    status: "invalid",
    failures: 5,
    lastFailure: rejectedAt,
  };
  setCredentialHealth(connection.id, "openai", "error", "Rejected", "upstream_auth_error");
  globalThis.fetch = (async (...args: Parameters<typeof fetch>) => {
    const row = await providersDb.getProviderConnectionById(connection.id);
    await providersDb.updateProviderConnection(connection.id, {
      testStatus: "error",
      lastError: "Newer rejection",
      lastErrorAt: rejectedAt,
      providerSpecificData: { ...row.providerSpecificData, apiKeyHealth: { primary: newerHealth } },
    });
    syncHealthFromDB(connection.id, { primary: { ...newerHealth, status: "invalid" } });
    return successfulProbe(...args);
  }) as typeof fetch;
  try {
    const result = await testSingleConnection(connection.id);
    assert.equal(result.skipped, true);
    assert.equal(result.diagnosis?.code, "connection_changed");
    const updated = await providersDb.getProviderConnectionById(connection.id);
    assert.equal(updated.testStatus, "error");
    assert.equal(updated.lastError, "Newer rejection");
    assert.equal(updated.lastTested ?? null, null);
    assert.deepEqual(updated.providerSpecificData.apiKeyHealth.primary, newerHealth);
    assert.equal(getAllKeyHealth()[`${connection.id}:primary`]?.status, "invalid");
    assert.equal(isCredentialHealthy(connection.id), false);
  } finally {
    removeConnectionHealth(connection.id);
  }
});

test("a passing Codex probe preserves a scoped cooldown written during the probe", async (t) => {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "concurrent Codex cooling",
    email: "synthetic-cooldown@example.com",
    accessToken: "synthetic-test-access-token",
    isActive: true,
    testStatus: "active",
  });
  const id = String(connection.id);
  const until = new Date(Date.now() + 60_000).toISOString();
  const { persistCodexChildCooldown } =
    await import("../../open-sse/services/codexAccount/index.ts");
  const seen: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    seen.push(String(url));
    await persistCodexChildCooldown({
      connectionId: id,
      model: "gpt-5.3-codex-spark",
      rateLimitedUntil: until,
    });
    return Response.json({});
  });

  const result = await testSingleConnection(id);

  assert.equal(seen.length, 1);
  assert.match(seen[0], /\/responses$/);
  assert.equal(result.skipped, true);
  assert.equal(result.diagnosis?.code, "connection_changed");
  const row = await providersDb.getProviderConnectionById(id);
  assert.equal(row.lastTested ?? null, null);
  assert.deepEqual(row.providerSpecificData.codexScopeRateLimitedUntil, { spark: until });
});
