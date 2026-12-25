import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const originalDataDir = process.env.DATA_DIR;
const originalApiKeySecret = process.env.API_KEY_SECRET;
const originalOAuthIntervalEnv = process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES;
const originalApiKeyIntervalEnv = process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES;

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-per-conn-cadence-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-per-conn-cadence-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const providerLimits = await import("../../src/lib/usage/providerLimits.ts");
const providerLimitsSync = await import("../../src/lib/usage/providerLimitsSync.ts");
const scheduler = await import("../../src/shared/services/providerLimitsSyncScheduler.ts");

const originalFetch = globalThis.fetch;

function restoreEnvVar(name: string, original: string | undefined) {
  if (original === undefined) {
    delete process.env[name];
  } else {
    process.env[name] = original;
  }
}

test.beforeEach(() => {
  globalThis.fetch = originalFetch;
  delete process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES;
  delete process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  restoreEnvVar("DATA_DIR", originalDataDir);
  restoreEnvVar("API_KEY_SECRET", originalApiKeySecret);
  restoreEnvVar("PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES", originalOAuthIntervalEnv);
  restoreEnvVar("PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES", originalApiKeyIntervalEnv);
  await cleanupTempDataDir(TEST_DATA_DIR);
});

test("interval getters fall back to the OAuth interval for API-key connections and honor env overrides", () => {
  // Unset provider-limits API-key interval: API-key connections follow the OAuth interval,
  // keeping today's cadence unless an operator opts in to a separate one.
  assert.equal(providerLimitsSync.getProviderLimitsSyncIntervalMinutes(), 70);
  assert.equal(providerLimitsSync.getProviderLimitsSyncIntervalMs(), 70 * 60 * 1000);
  assert.equal(providerLimitsSync.getProviderLimitsApiKeySyncIntervalMinutes(), 70);
  assert.equal(providerLimitsSync.getProviderLimitsApiKeySyncIntervalMs(), 70 * 60 * 1000);
  assert.equal(
    providerLimitsSync.getProviderLimitsConnectionSyncIntervalMs({ authType: "oauth" }),
    70 * 60 * 1000
  );
  assert.equal(
    providerLimitsSync.getProviderLimitsConnectionSyncIntervalMs({ authType: "apikey" }),
    70 * 60 * 1000
  );
  assert.equal(providerLimitsSync.getProviderLimitsSchedulerTickIntervalMs(), 70 * 60 * 1000);

  // OAuth interval set, API-key interval still unset: API-key follows the OAuth interval.
  process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES = "60";
  assert.equal(providerLimitsSync.getProviderLimitsSyncIntervalMinutes(), 60);
  assert.equal(providerLimitsSync.getProviderLimitsSyncIntervalMs(), 60 * 60 * 1000);
  assert.equal(providerLimitsSync.getProviderLimitsApiKeySyncIntervalMinutes(), 60);
  assert.equal(providerLimitsSync.getProviderLimitsApiKeySyncIntervalMs(), 60 * 60 * 1000);
  assert.equal(providerLimitsSync.getProviderLimitsSchedulerTickIntervalMs(), 60 * 60 * 1000);

  // An explicitly set API-key interval wins over the OAuth interval.
  process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES = "3";
  assert.equal(providerLimitsSync.getProviderLimitsApiKeySyncIntervalMinutes(), 3);
  assert.equal(providerLimitsSync.getProviderLimitsApiKeySyncIntervalMs(), 3 * 60 * 1000);
  assert.equal(
    providerLimitsSync.getProviderLimitsConnectionSyncIntervalMs({ authType: "oauth" }),
    60 * 60 * 1000
  );
  assert.equal(
    providerLimitsSync.getProviderLimitsConnectionSyncIntervalMs({ authType: "apikey" }),
    3 * 60 * 1000
  );
  assert.equal(providerLimitsSync.getProviderLimitsSchedulerTickIntervalMs(), 3 * 60 * 1000);

  process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES = "15";
  process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES = "10";
  assert.equal(providerLimitsSync.getProviderLimitsSchedulerTickIntervalMs(), 10 * 60 * 1000);
});

async function seedApiKeyAndOAuthConnections() {
  const apiKeyConn = (await providersDb.createProviderConnection({
    provider: "deepseek",
    authType: "apikey",
    name: "DeepSeek API Key",
    apiKey: "sk-deepseek-cadence-test",
  })) as { id: string };

  const oauthConn = (await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "Claude OAuth",
    email: "claude-cadence@example.test",
    accessToken: "claude-cadence-access",
    refreshToken: "claude-cadence-refresh",
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  })) as { id: string };

  return { apiKeyId: apiKeyConn.id, oauthId: oauthConn.id };
}

test("per-connection due tracking enforces 5m cadence for API-key and 70m cadence for OAuth", async () => {
  process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES = "5";
  const { apiKeyId, oauthId } = await seedApiKeyAndOAuthConnections();
  const baseNow = 1_800_000_000_000;
  const sorted = (ids: string[]) => [...ids].sort();

  assert.deepEqual(
    sorted(await providerLimits.getDueProviderLimitsConnectionIds(baseNow)),
    sorted([apiKeyId, oauthId])
  );

  await providerLimits.markProviderLimitsSyncAttempted([apiKeyId, oauthId], baseNow);

  assert.deepEqual(
    await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 4 * 60 * 1000),
    []
  );
  assert.deepEqual(
    await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 5 * 60 * 1000),
    [apiKeyId]
  );
  assert.deepEqual(
    sorted(await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 70 * 60 * 1000)),
    sorted([apiKeyId, oauthId])
  );
});

test("syncAllProviderLimits narrows to requested connectionIds without fetching unselected OAuth connections", async () => {
  const { apiKeyId } = await seedApiKeyAndOAuthConnections();
  const fetchedUrls: string[] = [];

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url =
      typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    fetchedUrls.push(url);
    if (url === "https://api.deepseek.com/user/balance") {
      return new Response(
        JSON.stringify({
          is_available: true,
          balance_infos: [
            {
              currency: "USD",
              total_balance: "10.00",
              granted_balance: "0.00",
              topped_up_balance: "10.00",
            },
          ],
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
    throw new Error(`unexpected fetch call: ${url}`);
  }) as typeof fetch;

  const result = await providerLimits.syncAllProviderLimits({
    source: "scheduled",
    connectionIds: [apiKeyId],
  });

  assert.equal(result.total, 1);
  assert.equal(result.succeeded, 1);
  assert.equal(result.failed, 0);
  assert.ok(result.caches[apiKeyId]);
  assert.deepEqual(fetchedUrls, ["https://api.deepseek.com/user/balance"]);
});

test("scheduler anchors next-due to cycle start when a sync takes nonzero time", async (t) => {
  process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES = "5";
  const apiKeyConn = (await providersDb.createProviderConnection({
    provider: "deepseek",
    authType: "apikey",
    name: "DeepSeek API Key",
    apiKey: "sk-deepseek-cadence-test",
  })) as { id: string };
  const baseNow = 1_800_000_000_000;
  const syncDurationMs = 1_000;

  t.mock.timers.enable({ apis: ["Date"] });
  t.mock.timers.setTime(baseNow);

  globalThis.fetch = (async () => {
    // Simulate a provider request that takes measurable time before the cycle marks
    // the connection as attempted.
    t.mock.timers.setTime(baseNow + syncDurationMs);
    return new Response(
      JSON.stringify({
        is_available: true,
        balance_infos: [
          {
            currency: "USD",
            total_balance: "10.00",
            granted_balance: "0.00",
            topped_up_balance: "10.00",
          },
        ],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;

  await scheduler.runProviderLimitsSyncCycle();

  assert.deepEqual(
    await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 5 * 60 * 1000),
    [apiKeyConn.id]
  );
  assert.deepEqual(
    await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 5 * 60 * 1000 - 1),
    []
  );
});

test("changing an interval applies to connections already marked as attempted", async () => {
  const { apiKeyId, oauthId } = await seedApiKeyAndOAuthConnections();
  const baseNow = 1_800_000_000_000;

  await providerLimits.markProviderLimitsSyncAttempted([apiKeyId, oauthId], baseNow);
  process.env.PROVIDER_LIMITS_APIKEY_SYNC_INTERVAL_MINUTES = "10";

  assert.deepEqual(
    await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 5 * 60 * 1000),
    []
  );
  assert.deepEqual(
    await providerLimits.getDueProviderLimitsConnectionIds(baseNow + 10 * 60 * 1000),
    [apiKeyId]
  );
  const atOAuthInterval = await providerLimits.getDueProviderLimitsConnectionIds(
    baseNow + 70 * 60 * 1000
  );
  assert.deepEqual([...atOAuthInterval].sort(), [apiKeyId, oauthId].sort());
});
