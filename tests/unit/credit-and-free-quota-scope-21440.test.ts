/**
 * Scope of the #21250 credit and free-quota handling (#21440 review):
 *   1. A reset date in a credit-exhausted body sets the cooldown only for Anthropic accounts.
 *      Every other provider keeps the fixed credit cooldown (COOLDOWN_MS.paymentRequired).
 *   2. An explicit "UTC" after the reset date is read as UTC by every caller of the ISO
 *      reset reader, including the ones whose provider has a naive +08:00 reset zone.
 *   3. A 403 "free quota has been exhausted" locks only the model, never the connection, on
 *      siliconflow, siliconflow-cn and alibaba: nothing in it shows the quota is the account's.
 *   4. The Alibaba free-tier drain records the drained model and honours suppressFallback,
 *      like the generic model lockout it now runs ahead of.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-21440-scope-"));
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "21440-scope-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getProviderCredentials, markAccountUnavailable } =
  await import("../../src/sse/services/auth.ts");
const {
  checkFallbackError,
  isModelLocked,
  parseDetailedRetryFromErrorText,
  MAX_PROVIDER_COOLDOWN_MS,
} = await import("../../open-sse/services/accountFallback.ts");
const { COOLDOWN_MS } = await import("../../open-sse/config/errorConfig.ts");
const { buildWeeklyQuotaFallback } = await import("../../open-sse/services/quotaTextCooldowns.ts");
const { codeBuddyFrequencyLimitCooldownMs } =
  await import("../../open-sse/services/accountFallback/codebuddyFrequencyLimit.ts");
const { classifyProviderError } = await import("../../open-sse/services/errorClassifier.ts");
const { resolveTerminalConnectionStatus } =
  await import("../../src/sse/services/authTerminalStatus.ts");

const FREE_QUOTA_403 =
  '[403]: The free quota has been exhausted. To continue accessing the model on a paid basis, please complete your payment information （or disable the "use free tier only" mode in the management console if already completed）.';

function futureStamp(daysAhead = 3) {
  const target = new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000);
  target.setUTCSeconds(0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    targetMs: target.getTime(),
    text: `${target.getUTCFullYear()}-${pad(target.getUTCMonth() + 1)}-${pad(target.getUTCDate())} ${pad(target.getUTCHours())}:${pad(target.getUTCMinutes())} UTC`,
  };
}

test.after(() => {
  core.resetDbInstance?.();
});

test("#21440 a reset date in a credit-exhausted body is ignored outside Anthropic", () => {
  const { text } = futureStamp();
  const cases = [
    {
      provider: "deepseek",
      status: 402,
      body: `Insufficient Balance. Please try again at ${text}.`,
    },
    {
      provider: "siliconflow",
      status: 403,
      body: `${FREE_QUOTA_403} Please try again at ${text}.`,
    },
    {
      provider: "openai-compatible-node1",
      status: 403,
      body: `${FREE_QUOTA_403} Please try again at ${text}.`,
    },
  ];
  for (const { provider, status, body } of cases) {
    const result = checkFallbackError(status, body, 0, "some-model", provider);
    assert.equal(
      result.cooldownMs,
      COOLDOWN_MS.paymentRequired,
      `${provider} keeps the fixed cooldown`
    );
    assert.equal(result.retryHintSource, undefined, `${provider} carries no reset hint`);
    assert.equal(result.quotaResetHintMs, undefined, `${provider} carries no reset hint`);
    assert.equal(result.usedUpstreamRetryHint, undefined, `${provider} carries no reset hint`);
  }

  const anthropic = futureStamp();
  const result = checkFallbackError(
    400,
    `[400]: You have reached your specified API usage limits. You will regain access on ${anthropic.text.replace(" ", " at ")}.`,
    0,
    "claude-opus-4-6",
    "anthropic"
  );
  assert.equal(result.retryHintSource, "body_iso_reset", "Anthropic still reads the reset date");
  assert.ok(
    Math.abs(result.cooldownMs - (anthropic.targetMs - Date.now())) < 5_000,
    "Anthropic cools down until the reset date"
  );
});

test("#21440 an explicit UTC reset is read as UTC by the other ISO reset callers", (t) => {
  const nowMs = Date.UTC(2030, 0, 9, 0, 0, 0);
  const utcResetMs = Date.UTC(2030, 0, 10, 10, 0, 0);
  const shanghaiResetMs = Date.UTC(2030, 0, 10, 2, 0, 0);

  // parseDetailedRetryFromErrorText (the generic retry-hint reader): glm stamps are +08:00.
  assert.deepEqual(
    parseDetailedRetryFromErrorText(
      "Your limit will reset at 2030-01-10 10:00:00 UTC",
      "glm",
      nowMs
    ),
    { retryAfterMs: utcResetMs - nowMs, provenance: "body_iso_reset" }
  );
  assert.deepEqual(
    parseDetailedRetryFromErrorText("Your limit will reset at 2030-01-10 10:00:00", "glm", nowMs),
    { retryAfterMs: shanghaiResetMs - nowMs, provenance: "body_iso_reset" },
    "a stamp without a zone keeps the provider's naive +08:00 zone"
  );

  // buildWeeklyQuotaFallback (quotaTextCooldowns.ts) through parseDayGranularityResetMs.
  const weeklyUtc = buildWeeklyQuotaFallback(
    "You have reached your weekly usage limit. Resets at 2030-01-10 10:00 UTC",
    nowMs,
    "glm"
  );
  assert.equal(weeklyUtc?.quotaResetHintMs, utcResetMs - nowMs);
  assert.equal(weeklyUtc?.retryHintSource, "body_iso_reset");
  const weeklyNaive = buildWeeklyQuotaFallback(
    "You have reached your weekly usage limit. Resets at 2030-01-10 10:00",
    nowMs,
    "glm"
  );
  assert.equal(weeklyNaive?.quotaResetHintMs, shanghaiResetMs - nowMs);

  // codeBuddyFrequencyLimitCooldownMs (code 6004): codebuddy-cn stamps are +08:00.
  t.mock.timers.enable({ apis: ["Date"], now: nowMs });
  try {
    assert.equal(
      codeBuddyFrequencyLimitCooldownMs(
        "codebuddy-cn",
        403,
        "访问频率过高，请于 2030-01-10 10:00:00 UTC 后重试",
        "6004",
        MAX_PROVIDER_COOLDOWN_MS
      ),
      utcResetMs - nowMs
    );
    assert.equal(
      codeBuddyFrequencyLimitCooldownMs(
        "codebuddy-cn",
        403,
        "访问频率过高，请于 2030-01-10 10:00:00 后重试",
        "6004",
        MAX_PROVIDER_COOLDOWN_MS
      ),
      shanghaiResetMs - nowMs
    );
  } finally {
    t.mock.timers.reset();
  }
});

test("#21440 a free-quota 403 never parks the connection, even without a model", () => {
  for (const provider of ["siliconflow", "siliconflow-cn", "alibaba"]) {
    const result = checkFallbackError(403, FREE_QUOTA_403, 0, null, provider);
    assert.notEqual(result.creditsExhausted, true, `${provider}: no connection-wide credit flag`);
    assert.equal(
      resolveTerminalConnectionStatus(
        403,
        result,
        classifyProviderError(403, FREE_QUOTA_403, provider),
        provider,
        false,
        FREE_QUOTA_403
      ),
      null,
      `${provider}: a free-quota 403 is not credits_exhausted`
    );
  }
});

test("#21440 a free-quota 403 locks only the model on siliconflow, siliconflow-cn and alibaba", async () => {
  const cases = [
    { provider: "siliconflow", model: "Qwen/Qwen3-8B", sibling: "Qwen/Qwen3-14B" },
    { provider: "siliconflow-cn", model: "Qwen/Qwen3-8B", sibling: "Qwen/Qwen3-14B" },
    { provider: "alibaba", model: "qwen-plus", sibling: "qwen-max" },
  ];
  try {
    for (const { provider, model, sibling } of cases) {
      const conn = await providersDb.createProviderConnection({
        provider,
        authType: "apikey",
        name: `${provider} free quota`,
        apiKey: `sk-${provider}-free-quota-test`,
        isActive: true,
      });
      const connId = (conn as { id: string }).id;

      const markResult = await markAccountUnavailable(connId, 403, FREE_QUOTA_403, provider, model);
      assert.equal(markResult.shouldFallback, true, `${provider}: falls back`);

      const after = await providersDb.getProviderConnectionById(connId);
      assert.notEqual(after?.testStatus, "credits_exhausted", `${provider}: connection not parked`);
      assert.ok(!after?.rateLimitedUntil, `${provider}: connection not cooled down`);
      assert.equal(
        isModelLocked(provider, connId, model),
        true,
        `${provider}: the model is locked`
      );
      assert.equal(
        isModelLocked(provider, connId, sibling),
        false,
        `${provider}: sibling stays free`
      );

      const siblingCreds = await getProviderCredentials(provider, null, null, sibling);
      assert.equal(
        siblingCreds && "connectionId" in siblingCreds ? siblingCreds.connectionId : null,
        connId,
        `${provider}: the connection still serves a sibling model`
      );
    }
  } finally {
    core.resetDbInstance();
  }
});

test("#21440 the Alibaba free-tier drain honours suppressFallback and still records the drained model", async () => {
  const model = "qwen3-coder-plus";
  const drain403 =
    "Your free quota has been exhausted for this model. Upgrade to a paid plan to continue.";
  try {
    for (const suppressFallback of [true, false]) {
      const conn = await providersDb.createProviderConnection({
        provider: "alibaba",
        authType: "apikey",
        name: `alibaba free drain suppress=${suppressFallback}`,
        apiKey: `sk-alibaba-free-drain-${suppressFallback}`,
        isActive: true,
        providerSpecificData: { alibabaBillingMode: "free" },
      });
      const connId = (conn as { id: string }).id;

      const markResult = await markAccountUnavailable(
        connId,
        403,
        drain403,
        "alibaba",
        model,
        null,
        {
          suppressFallback,
        }
      );
      assert.equal(
        markResult.shouldFallback,
        !suppressFallback,
        `suppressFallback=${suppressFallback}: ${JSON.stringify(markResult)}`
      );

      const after = await providersDb.getProviderConnectionById(connId);
      const drained = ((after?.providerSpecificData as Record<string, unknown>) ?? {})
        .alibabaFreeDrainedModels;
      assert.ok(
        Array.isArray(drained) && drained.includes(model),
        `suppressFallback=${suppressFallback}: the drained model is recorded`
      );
      assert.equal(after?.lastErrorType, "free_quota_exhausted");
    }
  } finally {
    core.resetDbInstance();
  }
});
