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

async function seedConn(
  provider: string,
  extra: Record<string, unknown> = {}
): Promise<{ id: string }> {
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
  return { id: String(created.id) };
}

function blockGate(provider: string, id: string): string {
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey: id });
  semaphore.markBlocked(key, DAY_MS);
  return key;
}

const gateUntil = (key: string) => semaphore.getStats()[key]?.blockedUntil ?? null;
const readRow = async (id: string) =>
  (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;

test.beforeEach(resetStorage);
test.after(() => {
  resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("markQuotaPreflightAccountUnavailable records windowName and parses model/window context", async () => {
  const { id } = await seedConn("claude");
  const resetAt = futureIso(3 * DAY_MS);
  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    { quotaPercent: 0.91, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );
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

test("universal quota_preflight recovery clears early-recovered locks across providers, unblocks gate, and invalidates preflight cache", async () => {
  const resetAt = futureIso(3 * DAY_MS);
  const cases = [
    {
      provider: "claude",
      authType: "oauth",
      model: "claude-opus-4-6",
      windowName: "weekly (7d)",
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
      windowName: "weekly",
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
      windowName: "monthly",
      thresholds: { monthly: 15 },
      quotas: { monthly: { remainingPercentage: 80, resetAt } },
    },
  ];

  for (const tc of cases) {
    const { id } = await seedConn(tc.provider, {
      authType: tc.authType,
      quotaWindowThresholds: tc.thresholds,
    });
    await markQuotaPreflightAccountUnavailable(
      tc.provider,
      id,
      { quotaPercent: 0.92, resetAt, reason: "quota_exhausted", windowName: tc.windowName },
      tc.model
    );
    const gate = blockGate(tc.provider, id);
    let invalidated = 0;
    quotaPreflight.registerQuotaCacheInvalidator(tc.provider, (cid) => {
      if (cid === id) invalidated += 1;
    });

    const res = await providerLimits.maybeClearRecoveredQuotaState(
      (await providersDb.getProviderConnectionById(id)) as never,
      { quotas: tc.quotas }
    );
    assert.equal(res.testStatus, "active", tc.provider);
    assert.equal(res.rateLimitedUntil, null, tc.provider);
    assert.equal((await readRow(id)).rateLimitedUntil, undefined, tc.provider);
    assert.equal(gateUntil(gate), null, tc.provider);
    assert.equal(invalidated, 1, tc.provider);
  }
});

test("effective cutoffs (connection, provider default, global), lowered/removed cutoffs, unlimited, OpenRouter :free, legacy lock, and Claude observed reset", async () => {
  const resetAt = futureIso(3 * DAY_MS);

  // Per-connection cutoffs + lowering + removing (1% clears, 0% stays locked)
  const { id: claudeId } = await seedConn("claude", {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  await markQuotaPreflightAccountUnavailable(
    "claude",
    claudeId,
    { quotaPercent: 0.91, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-sonnet-4-6"
  );
  const checkClaude = async (sessionPct: number, weeklyPct: number) =>
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(claudeId)) as never,
        {
          quotas: {
            "session (5h)": { remainingPercentage: sessionPct, resetAt: futureIso(3600_000) },
            "weekly (7d)": { remainingPercentage: weeklyPct, resetAt },
          },
        }
      )
    ).testStatus;

  assert.equal(await checkClaude(95, 10), "unavailable");
  assert.equal(await checkClaude(4, 100), "unavailable");
  await providersDb.updateProviderConnection(claudeId, {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 5 },
  });
  assert.equal(await checkClaude(80, 8), "active");

  await providersDb.updateProviderConnection(claudeId, { quotaWindowThresholds: null });
  await markQuotaPreflightAccountUnavailable(
    "claude",
    claudeId,
    { quotaPercent: 0.99, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-sonnet-4-6"
  );
  assert.equal(await checkClaude(90, 0), "unavailable");
  assert.equal(await checkClaude(90, 1), "active");

  // Per-provider window default and global defaultThresholdPercent
  await settingsDb.updateSettings({
    resilienceSettings: {
      quotaPreflight: {
        enabled: true,
        defaultThresholdPercent: 12,
        providerWindowDefaults: { glm: { weekly: 15 } },
      },
    },
  });
  const { id: glmId } = await seedConn("glm", { authType: "apikey" });
  await markQuotaPreflightAccountUnavailable(
    "glm",
    glmId,
    { quotaPercent: 0.88, resetAt, reason: "quota_exhausted", windowName: "weekly" },
    "glm-5"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(glmId)) as never,
        { quotas: { weekly: { remainingPercentage: 12, resetAt } } }
      )
    ).testStatus,
    "unavailable"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(glmId)) as never,
        { quotas: { weekly: { remainingPercentage: 20, resetAt } } }
      )
    ).testStatus,
    "active"
  );

  const { id: ocId } = await seedConn("opencode", { authType: "apikey" });
  await markQuotaPreflightAccountUnavailable(
    "opencode",
    ocId,
    { quotaPercent: 0.9, resetAt, reason: "quota_exhausted", windowName: "session" },
    "opencode-1"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(ocId)) as never,
        { quotas: { session: { remainingPercentage: 11, resetAt } } }
      )
    ).testStatus,
    "unavailable"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(ocId)) as never,
        { quotas: { session: { remainingPercentage: 13, resetAt } } }
      )
    ).testStatus,
    "active"
  );

  // OpenRouter :free recovery + unlimited upgrade
  const { id: orId } = await seedConn("openrouter", {
    authType: "apikey",
    quotaWindowThresholds: { free_daily: 10 },
  });
  await markQuotaPreflightAccountUnavailable(
    "openrouter",
    orId,
    { quotaPercent: 0.95, resetAt, reason: "quota_exhausted", windowName: "free_daily" },
    "meta-llama/llama-3.3-70b-instruct:free"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(orId)) as never,
        {
          quotas: {
            credit_balance: { unlimited: true, remainingPercentage: 100 },
            free_daily: { remainingPercentage: 5, resetAt },
          },
        }
      )
    ).testStatus,
    "unavailable"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(orId)) as never,
        {
          quotas: {
            credit_balance: { unlimited: true, remainingPercentage: 100 },
            free_daily: { remainingPercentage: 50, resetAt },
          },
        }
      )
    ).testStatus,
    "active"
  );
  await markQuotaPreflightAccountUnavailable(
    "openrouter",
    orId,
    { quotaPercent: 0.95, resetAt, reason: "quota_exhausted", windowName: "free_daily" },
    "meta-llama/llama-3.3-70b-instruct:free"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(orId)) as never,
        { quotas: { monthly: { unlimited: true, remainingPercentage: 100 } } }
      )
    ).testStatus,
    "active"
  );

  // Legacy lock without [windowName] + Claude observed reset clears recovered quota model lock
  const now = Date.now();
  const { id: legacyId } = await seedConn("claude", {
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
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        (await providersDb.getProviderConnectionById(legacyId)) as never,
        { quotas: { "session (5h)": { remainingPercentage: 95 } } }
      )
    ).testStatus,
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
  const resetRes = await providerLimits.maybeClearRecoveredQuotaState(
    (await providersDb.getProviderConnectionById(legacyId)) as never,
    {
      quotas: {
        "session (5h)": { remainingPercentage: 98, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 100, resetAt },
      },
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
    }
  );
  assert.equal(resetRes.testStatus, "active");
  assert.equal(fallback.isModelLocked("claude", legacyId, "claude-sonnet-4-6"), false);
  assert.equal(fallback.isModelLocked("claude", legacyId, "claude-haiku-4-5"), true);
});

test("guards preserved: upstream 429, extra_usage, terminal, verificationUrl, stale/error/partial/unreported/elapsed-0%, corrupt policy, and CAS race", async () => {
  const resetAt = futureIso(3 * DAY_MS);
  const fullQuotas = {
    "session (5h)": { remainingPercentage: 100, resetAt: futureIso(3600_000) },
    "weekly (7d)": { remainingPercentage: 100, resetAt },
  };

  for (const source of ["executor", "upstream", null, "extra_usage"]) {
    const { id } = await seedConn("claude", {
      testStatus: "unavailable",
      lastError: "rate limit exceeded",
      lastErrorType: "quota_exhausted",
      lastErrorSource: source,
      errorCode: 429,
      rateLimitedUntil: resetAt,
      quotaWindowThresholds: { "weekly (7d)": 10 },
    });
    assert.equal(
      (
        await providerLimits.maybeClearRecoveredQuotaState(
          (await providersDb.getProviderConnectionById(id)) as never,
          { quotas: fullQuotas }
        )
      ).testStatus,
      "unavailable",
      `source=${String(source)}`
    );
  }

  const { id } = await seedConn("claude", {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    { quotaPercent: 0.91, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );
  const pfRow = await providersDb.getProviderConnectionById(id);

  const blockedUsages: Record<string, unknown>[] = [
    { _stale: true, quotas: fullQuotas },
    { message: "upstream 500", quotas: fullQuotas },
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
          { ...(pfRow as object), testStatus: terminal } as never,
          { quotas: fullQuotas }
        )
      ).testStatus,
      terminal
    );
  }
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        {
          ...(pfRow as object),
          providerSpecificData: { verificationUrl: "https://accounts.google.com/verify" },
        } as never,
        { quotas: fullQuotas }
      )
    ).testStatus,
    "unavailable"
  );

  // Corrupt saved resilienceSettings fails closed
  const db = core.getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'resilienceSettings', '{bad-json')"
  ).run();
  assert.equal(
    (await providerLimits.maybeClearRecoveredQuotaState(pfRow as never, { quotas: fullQuotas }))
      .testStatus,
    "unavailable"
  );
  db.prepare(
    "DELETE FROM key_value WHERE namespace = 'settings' AND key = 'resilienceSettings'"
  ).run();

  // Concurrent upstream 429 defeats stale CAS and preserves gate
  const newErrorAt = futureIso(1000);
  await providersDb.updateProviderConnection(id, {
    lastErrorAt: newErrorAt,
    lastErrorSource: "executor",
    rateLimitedUntil: futureIso(5 * DAY_MS),
  });
  const gate = blockGate("claude", id);
  assert.equal(
    (await providerLimits.maybeClearRecoveredQuotaState(pfRow as never, { quotas: fullQuotas }))
      .testStatus,
    "unavailable"
  );
  assert.equal((await readRow(id)).lastErrorSource, "executor");
  assert.notEqual(gateUntil(gate), null);
});

test("Codex quota_preflight scope cooldown respects cutoffs in syncCodexQuotaObservation and saveQuotaSnapshot", async () => {
  const { id } = await seedConn("codex", { quotaWindowThresholds: { session: 5, weekly: 10 } });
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

  const locked = await readRow(id);
  await codexRecovery.syncCodexQuotaObservation(
    id,
    {
      quotas: {
        session: { used: 10, total: 100 },
        weekly: { used: 92, total: 100, resetAt: until },
      },
    },
    locked.providerSpecificData
  );
  assert.equal(codexAccount.isCodexChildUnavailable((await readRow(id)) as never, "gpt-5.4"), true);

  // Per-window snapshots: first window alone and second window at 8% <= 10% must not clear
  quotaSnapshots.saveQuotaSnapshot({
    provider: "codex",
    connection_id: id,
    window_key: "session",
    remaining_percentage: 90,
    is_exhausted: 0,
    next_reset_at: futureIso(3600_000),
    window_duration_ms: 18_000_000,
    raw_data: null,
  });
  quotaSnapshots.saveQuotaSnapshot({
    provider: "codex",
    connection_id: id,
    window_key: "weekly",
    remaining_percentage: 8,
    is_exhausted: 0,
    next_reset_at: until,
    window_duration_ms: 604_800_000,
    raw_data: null,
  });
  assert.equal(codexAccount.isCodexChildUnavailable((await readRow(id)) as never, "gpt-5.4"), true);

  // Lowering cutoff to 5% clears codex scope while keeping spark and shared gate closed
  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { session: 5, weekly: 5 },
  });
  await codexRecovery.syncCodexQuotaObservation(
    id,
    {
      quotas: {
        session: { used: 10, total: 100 },
        weekly: { used: 92, total: 100, resetAt: until },
      },
    },
    (await readRow(id)).providerSpecificData
  );
  const mid = await readRow(id);
  assert.equal(codexAccount.isCodexChildUnavailable(mid as never, "gpt-5.4"), false);
  assert.equal(codexAccount.isCodexChildUnavailable(mid as never, "gpt-5.3-codex-spark"), true);
  assert.notEqual(gateUntil(gate), null);

  // Spark recovery clears spark and releases shared gate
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
  const { id } = await seedConn("antigravity", {
    quotaWindowThresholds: { claude_gpt_weekly: 15 },
  });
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
  const psdOf = (row: Record<string, unknown>) =>
    (row.providerSpecificData ?? {}) as Record<string, Record<string, string>>;
  assert.equal(psdOf(before).antigravityFamilyRateLimitSource?.claude, "quota_preflight");
  assert.equal(psdOf(before).antigravityFamilyRateLimitSource?.gemini, undefined);

  // Below cutoff (10% <= 15%) and unreported window in family both keep lock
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
    assert.equal(psdOf(kept as never).antigravityFamilyRateLimitedUntil?.claude, until);
  }

  // Lowering cutoff to 5% clears claude (persisted + source + in-memory), keeps gemini
  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { claude_gpt_weekly: 5 },
  });
  const afterLower = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    (await providersDb.getProviderConnectionById(id)) as never,
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 80 },
        claude_gpt_weekly: { remainingPercentage: 10 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  assert.equal(psdOf(afterLower as never).antigravityFamilyRateLimitedUntil?.claude, undefined);
  assert.equal(psdOf(afterLower as never).antigravityFamilyRateLimitSource, undefined);
  assert.equal(psdOf(afterLower as never).antigravityFamilyRateLimitedUntil?.gemini, until);
  assert.equal(fallback.isModelLocked("antigravity", id, "claude-sonnet-4"), false);
  assert.equal(fallback.isModelLocked("agy", id, "claude-sonnet-4"), false);

  // Cutoffs removed: preflight clears at 1% (>0%), upstream stays held (<=2%), and source-upgrade CAS aborts
  await providersDb.updateProviderConnection(id, { quotaWindowThresholds: null });
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "claude-sonnet-4",
    unavailableUntil: until,
  });
  const rowNoCutoff = await providersDb.getProviderConnectionById(id);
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
  assert.equal(
    psdOf(await readRow(id)).antigravityFamilyRateLimitedUntil?.claude,
    until,
    "source-upgrade CAS must preserve upstream lock"
  );

  // Re-install preflight lock, recover claude at 1%, then gemini at 50% -> unblocks gate
  await agyCooldown.clearAntigravityFamilyCooldown(id, "claude");
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "claude-sonnet-4",
    unavailableUntil: until,
  });
  const gate = blockGate("antigravity", id);
  const mid = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    (await providersDb.getProviderConnectionById(id)) as never,
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 1 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  assert.equal(psdOf(mid as never).antigravityFamilyRateLimitedUntil?.claude, undefined);
  assert.equal(psdOf(mid as never).antigravityFamilyRateLimitedUntil?.gemini, until);
  assert.notEqual(gateUntil(gate), null);

  await providerLimits.clearRecoveredAntigravityFamilyLocks(mid, {
    quotas: { "gemini-3-flash": { remainingPercentage: 50 } },
  });
  assert.equal(psdOf(await readRow(id)).antigravityFamilyRateLimitedUntil, undefined);
  assert.equal(gateUntil(gate), null);
});
