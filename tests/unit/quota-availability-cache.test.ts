import test from "node:test";
import assert from "node:assert/strict";
import {
  createProviderConnection,
  deleteProviderConnection,
  updateProviderConnection,
} from "../../src/lib/db/providers.ts";
import {
  deleteProviderLimitsCache,
  setProviderLimitsCache,
} from "../../src/lib/db/providerLimits.ts";
import { getCachedRawProviderConnections, getCachedSettings } from "../../src/lib/db/readCache.ts";
import { updateSettings } from "../../src/lib/db/settings.ts";
import {
  removeFeatureFlagOverride,
  setFeatureFlagOverride,
} from "../../src/lib/db/featureFlags.ts";
import { saveQuotaSnapshot } from "../../src/lib/db/quotaSnapshots.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { resetAllDbModuleState } from "../../src/lib/db/stateReset.ts";
import {
  markAccountExhaustedFrom429,
  setQuotaCache,
} from "../../src/domain/quotaCache.ts";
import {
  getQuotaCacheState,
  markQuotaHealthy,
  unmarkQuotaHealthy,
} from "../../src/domain/quotaCacheState.ts";
import { resolveResilienceSettings } from "../../src/lib/resilience/settings.ts";
import { buildConnectionQuotaAvailability } from "../../src/lib/usage/availability.ts";
import { getProviderLimitsDisplayMap } from "../../src/lib/usage/quotaDisplay.ts";
import { toProviderLimitsCacheEntry } from "../../src/lib/usage/providerLimitsCache.ts";
import { GET } from "../../src/app/api/usage/availability/route.ts";
import { CODEX_SPARK_QUOTA_SESSION } from "../../open-sse/config/codexQuotaScopes.ts";

const futureIso = (ms = 600_000) => new Date(Date.now() + ms).toISOString();

test("availability GET serves cached JSON within TTL and coalesces concurrent cold builds", async () => {
  const created = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "synthetic-key",
    isActive: true,
    testStatus: "active",
  });
  const id = String(created.id);

  try {
    resetAllDbModuleState();
    const [r1, r2, r3] = await Promise.all([GET(), GET(), GET()]);
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(r3.status, 200);

    const [b1, b2, b3] = await Promise.all([r1.json(), r2.json(), r3.json()]);
    assert.equal(b1.generatedAt, b2.generatedAt);
    assert.equal(b1.generatedAt, b3.generatedAt);
    assert.deepEqual(b1.connections, b2.connections);
    assert.deepEqual(b1.connections, b3.connections);

    // Subsequent sequential call within 5s TTL hits the pre-serialized cache.
    const r4 = await GET();
    assert.equal(r4.status, 200);
    const b4 = await r4.json();
    assert.equal(b4.generatedAt, b1.generatedAt);
    assert.deepEqual(b4.connections, b1.connections);
  } finally {
    await deleteProviderConnection(id);
    resetAllDbModuleState();
  }
});

test("availability GET invalidates immediately on connection, settings, quota, providerLimits, snapshot, and featureFlag mutations", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const created = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "synthetic-key",
    isActive: true,
    testStatus: "active",
  });
  const id = String(created.id);

  try {
    resetAllDbModuleState();
    const initial = await (await GET()).json();
    const initialConn = initial.connections.find((c: { id: string }) => c.id === id);
    assert.ok(initialConn);
    assert.equal(initialConn.account.usable, null);

    // 1. providerLimits mutation invalidates immediately
    setProviderLimitsCache(
      id,
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: { session: { remainingPercentage: 80, resetAt: futureIso() } },
        },
        "synthetic"
      )
    );
    const afterLimits = await (await GET()).json();
    assert.equal(
      afterLimits.connections.find((c: { id: string }) => c.id === id).account.usable,
      true
    );

    // 2. markAccountExhaustedFrom429 invalidates immediately
    markAccountExhaustedFrom429(id, "openai");
    const afterExhausted = await (await GET()).json();
    assert.equal(
      afterExhausted.connections.find((c: { id: string }) => c.id === id).account.usable,
      false
    );

    // 3. markQuotaHealthy / unmarkQuotaHealthy invalidate immediately
    markQuotaHealthy(id);
    const afterHealthy = await (await GET()).json();
    assert.equal(
      afterHealthy.connections.find((c: { id: string }) => c.id === id).account.usable,
      true
    );
    assert.ok(
      afterHealthy.connections
        .find((c: { id: string }) => c.id === id)
        .account.allowanceReasons.includes("recentSuccess")
    );

    unmarkQuotaHealthy(id);
    const afterUnmark = await (await GET()).json();
    assert.equal(
      afterUnmark.connections.find((c: { id: string }) => c.id === id).account.usable,
      false
    );

    // 4. setQuotaCache invalidates immediately
    setQuotaCache(id, "openai", {
      session: { remainingPercentage: 90, resetAt: futureIso() },
    });
    const afterSetQuota = await (await GET()).json();
    assert.equal(
      afterSetQuota.connections.find((c: { id: string }) => c.id === id).account.usable,
      true
    );

    // 5. updateProviderConnection and create/deleteProviderConnection invalidate immediately
    const beforeConnUpdate = await (await GET()).json();
    t.mock.timers.tick(10);
    await updateProviderConnection(id, { name: "updated-name" });
    const afterConnUpdate = await (await GET()).json();
    assert.notEqual(afterConnUpdate.generatedAt, beforeConnUpdate.generatedAt);

    const extra = await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      apiKey: "synthetic-key-2",
      isActive: true,
      testStatus: "active",
    });
    const extraId = String(extra.id);
    const afterCreate = await (await GET()).json();
    assert.ok(afterCreate.connections.some((c: { id: string }) => c.id === extraId));
    await deleteProviderConnection(extraId);
    const afterDelete = await (await GET()).json();
    assert.equal(
      afterDelete.connections.find((c: { id: string }) => c.id === extraId),
      undefined
    );

    // 6. updateSettings invalidates immediately
    const beforeSettings = await (await GET()).json();
    t.mock.timers.tick(10);
    await updateSettings({ quotaPreflight: { enabled: false } });
    const afterSettings = await (await GET()).json();
    assert.notEqual(afterSettings.generatedAt, beforeSettings.generatedAt);

    // 7. featureFlag override invalidates immediately
    t.mock.timers.tick(10);
    setFeatureFlagOverride("QUOTA_WINDOW_BOUNDED_PARK", "false");
    const afterFlagSet = await (await GET()).json();
    assert.notEqual(afterFlagSet.generatedAt, afterSettings.generatedAt);
    t.mock.timers.tick(10);
    removeFeatureFlagOverride("QUOTA_WINDOW_BOUNDED_PARK");
    const afterFlagRemove = await (await GET()).json();
    assert.notEqual(afterFlagRemove.generatedAt, afterFlagSet.generatedAt);

    // 8. saveQuotaSnapshot invalidates immediately
    deleteProviderLimitsCache(id);
    getQuotaCacheState().cache.delete(id);
    const beforeSnapshot = await (await GET()).json();
    t.mock.timers.tick(10);
    saveQuotaSnapshot({
      provider: "openai",
      connection_id: id,
      window_key: "session",
      remaining_percentage: 0,
      is_exhausted: 1,
      next_reset_at: futureIso(),
      window_duration_ms: 18_000_000,
      raw_data: null,
    });
    const afterSnapshot = await (await GET()).json();
    assert.notEqual(afterSnapshot.generatedAt, beforeSnapshot.generatedAt);
    assert.equal(
      afterSnapshot.connections.find((c: { id: string }) => c.id === id).account.usable,
      false
    );
  } finally {
    t.mock.timers.reset();
    removeFeatureFlagOverride("QUOTA_WINDOW_BOUNDED_PARK");
    await deleteProviderConnection(id);
    resetAllDbModuleState();
  }
});

test("availability GET matches direct buildConnectionQuotaAvailability across diverse providers", async () => {
  const createdIds: string[] = [];
  const resetAt = futureIso();

  try {
    const agy = await createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      accessToken: "synthetic-access",
      refreshToken: "synthetic-refresh",
      isActive: true,
      testStatus: "active",
      providerSpecificData: {
        antigravityFamilyRateLimitedUntil: { gemini: resetAt },
      },
    });
    createdIds.push(String(agy.id));
    setProviderLimitsCache(
      String(agy.id),
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: {
            "gemini-3-flash": { remainingPercentage: 80, resetAt },
            "claude-sonnet-4-5": { remainingPercentage: 75, resetAt },
          },
          quotaGroups: [
            {
              id: "gemini",
              label: "Gemini",
              models: ["gemini-3-flash", "gemini-3-pro-high", "gemini-2.5-flash"],
              remainingPercentage: 80,
              resetAt,
            },
            {
              id: "claude_gpt",
              label: "Claude",
              models: ["claude-sonnet-4-5", "claude-opus-4-6-thinking"],
              remainingPercentage: 75,
              resetAt,
            },
          ],
        },
        "synthetic"
      )
    );

    const codex = await createProviderConnection({
      provider: "codex",
      authType: "oauth",
      accessToken: "synthetic-access",
      refreshToken: "synthetic-refresh",
      isActive: true,
      testStatus: "active",
    });
    createdIds.push(String(codex.id));
    setProviderLimitsCache(
      String(codex.id),
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: {
            session: { remainingPercentage: 0, resetAt },
            weekly: { remainingPercentage: 60, resetAt },
            [CODEX_SPARK_QUOTA_SESSION]: { remainingPercentage: 90, resetAt },
          },
        },
        "synthetic"
      )
    );

    const claude = await createProviderConnection({
      provider: "claude",
      authType: "oauth",
      accessToken: "synthetic-access",
      refreshToken: "synthetic-refresh",
      isActive: true,
      testStatus: "active",
      providerSpecificData: { extraUsageEnabled: true },
    });
    createdIds.push(String(claude.id));
    setProviderLimitsCache(
      String(claude.id),
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: {
            session: { remainingPercentage: 0, resetAt },
          },
        },
        "synthetic"
      )
    );

    const openrouter = await createProviderConnection({
      provider: "openrouter",
      authType: "apikey",
      apiKey: "synthetic-key",
      isActive: true,
      testStatus: "active",
    });
    createdIds.push(String(openrouter.id));
    setProviderLimitsCache(
      String(openrouter.id),
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: {
            free: { remainingPercentage: 50, resetAt },
          },
        },
        "synthetic"
      )
    );

    resetAllDbModuleState();
    const response = await GET();
    assert.equal(response.status, 200);
    const body = await response.json();

    const [connections, settings] = await Promise.all([
      getCachedRawProviderConnections(),
      getCachedSettings(),
    ]);
    const caches = getProviderLimitsDisplayMap();
    const policy = resolveResilienceSettings(settings).quotaPreflight;
    const expected = connections.map((conn) =>
      buildConnectionQuotaAvailability(conn, caches[(conn as { id: string }).id], policy)
    );

    assert.deepEqual(body.connections, expected);
  } finally {
    for (const id of createdIds) {
      deleteProviderLimitsCache(id);
      await deleteProviderConnection(id);
    }
    resetAllDbModuleState();
  }
});

test.after(() => {
  resetAllDbModuleState();
  resetDbInstance();
});
