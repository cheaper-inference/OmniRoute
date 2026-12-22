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

function futureIso(offsetMs: number): string {
  return new Date(Date.now() + offsetMs).toISOString();
}

function resetStorage(): void {
  fallback.clearAllModelLockouts();
  semaphore.resetAll();
  genericFetcher.__resetGenericQuotaFetcherForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

function blockGate(provider: string, connectionId: string): string {
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey: connectionId });
  semaphore.markBlocked(key, DAY_MS);
  return key;
}

function gateBlockedUntil(key: string): string | null {
  return semaphore.getStats()[key]?.blockedUntil ?? null;
}

test.beforeEach(resetStorage);

test.after(() => {
  fallback.clearAllModelLockouts();
  semaphore.resetAll();
  genericFetcher.__resetGenericQuotaFetcherForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("markQuotaPreflightAccountUnavailable persists windowName in lastError and matches Claude weekly signal", async () => {
  const created = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "claude-tok",
    refreshToken: "claude-ref",
    isActive: true,
    testStatus: "active",
  });
  const id = String(created.id);
  const resetAt = futureIso(3 * DAY_MS);

  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    { quotaPercent: 0.91, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );

  const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
  assert.equal(row.testStatus, "unavailable");
  assert.equal(row.lastErrorSource, "quota_preflight");
  assert.equal(row.lastErrorType, "quota_exhausted");
  assert.equal(row.rateLimitedUntil, resetAt);
  assert.equal(row.lastError, "Quota preflight blocked for claude-opus-4-6 [weekly (7d)]: 91%");
  assert.equal(providerLimits.isClaudeWeeklyQuota429Signal(String(row.lastError)), true);

  assert.deepEqual(extractQuotaPreflightErrorContext(String(row.lastError)), {
    requestedModel: "claude-opus-4-6",
    windowName: "weekly (7d)",
  });
  assert.deepEqual(
    extractQuotaPreflightErrorContext("Quota preflight blocked [weekly (7d)]: 91%"),
    { requestedModel: null, windowName: "weekly (7d)" }
  );
  assert.deepEqual(
    extractQuotaPreflightErrorContext(
      "Quota preflight blocked for meta-llama/llama-3.3-70b-instruct:free [free_daily]: 100%"
    ),
    {
      requestedModel: "meta-llama/llama-3.3-70b-instruct:free",
      windowName: "free_daily",
    }
  );
  assert.deepEqual(extractQuotaPreflightErrorContext("Quota preflight blocked for glm-5.2: 100%"), {
    requestedModel: "glm-5.2",
    windowName: null,
  });
});

test("universal quota_preflight recovery clears early-recovered locks across providers and unblocks gate + invalidates preflight cache", async () => {
  const cases = [
    {
      provider: "claude",
      authType: "oauth",
      model: "claude-opus-4-6",
      windowName: "weekly (7d)",
      thresholds: { "session (5h)": 5, "weekly (7d)": 10 },
      recoveredQuotas: {
        "session (5h)": { remainingPercentage: 95, resetAt: futureIso(4 * 3600_000) },
        "weekly (7d)": { remainingPercentage: 100, resetAt: futureIso(5 * DAY_MS) },
      },
    },
    {
      provider: "glm",
      authType: "apikey",
      model: "glm-5",
      windowName: "weekly",
      thresholds: { session: 5, weekly: 10 },
      recoveredQuotas: {
        session: { remainingPercentage: 90, resetAt: futureIso(3 * 3600_000) },
        weekly: { remainingPercentage: 100, resetAt: futureIso(5 * DAY_MS) },
      },
    },
    {
      provider: "kimi-coding",
      authType: "oauth",
      model: "kimi-for-coding",
      windowName: "weekly",
      thresholds: { session: 5, weekly: 10 },
      recoveredQuotas: {
        session: { remainingPercentage: 88, resetAt: futureIso(3 * 3600_000) },
        weekly: { remainingPercentage: 92, resetAt: futureIso(4 * DAY_MS) },
      },
    },
    {
      provider: "opencode",
      authType: "apikey",
      model: "opencode-pro",
      windowName: "monthly",
      thresholds: { monthly: 15 },
      recoveredQuotas: {
        monthly: { remainingPercentage: 80, resetAt: futureIso(20 * DAY_MS) },
      },
    },
    {
      provider: "minimax",
      authType: "apikey",
      model: "MiniMax-M1",
      windowName: "session",
      thresholds: { session: 10 },
      recoveredQuotas: {
        session: { remainingPercentage: 75, resetAt: futureIso(2 * 3600_000) },
      },
    },
  ];

  for (const tc of cases) {
    const created = await providersDb.createProviderConnection({
      provider: tc.provider,
      authType: tc.authType,
      name: `${tc.provider}-early-recovery`,
      ...(tc.authType === "oauth"
        ? { accessToken: `tok-${tc.provider}`, refreshToken: `ref-${tc.provider}` }
        : { apiKey: `key-${tc.provider}` }),
      isActive: true,
      testStatus: "active",
      quotaWindowThresholds: tc.thresholds,
    });
    const id = String(created.id);
    const resetAt = futureIso(3 * DAY_MS);

    await markQuotaPreflightAccountUnavailable(
      tc.provider,
      id,
      { quotaPercent: 0.92, resetAt, reason: "quota_exhausted", windowName: tc.windowName },
      tc.model
    );
    const gateKey = blockGate(tc.provider, id);
    let invalidatorCalled = 0;
    quotaPreflight.registerQuotaCacheInvalidator(tc.provider, (connId) => {
      if (connId === id) invalidatorCalled += 1;
    });

    const lockedRow = await providersDb.getProviderConnectionById(id);
    const recovered = await providerLimits.maybeClearRecoveredQuotaState(lockedRow, {
      quotas: tc.recoveredQuotas,
    });

    assert.equal(recovered.testStatus, "active", `${tc.provider}: returned snapshot active`);
    assert.equal(recovered.rateLimitedUntil, null, `${tc.provider}: returned cooldown cleared`);
    assert.equal(recovered.lastErrorSource, null, `${tc.provider}: lastErrorSource cleared`);

    const persisted = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
    assert.equal(persisted.testStatus, "active", `${tc.provider}: DB status active`);
    assert.equal(persisted.rateLimitedUntil, undefined, `${tc.provider}: DB cooldown cleared`);
    assert.equal(persisted.lastErrorSource, undefined, `${tc.provider}: DB errorSource cleared`);
    assert.equal(gateBlockedUntil(gateKey), null, `${tc.provider}: semaphore gate unblocked`);
    assert.equal(invalidatorCalled, 1, `${tc.provider}: preflight quota cache invalidated`);
  }
  quotaPreflight.__resetQuotaCacheInvalidatorsForTests();
});

test("quota_preflight stays locked when any window is still at or below per-connection, per-provider, or global cutoff", async () => {
  // 1. Per-connection threshold
  const conn1 = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-c1",
    refreshToken: "ref-c1",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  const resetAt = futureIso(3 * DAY_MS);
  await markQuotaPreflightAccountUnavailable(
    "claude",
    String(conn1.id),
    { quotaPercent: 0.91, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-sonnet-4-6"
  );

  // Weekly at 10% (<= 10% cutoff) stays locked
  const stillAtCutoff = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(conn1.id)),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 95, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 10, resetAt },
      },
    }
  );
  assert.equal(stillAtCutoff.testStatus, "unavailable");
  assert.equal(stillAtCutoff.rateLimitedUntil, resetAt);

  // Weekly recovered to 100%, but session dropped to 4% (<= 5% cutoff) stays locked
  const siblingBelowCutoff = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(conn1.id)),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 4, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 100, resetAt },
      },
    }
  );
  assert.equal(siblingBelowCutoff.testStatus, "unavailable");
  assert.equal(siblingBelowCutoff.rateLimitedUntil, resetAt);

  // 2. Per-provider window default in persisted resilienceSettings
  await settingsDb.updateSettings({
    resilienceSettings: {
      quotaPreflight: {
        enabled: false,
        defaultThresholdPercent: 2,
        providerWindowDefaults: { glm: { weekly: 15 } },
      },
    },
  });
  const conn2 = await providersDb.createProviderConnection({
    provider: "glm",
    authType: "apikey",
    apiKey: "glm-provider-default",
    isActive: true,
    testStatus: "active",
  });
  await markQuotaPreflightAccountUnavailable(
    "glm",
    String(conn2.id),
    { quotaPercent: 0.88, resetAt, reason: "quota_exhausted", windowName: "weekly" },
    "glm-5"
  );
  const blockedByProviderDefault = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(conn2.id)),
    { quotas: { weekly: { remainingPercentage: 12, resetAt } } }
  );
  assert.equal(blockedByProviderDefault.testStatus, "unavailable");

  const clearedAboveProviderDefault = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(conn2.id)),
    { quotas: { weekly: { remainingPercentage: 20, resetAt } } }
  );
  assert.equal(clearedAboveProviderDefault.testStatus, "active");

  // 3. Global defaultThresholdPercent policy
  await settingsDb.updateSettings({
    resilienceSettings: {
      quotaPreflight: {
        enabled: true,
        defaultThresholdPercent: 12,
        providerWindowDefaults: {},
      },
    },
  });
  const conn3 = await providersDb.createProviderConnection({
    provider: "opencode",
    authType: "apikey",
    apiKey: "oc-global",
    isActive: true,
    testStatus: "active",
  });
  await markQuotaPreflightAccountUnavailable(
    "opencode",
    String(conn3.id),
    { quotaPercent: 0.9, resetAt, reason: "quota_exhausted", windowName: "session" },
    "opencode-1"
  );
  const blockedByGlobal = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(conn3.id)),
    { quotas: { session: { remainingPercentage: 11, resetAt } } }
  );
  assert.equal(blockedByGlobal.testStatus, "unavailable");

  const clearedAboveGlobal = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(conn3.id)),
    { quotas: { session: { remainingPercentage: 13, resetAt } } }
  );
  assert.equal(clearedAboveGlobal.testStatus, "active");
});

test("lowering or removing cutoff clears quota_preflight cooldown once above new threshold, but still holds 0% exhausted", async () => {
  const created = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-lower",
    refreshToken: "ref-lower",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  const id = String(created.id);
  const resetAt = futureIso(3 * DAY_MS);

  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    { quotaPercent: 0.92, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );

  // Operator lowers weekly cutoff from 10% to 5%; quota is still 8% (now > 5%).
  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 5 },
  });
  const clearedAfterLower = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(id),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 80, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 8, resetAt },
      },
    }
  );
  assert.equal(clearedAfterLower.testStatus, "active");
  assert.equal(clearedAfterLower.rateLimitedUntil, null);

  // Re-lock, then remove all cutoffs (global policy off): 1% clears, 0% stays locked.
  await providersDb.updateProviderConnection(id, { quotaWindowThresholds: null });
  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    { quotaPercent: 0.99, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );

  const zeroStillLocked = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(id),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 90, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 0, resetAt },
      },
    }
  );
  assert.equal(zeroStillLocked.testStatus, "unavailable", "0% exhausted must stay locked");

  const positiveClearsWhenCutoffRemoved = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(id),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 90, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 1, resetAt },
      },
    }
  );
  assert.equal(positiveClearsWhenCutoffRemoved.testStatus, "active");
});

test("unlimited upgrade and OpenRouter :free preflight locks recover cleanly", async () => {
  const resetAt = futureIso(2 * DAY_MS);

  // Unlimited plan upgrade
  const kiro = await providersDb.createProviderConnection({
    provider: "kiro",
    authType: "oauth",
    accessToken: "kiro-tok",
    refreshToken: "kiro-ref",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { monthly: 10 },
  });
  await markQuotaPreflightAccountUnavailable(
    "kiro",
    String(kiro.id),
    { quotaPercent: 0.95, resetAt, reason: "quota_exhausted", windowName: "monthly" },
    "claude-sonnet-4"
  );
  const kiroRecovered = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(kiro.id)),
    { quotas: { monthly: { unlimited: true, remainingPercentage: 100 } } }
  );
  assert.equal(kiroRecovered.testStatus, "active");

  // OpenRouter :free model lock
  const orConn = await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    apiKey: "or-key",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { free_daily: 10 },
  });
  await markQuotaPreflightAccountUnavailable(
    "openrouter",
    String(orConn.id),
    { quotaPercent: 0.95, resetAt, reason: "quota_exhausted", windowName: "free_daily" },
    "meta-llama/llama-3.3-70b-instruct:free"
  );
  const orStillBlocked = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(orConn.id)),
    {
      quotas: {
        credit_balance: { unlimited: true, remainingPercentage: 100 },
        free_daily: { remainingPercentage: 5, resetAt },
      },
    }
  );
  assert.equal(orStillBlocked.testStatus, "unavailable");

  const orCleared = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(orConn.id)),
    {
      quotas: {
        credit_balance: { unlimited: true, remainingPercentage: 100 },
        free_daily: { remainingPercentage: 50, resetAt },
      },
    }
  );
  assert.equal(orCleared.testStatus, "active");
});

test("guards preserved: upstream 429, extra_usage, terminal status, verificationUrl, stale/partial/unreported snapshots, elapsed-reset 0%, and CAS race", async () => {
  const resetAt = futureIso(3 * DAY_MS);

  // Upstream 429 (#11277) must NOT clear
  for (const source of ["executor", "upstream", null]) {
    const conn = await providersDb.createProviderConnection({
      provider: "claude",
      authType: "oauth",
      accessToken: `tok-${String(source)}`,
      refreshToken: `ref-${String(source)}`,
      isActive: true,
      testStatus: "unavailable",
      lastError: "rate limit exceeded",
      lastErrorType: "quota_exhausted",
      lastErrorSource: source,
      errorCode: 429,
      rateLimitedUntil: resetAt,
      quotaWindowThresholds: { "weekly (7d)": 10 },
    });
    const res = await providerLimits.maybeClearRecoveredQuotaState(
      await providersDb.getProviderConnectionById(String(conn.id)),
      {
        quotas: {
          "session (5h)": { remainingPercentage: 100, resetAt: futureIso(3600_000) },
          "weekly (7d)": { remainingPercentage: 100, resetAt },
        },
      }
    );
    assert.equal(res.testStatus, "unavailable", `source=${String(source)} must stay locked`);
  }

  // extra_usage must NOT clear
  const extra = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-extra",
    refreshToken: "ref-extra",
    isActive: true,
    testStatus: "unavailable",
    lastError: "extra usage blocked",
    lastErrorType: "quota_exhausted",
    lastErrorSource: "extra_usage",
    errorCode: 429,
    rateLimitedUntil: resetAt,
  });
  const extraRes = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(String(extra.id)),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 100, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 100, resetAt },
      },
    }
  );
  assert.equal(extraRes.testStatus, "unavailable");

  // Preflight connection under negative conditions
  const pf = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-pf-guards",
    refreshToken: "ref-pf-guards",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  const pfId = String(pf.id);
  await markQuotaPreflightAccountUnavailable(
    "claude",
    pfId,
    { quotaPercent: 0.91, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );
  const pfRow = await providersDb.getProviderConnectionById(pfId);

  // Stale & error payloads must NOT clear
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(pfRow, {
        _stale: true,
        quotas: {
          "session (5h)": { remainingPercentage: 100 },
          "weekly (7d)": { remainingPercentage: 100 },
        },
      })
    ).testStatus,
    "unavailable"
  );
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(pfRow, {
        message: "upstream 500",
        quotas: {
          "session (5h)": { remainingPercentage: 100 },
          "weekly (7d)": { remainingPercentage: 100 },
        },
      })
    ).testStatus,
    "unavailable"
  );

  // Partial snapshot missing blocking window [weekly (7d)] must NOT clear
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(pfRow, {
        quotas: { "session (5h)": { remainingPercentage: 100 } },
      })
    ).testStatus,
    "unavailable"
  );

  // Unreported blocking window (fractionReported: false) must NOT clear
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(pfRow, {
        quotas: {
          "session (5h)": { remainingPercentage: 100 },
          "weekly (7d)": { remainingPercentage: 100, fractionReported: false },
        },
      })
    ).testStatus,
    "unavailable"
  );

  // Elapsed resetAt with 0% remaining must NOT clear
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(pfRow, {
        quotas: {
          "session (5h)": { remainingPercentage: 100, resetAt: futureIso(3600_000) },
          "weekly (7d)": {
            remainingPercentage: 0,
            resetAt: new Date(Date.now() - 60_000).toISOString(),
          },
        },
      })
    ).testStatus,
    "unavailable"
  );

  // Terminal statuses must NOT clear
  for (const terminal of ["banned", "expired", "credits_exhausted", "deactivated"]) {
    assert.equal(
      (
        await providerLimits.maybeClearRecoveredQuotaState(
          { ...pfRow, testStatus: terminal },
          {
            quotas: {
              "session (5h)": { remainingPercentage: 100 },
              "weekly (7d)": { remainingPercentage: 100 },
            },
          }
        )
      ).testStatus,
      terminal
    );
  }

  // Verification URL must NOT clear
  assert.equal(
    (
      await providerLimits.maybeClearRecoveredQuotaState(
        {
          ...pfRow,
          providerSpecificData: { verificationUrl: "https://accounts.google.com/verify" },
        },
        {
          quotas: {
            "session (5h)": { remainingPercentage: 100 },
            "weekly (7d)": { remainingPercentage: 100 },
          },
        }
      )
    ).testStatus,
    "unavailable"
  );

  // CAS race: concurrent upstream 429 overwrites row before recovery clears
  const snapshotBeforeRace = await providersDb.getProviderConnectionById(pfId);
  const newErrorAt = futureIso(1000);
  await providersDb.updateProviderConnection(pfId, {
    lastErrorAt: newErrorAt,
    lastError: "real concurrent 429",
    lastErrorSource: "executor",
    rateLimitedUntil: futureIso(5 * DAY_MS),
  });
  const raceGate = blockGate("claude", pfId);
  const raceRes = await providerLimits.maybeClearRecoveredQuotaState(snapshotBeforeRace, {
    quotas: {
      "session (5h)": { remainingPercentage: 100 },
      "weekly (7d)": { remainingPercentage: 100 },
    },
  });
  assert.equal(raceRes.testStatus, "unavailable");
  const afterRace = (await providersDb.getProviderConnectionById(pfId)) as Record<string, unknown>;
  assert.equal(afterRace.lastErrorSource, "executor");
  assert.equal(afterRace.lastErrorAt, newErrorAt);
  assert.notEqual(gateBlockedUntil(raceGate), null, "CAS miss must not unblock gate");
});

test("Codex quota_preflight child cooldown respects effective cutoffs in syncCodexQuotaObservation and saveQuotaSnapshot", async () => {
  const created = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-preflight-recovery",
    accessToken: "cdx-tok",
    refreshToken: "cdx-ref",
    isActive: true,
    quotaWindowThresholds: { session: 5, weekly: 10 },
  });
  const id = String(created.id);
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

  const gateKey = blockGate("codex", id);

  // Weekly at 8% (<= 10% cutoff): syncCodexQuotaObservation must NOT thrash-clear
  const lockedRow = await providersDb.getProviderConnectionById(id);
  await codexRecovery.syncCodexQuotaObservation(
    id,
    {
      quotas: {
        session: { used: 10, total: 100, resetAt: futureIso(3600_000) },
        weekly: { used: 92, total: 100, resetAt: until },
      },
    },
    lockedRow.providerSpecificData
  );
  assert.equal(
    codexAccount.isCodexChildUnavailable(
      (await providersDb.getProviderConnectionById(id)) as never,
      "gpt-5.4"
    ),
    true,
    "codex preflight cooldown must remain active while weekly is below 10% cutoff"
  );

  // saveQuotaSnapshot with 8% remaining must also NOT thrash-clear the preflight cooldown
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
  assert.equal(
    codexAccount.isCodexChildUnavailable(
      (await providersDb.getProviderConnectionById(id)) as never,
      "gpt-5.4"
    ),
    true
  );

  // Operator lowers weekly cutoff from 10% to 5%; 8% is now above cutoff -> clears codex scope, keeps spark
  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { session: 5, weekly: 5 },
  });
  const afterLower = await providersDb.getProviderConnectionById(id);
  await codexRecovery.syncCodexQuotaObservation(
    id,
    {
      quotas: {
        session: { used: 10, total: 100, resetAt: futureIso(3600_000) },
        weekly: { used: 92, total: 100, resetAt: until },
      },
    },
    afterLower.providerSpecificData
  );
  const afterCodexClear = await providersDb.getProviderConnectionById(id);
  assert.equal(codexAccount.isCodexChildUnavailable(afterCodexClear as never, "gpt-5.4"), false);
  assert.equal(
    codexAccount.isCodexChildUnavailable(afterCodexClear as never, "gpt-5.3-codex-spark"),
    true,
    "spark scope stays locked until spark recovers"
  );
  assert.notEqual(
    gateBlockedUntil(gateKey),
    null,
    "shared gate stays closed while spark is locked"
  );

  // Spark recovers above cutoff -> clears spark and releases shared semaphore gate
  await codexRecovery.syncCodexQuotaObservation(
    id,
    {
      quotas: {
        gpt_5_3_codex_spark_session: { used: 5, total: 100, resetAt: futureIso(3600_000) },
        gpt_5_3_codex_spark_weekly: { used: 20, total: 100, resetAt: until },
      },
    },
    afterCodexClear.providerSpecificData
  );
  assert.equal(
    codexAccount.isCodexChildUnavailable(
      (await providersDb.getProviderConnectionById(id)) as never,
      "gpt-5.3-codex-spark"
    ),
    false
  );
  assert.equal(gateBlockedUntil(gateKey), null, "semaphore gate released once all scopes cleared");
});

test("Antigravity quota_preflight family lock tracks source, respects effective cutoffs, and clears persisted + in-memory + gate", async () => {
  const created = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    accessToken: "ag-tok-pf",
    refreshToken: "ag-ref-pf",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { claude_gpt_weekly: 15 },
  });
  const id = String(created.id);
  const until = futureIso(3 * DAY_MS);

  // Install preflight family lock for claude + upstream family lock for gemini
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
  // A subsequent preflight lock must NOT downgrade the active upstream gemini lock
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "gemini-3-flash",
    unavailableUntil: futureIso(5 * DAY_MS),
  });

  const before = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
  const beforePsd = before.providerSpecificData as Record<string, Record<string, string>>;
  assert.equal(beforePsd.antigravityFamilyRateLimitSource?.claude, "quota_preflight");
  assert.equal(
    beforePsd.antigravityFamilyRateLimitSource?.gemini,
    undefined,
    "preflight must not downgrade an active upstream family lock"
  );

  // claude_gpt_weekly at 10% (<= 15% cutoff) stays locked
  const stillLocked = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    before as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 80 },
        claude_gpt_weekly: { remainingPercentage: 10 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  assert.equal(
    (stillLocked.providerSpecificData as Record<string, Record<string, string>>)
      .antigravityFamilyRateLimitedUntil?.claude,
    until
  );
  assert.equal(fallback.isModelLocked("antigravity", id, "claude-sonnet-4"), true);

  // Operator lowers cutoff to 5%: 10% > 5% clears claude (persisted + source + in-memory), keeps gemini
  await providersDb.updateProviderConnection(id, {
    quotaWindowThresholds: { claude_gpt_weekly: 5 },
  });
  const loweredRow = await providersDb.getProviderConnectionById(id);
  const afterClaudeClear = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    loweredRow as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 80 },
        claude_gpt_weekly: { remainingPercentage: 10 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  const midPsd = afterClaudeClear.providerSpecificData as Record<string, Record<string, string>>;
  assert.equal(midPsd.antigravityFamilyRateLimitedUntil?.claude, undefined);
  assert.equal(midPsd.antigravityFamilyRateLimitSource, undefined);
  assert.equal(midPsd.antigravityFamilyRateLimitedUntil?.gemini, until);
  assert.equal(fallback.isModelLocked("antigravity", id, "claude-sonnet-4"), false);
  assert.equal(fallback.isModelLocked("agy", id, "claude-sonnet-4"), false);

  // Removing cutoffs altogether: a preflight lock clears at 1% (> 0%), while an upstream lock stays held (<= 2%)
  await providersDb.updateProviderConnection(id, { quotaWindowThresholds: null });
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: id,
    model: "claude-sonnet-4",
    unavailableUntil: until,
  });
  const gateKey = blockGate("antigravity", id);
  const rowNoCutoff = await providersDb.getProviderConnectionById(id);
  const afterNoCutoff = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    rowNoCutoff as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 1 },
        "gemini-3-flash": { remainingPercentage: 1 },
      },
    }
  );
  const noCutoffPsd = afterNoCutoff.providerSpecificData as Record<string, Record<string, string>>;
  assert.equal(noCutoffPsd.antigravityFamilyRateLimitedUntil?.claude, undefined);
  assert.equal(
    noCutoffPsd.antigravityFamilyRateLimitedUntil?.gemini,
    until,
    "upstream family lock retains >2% floor even when preflight cutoffs are disabled"
  );
  assert.notEqual(
    gateBlockedUntil(gateKey),
    null,
    "gate stays closed while gemini is still locked"
  );

  // Once gemini also recovers, all family locks are gone and the semaphore gate unblocks
  const afterAllRecovered = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    afterNoCutoff as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
    {
      quotas: { "gemini-3-flash": { remainingPercentage: 50 } },
    }
  );
  assert.equal(
    (afterAllRecovered.providerSpecificData as Record<string, unknown>)
      .antigravityFamilyRateLimitedUntil,
    undefined
  );
  assert.equal(gateBlockedUntil(gateKey), null);
});

test("legacy quota_preflight lock without [windowName] requires configured windows and recovers when all are above cutoff", async () => {
  const resetAt = futureIso(3 * DAY_MS);
  const created = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-legacy-pf",
    refreshToken: "ref-legacy-pf",
    isActive: true,
    testStatus: "unavailable",
    lastError: "Quota preflight blocked for claude-opus-4-6: 91%",
    lastErrorType: "quota_exhausted",
    lastErrorSource: "quota_preflight",
    errorCode: 429,
    rateLimitedUntil: resetAt,
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  const id = String(created.id);
  const row = await providersDb.getProviderConnectionById(id);

  // Partial snapshot missing configured weekly (7d) window must NOT clear
  const partialRes = await providerLimits.maybeClearRecoveredQuotaState(row, {
    quotas: { "session (5h)": { remainingPercentage: 95, resetAt: futureIso(3600_000) } },
  });
  assert.equal(partialRes.testStatus, "unavailable");

  // Full snapshot with both configured windows above cutoff clears the legacy lock
  const fullRes = await providerLimits.maybeClearRecoveredQuotaState(row, {
    quotas: {
      "session (5h)": { remainingPercentage: 95, resetAt: futureIso(3600_000) },
      "weekly (7d)": { remainingPercentage: 100, resetAt },
    },
  });
  assert.equal(fullRes.testStatus, "active");
  assert.equal(fullRes.rateLimitedUntil, null);
});

test("Claude quota_preflight with windowName and observed reset also clears recovered quota model locks while preserving unrelated ones", async () => {
  const now = Date.now();
  const weeklyReset = futureIso(3 * DAY_MS);
  const sessionReset = futureIso(4 * 3600_000);
  const created = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-claude-pf-reset",
    refreshToken: "ref-claude-pf-reset",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  const id = String(created.id);

  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    {
      quotaPercent: 0.91,
      resetAt: weeklyReset,
      reason: "quota_exhausted",
      windowName: "weekly (7d)",
    },
    "claude-sonnet-4-6"
  );
  // Backdate lastErrorAt slightly so the observed reset event is strictly newer
  await providersDb.updateProviderConnection(id, {
    lastErrorAt: new Date(now - 60_000).toISOString(),
  });

  const events = await import("../../src/lib/db/quotaResetEvents.ts");
  events.recordProviderQuotaResetEventIfChanged({
    provider: "claude",
    connectionId: id,
    windowKey: "weekly (7d)",
    currentResetAt: weeklyReset,
    currentRemainingPercentage: 100,
    previousObservation: { resetAt: weeklyReset, remainingPercentage: 8 },
    observedAt: new Date(now - 10_000).toISOString(),
  });

  fallback.lockModel("claude", id, "claude-sonnet-4-6", RateLimitReason.QUOTA_EXHAUSTED, 120_000);
  fallback.lockModel("claude", id, "claude-haiku-4-5", RateLimitReason.SERVER_ERROR, 120_000);

  const row = await providersDb.getProviderConnectionById(id);
  const result = await providerLimits.maybeClearRecoveredQuotaState(row, {
    quotas: {
      "session (5h)": { remainingPercentage: 98, resetAt: sessionReset },
      "weekly (7d)": { remainingPercentage: 100, resetAt: weeklyReset },
    },
    modelQuotas: {
      "weekly sonnet (7d)": {
        remainingPercentage: 90,
        resetAt: weeklyReset,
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

  assert.equal(result.testStatus, "active");
  assert.equal(result.rateLimitedUntil, null);
  assert.equal(fallback.isModelLocked("claude", id, "claude-sonnet-4-6"), false);
  assert.equal(fallback.isModelLocked("claude", id, "claude-haiku-4-5"), true);
});

test("review hardening: partial sibling omission, unreadable policy, Antigravity unreported window, and Antigravity source-upgrade CAS", async () => {
  const resetAt = futureIso(3 * DAY_MS);

  // 1. Partial snapshot with ONLY the recorded blocking window (weekly=100) while sibling
  //    configured cutoff window (session (5h)) is omitted must NOT clear.
  const conn = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "tok-partial-sibling",
    refreshToken: "ref-partial-sibling",
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: { "session (5h)": 5, "weekly (7d)": 10 },
  });
  const id = String(conn.id);
  await markQuotaPreflightAccountUnavailable(
    "claude",
    id,
    { quotaPercent: 0.92, resetAt, reason: "quota_exhausted", windowName: "weekly (7d)" },
    "claude-opus-4-6"
  );
  const partialOnlyBlocking = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(id),
    { quotas: { "weekly (7d)": { remainingPercentage: 100, resetAt } } }
  );
  assert.equal(
    partialOnlyBlocking.testStatus,
    "unavailable",
    "partial poll omitting configured sibling window must not lift preflight cooldown"
  );

  // 2. Unreadable / corrupted persisted resilienceSettings fails closed instead of falling back to factory 2%.
  const db = core.getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'resilienceSettings', ?)"
  ).run("{not-valid-json");
  const unreadablePolicyRes = await providerLimits.maybeClearRecoveredQuotaState(
    await providersDb.getProviderConnectionById(id),
    {
      quotas: {
        "session (5h)": { remainingPercentage: 100, resetAt: futureIso(3600_000) },
        "weekly (7d)": { remainingPercentage: 100, resetAt },
      },
    }
  );
  assert.equal(
    unreadablePolicyRes.testStatus,
    "unavailable",
    "corrupted saved policy must fail closed"
  );
  db.prepare(
    "DELETE FROM key_value WHERE namespace = 'settings' AND key = 'resilienceSettings'"
  ).run();

  // 3. Antigravity preflight family lock with unreported sibling window in the same family must NOT clear.
  const agy = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    accessToken: "ag-tok-hardening",
    refreshToken: "ag-ref-hardening",
    isActive: true,
    testStatus: "active",
  });
  const agyId = String(agy.id);
  await agyCooldown.persistAntigravityPreflightFamilyLock({
    provider: "antigravity",
    connectionId: agyId,
    model: "claude-sonnet-4",
    unavailableUntil: resetAt,
  });
  const agyBefore = await providersDb.getProviderConnectionById(agyId);
  const agyWithUnreported = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    agyBefore as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
    {
      quotas: {
        "claude-sonnet-4": { remainingPercentage: 90 },
        claude_gpt_weekly: { remainingPercentage: 0, fractionReported: false },
      },
    }
  );
  assert.equal(
    (agyWithUnreported.providerSpecificData as Record<string, Record<string, string>>)
      .antigravityFamilyRateLimitedUntil?.claude,
    resetAt,
    "unreported window in the same family must hold preflight family lock"
  );

  // 4. Antigravity CAS must abort when a concurrent upstream 429 replaces the preflight source
  //    while retaining the same deadline.
  const { captureObservedAntigravityLocks } =
    await import("../../src/lib/usage/providerLimits/antigravityFamilyLockRecovery.ts");
  const observed = captureObservedAntigravityLocks(
    agyBefore as Parameters<typeof captureObservedAntigravityLocks>[0]
  );
  // Concurrent upstream 429 with shorter deadline keeps `resetAt` but drops `quota_preflight` source
  await agyCooldown.persistAntigravityFamilyCooldown({
    connectionId: agyId,
    model: "claude-sonnet-4",
    rateLimitedUntil: futureIso(60_000),
  });
  const casProtected = await providerLimits.clearRecoveredAntigravityFamilyLocks(
    agyBefore as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
    { quotas: { "claude-sonnet-4": { remainingPercentage: 1 } } },
    observed
  );
  assert.equal(
    (
      (await providersDb.getProviderConnectionById(agyId)) as {
        providerSpecificData?: Record<string, Record<string, string>>;
      }
    ).providerSpecificData?.antigravityFamilyRateLimitedUntil?.claude,
    resetAt,
    "upgraded upstream family lock must survive stale preflight recovery CAS"
  );
  assert.equal(
    (casProtected.providerSpecificData as Record<string, Record<string, string>>)
      .antigravityFamilyRateLimitedUntil?.claude,
    resetAt
  );
});
