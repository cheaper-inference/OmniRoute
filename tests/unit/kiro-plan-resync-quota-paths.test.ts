/**
 * The Kiro plan-change resync must be requested by the two quota reads that reach it, not only
 * by a direct call to the helper:
 * - `persistMergedProviderLimitsCache` (single-connection read);
 * - `syncAllProviderLimits` -> `fetchUsageCacheForSync` (batch read).
 *
 * Each test stores a Kiro limits entry with one plan, runs the path with a reading that reports a
 * different plan, and asserts exactly one model sync was requested for that connection. Deleting
 * either call site must turn this file red.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kiro-plan-resync-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-kiro-plan-resync-secret";
process.env.PROVIDER_LIMITS_SYNC_SPACING_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const providerLimitsDb = await import("../../src/lib/db/providerLimits.ts");
const providerLimits = await import("../../src/lib/usage/providerLimits.ts");
const cachePersistence = await import("../../src/lib/usage/providerLimits/cachePersistence.ts");
const reactive = await import("../../src/lib/providerModels/reactiveModelSync.ts");
const kiroPlanResync = await import("../../src/lib/usage/providerLimits/kiroPlanResync.ts");

const originalFetch = globalThis.fetch;
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

const KIRO_PROFILE_ARN = "arn:aws:codewhisperer:us-east-1:111111111111:profile/AAAA";

test.beforeEach(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  reactive.__resetReactiveModelSyncForTests();
  kiroPlanResync.__resetKiroPlanResyncForTests();
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  delete process.env.PROVIDER_LIMITS_SYNC_SPACING_MS;
  await cleanupTempDataDir(TEST_DATA_DIR);
});

async function createKiroConnection() {
  return providersDb.createProviderConnection({
    provider: "kiro",
    authType: "oauth",
    name: "Kiro plan resync",
    accessToken: "kiro-access-token",
    refreshToken: "kiro-refresh-token",
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    providerSpecificData: {
      authMethod: "imported",
      provider: "Google",
      region: "us-east-1",
      profileArn: KIRO_PROFILE_ARN,
    },
  });
}

/** Intercepts the reactive model sync and records every requested connection. */
function countRequestedSyncs() {
  const calls: Array<{ connectionId: string; provider: string }> = [];
  reactive.__setReactiveSyncFnForTests(async (connectionId, provider) => {
    calls.push({ connectionId, provider });
    return true;
  });
  return calls;
}

function storeLimitsPlan(connectionId: string, plan: string) {
  return providerLimitsDb.setProviderLimitsCache(connectionId, {
    quotas: {
      agentic_request: { used: 1, total: 100, remaining: 99, resetAt: null, unlimited: false },
    },
    plan,
    message: null,
    fetchedAt: new Date().toISOString(),
    source: "scheduled",
  });
}

function usageReading(plan: string) {
  return {
    plan,
    quotas: {
      agentic_request: { used: 2, total: 100, remaining: 98, resetAt: null, unlimited: false },
    },
  };
}

function kiroUsageResponse(plan: string) {
  return new Response(
    JSON.stringify({
      subscriptionInfo: { subscriptionTitle: plan },
      usageBreakdownList: [
        {
          resourceType: "AGENTIC_REQUEST",
          currentUsageWithPrecision: 2,
          usageLimitWithPrecision: 100,
        },
      ],
      nextDateReset: Math.floor(Date.now() / 1000) + 86400,
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

/** Serves the live Kiro GetUsageLimits request the batch sync makes for the connection. */
function stubKiroUsageFetch(plan: string) {
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (url.includes("codewhisperer") || url.includes("getUsageLimits") || url.includes("q.")) {
      return kiroUsageResponse(plan);
    }
    throw new Error(`unexpected fetch: ${url}`);
  }) as typeof fetch;
}

test("persistMergedProviderLimitsCache requests a model sync when a Kiro plan change is read", async () => {
  const connection = await createKiroConnection();
  const calls = countRequestedSyncs();
  storeLimitsPlan(connection.id, "KIRO PRO");

  cachePersistence.persistMergedProviderLimitsCache(
    connection.id,
    connection,
    usageReading("KIRO FREE"),
    "manual",
    new Date().toISOString()
  );

  await flush();
  assert.deepEqual(calls, [{ connectionId: connection.id, provider: "kiro" }]);
});

test("syncAllProviderLimits requests a model sync when the batch read sees a Kiro plan change", async () => {
  const connection = await createKiroConnection();
  const calls = countRequestedSyncs();
  storeLimitsPlan(connection.id, "KIRO PRO");
  stubKiroUsageFetch("KIRO FREE");

  const result = await providerLimits.syncAllProviderLimits({ source: "scheduled" });

  assert.equal(result.total, 1);
  await flush();
  assert.deepEqual(calls, [{ connectionId: connection.id, provider: "kiro" }]);
});
