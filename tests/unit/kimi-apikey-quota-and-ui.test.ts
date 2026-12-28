import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-kimi-apikey-quota-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const coreDb = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaSnapshotsDb = await import("../../src/lib/db/quotaSnapshots.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const quotaPreflightPolicy = await import("../../src/sse/services/quotaPreflightPolicy.ts");
const quotaExhaustionCutoff =
  await import("../../open-sse/services/combo/quotaExhaustionCutoff.ts");
const quotaScoring = await import("../../open-sse/services/combo/quotaScoring.ts");
const quotaSkipDiagnostics = await import("../../open-sse/services/combo/quotaSkipDiagnostics.ts");
const genericQuotaFetcher = await import("../../open-sse/services/genericQuotaFetcher.ts");
const constants =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/constants.ts");
const utils =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx");
const healthOverview =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/healthOverview.ts");
const providerQuotaTotal =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/providerQuotaTotal.ts");
const providerColumns =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/providerColumns.ts");
const providerOrder =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/providerOrder.ts");

const APIKEY_QUOTA_FLAG = "APIKEY_QUOTA_REFRESH_ENABLED";

/** Turn the opt-in flag on for one test only. */
function enableApikeyQuotaFlag(t: { after: (fn: () => void) => void }) {
  process.env[APIKEY_QUOTA_FLAG] = "true";
  t.after(() => {
    delete process.env[APIKEY_QUOTA_FLAG];
  });
}

test.after(() => {
  quotaCache.stopBackgroundRefresh();
  quotaCache.__clearForTests();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("quotaCache: with APIKEY_QUOTA_REFRESH_ENABLED off, an API-key connection stays out of the refresh", async () => {
  quotaCache.__clearForTests();
  delete process.env[APIKEY_QUOTA_FLAG];

  const kimiConn = await providersDb.createProviderConnection({
    provider: "kimi-coding-apikey",
    authType: "apikey",
    apiKey: "sk-kimi-test-flag-off-key",
    name: "Kimi API Key Flag Off",
    isActive: true,
  });
  assert.equal(quotaCache.isQuotaRefreshableConnection(kimiConn), false);
  assert.equal(
    quotaCache.isQuotaRefreshableConnection({ ...kimiConn, authType: "oauth" }),
    true,
    "OAuth connections are refreshed either way"
  );

  quotaCache.setQuotaCache(kimiConn.id, "kimi-coding-apikey", {
    code_5h: { used: 100, total: 100, remainingPercentage: 0 },
  });
  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    await quotaCache.__refreshEntryForTests(kimiConn.id);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(fetchCalls, 0, "no live quota fetch for an API-key connection");
  assert.equal(quotaCache.getQuotaCache(kimiConn.id), null, "dropped from the cache, as before");
});

test("quotaCache: refreshEntry refreshes active kimi-coding-apikey instead of evicting it", async (t) => {
  quotaCache.__clearForTests();
  enableApikeyQuotaFlag(t);

  const kimiConn = await providersDb.createProviderConnection({
    provider: "kimi-coding-apikey",
    authType: "apikey",
    apiKey: "sk-kimi-test-refresh-key",
    name: "Kimi API Key Test",
    isActive: true,
  });
  const openaiConn = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-openai-test-key",
    name: "OpenAI Non-Quota Key",
    isActive: true,
  });

  assert.equal(quotaCache.isQuotaRefreshableConnection(kimiConn), true);
  assert.equal(quotaCache.isQuotaRefreshableConnection(openaiConn), false);
  assert.equal(quotaCache.isQuotaRefreshableConnection({ ...kimiConn, isActive: false }), false);

  quotaCache.setQuotaCache(kimiConn.id, "kimi-coding-apikey", {
    code_5h: { used: 100, total: 100, remainingPercentage: 0, displayName: "Code · 5h" },
  });
  quotaCache.setQuotaCache(openaiConn.id, "openai", {
    session: { used: 50, total: 100, remainingPercentage: 50 },
  });

  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response(
      JSON.stringify({
        usage: {
          limit: "100",
          used: "15",
          remaining: "85",
          resetTime: "2099-01-08T00:00:00.000Z",
        },
        limits: [
          {
            window: { duration: 300, timeUnit: "TIME_UNIT_MINUTE" },
            detail: {
              limit: "100",
              used: "10",
              remaining: "90",
              resetTime: "2099-01-01T05:00:00.000Z",
            },
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  try {
    await quotaCache.__refreshEntryForTests(kimiConn.id);
    await quotaCache.__refreshEntryForTests(openaiConn.id);
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(fetchCalls, 1, "active kimi-coding-apikey should trigger live quota refresh");
  const refreshed = quotaCache.getQuotaCache(kimiConn.id);
  assert.ok(refreshed, "kimi-coding-apikey must remain cached after refresh");
  assert.equal(refreshed.exhausted, false);
  assert.equal(refreshed.quotas.code_5h?.remainingPercentage, 90);
  assert.equal(refreshed.quotas.code_5h?.displayName, "Code · 5h");
  assert.equal(refreshed.quotas.code_7d?.remainingPercentage, 85);
  assert.equal(refreshed.quotas.code_7d?.displayName, "Code · 7d");
  assert.equal(
    quotaCache.getQuotaCache(openaiConn.id),
    null,
    "non-quota apikey providers should still be evicted from quotaCache"
  );
});

test("quotaCache: snapshot persistence and hydration preserve displayName and windowSeconds", () => {
  quotaCache.__clearForTests();
  const connectionId = "conn-kimi-snapshot-meta";

  quotaCache.setQuotaCache(connectionId, "kimi-coding-apikey", {
    code_5h: {
      used: 20,
      total: 100,
      remainingPercentage: 80,
      resetAt: "2099-01-01T05:00:00.000Z",
      displayName: "Code · 5h",
      windowSeconds: 18_000,
    },
    code_7d: {
      used: 100,
      total: 100,
      remainingPercentage: 0,
      resetAt: "2099-01-08T00:00:00.000Z",
      displayName: "Code · 7d",
      windowSeconds: 604_800,
    },
  });

  // Simulate process restart by dropping the in-memory cache and re-hydrating from SQLite.
  quotaCache.__clearForTests();
  const hydrated = quotaCache.getQuotaCacheOrSnapshot(connectionId);
  assert.ok(hydrated, "persisted Kimi snapshots should hydrate into quotaCache");
  assert.equal(hydrated.quotas.code_5h?.displayName, "Code · 5h");
  assert.equal(hydrated.quotas.code_5h?.windowSeconds, 18_000);
  assert.equal(hydrated.quotas.code_7d?.displayName, "Code · 7d");
  assert.equal(hydrated.quotas.code_7d?.windowSeconds, 604_800);
  const exclusions = quotaSkipDiagnostics.collectQuotaWindowExclusions([
    {
      provider: "kimi-coding-apikey",
      modelStr: "kimi-for-coding",
      connectionId,
    },
  ]);
  assert.equal(exclusions.length, 1);
  assert.match(exclusions[0].reason, /Code · 7d/);
  assert.equal(exclusions[0].reason.includes("code_7d"), false);
});

test("quotaCache: persists metadata-only upgrade for legacy snapshot and deduplicates repeats", () => {
  quotaCache.__clearForTests();
  const connectionId = "conn-kimi-legacy-meta-upgrade";
  const countRows = () => {
    const row = coreDb
      .getDbInstance()
      .prepare("SELECT COUNT(*) AS cnt FROM quota_snapshots WHERE connection_id = ?")
      .get(connectionId) as { cnt: number };
    return row.cnt;
  };

  // Seed a pre-upgrade snapshot row with raw_data = NULL (no displayName / windowSeconds).
  quotaSnapshotsDb.saveQuotaSnapshot({
    provider: "kimi-coding-apikey",
    connection_id: connectionId,
    window_key: "code_7d",
    remaining_percentage: 85,
    is_exhausted: 0,
    next_reset_at: "2099-01-08T00:00:00.000Z",
    window_duration_ms: null,
    raw_data: null,
  });
  assert.equal(countRows(), 1);

  const legacyHydrated = quotaCache.getQuotaCacheOrSnapshot(connectionId);
  assert.ok(legacyHydrated);
  assert.equal(legacyHydrated.quotas.code_7d?.displayName, undefined);
  assert.equal(legacyHydrated.quotas.code_7d?.windowSeconds, undefined);

  // Live refresh with unchanged remainingPercentage/exhausted but populated metadata must persist once.
  const refreshedPayload = {
    code_7d: {
      used: 15,
      total: 100,
      remainingPercentage: 85,
      resetAt: "2099-01-08T00:00:00.000Z",
      displayName: "Code · 7d",
      windowSeconds: 604_800,
    },
  };
  quotaCache.setQuotaCache(connectionId, "kimi-coding-apikey", refreshedPayload);
  assert.equal(countRows(), 2, "metadata-only upgrade should persist a new snapshot row");

  // Repeat identical refresh must still deduplicate (#4438).
  quotaCache.setQuotaCache(connectionId, "kimi-coding-apikey", refreshedPayload);
  assert.equal(countRows(), 2, "identical refresh with unchanged metadata must deduplicate");

  // Upgraded metadata survives restart hydration.
  quotaCache.__clearForTests();
  const rehydrated = quotaCache.getQuotaCacheOrSnapshot(connectionId);
  assert.equal(rehydrated?.quotas.code_7d?.displayName, "Code · 7d");
  assert.equal(rehydrated?.quotas.code_7d?.windowSeconds, 604_800);
});

test("quotaPreflightPolicy & combo cutoffs: with APIKEY_QUOTA_REFRESH_ENABLED off, no kimi-coding inheritance", () => {
  delete process.env[APIKEY_QUOTA_FLAG];
  const policy = {
    enabled: false,
    defaultThresholdPercent: 2,
    providerWindowDefaults: {
      "kimi-coding": { code_5h: 15, code_7d: 10 },
      "kimi-coding-apikey": { code_5h: 25 },
    },
  };
  const connection = { provider: "kimi-coding-apikey", quotaWindowThresholds: null };
  assert.equal(
    quotaPreflightPolicy.resolveMinRemainingPercent(
      "kimi-coding-apikey",
      connection,
      policy,
      "code_7d"
    ),
    2
  );
  assert.equal(
    quotaPreflightPolicy.isConfiguredCutoff("kimi-coding-apikey", connection, policy, "code_7d"),
    false
  );
  const thresholds = quotaExhaustionCutoff.buildAutoQuotaThresholds("kimi-coding-apikey", {}, {
    quotaPreflight: policy,
  } as Parameters<typeof quotaExhaustionCutoff.buildAutoQuotaThresholds>[2]);
  assert.equal(thresholds.resolveMinRemainingPercent("code_5h"), 25);
  assert.equal(thresholds.resolveMinRemainingPercent("code_7d"), 2);
});

test("quotaPreflightPolicy & combo cutoffs: kimi-coding-apikey inherits kimi-coding defaults", (t) => {
  enableApikeyQuotaFlag(t);
  const policy = {
    enabled: false,
    defaultThresholdPercent: 2,
    providerWindowDefaults: {
      "kimi-coding": { code_5h: 15, code_7d: 10 },
    },
  };
  const connection = { provider: "kimi-coding-apikey", quotaWindowThresholds: null };

  assert.equal(
    quotaPreflightPolicy.shouldApplyQuotaCutoff("kimi-coding-apikey", connection, policy),
    true
  );
  assert.equal(
    quotaPreflightPolicy.resolveMinRemainingPercent(
      "kimi-coding-apikey",
      connection,
      policy,
      "code_5h"
    ),
    15
  );
  assert.equal(
    quotaPreflightPolicy.isConfiguredCutoff("kimi-coding-apikey", connection, policy, "code_7d"),
    true
  );

  // Explicit kimi-coding-apikey defaults override family defaults when present.
  const overriddenPolicy = {
    ...policy,
    providerWindowDefaults: {
      "kimi-coding": { code_5h: 15, code_7d: 10 },
      "kimi-coding-apikey": { code_5h: 25 },
    },
  };
  assert.equal(
    quotaPreflightPolicy.resolveMinRemainingPercent(
      "kimi-coding-apikey",
      connection,
      overriddenPolicy,
      "code_5h"
    ),
    25
  );
  assert.equal(
    quotaPreflightPolicy.resolveMinRemainingPercent(
      "kimi-coding-apikey",
      connection,
      overriddenPolicy,
      "code_7d"
    ),
    10
  );

  const thresholds = quotaExhaustionCutoff.buildAutoQuotaThresholds("kimi-coding-apikey", {}, {
    quotaPreflight: overriddenPolicy,
  } as Parameters<typeof quotaExhaustionCutoff.buildAutoQuotaThresholds>[2]);
  assert.equal(thresholds.resolveMinRemainingPercent("code_5h"), 25);
  assert.equal(thresholds.resolveMinRemainingPercent("code_7d"), 10);
});

test("quotaScoring & genericQuotaFetcher: recognize code_5h and code_7d windows cleanly", () => {
  const nowMs = Date.UTC(2099, 0, 10, 12, 0, 0);
  const fiveHoursLater = new Date(nowMs + 5 * 3600_000).toISOString();
  const pastWeeklyReset = new Date(nowMs - 60_000).toISOString();

  const rawQuota = {
    percentUsed: 0.4,
    windows: {
      code_5h: { percentUsed: 0.2, resetAt: fiveHoursLater },
      code_7d: { percentUsed: 0.4, resetAt: pastWeeklyReset },
    },
  };

  const sessionWindow = quotaScoring.resolveQuotaWindowByName(rawQuota, "session");
  const weeklyWindow = quotaScoring.resolveQuotaWindowByName(rawQuota, "weekly");
  assert.equal(sessionWindow?.percentUsed, 0.2);
  assert.equal(weeklyWindow?.percentUsed, 0.4);

  const deadline = quotaScoring.resolveExpiryFirstDeadline(
    rawQuota,
    quotaScoring.resolveExpiryFirstConfig({}),
    nowMs
  );
  assert.ok(deadline, "expiry-first deadline should resolve for code_5h/code_7d snapshots");
  // code_5h is treated as session, so a lapsed code_7d rolls forward by the 7d nominal
  // longer window rather than falling back to the 5h session deadline.
  assert.equal(deadline.msUntilDeadline, 7 * 24 * 3600_000 - 60_000);

  // genericQuotaFetcher must not misclassify a standalone code_7d window as window5h.
  const weeklyOnly = genericQuotaFetcher.convertUsageToQuotaInfo(
    {
      plan: "Kimi Coding",
      quotas: {
        code_7d: { used: 30, total: 100, remainingPercentage: 70, resetAt: fiveHoursLater },
      },
    },
    { provider: "kimi-coding-apikey" }
  );
  assert.ok(weeklyOnly);
  assert.equal(weeklyOnly.window7d?.percentUsed, 0.3);
  assert.equal(weeklyOnly.window5h, undefined);

  // Non-canonical longer Kimi windows (code_168h, code_14d) paired with code_5h
  // must not be dropped when code_5h matches the canonical session window.
  const rawWith168h = {
    percentUsed: 0.4,
    windows: {
      code_5h: { percentUsed: 0.2, resetAt: fiveHoursLater },
      code_168h: { percentUsed: 0.4, resetAt: pastWeeklyReset },
    },
  };
  assert.equal(quotaScoring.resolveQuotaWindowByName(rawWith168h, "weekly")?.percentUsed, 0.4);
  const deadline168h = quotaScoring.resolveExpiryFirstDeadline(
    rawWith168h,
    quotaScoring.resolveExpiryFirstConfig({}),
    nowMs
  );
  assert.equal(deadline168h?.msUntilDeadline, 7 * 24 * 3600_000 - 60_000);

  const tenDaysLater = new Date(nowMs + 10 * 24 * 3600_000).toISOString();
  const rawWith14d = {
    percentUsed: 0.5,
    windows: {
      code_5h: { percentUsed: 0.2, resetAt: fiveHoursLater },
      code_14d: { percentUsed: 0.5, resetAt: tenDaysLater },
    },
  };
  const deadline14d = quotaScoring.resolveExpiryFirstDeadline(
    rawWith14d,
    quotaScoring.resolveExpiryFirstConfig({}),
    nowMs
  );
  assert.equal(deadline14d?.msUntilDeadline, 10 * 24 * 3600_000);

  const exhausted14d = quotaScoring.scoreExpiryFirstQuota(
    {
      percentUsed: 1,
      windows: {
        code_5h: { percentUsed: 0.2, resetAt: fiveHoursLater },
        code_14d: { percentUsed: 1, resetAt: tenDaysLater },
      },
    },
    quotaScoring.resolveExpiryFirstConfig({}),
    nowMs
  );
  assert.equal(exhausted14d.score, 0, "exhausted non-canonical longer window must cap score to 0");
});

test("ProviderLimits UI helpers: unify kimi-coding-apikey under Kimi Coding", () => {
  assert.equal(constants.PROVIDER_LABEL["kimi-coding-apikey"], "Kimi Coding");
  assert.equal(
    constants.PROVIDER_ORDER["kimi-coding-apikey"],
    constants.PROVIDER_ORDER["kimi-coding"]
  );
  assert.equal(constants.canonicalQuotaProviderGroup("kimi-coding-apikey"), "kimi-coding");
  assert.equal(utils.formatQuotaLabel("code_5h"), "Code · 5h");
  assert.equal(utils.formatQuotaLabel("code_7d"), "Code · 7d");

  const connections = [
    { id: "kimi-oauth-1", provider: "kimi-coding", name: "Kimi OAuth" },
    { id: "kimi-key-1", provider: "kimi-coding-apikey", name: "Kimi API Key" },
    { id: "codex-1", provider: "codex", name: "Codex" },
  ];

  const options = utils.buildProviderOptions(connections, (a, b) =>
    utils.compareProviderGroups(a, b, {
      providerOrder: constants.PROVIDER_ORDER,
      providerLabels: constants.PROVIDER_LABEL,
    })
  );
  assert.deepEqual(options, ["codex", "kimi-coding"]);
  assert.equal(
    utils.matchesProviderFilter({ provider: "kimi-coding-apikey" }, "kimi-coding"),
    true
  );
  assert.equal(
    utils.matchesProviderFilter({ provider: "kimi-coding" }, "kimi-coding-apikey"),
    true
  );

  const groupedCols = providerColumns.groupConnectionsByProvider(connections);
  assert.deepEqual([...groupedCols.keys()], ["kimi-coding", "codex"]);
  assert.deepEqual(
    groupedCols.get("kimi-coding")?.map((c) => c.id),
    ["kimi-oauth-1", "kimi-key-1"]
  );

  const schema = providerColumns.getProviderColumns("kimi-coding-apikey", [
    { name: "code_5h", used: 10, total: 100, remainingPercentage: 90 },
    { name: "code_7d", used: 25, total: 100, remainingPercentage: 75 },
  ]);
  assert.deepEqual(
    schema.columns.map((col) => [col.key, col.label, col.quota?.name]),
    [
      ["code_5h", "Code · 5h", "code_5h"],
      ["code_7d", "Code · 7d", "code_7d"],
    ]
  );

  const legacySchema = providerColumns.getProviderColumns("kimi-coding", [
    { name: "session", used: 5, total: 100, remainingPercentage: 95 },
    { name: "weekly", used: 15, total: 100, remainingPercentage: 85 },
  ]);
  assert.equal(legacySchema.columns[0].quota?.name, "session");
  assert.equal(legacySchema.columns[1].quota?.name, "weekly");

  const healthAccounts = connections
    .slice(0, 2)
    .map((conn) =>
      healthOverview.buildHealthAccount(
        conn,
        { quotas: [{ name: "code_5h", remainingPercentage: 80 }] },
        {},
        Date.now()
      )
    );
  const healthGroups = healthOverview.buildHealthGroups(healthAccounts, constants.PROVIDER_ORDER);
  assert.equal(healthGroups.length, 1);
  assert.equal(healthGroups[0].provider, "kimi-coding");
  assert.equal(healthGroups[0].total, 2);

  const totals = providerQuotaTotal.providerQuotaTotalsByProvider(connections.slice(0, 2), {
    "kimi-oauth-1": { quotas: [{ name: "code_5h", used: 10, total: 100 }] },
    "kimi-key-1": { quotas: [{ name: "code_5h", used: 30, total: 100 }] },
  });
  assert.deepEqual([...totals.keys()], ["kimi-coding"]);
  assert.equal(totals.get("kimi-coding")?.[0]?.accountCount, 2);

  // Legacy saved provider order containing kimi-coding-apikey migrates cleanly to kimi-coding.
  assert.deepEqual(
    providerOrder.readProviderOrder(() => ({
      getItem: () => JSON.stringify(["kimi-coding-apikey", "codex", "kimi-coding"]),
    })),
    ["kimi-coding", "codex"]
  );
  assert.deepEqual(
    providerOrder.applyProviderOrder(
      ["codex", "kimi-coding"],
      ["kimi-coding-apikey", "codex"],
      constants.PROVIDER_ORDER
    ),
    ["kimi-coding", "codex"]
  );
  assert.deepEqual(
    providerOrder.mergeVisibleProviderOrder(
      ["kimi-coding-apikey", "codex", "claude"],
      ["codex", "kimi-coding"],
      ["codex", "kimi-coding"],
      constants.PROVIDER_ORDER
    ),
    ["codex", "kimi-coding", "claude"]
  );
});

test("provider registry declares the quota threshold parent as data (#22007)", async () => {
  const registry = await import("../../open-sse/config/providerRegistry.ts");
  assert.equal(registry.getQuotaThresholdParent("kimi-coding-apikey"), "kimi-coding");
  assert.equal(registry.getQuotaThresholdParent("kmca"), "kimi-coding");
  assert.equal(registry.getQuotaThresholdParent("kimi-coding"), null);
  assert.equal(registry.getQuotaThresholdParent("openrouter"), null);
  assert.equal(registry.getQuotaThresholdParent("no-such-provider"), null);
});

test("quota threshold inheritance follows the registry field, not a provider name (#22007)", async (t) => {
  enableApikeyQuotaFlag(t);
  const registry = await import("../../open-sse/config/providerRegistry.ts");
  const entry = registry.getRegistryEntry("openrouter");
  assert.ok(entry);
  const previous = entry.quotaThresholdParent;
  entry.quotaThresholdParent = "parent-under-test";
  t.after(() => {
    if (previous === undefined) delete entry.quotaThresholdParent;
    else entry.quotaThresholdParent = previous;
  });
  const policy = {
    enabled: false,
    defaultThresholdPercent: 2,
    providerWindowDefaults: { "parent-under-test": { code_5h: 30 } },
  };
  const connection = { provider: "openrouter", quotaWindowThresholds: null };
  assert.equal(
    quotaPreflightPolicy.resolveMinRemainingPercent("openrouter", connection, policy, "code_5h"),
    30
  );
  const thresholds = quotaExhaustionCutoff.buildAutoQuotaThresholds("openrouter", {}, {
    quotaPreflight: policy,
  } as Parameters<typeof quotaExhaustionCutoff.buildAutoQuotaThresholds>[2]);
  assert.equal(thresholds.resolveMinRemainingPercent("code_5h"), 30);
});
