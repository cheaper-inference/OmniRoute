import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-api-key-usage-limits-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "usage-limit-test-secret";

const core = await import("../../src/lib/db/core.ts");
const { updatePricing, resetPricing } = await import("@/lib/db/settings");
const localDb = { updatePricing };
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const usageLimits = await import("../../src/lib/usage/apiKeyUsageLimits.ts");
const apiKeySpend = await import("../../src/lib/db/apiKeySpend.ts");

const NOW = Date.parse("2026-06-19T20:00:00.000Z");

async function resetStorage() {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  usageHistory.clearPendingRequests();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("API key USD usage limits persist and default off", async () => {
  const created = await apiKeysDb.createApiKey("Usage Limit Key", "machine-limit-01");

  let metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.equal(metadata?.usageLimitEnabled, false);
  assert.equal(metadata?.dailyUsageLimitUsd, null);
  assert.equal(metadata?.weeklyUsageLimitUsd, null);

  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 10.5,
    weeklyUsageLimitUsd: 50,
  });
  apiKeysDb.clearApiKeyCaches();

  metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.equal(metadata?.usageLimitEnabled, true);
  assert.equal(metadata?.dailyUsageLimitUsd, 10.5);
  assert.equal(metadata?.weeklyUsageLimitUsd, 50);
});

test("getApiKeyUsageLimitStatus aligns weekly USD spend with provider resetAt when available", async () => {
  await localDb.updatePricing({
    claude: {
      "claude-opus-4-8": {
        input: 1,
        cached: 1,
        output: 1,
        reasoning: 1,
        cache_creation: 1,
      },
    },
  });

  const created = await apiKeysDb.createApiKey("Metered Key", "machine-limit-02");
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 10,
    weeklyUsageLimitUsd: 20,
  });

  await usageHistory.saveRequestUsage({
    provider: "claude",
    model: "claude-opus-4-8",
    apiKeyId: created.id,
    apiKeyName: "Metered Key",
    tokens: { input: 2_000_000, output: 0 },
    success: true,
    timestamp: "2026-06-19T12:00:00.000Z",
  });
  await usageHistory.saveRequestUsage({
    provider: "claude",
    model: "claude-opus-4-8",
    apiKeyId: created.id,
    apiKeyName: "Metered Key",
    tokens: { input: 3_000_000, output: 0 },
    success: true,
    timestamp: "2026-06-18T21:00:00.000Z",
  });
  await usageHistory.saveRequestUsage({
    provider: "claude",
    model: "claude-opus-4-8",
    apiKeyId: created.id,
    apiKeyName: "Metered Key",
    tokens: { input: 7_000_000, output: 0 },
    success: true,
    timestamp: "2026-06-18T12:00:00.000Z",
  });

  const metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.ok(metadata);

  const weeklyResetAt = "2026-06-25T20:00:00.000Z";
  const status = await usageLimits.getApiKeyUsageLimitStatus(
    { ...metadata, allowedConnections: ["conn-claude"] },
    {
      now: () => NOW,
      getProviderConnectionById: async () => ({
        id: "conn-claude",
        provider: "claude",
        isActive: true,
      }),
      getProviderConnections: async () => [],
      getProviderLimitsCache: () => ({
        plan: "Claude Max",
        quotas: {
          "weekly (7d)": {
            used: 27,
            total: 100,
            resetAt: weeklyResetAt,
          },
        },
        message: null,
        fetchedAt: new Date(NOW).toISOString(),
      }),
      getAllProviderLimitsCache: () => ({}),
    }
  );

  assert.equal(status.enabled, true);
  assert.equal(status.dailySpentUsd, 2);
  assert.equal(status.weeklySpentUsd, 5);
  assert.equal(status.dailyLimitUsd, 10);
  assert.equal(status.weeklyLimitUsd, 20);
  assert.equal(status.dailyResetAtIso, "2026-06-20T03:00:00.000Z");
  assert.equal(status.weeklyWindowStartIso, "2026-06-18T20:00:00.000Z");
  assert.equal(status.weeklyResetAtIso, weeklyResetAt);
  assert.equal(status.dailyExceeded, false);
  assert.equal(status.weeklyExceeded, false);
});

test("getApiKeyUsageLimitStatus cuts weekly USD spend at observed provider quota reset", async () => {
  await localDb.updatePricing({
    claude: {
      "claude-opus-4-8": {
        input: 1,
        cached: 1,
        output: 1,
        reasoning: 1,
        cache_creation: 1,
      },
    },
  });

  const created = await apiKeysDb.createApiKey("Reset Cut Key", "machine-limit-reset");
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 10,
    weeklyUsageLimitUsd: 20,
  });

  await usageHistory.saveRequestUsage({
    provider: "claude",
    model: "claude-opus-4-8",
    apiKeyId: created.id,
    apiKeyName: "Reset Cut Key",
    tokens: { input: 7_000_000, output: 0 },
    success: true,
    timestamp: "2026-06-19T23:30:00.000Z",
  });
  await usageHistory.saveRequestUsage({
    provider: "claude",
    model: "claude-opus-4-8",
    apiKeyId: created.id,
    apiKeyName: "Reset Cut Key",
    tokens: { input: 2_000_000, output: 0 },
    success: true,
    timestamp: "2026-06-20T02:00:00.000Z",
  });

  const db = core.getDbInstance();
  const insertSnapshot = db.prepare(`
    INSERT INTO quota_snapshots (
      provider,
      connection_id,
      window_key,
      remaining_percentage,
      is_exhausted,
      next_reset_at,
      window_duration_ms,
      raw_data,
      created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertSnapshot.run(
    "claude",
    "conn-claude",
    "weekly (7d)",
    72,
    0,
    "2026-06-25T23:00:00.000Z",
    null,
    null,
    "2026-06-19T23:55:00.000Z"
  );
  insertSnapshot.run(
    "claude",
    "conn-claude",
    "weekly (7d)",
    100,
    0,
    "2026-06-25T23:00:00.000Z",
    null,
    null,
    "2026-06-20T01:42:52.590Z"
  );
  insertSnapshot.run(
    "claude",
    "conn-claude",
    "weekly (7d)",
    99,
    0,
    "2026-06-25T23:00:00.000Z",
    null,
    null,
    "2026-06-20T02:10:00.000Z"
  );
  db.prepare(
    `
    INSERT INTO provider_quota_reset_events
      (provider, connection_id, window_key, window_started_at, window_resets_at,
       observed_at, previous_remaining_percentage, new_remaining_percentage,
       previous_used_percentage, new_used_percentage, raw_data)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `
  ).run(
    "claude",
    "conn-claude",
    "weekly (7d)",
    "2026-06-18T23:00:00.000Z",
    "2026-06-25T23:00:00.000Z",
    "2026-06-18T23:04:00.000Z",
    0,
    100,
    100,
    0,
    null
  );

  const metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.ok(metadata);

  const weeklyResetAt = "2026-06-25T23:00:00.000Z";
  const status = await usageLimits.getApiKeyUsageLimitStatus(
    { ...metadata, allowedConnections: ["conn-claude"] },
    {
      now: () => Date.parse("2026-06-20T14:30:00.000Z"),
      getProviderConnectionById: async () => ({
        id: "conn-claude",
        provider: "claude",
        isActive: true,
      }),
      getProviderConnections: async () => [],
      getProviderLimitsCache: () => ({
        plan: "Claude Max",
        quotas: {
          "weekly (7d)": {
            used: 5,
            total: 100,
            resetAt: weeklyResetAt,
          },
        },
        message: null,
        fetchedAt: "2026-06-20T14:30:00.000Z",
      }),
      getAllProviderLimitsCache: () => ({}),
    }
  );

  assert.equal(status.weeklyWindowStartIso, "2026-06-20T01:42:52.590Z");
  assert.equal(status.weeklySpentUsd, 2);
});

const WEEKLY_WINDOW_ENV_KEYS = [
  "OMNIROUTE_API_KEY_WEEKLY_WINDOW",
  "OMNIROUTE_API_KEY_WEEKLY_WINDOW_TIMEZONE",
  "TZ",
] as const;

async function withWeeklyWindowEnv<T>(
  values: Partial<Record<(typeof WEEKLY_WINDOW_ENV_KEYS)[number], string>>,
  run: () => Promise<T>
): Promise<T> {
  const saved = Object.fromEntries(WEEKLY_WINDOW_ENV_KEYS.map((key) => [key, process.env[key]]));
  for (const key of WEEKLY_WINDOW_ENV_KEYS) {
    if (values[key] === undefined) delete process.env[key];
    else process.env[key] = values[key];
  }
  try {
    return await run();
  } finally {
    for (const key of WEEKLY_WINDOW_ENV_KEYS) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
}

// A shared multi-account pool: two upstream accounts whose weekly resets are
// days apart. In provider mode the key's window follows the earliest one.
function sharedPoolDeps(now: number) {
  const connections = [
    { id: "pool-a", provider: "codex", isActive: true },
    { id: "pool-b", provider: "codex", isActive: true },
  ];
  const caches: Record<string, { quotas: Record<string, { resetAt: string }> }> = {
    "pool-a": { quotas: { weekly: { resetAt: "2026-09-23T06:47:00.000Z" } } },
    "pool-b": { quotas: { weekly: { resetAt: "2026-09-28T02:20:00.000Z" } } },
  };
  return {
    now: () => now,
    getProviderConnectionById: async (id: string) => connections.find((c) => c.id === id) ?? null,
    getProviderConnections: async () => connections,
    getProviderLimitsCache: (id: string) => (caches[id] ?? null) as never,
    getAllProviderLimitsCache: () => caches as never,
  };
}

async function seedSharedPoolKey(name: string) {
  await localDb.updatePricing({
    codex: { "gpt-test": { input: 1, cached: 1, output: 1, reasoning: 1, cache_creation: 1 } },
  });
  const created = await apiKeysDb.createApiKey(name, `machine-${name}`);
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    weeklyUsageLimitUsd: 100,
  });
  // Sunday 2026-09-20 15:00Z = Sunday 23:00 in Asia/Shanghai (previous local week).
  // Monday 2026-09-21 02:00Z = Monday 10:00 in Asia/Shanghai (current local week).
  for (const [input, timestamp] of [
    [40_000_000, "2026-09-16T08:00:00.000Z"],
    [7_000_000, "2026-09-20T15:00:00.000Z"],
    [3_000_000, "2026-09-21T02:00:00.000Z"],
  ] as const) {
    await usageHistory.saveRequestUsage({
      provider: "codex",
      model: "gpt-test",
      apiKeyId: created.id,
      apiKeyName: name,
      tokens: { input, output: 0 },
      success: true,
      timestamp,
    });
  }
  const metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.ok(metadata);
  return metadata;
}

// Wednesday 2026-09-23 05:55Z = Wednesday 13:55 in Asia/Shanghai.
const POOL_NOW = Date.parse("2026-09-23T05:55:00.000Z");

test("weekly window defaults to the earliest provider reset when the env is unset", async () => {
  const metadata = await seedSharedPoolKey("pool-default");
  const status = await withWeeklyWindowEnv({}, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );

  assert.equal(status.weeklyResetAtIso, "2026-09-23T06:47:00.000Z");
  assert.equal(status.weeklyWindowStartIso, "2026-09-16T06:47:00.000Z");
  assert.equal(status.weeklySpentUsd, 50);
});

test("calendar weekly window starts Monday 00:00 in the configured timezone", async () => {
  const metadata = await seedSharedPoolKey("pool-calendar");
  const status = await withWeeklyWindowEnv(
    {
      OMNIROUTE_API_KEY_WEEKLY_WINDOW: "calendar",
      OMNIROUTE_API_KEY_WEEKLY_WINDOW_TIMEZONE: "Asia/Shanghai",
    },
    () => usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );

  assert.equal(status.weeklyWindowStartIso, "2026-09-20T16:00:00.000Z");
  assert.equal(status.weeklyResetAtIso, "2026-09-27T16:00:00.000Z");
  assert.equal(status.weeklySpentUsd, 3);
  assert.equal(status.weeklyExceeded, false);
});

test("calendar weekly window does not move when the pool's accounts reset", async () => {
  const metadata = await seedSharedPoolKey("pool-stable");
  const env = {
    OMNIROUTE_API_KEY_WEEKLY_WINDOW: "calendar",
    OMNIROUTE_API_KEY_WEEKLY_WINDOW_TIMEZONE: "Asia/Shanghai",
  };
  const before = await withWeeklyWindowEnv(env, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );
  // One hour later pool-a has reset; provider mode would jump to pool-b's window.
  const afterDeps = sharedPoolDeps(POOL_NOW + 60 * 60 * 1000);
  const after = await withWeeklyWindowEnv(env, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, afterDeps)
  );

  assert.equal(after.weeklyWindowStartIso, before.weeklyWindowStartIso);
  assert.equal(after.weeklyResetAtIso, before.weeklyResetAtIso);
  assert.equal(after.weeklySpentUsd, before.weeklySpentUsd);

  // Contrast: provider mode, same key, same hour.
  const providerBefore = await withWeeklyWindowEnv({}, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );
  const providerAfter = await withWeeklyWindowEnv({}, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, afterDeps)
  );
  assert.equal(providerBefore.weeklySpentUsd, 50);
  assert.equal(providerAfter.weeklyWindowStartIso, "2026-09-21T02:20:00.000Z");
  assert.equal(providerAfter.weeklySpentUsd, 0);
});

test("calendar weekly window uses the process timezone when no timezone is configured", async () => {
  const metadata = await seedSharedPoolKey("pool-process-tz");
  const status = await withWeeklyWindowEnv(
    { OMNIROUTE_API_KEY_WEEKLY_WINDOW: "calendar", TZ: "UTC" },
    () => usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );

  assert.equal(status.weeklyWindowStartIso, "2026-09-21T00:00:00.000Z");
  assert.equal(status.weeklyResetAtIso, "2026-09-28T00:00:00.000Z");
  assert.equal(status.weeklySpentUsd, 3);
});

test("long-context tier is decided per request, not on the window's summed tokens (#20153)", async () => {
  await localDb.updatePricing({
    codex: {
      "gpt-long-test": {
        input: 1,
        output: 1,
        long_context: { threshold: 100_000, input: 5, output: 5 },
      },
    },
  });
  const created = await apiKeysDb.createApiKey("long-context", "machine-long-context");
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    weeklyUsageLimitUsd: 100,
  });
  const save = (input: number, timestamp: string) =>
    usageHistory.saveRequestUsage({
      provider: "codex",
      model: "gpt-long-test",
      apiKeyId: created.id,
      apiKeyName: "long-context",
      tokens: { input, output: 1_000 },
      success: true,
      timestamp,
    });
  // 20 small requests: 120K input in total, each far below the 100K threshold.
  for (let i = 0; i < 20; i++) {
    await save(i % 2 === 0 ? 5_000 : 7_000, `2026-09-22T${String(i).padStart(2, "0")}:00:00.000Z`);
  }
  // One request that really crosses the threshold keeps its long-context price.
  await save(150_000, "2026-09-22T21:00:00.000Z");
  const metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.ok(metadata);

  const status = await withWeeklyWindowEnv({}, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );

  // Small: 120K in + 20K out at $1/M = $0.14. Large: 150K in + 1K out at $5/M = $0.755.
  // Window-summed pricing put all 270K in + 21K out on the $5 tier: $1.455.
  assert.equal(status.weeklySpentUsd, 0.895);
});

async function weeklySpendFor(name: string, rows: Array<Record<string, unknown>>) {
  const created = await apiKeysDb.createApiKey(name, `machine-${name}`);
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    weeklyUsageLimitUsd: 100,
  });
  for (const [i, row] of rows.entries()) {
    await usageHistory.saveRequestUsage({
      apiKeyId: created.id,
      apiKeyName: name,
      success: true,
      timestamp: `2026-09-22T${String(i).padStart(2, "0")}:00:00.000Z`,
      ...row,
    });
  }
  const metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.ok(metadata);
  const status = await withWeeklyWindowEnv({}, () =>
    usageLimits.getApiKeyUsageLimitStatus(metadata, sharedPoolDeps(POOL_NOW))
  );
  return status.weeklySpentUsd;
}

test("a token vector shared by stored-cost and unmetered rows is charged once each (#20153)", async () => {
  await localDb.updatePricing({ xai: { "grok-mixed": { input: 1, output: 0 } } });
  const row = (tokens: Record<string, number>) => ({
    provider: "xai",
    model: "grok-mixed",
    tokens,
  });

  const spent = await weeklySpendFor("mixed", [
    row({ prompt_tokens: 100_000, cost_in_usd_ticks: 100_000_000 }),
    row({ prompt_tokens: 100_000 }),
    row({ prompt_tokens: 100_000 }),
  ]);

  // $0.01 reported, plus two unmetered 100K-input requests at $1/M; the reported
  // row's tokens are not priced again.
  assert.equal(spent, 0.21);
});

test("priced rows keep one spend group per model whatever their token vectors (#20153)", async () => {
  const name = "priced-groups";
  const created = await apiKeysDb.createApiKey(name, `machine-${name}`);
  const save = (hour: number, tokens: Record<string, number>) =>
    usageHistory.saveRequestUsage({
      apiKeyId: created.id,
      apiKeyName: name,
      success: true,
      timestamp: `2026-09-22T${String(hour).padStart(2, "0")}:00:00.000Z`,
      provider: "xai",
      model: "grok-priced",
      tokens,
    });
  // Three requests with a reported cost and distinct token vectors, then two unmetered ones.
  await save(0, { prompt_tokens: 1_000, cost_in_usd_ticks: 10_000_000 });
  await save(1, { prompt_tokens: 2_000, cost_in_usd_ticks: 10_000_000 });
  await save(2, { prompt_tokens: 3_000, cost_in_usd_ticks: 10_000_000 });
  await save(3, { prompt_tokens: 5_000 });
  await save(4, { prompt_tokens: 6_000 });

  const rows = apiKeySpend.getApiKeySpendRows(created.id, "2026-09-22T00:00:00.000Z");

  // The limit check runs this query on every request: priced rows only add to
  // storedCost, so they must not split into one group per token vector.
  const priced = rows.filter((row) => Number(row.unmeteredRequests) === 0);
  assert.equal(priced.length, 1);
  assert.ok(Math.abs(Number(priced[0].storedCost) - 0.003) < 1e-9);
  const unmetered = rows
    .filter((row) => Number(row.unmeteredRequests) > 0)
    .map((row) => [Number(row.unmeteredRequests), Number(row.promptTokens)])
    .sort((a, b) => a[1] - b[1]);
  assert.deepEqual(unmetered, [
    [1, 5_000],
    [1, 6_000],
  ]);
  assert.equal(rows.length, 3);
});

test("cache-read clipping stays per request (#20153)", async () => {
  await localDb.updatePricing({ codex: { "gpt-cache-test": { input: 1, cached: 0, output: 0 } } });
  const row = (input: number, cacheRead: number) => ({
    provider: "codex",
    model: "gpt-cache-test",
    tokens: { input, cacheRead },
  });

  // Cache reads beyond a request's own input clip that request to $0; summed,
  // they would also erase 1M input from the other request ($0.10 instead of $1).
  const spent = await weeklySpendFor("cache-clip", [row(100_000, 1_000_000), row(1_000_000, 0)]);

  assert.equal(spent, 1);
});

test("a corrected price recounts the open window without any new request", async () => {
  const created = await apiKeysDb.createApiKey("recount", "machine-recount");
  await apiKeysDb.updateApiKeyPermissions(created.id, {
    usageLimitEnabled: true,
    dailyUsageLimitUsd: 3,
  });
  // The rates this model had before the default row matched the published ones.
  await localDb.updatePricing({ openai: { "gpt-5.5-pro": { input: 5, output: 30 } } });
  await usageHistory.saveRequestUsage({
    provider: "openai",
    model: "gpt-5.5-pro",
    apiKeyId: created.id,
    apiKeyName: "recount",
    tokens: { input: 100_000, output: 10_000 },
    success: true,
    timestamp: new Date(NOW - 60_000).toISOString(),
  });
  const metadata = await apiKeysDb.getApiKeyMetadata(created.key);
  assert.ok(metadata);
  const today = async () => {
    const status = await usageLimits.getApiKeyUsageLimitStatus(metadata, { now: () => NOW });
    return [status.dailySpentUsd, status.dailyExceeded];
  };

  assert.deepEqual(await today(), [0.8, false]);
  await resetPricing("openai", "gpt-5.5-pro");
  assert.deepEqual(await today(), [4.8, true]);
});

test("invalid weekly window values fall back instead of failing requests", () => {
  assert.deepEqual(
    usageLimits.getApiKeyWeeklyWindowSetting({
      OMNIROUTE_API_KEY_WEEKLY_WINDOW: "fortnight",
      OMNIROUTE_API_KEY_WEEKLY_WINDOW_TIMEZONE: "Asia/Shanghai",
    }),
    { mode: "provider", timeZone: "Asia/Shanghai" }
  );
  const fallback = usageLimits.getApiKeyWeeklyWindowSetting({
    OMNIROUTE_API_KEY_WEEKLY_WINDOW: " Calendar ",
    OMNIROUTE_API_KEY_WEEKLY_WINDOW_TIMEZONE: "Not/AZone",
  });
  assert.equal(fallback.mode, "calendar");
  assert.equal(fallback.timeZone, Intl.DateTimeFormat().resolvedOptions().timeZone);
});

test("buildApiKeyUsageLimitText returns API-key quota spend percentage and reset lines", async () => {
  const text = usageLimits.buildApiKeyUsageLimitText(
    {
      enabled: true,
      dailyLimitUsd: 10,
      weeklyLimitUsd: 50,
      dailySpentUsd: 2,
      weeklySpentUsd: 5.25,
      dailyWindowStartIso: "2026-06-19T03:00:00.000Z",
      dailyResetAtIso: "2026-06-20T03:00:00.000Z",
      weeklyWindowStartIso: "2026-06-12T20:00:00.000Z",
      weeklyResetAtIso: "2026-06-25T20:00:00.000Z",
      dailyExceeded: false,
      weeklyExceeded: false,
    },
    Date.parse("2026-06-19T20:00:00.000Z")
  );

  assert.equal(
    text,
    [
      "Daily quota",
      "$10.00",
      "Daily spent",
      "$2.00",
      "Daily used",
      "20%",
      "Resets in 7h 0m",
      "",
      "Weekly quota",
      "$50.00",
      "Weekly spent",
      "$5.25",
      "Weekly used",
      "11%",
      "Resets in 6d 0h 0m",
    ].join("\n")
  );
});

test("buildApiKeyUsageLimitPercentText returns remaining percentages only", () => {
  const text = usageLimits.buildApiKeyUsageLimitPercentText(
    {
      enabled: true,
      dailyLimitUsd: 10,
      weeklyLimitUsd: 50,
      dailySpentUsd: 2,
      weeklySpentUsd: 5.25,
      dailyWindowStartIso: "2026-06-19T03:00:00.000Z",
      dailyResetAtIso: "2026-06-20T03:00:00.000Z",
      weeklyWindowStartIso: "2026-06-12T20:00:00.000Z",
      weeklyResetAtIso: "2026-06-25T20:00:00.000Z",
      dailyExceeded: false,
      weeklyExceeded: false,
    },
    Date.parse("2026-06-19T20:00:00.000Z")
  );

  assert.equal(
    text,
    ["Daily", "80% left", "⏱ reset in 7h 0m", "", "Weekly", "90% left", "⏱ reset in 6d 0h 0m"].join(
      "\n"
    )
  );
});

test("buildApiKeyUsageLimitRejection includes over-quota percentage and reset hint", async () => {
  const response = usageLimits.buildApiKeyUsageLimitRejection(
    new Request("http://localhost/v1/messages", {
      headers: { "anthropic-version": "2023-06-01" },
    }),
    {
      enabled: true,
      dailyLimitUsd: 10,
      weeklyLimitUsd: 1,
      dailySpentUsd: 0.25,
      weeklySpentUsd: 1.09,
      dailyWindowStartIso: "2026-06-19T03:00:00.000Z",
      dailyResetAtIso: "2026-06-20T03:00:00.000Z",
      weeklyWindowStartIso: "2026-06-12T20:00:00.000Z",
      weeklyResetAtIso: "2026-06-25T20:00:00.000Z",
      dailyExceeded: false,
      weeklyExceeded: true,
    },
    Date.parse("2026-06-19T20:00:00.000Z")
  );

  assert.equal(response.status, 400);
  const body = (await response.json()) as { error: { message: string } };
  assert.equal(
    body.error.message,
    "This API key reached its weekly USD usage quota ($1.09 of $1.00, 109%). Resets in 6d 0h 0m. Choose another allowed model after reset."
  );
});

test("buildApiKeyUsageLimitRejection can hide USD amounts for client-facing policy errors", async () => {
  const response = usageLimits.buildApiKeyUsageLimitRejection(
    new Request("http://localhost/v1/messages", {
      headers: { "anthropic-version": "2023-06-01" },
    }),
    {
      enabled: true,
      dailyLimitUsd: 10,
      weeklyLimitUsd: 1,
      dailySpentUsd: 0.25,
      weeklySpentUsd: 1.09,
      dailyWindowStartIso: "2026-06-19T03:00:00.000Z",
      dailyResetAtIso: "2026-06-20T03:00:00.000Z",
      weeklyWindowStartIso: "2026-06-12T20:00:00.000Z",
      weeklyResetAtIso: "2026-06-25T20:00:00.000Z",
      dailyExceeded: false,
      weeklyExceeded: true,
    },
    Date.parse("2026-06-19T20:00:00.000Z"),
    { showUsd: false }
  );

  assert.equal(response.status, 400);
  const body = (await response.json()) as { error: { message: string } };
  assert.equal(
    body.error.message,
    "This API key reached its weekly usage quota (109%). Resets in 6d 0h 0m. Choose another allowed model after reset."
  );
});

test("buildApiKeyUsageLimitRejection returns structured reset timing to non-Anthropic clients", async () => {
  const resetAt = new Date(Date.now() + 5 * 60_000).toISOString();
  const response = usageLimits.buildApiKeyUsageLimitRejection(
    new Request("http://localhost/v1/chat/completions"),
    {
      enabled: true,
      dailyLimitUsd: 10,
      weeklyLimitUsd: null,
      dailySpentUsd: 12,
      weeklySpentUsd: 12,
      dailyWindowStartIso: new Date(Date.now() - 60_000).toISOString(),
      dailyResetAtIso: resetAt,
      weeklyWindowStartIso: null,
      weeklyResetAtIso: null,
      dailyExceeded: true,
      weeklyExceeded: false,
    }
  );

  assert.equal(response.status, 429);
  const body = (await response.json()) as {
    error: { code?: string; retry_after?: number; reset_at?: string };
  };
  assert.equal(body.error.code, "usage_limit_exceeded");
  assert.equal(body.error.reset_at, resetAt);
  assert.ok(body.error.retry_after! >= 299 && body.error.retry_after! <= 300);
  assert.equal(response.headers.get("Retry-After"), String(body.error.retry_after));
});

test("buildApiKeyUsageLimitRejection uses 400 so Claude Code does not trigger login", async () => {
  const response = usageLimits.buildApiKeyUsageLimitRejection(
    new Request("http://localhost/v1/messages", {
      headers: { "anthropic-version": "2023-06-01" },
    }),
    {
      enabled: true,
      dailyLimitUsd: 10,
      weeklyLimitUsd: 50,
      dailySpentUsd: 12,
      weeklySpentUsd: 20,
      dailyWindowStartIso: new Date(Date.now() - 60_000).toISOString(),
      dailyResetAtIso: new Date(Date.now() + 5 * 60_000).toISOString(),
      weeklyWindowStartIso: new Date(Date.now() - 60_000).toISOString(),
      weeklyResetAtIso: new Date(Date.now() + 7 * 60_000).toISOString(),
      dailyExceeded: true,
      weeklyExceeded: false,
    }
  );

  assert.equal(response.status, 400);
  const body = (await response.json()) as {
    error: { type?: string; retry_after?: number; reset_at?: string };
  };
  assert.equal(body.error.type, "invalid_request_error");
  assert.ok(body.error.reset_at);
  assert.ok(body.error.retry_after! >= 299 && body.error.retry_after! <= 300);
});
