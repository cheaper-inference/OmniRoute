import test, { after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const previousDataDir = process.env.DATA_DIR;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-quota-threshold-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const cache = await import("../../src/domain/quotaCache.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");
const { evaluateQuotaLimitPolicy } = await import("../../src/sse/services/auth.ts");
const { toProviderConnection } = await import("../../src/lib/db/providers/lazyConnectionView.ts");

beforeEach(() => cache.__clearForTests());
after(() => {
  cache.__clearForTests();
  core.resetDbInstance();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function seed(provider: string, remaining: number, fractionReported = true) {
  const resetAt = new Date(Date.now() + 86_400_000).toISOString();
  cache.setQuotaCache("threshold-account", provider, {
    "gemini-3.8-flash-high": { remainingPercentage: remaining, resetAt, fractionReported },
    gemini_weekly: { remainingPercentage: remaining, resetAt, fractionReported },
    "claude-opus-4-6-thinking": { remainingPercentage: 0, resetAt },
    claude_gpt_weekly: { remainingPercentage: 0, resetAt },
  });
}

for (const provider of ["agy", "antigravity"]) {
  for (const remaining of [0.01, 0.94, 1, 1.01]) {
    test(`${provider}: positive ${remaining}% is not automatic exhaustion`, () => {
      seed(provider, remaining);
      assert.equal(
        cache.isQuotaExhaustedForRequest("threshold-account", provider, "gemini-3.8-flash-high"),
        false
      );
      assert.equal(
        cache.isQuotaExhaustedForRequest("threshold-account", provider, "claude-opus-4-6-thinking"),
        true
      );
    });
  }

  test(`${provider}: reported zero remains exhausted`, () => {
    seed(provider, 0);
    assert.equal(
      cache.isQuotaExhaustedForRequest("threshold-account", provider, "gemini-3.8-flash-high"),
      true
    );
  });

  test(`${provider}: unreported zero remains unknown`, () => {
    seed(provider, 0, false);
    assert.equal(
      cache.isQuotaExhaustedForRequest("threshold-account", provider, "gemini-3.8-flash-high"),
      false
    );
  });

  test(`${provider}: explicit 99% usage policy still blocks low remaining quota`, () => {
    seed(provider, 0.94);
    const decision = evaluateQuotaLimitPolicy(
      provider,
      toProviderConnection({
        id: "threshold-account",
        provider,
        isActive: true,
        providerSpecificData: {
          limitPolicy: { enabled: true, thresholdPercent: 99, windows: ["gemini_weekly"] },
        },
      }),
      "gemini-3.8-flash-high"
    );
    assert.equal(decision.blocked, true);
    assert.equal(decision.reasons.length, 1);
  });
}

const advisoryFlag = "ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY";
const flashModel = "gemini-3.8-flash-high";

for (const [index, { name, enabled, remaining, exhausted }] of [
  {
    name: "advisory mode keeps an account with exact-model quota despite an exhausted weekly aggregate",
    enabled: true,
    remaining: { gemini_weekly: 0, [flashModel]: 50 },
    exhausted: false,
  },
  {
    name: "disabled advisory mode still blocks on an exhausted weekly aggregate",
    enabled: false,
    remaining: { gemini_weekly: 0, [flashModel]: 50 },
    exhausted: true,
  },
  {
    name: "advisory mode still blocks when the exact model is exhausted",
    enabled: true,
    remaining: { gemini_weekly: 50, [flashModel]: 0 },
    exhausted: true,
  },
  {
    name: "advisory mode keeps an account reporting only exhausted family aggregates",
    enabled: true,
    remaining: { gemini_session: 0, gemini_weekly: 0 },
    exhausted: false,
  },
  {
    name: "advisory mode keeps an account when only a sibling model is exhausted",
    enabled: true,
    remaining: { "gemini-3.8-pro-high": 0 },
    exhausted: false,
  },
  {
    name: "advisory mode treats the technical tiered window as quota for the requested Flash model",
    enabled: true,
    remaining: { gemini_weekly: 50, "gemini-3.8-flash-tiered": 0 },
    exhausted: true,
  },
].entries()) {
  test(name, (t) => {
    const previous = process.env[advisoryFlag];
    process.env[advisoryFlag] = String(enabled);
    t.after(() => {
      if (previous === undefined) delete process.env[advisoryFlag];
      else process.env[advisoryFlag] = previous;
    });

    const accountId = `advisory-account-${index}`;
    const resetAt = new Date(Date.now() + 86_400_000).toISOString();
    cache.setQuotaCache(
      accountId,
      "agy",
      Object.fromEntries(
        Object.entries(remaining).map(([window, remainingPercentage]) => [
          window,
          { remainingPercentage, resetAt, fractionReported: true },
        ])
      )
    );
    assert.equal(cache.isQuotaExhaustedForRequest(accountId, "agy", flashModel), exhausted);
  });
}

test("Antigravity family aggregate advisory flag defaults to disabled", () => {
  const definition = FEATURE_FLAG_DEFINITIONS.find((flag) => flag.key === advisoryFlag);
  assert.equal(definition?.defaultValue, "false");
});
