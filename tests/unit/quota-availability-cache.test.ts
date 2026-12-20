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
import { cleanupOldSnapshots, saveQuotaSnapshot } from "../../src/lib/db/quotaSnapshots.ts";
import { purgeQuotaSnapshots } from "../../src/lib/db/cleanup.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { getAvailabilityCacheVersion, resetAllDbModuleState } from "../../src/lib/db/stateReset.ts";
import { markAccountExhaustedFrom429, setQuotaCache } from "../../src/domain/quotaCache.ts";
import {
  getQuotaCacheState,
  markQuotaHealthy,
  unmarkQuotaHealthy,
} from "../../src/domain/quotaCacheState.ts";
import { resolveResilienceSettings } from "../../src/lib/resilience/settings.ts";
import { evaluateCachedQuotaAvailability } from "../../src/lib/usage/availability.ts";
import { combineQuotaAlternatives } from "../../src/lib/usage/availabilityAlternatives.ts";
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

test("availability GET awaits a fresh coalesced rebuild with newer generatedAt once the 5s TTL expires", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const shortResetAt = new Date(Date.now() + 3_000).toISOString();
  const created = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "synthetic-key",
    isActive: true,
    testStatus: "active",
  });
  const id = String(created.id);

  try {
    setProviderLimitsCache(
      id,
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: { session: { remainingPercentage: 0, resetAt: shortResetAt } },
        },
        "synthetic"
      )
    );
    resetAllDbModuleState();

    const first = await (await GET()).json();
    const firstConn = first.connections.find((c: { id: string }) => c.id === id);
    assert.equal(firstConn.account.usable, false);

    // Still within the 5s TTL -> returns cached entry.
    t.mock.timers.tick(2_000);
    const withinTtl = await (await GET()).json();
    assert.equal(withinTtl.generatedAt, first.generatedAt);

    // Move clock past the 5s TTL without any mutation/version bump.
    const versionBefore = getAvailabilityCacheVersion();
    t.mock.timers.tick(3_001);
    assert.equal(getAvailabilityCacheVersion(), versionBefore);

    const [r1, r2] = await Promise.all([GET(), GET()]);
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    const [fresh1, fresh2] = await Promise.all([r1.json(), r2.json()]);

    // Expired entry is NOT returned; concurrent callers coalesce onto the fresh rebuild.
    assert.equal(fresh1.generatedAt, fresh2.generatedAt);
    assert.ok(
      Date.parse(fresh1.generatedAt) > Date.parse(first.generatedAt),
      `expected newer generatedAt after TTL expiry, got ${fresh1.generatedAt} <= ${first.generatedAt}`
    );
    // Time-driven resetAt expiry is reflected immediately on the fresh response.
    const freshConn = fresh1.connections.find((c: { id: string }) => c.id === id);
    assert.equal(freshConn.account.usable, true);
  } finally {
    t.mock.timers.reset();
    deleteProviderLimitsCache(id);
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

type AvailabilityEntry = {
  id: string;
  account: {
    usable: boolean | null;
    blockers: Array<{ name: string; reason?: string; remainingPercent?: number }>;
  };
  scopes: Array<{
    id: string;
    kind: string;
    model: string | null;
    models?: string[];
    decision: {
      usable: boolean | null;
      blockers: Array<{ name: string; reason?: string; remainingPercent?: number }>;
    };
  }>;
};

/** What the parity check reads after GET(), the same way the route reads it. */
async function loadParityContext(body: { connections: AvailabilityEntry[] }) {
  const [connections, settings] = await Promise.all([
    getCachedRawProviderConnections(),
    getCachedSettings(),
  ]);
  const caches = getProviderLimitsDisplayMap();
  const policy = resolveResilienceSettings(settings).quotaPreflight;
  const connById = new Map(connections.map((conn) => [String((conn as { id: string }).id), conn]));
  const resultById = new Map<string, AvailabilityEntry>(
    body.connections.map((entry) => [entry.id, entry])
  );
  return { caches, policy, connById, resultById };
}

/** Every scope and account decision must equal the unmemoized evaluateCachedQuotaAvailability. */
function assertMatchesUnmemoizedEvaluation(
  { caches, policy, connById, resultById }: Awaited<ReturnType<typeof loadParityContext>>,
  createdIds: string[]
) {
  for (const id of createdIds) {
    const conn = connById.get(id)!;
    const usage = caches[id];
    const actual = resultById.get(id)!;
    assert.ok(actual, `missing availability entry for ${id}`);

    for (const scope of actual.scopes) {
      const expectedScopeDecision = scope.models
        ? combineQuotaAlternatives(
            scope.models.map((model) =>
              evaluateCachedQuotaAvailability(conn, usage, policy, model)
            ),
            evaluateCachedQuotaAvailability(conn, usage, policy, scope.model)
          )
        : evaluateCachedQuotaAvailability(conn, usage, policy, scope.model);
      assert.deepEqual(
        scope.decision,
        expectedScopeDecision,
        `scope ${scope.id} on ${id} diverged from unmemoized evaluateCachedQuotaAvailability`
      );
    }

    const ordinaryScope = actual.scopes.find((s) => s.id === "account");
    const groupScopes = actual.scopes.filter((s) => s.kind === "group");
    const expectedAccountDecision = ordinaryScope
      ? evaluateCachedQuotaAvailability(conn, usage, policy, ordinaryScope.model)
      : groupScopes.length > 0
        ? combineQuotaAlternatives(
            groupScopes.map((s) =>
              s.models
                ? combineQuotaAlternatives(
                    s.models.map((model) =>
                      evaluateCachedQuotaAvailability(conn, usage, policy, model)
                    ),
                    evaluateCachedQuotaAvailability(conn, usage, policy, s.model)
                  )
                : evaluateCachedQuotaAvailability(conn, usage, policy, s.model)
            ),
            evaluateCachedQuotaAvailability(conn, usage, policy, null)
          )
        : evaluateCachedQuotaAvailability(conn, usage, policy, null);
    assert.deepEqual(
      actual.account,
      expectedAccountDecision,
      `account verdict on ${id} diverged from unmemoized evaluateCachedQuotaAvailability`
    );
  }
}

test("availability GET matches independent evaluateCachedQuotaAvailability and pinned verdicts across diverse providers", async () => {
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

    const parity = await loadParityContext(body);
    const { resultById } = parity;

    // 1. Pin literal expected verdicts for every diverse provider fixture.
    const agyRes = resultById.get(String(agy.id))!;
    assert.equal(agyRes.account.usable, true);
    assert.deepEqual(agyRes.account.blockers, []);
    const agyScopeById = new Map(agyRes.scopes.map((s) => [s.id, s]));
    assert.equal(agyScopeById.get("gemini")!.decision.usable, false);
    assert.deepEqual(
      agyScopeById.get("gemini")!.decision.blockers.map((b) => ({
        name: b.name,
        reason: b.reason,
      })),
      [
        { name: "gemini-2.5-flash", reason: "modelLockout" },
        { name: "gemini-3-flash", reason: "modelLockout" },
        { name: "gemini-3-pro-high", reason: "modelLockout" },
      ]
    );
    assert.equal(agyScopeById.get("claude_gpt")!.decision.usable, true);
    assert.deepEqual(agyScopeById.get("claude_gpt")!.decision.blockers, []);
    assert.equal(agyScopeById.get("gemini-3-flash")!.decision.usable, false);
    assert.equal(agyScopeById.get("claude-sonnet-4-5")!.decision.usable, true);

    const codexRes = resultById.get(String(codex.id))!;
    assert.equal(codexRes.account.usable, false);
    assert.equal(codexRes.account.blockers[0].name, "session");
    assert.equal(codexRes.account.blockers[0].remainingPercent, 0);
    const codexScopeById = new Map(codexRes.scopes.map((s) => [s.id, s]));
    assert.equal(codexScopeById.get("account")!.decision.usable, false);
    assert.equal(codexScopeById.get("spark")!.decision.usable, true);
    assert.deepEqual(codexScopeById.get("spark")!.decision.blockers, []);

    const claudeRes = resultById.get(String(claude.id))!;
    assert.equal(claudeRes.account.usable, false);
    assert.equal(claudeRes.account.blockers[0].name, "session");
    assert.equal(claudeRes.account.blockers[0].remainingPercent, 0);

    const openrouterRes = resultById.get(String(openrouter.id))!;
    assert.equal(openrouterRes.account.usable, true);
    assert.deepEqual(openrouterRes.account.blockers, []);

    // 2. Compare every scope and account decision independently against
    //    evaluateCachedQuotaAvailability (computed without the shared ConnectionEvalContext).
    assertMatchesUnmemoizedEvaluation(parity, createdIds);
  } finally {
    for (const id of createdIds) {
      deleteProviderLimitsCache(id);
      await deleteProviderConnection(id);
    }
    resetAllDbModuleState();
  }
});

test("availability GET matches unmemoized evaluateCachedQuotaAvailability with ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY on", async () => {
  const createdIds: string[] = [];
  const resetAt = futureIso();
  setFeatureFlagOverride("ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY", "true");

  try {
    // Only the exact gemini-3-flash window, at 0%, with no gemini_session/gemini_weekly
    // aggregate. Without modelOnly both models select that window; with the flag on,
    // exhaustion reads exact-model windows only, so the two models can disagree.
    const agy = await createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      accessToken: "synthetic-access",
      refreshToken: "synthetic-refresh",
      isActive: true,
      testStatus: "active",
    });
    createdIds.push(String(agy.id));
    setProviderLimitsCache(
      String(agy.id),
      toProviderLimitsCacheEntry(
        {
          fetchedAt: new Date().toISOString(),
          quotas: {
            "gemini-3-flash": { remainingPercentage: 0, resetAt },
          },
          quotaGroups: [
            {
              id: "gemini",
              label: "Gemini",
              models: ["gemini-3-flash", "gemini-3-pro-high"],
              remainingPercentage: 0,
              resetAt,
            },
          ],
        },
        "synthetic"
      )
    );

    resetAllDbModuleState();
    const response = await GET();
    assert.equal(response.status, 200);
    const parity = await loadParityContext(await response.json());

    assertMatchesUnmemoizedEvaluation(parity, createdIds);
  } finally {
    removeFeatureFlagOverride("ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY");
    for (const id of createdIds) {
      deleteProviderLimitsCache(id);
      await deleteProviderConnection(id);
    }
    resetAllDbModuleState();
  }
});

test("batched quota snapshot deletes bump availability cache version even when a later batch fails", async () => {
  const db = getDbInstance() as {
    exec: (sql: string) => void;
    prepare: (sql: string) => { run: (...args: unknown[]) => unknown };
  };
  const batch1Iso = new Date(Date.now() - 121 * 24 * 60 * 60 * 1000).toISOString();
  const batch2Iso = new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString();

  try {
    // Seed 2 old snapshots so cleanupOldSnapshots(90, { batchSize: 1 }) executes two batches.
    db.prepare(
      `INSERT INTO quota_snapshots
       (provider, connection_id, window_key, remaining_percentage, is_exhausted,
        next_reset_at, window_duration_ms, raw_data, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run("openai", "conn-batch-test", "batch-1-ok", 10, 0, null, 3600, null, batch1Iso);
    db.prepare(
      `INSERT INTO quota_snapshots
       (provider, connection_id, window_key, remaining_percentage, is_exhausted,
        next_reset_at, window_duration_ms, raw_data, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run("openai", "conn-batch-test", "batch-2-fail", 10, 0, null, 3600, null, batch2Iso);

    // Abort on the 2nd row delete so batch 1 commits and batch 2 throws.
    db.exec(`
      CREATE TEMP TRIGGER fail_second_snapshot_batch
      BEFORE DELETE ON quota_snapshots
      WHEN OLD.window_key = 'batch-2-fail'
      BEGIN
        SELECT RAISE(ABORT, 'simulated second batch failure');
      END;
    `);

    const versionBeforePartial = getAvailabilityCacheVersion();
    await assert.rejects(
      () => cleanupOldSnapshots(90, { batchSize: 1 }),
      /simulated second batch failure/
    );
    assert.ok(
      getAvailabilityCacheVersion() > versionBeforePartial,
      "availability cache version must bump when an earlier batch deleted rows before a later batch failed"
    );

    db.exec("DROP TRIGGER IF EXISTS temp.fail_second_snapshot_batch;");

    // Verify purgeQuotaSnapshots also bumps version when rows are purged.
    const versionBeforePurge = getAvailabilityCacheVersion();
    const purgeResult = await purgeQuotaSnapshots();
    assert.ok(purgeResult.deleted >= 1);
    assert.ok(getAvailabilityCacheVersion() > versionBeforePurge);
  } finally {
    db.exec("DROP TRIGGER IF EXISTS temp.fail_second_snapshot_batch;");
    await purgeQuotaSnapshots();
    resetAllDbModuleState();
  }
});

test.after(() => {
  resetAllDbModuleState();
  resetDbInstance();
});
