import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-preflight-recovery-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-preflight-recovery-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const quotaSnapshots = await import("../../src/lib/db/quotaSnapshots.ts");
const providerLimits = await import("../../src/lib/usage/providerLimits.ts");
const { extractQuotaPreflightErrorContext } =
  await import("../../src/lib/usage/providerLimits/quotaPreflightRecovery.ts");
const { captureObservedAntigravityLocks } =
  await import("../../src/lib/usage/providerLimits/antigravityFamilyLockRecovery.ts");
const { markQuotaPreflightAccountUnavailable } =
  await import("../../src/sse/services/quotaPreflightUnavailable.ts");
const codexRecovery = await import("../../src/lib/db/providers/codexAccountRecovery.ts");
const codexAccount = await import("../../open-sse/services/codexAccount/index.ts");
const agyCooldown = await import("../../open-sse/services/antigravityFamilyCooldown.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const semaphore = await import("../../open-sse/services/accountSemaphore.ts");
const quotaPreflight = await import("../../open-sse/services/quotaPreflight.ts");
const genericFetcher = await import("../../open-sse/services/genericQuotaFetcher.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");

const DAY_MS = 24 * 60 * 60 * 1000;
const futureIso = (ms: number) => new Date(Date.now() + ms).toISOString();

function resetStorage(): void {
  fallback.clearAllModelLockouts();
  semaphore.resetAll();
  genericFetcher.__resetGenericQuotaFetcherForTests();
  quotaPreflight.__resetQuotaCacheInvalidatorsForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConn(provider: string, extra: Record<string, unknown> = {}): Promise<string> {
  const isOauth = extra.authType !== "apikey";
  const created = await providersDb.createProviderConnection({
    provider,
    authType: isOauth ? "oauth" : "apikey",
    name: `${provider}-${crypto.randomUUID().slice(0, 6)}`,
    ...(isOauth
      ? { accessToken: `tok-${provider}`, refreshToken: `ref-${provider}` }
      : { apiKey: `key-${provider}` }),
    isActive: true,
    testStatus: "active",
    ...extra,
  });
  return String(created.id);
}

const readRow = async (id: string) =>
  (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;

const lockPf = (
  provider: string,
  id: string,
  windowName: string,
  model: string,
  resetAt: string,
  quotaPercent = 0.92
) =>
  markQuotaPreflightAccountUnavailable(
    provider,
    id,
    { quotaPercent, resetAt, reason: "quota_exhausted", windowName },
    model
  );

const recover = async (id: string, usage: Record<string, unknown>) =>
  providerLimits.maybeClearRecoveredQuotaState((await readRow(id)) as never, usage);

const statusAfter = async (id: string, usage: Record<string, unknown>) =>
  (await recover(id, usage)).testStatus;

function blockGate(provider: string, id: string): string {
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey: id });
  semaphore.markBlocked(key, DAY_MS);
  return key;
}

const gateUntil = (key: string) => semaphore.getStats()[key]?.blockedUntil ?? null;
const psdOf = (row: unknown) =>
  ((row as Record<string, unknown>)?.providerSpecificData ?? {}) as Record<
    string,
    Record<string, string>
  >;

test.beforeEach(resetStorage);
test.after(() => {
  resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("markQuotaPreflightAccountUnavailable records windowName and parses model/window context", async () => {
  const id = await seedConn("claude");
  const resetAt = futureIso(3 * DAY_MS);
  await lockPf("claude", id, "weekly (7d)", "claude-opus-4-6", resetAt, 0.91);
  const row = await readRow(id);
  assert.equal(row.lastErrorSource, "quota_preflight");
  assert.equal(row.rateLimitedUntil, resetAt);
  assert.equal(row.lastError, "Quota preflight blocked for claude-opus-4-6 [weekly (7d)]: 91%");
  assert.equal(providerLimits.isClaudeWeeklyQuota429Signal(String(row.lastError)), true);
  assert.deepEqual(extractQuotaPreflightErrorContext(String(row.lastError)), {
    requestedModel: "claude-opus-4-6",
    windowName: "weekly (7d)",
  });
  assert.deepEqual(
    extractQuotaPreflightErrorContext(
      "Quota preflight blocked for meta-llama/llama-3.3-70b-instruct:free [free_daily]: 100%"
    ),
    { requestedModel: "meta-llama/llama-3.3-70b-instruct:free", windowName: "free_daily" }
  );
  assert.deepEqual(
    extractQuotaPreflightErrorContext("Quota preflight blocked [weekly (7d)]: exhausted"),
    { requestedModel: null, windowName: "weekly (7d)" }
  );
});

test("extractQuotaPreflightErrorContext does not parse a message longer than the ones we write", () => {
  const none = { requestedModel: null, windowName: null };
  const longModel = `Quota preflight blocked for ${"m".repeat(600)} [weekly]: 91%`;
  assert.deepEqual(extractQuotaPreflightErrorContext(longModel), none);
  assert.deepEqual(extractQuotaPreflightErrorContext(`${" ".repeat(600)}${longModel}`), none);
  assert.deepEqual(
    extractQuotaPreflightErrorContext(`  Quota preflight blocked for glm-5 [weekly]: 91%  `),
    { requestedModel: "glm-5", windowName: "weekly" }
  );
});

test("universal quota_preflight recovery clears early-recovered locks across providers, unblocks gate, and invalidates preflight cache", async () => {
  const resetAt = futureIso(3 * DAY_MS);
  const cases = [
    {
      provider: "claude",
      authType: "oauth",
      model: "claude-opus-4-6",
      win: "weekly (7d)",
      thresholds: { "session (5h)": 5, "weekly (7d)": 10 },
      quotas: {
        "session (5h)": { remainingPercentage: 95, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 100, resetAt },
      },
    },
    {
      provider: "glm",
      authType: "apikey",
      model: "glm-5",
      win: "weekly",
      thresholds: { session: 5, weekly: 10 },
      quotas: {
        session: { remainingPercentage: 90, resetAt: futureIso(3600_000) },
        weekly: { remainingPercentage: 100, resetAt },
      },
    },
    {
      provider: "opencode",
      authType: "apikey",
      model: "opencode-pro",
      win: "monthly",
      thresholds: { monthly: 15 },
      quotas: { monthly: { remainingPercentage: 80, resetAt } },
    },
  ];

  for (const tc of cases) {
    const id = await seedConn(tc.provider, {
      authType: tc.authType,
      quotaWindowThresholds: tc.thresholds,
    });
    await lockPf(tc.provider, id, tc.win, tc.model, resetAt);
    const gate = blockGate(tc.provider, id);
    let invalidated = 0;
    quotaPreflight.registerQuotaCacheInvalidator(tc.provider, (cid) => {
      if (cid === id) invalidated += 1;
    });

    const res = await recover(id, { quotas: tc.quotas });
    assert.equal(res.testStatus, "active", tc.provider);
    assert.equal(res.rateLimitedUntil, null, tc.provider);
    assert.equal((await readRow(id)).rateLimitedUntil, undefined, tc.provider);
    assert.equal(gateUntil(gate), null, tc.provider);
    assert.equal(invalidated, 1, tc.provider);
  }
});

test("effective cutoffs (connection, provider default, global), lowered/removed cutoffs, OpenRouter :free, unlimited, legacy lock, and Claude observed reset", async () => {
  const resetAt = futureIso(3 * DAY_MS);
  const claudeUsage = (s: number, w: number) => ({
    quotas: {
      "session (5h)": { remainingPercentage: s, resetAt: futureIso(3600_000) },
      "weekly (7d)": { remainingPercentage: w, resetAt },
    },
  });

  // Per-connection cutoffs + lowering + removing (1% clears, 0% stays locked)
  const claudeId = await seedConn("claude", {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  await lockPf("claude", claudeId, "weekly (7d)", "claude-sonnet-4-6", resetAt, 0.91);
  assert.equal(await statusAfter(claudeId, claudeUsage(95, 10)), "unavailable");
  assert.equal(await statusAfter(claudeId, claudeUsage(4, 100)), "unavailable");
  await providersDb.updateProviderConnection(claudeId, {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 5 },
  });
  assert.equal(await statusAfter(claudeId, claudeUsage(80, 8)), "active");

  await providersDb.updateProviderConnection(claudeId, { quotaWindowThresholds: null });
  await lockPf("claude", claudeId, "weekly (7d)", "claude-sonnet-4-6", resetAt, 0.99);
  assert.equal(await statusAfter(claudeId, claudeUsage(90, 0)), "unavailable");
  assert.equal(await statusAfter(claudeId, claudeUsage(90, 1)), "active");

  // Per-provider window default (glm: 15%) and global defaultThresholdPercent (opencode: 12%)
  await settingsDb.updateSettings({
    resilienceSettings: {
      quotaPreflight: {
        enabled: true,
        defaultThresholdPercent: 12,
        providerWindowDefaults: { glm: { weekly: 15 } },
      },
    },
  });
  const glmId = await seedConn("glm", { authType: "apikey" });
  await lockPf("glm", glmId, "weekly", "glm-5", resetAt, 0.88);
  assert.equal(
    await statusAfter(glmId, { quotas: { weekly: { remainingPercentage: 12, resetAt } } }),
    "unavailable"
  );
  assert.equal(
    await statusAfter(glmId, { quotas: { weekly: { remainingPercentage: 20, resetAt } } }),
    "active"
  );

  const ocId = await seedConn("opencode", { authType: "apikey" });
  await lockPf("opencode", ocId, "session", "opencode-1", resetAt, 0.9);
  assert.equal(
    await statusAfter(ocId, { quotas: { session: { remainingPercentage: 11, resetAt } } }),
    "unavailable"
  );
  assert.equal(
    await statusAfter(ocId, { quotas: { session: { remainingPercentage: 13, resetAt } } }),
    "active"
  );

  // OpenRouter :free recovery + unlimited upgrade
  const orId = await seedConn("openrouter", {
    authType: "apikey",
    quotaWindowThresholds: { free_daily: 10 },
  });
  await lockPf("openrouter", orId, "free_daily", "meta-llama/llama-3.3-70b-instruct:free", resetAt);
  const freeQuotas = (pct: number) => ({
    quotas: {
      credit_balance: { unlimited: true, remainingPercentage: 100 },
      free_daily: { remainingPercentage: pct, resetAt },
    },
  });
  assert.equal(await statusAfter(orId, freeQuotas(5)), "unavailable");
  assert.equal(await statusAfter(orId, freeQuotas(50)), "active");
  await lockPf("openrouter", orId, "free_daily", "meta-llama/llama-3.3-70b-instruct:free", resetAt);
  assert.equal(
    await statusAfter(orId, { quotas: { monthly: { unlimited: true, remainingPercentage: 100 } } }),
    "active"
  );

  // Legacy lock without [windowName] + Claude observed reset clears recovered quota model lock
  const now = Date.now();
  const legacyId = await seedConn("claude", {
    testStatus: "unavailable",
    lastError: "Quota preflight blocked for claude-sonnet-4-6: 91%",
    lastErrorAt: new Date(now - 60_000).toISOString(),
    lastErrorType: "quota_exhausted",
    lastErrorSource: "quota_preflight",
    errorCode: 429,
    rateLimitedUntil: resetAt,
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  assert.equal(
    await statusAfter(legacyId, { quotas: { "session (5h)": { remainingPercentage: 95 } } }),
    "unavailable"
  );

  const events = await import("../../src/lib/db/quotaResetEvents.ts");
  await providersDb.updateProviderConnection(legacyId, {
    lastError: "Quota preflight blocked for claude-sonnet-4-6 [weekly (7d)]: 91%",
  });
  events.recordProviderQuotaResetEventIfChanged({
    provider: "claude",
    connectionId: legacyId,
    windowKey: "weekly (7d)",
    currentResetAt: resetAt,
    currentRemainingPercentage: 100,
    previousObservation: { resetAt, remainingPercentage: 8 },
    observedAt: new Date(now - 10_000).toISOString(),
  });
  fallback.lockModel(
    "claude",
    legacyId,
    "claude-sonnet-4-6",
    RateLimitReason.QUOTA_EXHAUSTED,
    60_000
  );
  fallback.lockModel("claude", legacyId, "claude-haiku-4-5", RateLimitReason.SERVER_ERROR, 60_000);
  const resetRes = await recover(legacyId, {
    ...claudeUsage(98, 100),
    modelQuotas: {
      "weekly sonnet (7d)": {
        remainingPercentage: 90,
        resetAt,
        claudeQuota: {
          kind: "weekly_scoped",
          active: false,
          severity: null,
          scopeKey: "model:claude-sonnet-4-6",
          modelId: "claude-sonnet-4-6",
          modelDisplayName: null,
        },
      },
    },
  });
  assert.equal(resetRes.testStatus, "active");
  assert.equal(fallback.isModelLocked("claude", legacyId, "claude-sonnet-4-6"), false);
  assert.equal(fallback.isModelLocked("claude", legacyId, "claude-haiku-4-5"), true);
});

test("guards preserved: upstream 429, extra_usage, terminal, verificationUrl, stale/error/partial/unreported/elapsed-0%, corrupt policy, and CAS race", async () => {
  const resetAt = futureIso(3 * DAY_MS);
  const full = {
    "session (5h)": { remainingPercentage: 100, resetAt: futureIso(3600_000) },
    "weekly (7d)": { remainingPercentage: 100, resetAt },
  };

  for (const source of ["executor", "upstream", null, "extra_usage"]) {
    const id = await seedConn("claude", {
      testStatus: "unavailable",
      lastError: "rate limit exceeded",
      lastErrorType: "quota_exhausted",
      lastErrorSource: source,
      errorCode: 429,
      rateLimitedUntil: resetAt,
      quotaWindowThresholds: { "weekly (7d)": 10 },
    });
    assert.equal(
      await statusAfter(id, { quotas: full }),
      "unavailable",
      `source=${String(source)}`
    );
  }

  const id = await seedConn("claude", {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  await lockPf("claude", id, "weekly (7d)", "claude-opus-4-6", resetAt, 0.91);
  const pfRow = await readRow(id);

  const blockedUsages: Record<string, unknown>[] = [
    { _stale: true, quotas: full },
    { message: "upstream 500", quotas: full },
    { quotas: { "session (5h)": { remainingPercentage: 100 } } },
    { quotas: { "weekly (7d)": { remainingPercentage: 100, resetAt } } },
    {
      quotas: {
        "session (5h)": { remainingPercentage: 100 },
        "weekly (7d)": { remainingPercentage: 100, fractionReported: false },
      },
    },
    {
      quotas: {
        "session (5h)": { remainingPercentage: 100 },
        "weekly (7d)": {
          remainingPercentage: 0,
          resetAt: new Date(Date.now() - 60_000).toISOString(),
        },
      },
    },
  ];
  for (const usage of blockedUsages) {
    assert.equal(
      (await providerLimits.maybeClearRecoveredQuotaState(pfRow as never, usage)).testStatus,
      "unavailable"
    );
  }
  for (const terminal of ["banned", "expired", "credits_exhausted", "deactivated"]) {
    assert.equal(
      (
        await providerLimits.maybeClearRecoveredQuotaState(
          { ...pfRow, testStatus: terminal } as never,
          { quotas: full }
        )
      ).testStatus,
      terminal
    );
  }
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        {
          ...pfRow,
          providerSpecificData: { verificationUrl: "https://accounts.google.com/verify" },
        } as never,
        { quotas: full }
      )
    ).testStatus,
    "unavailable"
  );

  // Corrupt saved resilienceSettings fails closed
  const db = core.getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'resilienceSettings', '{bad-json')"
  ).run();
  assert.equal(await statusAfter(id, { quotas: full }), "unavailable");
  db.prepare(
    "DELETE FROM key_value WHERE namespace = 'settings' AND key = 'resilienceSettings'"
  ).run();

  // Concurrent upstream 429 defeats stale CAS and preserves gate
  await providersDb.updateProviderConnection(id, {
    lastErrorAt: futureIso(1000),
    lastErrorSource: "executor",
    rateLimitedUntil: futureIso(5 * DAY_MS),
  });
  const gate = blockGate("claude", id);
  assert.equal(
    (await providerLimits.maybeClearRecoveredQuotaState(pfRow as never, { quotas: full }))
      .testStatus,
    "unavailable"
  );
  assert.equal((await readRow(id)).lastErrorSource, "executor");
  assert.notEqual(gateUntil(gate), null);
});

test("Codex quota_preflight scope cooldown respects cutoffs in syncCodexQuotaObservation and saveQuotaSnapshot", async () => {
  const id = await seedConn("codex", { quotaWindowThresholds: { session: 5, weekly: 10 } });
  const until = futureIso(3 * DAY_MS);
  await codexAccount.persistCodexChildCooldown({
    connectionId: id,
    model: "gpt-5.4",
    rateLimitedUntil: until,
    source: "quota_preflight",
  });
  await codexAccount.persistCodexChildCooldown({
    connectionId: id,
    model: "gpt-5.3-codex-spark",
    rateLimitedUntil: until,
    source: "quota_preflight",
  });
  const gate = blockGate("codex", id);
  const usage8 = {
    quotas: { session: { used: 10, total: 100 }, weekly: { used: 92, total: 100, resetAt: until } },
  };

  await codexRecovery.syncCodexQuotaObservation(
    id,
    usage8,
    (await readRow(id)).providerSpecificData
  );
  assert.equal(codexAccount.isCodexChildUnavailable((await readRow(id)) as never, "gpt-5.4"), true);

  for (const [window_key, remaining_percentage, window_duration_ms] of [
    ["session", 90, 18_000_000],
    ["weekly", 8, 604_800_000],
  ] as const) {
    quotaSnapshots.saveQuotaSnapshot({
      provider: "codex",
      connection_id: id,
      window_key,
      remaining_percentage,
      is_exhausted: 0,
      next_reset_at: until,
      window_duration_ms,
      raw_data: null,
    });
  }
  assert.equal(codexAccount.isCodexChildUnavailable((await readRow(id)) as never, "gpt-5.4"), true);

  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { session: 5, weekly: 5 },
  });
  await codexRecovery.syncCodexQuotaObservation(
    id,
    usage8,
    (await readRow(id)).providerSpecificData
  );
  const mid = await readRow(id);
  assert.equal(codexAccount.isCodexChildUnavailable(mid as never, "gpt-5.4"), false);
  assert.equal(codexAccount.isCodexChildUnavailable(mid as never, "gpt-5.3-codex-spark"), true);
  assert.notEqual(gateUntil(gate), null);

  await codexRecovery.syncCodexQuotaObservation(
    id,
    {
      quotas: {
        gpt_5_3_codex_spark_session: { used: 5, total: 100 },
        gpt_5_3_codex_spark_weekly: { used: 20, total: 100, resetAt: until },
      },
    },
    mid.providerSpecificData
  );
  assert.equal(
    codexAccount.isCodexChildUnavailable((await readRow(id)) as never, "gpt-5.3-codex-spark"),
    false
  );
  assert.equal(gateUntil(gate), null);
});

test("Antigravity quota_preflight family lock tracks source, respects cutoffs, guards unreported windows and source-upgrade CAS", async () => {
  const id = await seedConn("antigravity", { quotaWindowThresholds: { claude_gpt_weekly: 15 } });
  const until = futureIso(3 * DAY_MS);

  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "claude-sonnet-4",
    unavailableUntil: until,
  });
  await agyCooldown.persistAntigravityFamilyCooldown({
    connectionId: id,
    model: "gemini-3-flash",
    rateLimitedUntil: until,
  });
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "gemini-3-flash",
    unavailableUntil: futureIso(5 * DAY_MS),
  });

  const before = await readRow(id);
  assert.equal(psdOf(before).antigravityFamilyRateLimitSource?.claude, "quota_preflight");
  assert.equal(psdOf(before).antigravityFamilyRateLimitSource?.gemini, undefined);

  for (const quotas of [
    {
      "claude-sonnet-4": { remainingPercentage: 80 },
      claude_gpt_weekly: { remainingPercentage: 10 },
      "gemini-3-flash": { remainingPercentage: 1 },
    },
    {
      "claude-sonnet-4": { remainingPercentage: 90 },
      claude_gpt_weekly: { remainingPercentage: 0, fractionReported: false },
    },
  ]) {
    const kept = await providerLimits.clearRecoveredAntigravityFamilyLocks(before as never, {
      quotas,
    });
    assert.equal(psdOf(kept).antigravityFamilyRateLimitedUntil?.claude, until);
  }

  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { claude_gpt_weekly: 5 },
  });
  const afterLower = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    (await readRow(id)) as never,
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 80 },
        claude_gpt_weekly: { remainingPercentage: 10 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  assert.equal(psdOf(afterLower).antigravityFamilyRateLimitedUntil?.claude, undefined);
  assert.equal(psdOf(afterLower).antigravityFamilyRateLimitSource, undefined);
  assert.equal(psdOf(afterLower).antigravityFamilyRateLimitedUntil?.gemini, until);
  assert.equal(fallback.isModelLocked("antigravity", id, "claude-sonnet-4"), false);
  assert.equal(fallback.isModelLocked("agy", id, "claude-sonnet-4"), false);

  // Source-upgrade CAS must preserve upstream lock when source changes under same deadline
  await providersDb.updateProviderConnection(id, { quotaWindowThresholds: null });
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "claude-sonnet-4",
    unavailableUntil: until,
  });
  const rowNoCutoff = await readRow(id);
  const observed = captureObservedAntigravityLocks(rowNoCutoff as never);
  await agyCooldown.persistAntigravityFamilyCooldown({
    connectionId: id,
    model: "claude-sonnet-4",
    rateLimitedUntil: futureIso(60_000),
  });
  await providerLimits.clearRecoveredAntigravityFamilyLocks(
    rowNoCutoff as never,
    { quotas: { "claude-sonnet-4": { remainingPercentage: 1 } } },
    observed
  );
  assert.equal(psdOf(await readRow(id)).antigravityFamilyRateLimitedUntil?.claude, until);

  // Cutoffs removed: preflight clears at 1% (>0%), upstream stays held (<=2%), then clears at 50% -> unblocks gate
  await agyCooldown.clearAntigravityFamilyCooldown(id, "claude");
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "claude-sonnet-4",
    unavailableUntil: until,
  });
  const gate = blockGate("antigravity", id);
  const mid = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    (await readRow(id)) as never,
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 1 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  assert.equal(psdOf(mid).antigravityFamilyRateLimitedUntil?.claude, undefined);
  assert.equal(psdOf(mid).antigravityFamilyRateLimitedUntil?.gemini, until);
  assert.notEqual(gateUntil(gate), null);

  await providerLimits.clearRecoveredAntigravityFamilyLocks(mid, {
    quotas: { "gemini-3-flash": { remainingPercentage: 50 } },
  });
  assert.equal(psdOf(await readRow(id)).antigravityFamilyRateLimitedUntil, undefined);
  assert.equal(gateUntil(gate), null);
});

test("Codex parent quota_preflight recovery preserves independent child scope cooldowns", async () => {
  await settingsDb.updateSettings({
    quotaPreflight: { enabled: true, thresholdPct: 90 },
  });
  const id = await seedConn("codex");
  const sparkUntil = futureIso(300_000);
  await providersDb.updateProviderConnection(id, {
    providerSpecificData: {
      codexScopeRateLimitedUntil: { spark: sparkUntil },
      codexScopeRateLimitSource: { spark: "quota_reset" },
    },
  });
  await lockPf("codex", id, "session", "gpt-5.5", futureIso(180_000), 0.95);

  await recover(id, {
    quotas: {
      session: { remainingPercentage: 80, resetAt: futureIso(3600_000) },
      weekly: { remainingPercentage: 75, resetAt: futureIso(86400_000) },
    },
  });

  const after = await readRow(id);
  assert.equal(after.testStatus, "active");
  assert.equal(after.rateLimitedUntil, undefined);
  assert.equal(psdOf(after).codexScopeRateLimitedUntil?.spark, sparkUntil);
  assert.equal(psdOf(after).codexScopeRateLimitSource?.spark, "quota_reset");
});

test("non-OAuth API-key rotation during fetchLiveProviderLimits does not clear replacement key cooldown", async () => {
  await settingsDb.updateSettings({
    quotaPreflight: { enabled: true, thresholdPct: 90 },
  });
  const id = await seedConn("deepseek", { authType: "apikey", apiKey: "old-deepseek-key" });
  await lockPf("deepseek", id, "credits_usd", "deepseek-chat", futureIso(180_000), 0.95);
  const until = (await readRow(id)).rateLimitedUntil;
  assert.equal(typeof until, "string");

  const originalFetch = globalThis.fetch;
  let rotateOnFetch = true;
  try {
    globalThis.fetch = async (input: RequestInfo | URL) => {
      const url =
        typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      if (url === "https://api.deepseek.com/user/balance") {
        if (rotateOnFetch) {
          rotateOnFetch = false;
          await providersDb.updateProviderConnection(id, { apiKey: "replacement-deepseek-key" });
        }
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
      }
      throw new Error(`unexpected fetch call: ${url}`);
    };

    await providerLimits.fetchLiveProviderLimits(id);
    const afterRotated = await readRow(id);
    assert.equal(afterRotated.testStatus, "unavailable");
    assert.equal(afterRotated.lastErrorSource, "quota_preflight");
    assert.equal(afterRotated.rateLimitedUntil, until);

    // Subsequent fetch for the replacement key itself clears the cooldown
    await providerLimits.fetchLiveProviderLimits(id);
    const afterReplacementFetch = await readRow(id);
    assert.equal(afterReplacementFetch.testStatus, "active");
    assert.equal(afterReplacementFetch.rateLimitedUntil, undefined);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("persistAntigravityFamilyCooldown atomically preserves upstream locks and unrelated PSD fields", async () => {
  const id = await seedConn("antigravity");
  const upstreamUntil = futureIso(120_000);
  const preflightUntil = futureIso(600_000);
  await providersDb.updateProviderConnection(id, {
    providerSpecificData: { customFlag: true },
  });
  await agyCooldown.persistAntigravityFamilyCooldown({
    connectionId: id,
    model: "claude-sonnet-4",
    rateLimitedUntil: upstreamUntil,
  });

  await agyCooldown.persistAntigravityFamilyCooldown({
    connectionId: id,
    model: "claude-sonnet-4",
    rateLimitedUntil: preflightUntil,
    source: "quota_preflight",
  });
  await agyCooldown.persistAntigravityFamilyCooldown({
    connectionId: id,
    model: "gemini-3-flash",
    rateLimitedUntil: preflightUntil,
    source: "quota_preflight",
  });

  const data = psdOf(await readRow(id)) as Record<string, unknown> & ReturnType<typeof psdOf>;
  assert.equal(data.customFlag, true);
  assert.equal(data.antigravityFamilyRateLimitedUntil?.claude, upstreamUntil);
  assert.equal(data.antigravityFamilyRateLimitSource?.claude, undefined);
  assert.equal(data.antigravityFamilyRateLimitedUntil?.gemini, preflightUntil);
  assert.equal(data.antigravityFamilyRateLimitSource?.gemini, "quota_preflight");
});
