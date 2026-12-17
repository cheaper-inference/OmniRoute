import assert from "node:assert/strict";
import test from "node:test";
import { antigravityRemainingPercentage } from "../../open-sse/services/antigravityQuotaFamily.ts";
import { classifyQuotaObservation } from "../../src/app/(dashboard)/dashboard/providers/[id]/hooks/providerQuotaRefresh.ts";
import {
  acceptQuotaObservation,
  beginAppServerResetObservation,
  currentProfileQuotas,
  preserveQuotaEntries,
  pruneAppServerCacheFloors,
  quotaCardReading,
  selectQuotaReadings,
  type AppServerCacheFloors,
} from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaObservations.ts";
import { hasMeasuredQuotaReading } from "../../src/lib/usage/measuredQuotaReading.ts";

const first = "2026-12-14T00:01:00.000Z";
const manual = "2026-12-14T00:02:00.000Z";
const newer = "2026-12-14T00:03:00.000Z";
const reading = (remainingPercentage: number, fetchedAt: string) => ({
  fetchedAt,
  quotas: { weekly: { remainingPercentage } },
});

for (const provider of ["antigravity", "agy", "agy-acp", "google-ai-ultra-hermes"]) {
  test(`${provider} requires a measurement or an attested empty quota map`, () => {
    for (const usage of [
      {},
      { speed: { tokensPerSecond: 10 } },
      { quotas: {}, modelQuotas: {}, plan: "Pro" },
      { quotas: { weekly: { remainingPercentage: 0, fractionReported: false } } },
      { quotas: { weekly: { remainingPercentage: 90, resetAt: new Date(1000).toISOString() } } },
      { modelQuotas: { model: { remainingFraction: 0, resetAt: 1_700_000_000_000 } } },
      { quotas: { monthly: { remainingPercentage: 100, quotaSource: "localUsageHistory" } } },
      { quotas: { credits: { remaining: null } } },
      { quotas: { credits: { remaining: -1 } } },
      { quotas: { credits: { remaining: 0, quotaSource: "localUsageHistory" } } },
      { quotas: { credits: { remaining: 0.75, fromCache: true } } },
      { quotas: { models: { remainingPercentage: 100 } } },
      { modelQuotas: { model: {} }, error: "unavailable" },
      { quotas: {}, quotasComplete: true, error: "unavailable" },
      { quotas: {}, quotasComplete: true, message: "unavailable" },
    ]) {
      assert.equal(classifyQuotaObservation(usage, provider).status, "error");
    }
    for (const usage of [
      { quotas: { monthly: { remainingPercentage: 0 } } },
      { quotas: { claude_gpt_weekly: { remainingFraction: 1, unlimited: true, resetAt: null } } },
      { modelQuotas: { model: { used: 0, total: 100 } } },
      { quotas: { credits: { used: 0, total: 0, remaining: 0 } } },
      {
        quotas: { credits: { remaining: 5, fromCache: true } },
        modelQuotas: { model: { remainingFraction: 0 } },
      },
      { quotas: {}, quotasComplete: true },
    ]) {
      assert.equal(classifyQuotaObservation(usage, provider).status, "fresh");
    }
    const stale = { ...reading(90, first), _stale: true };
    assert.equal(hasMeasuredQuotaReading(stale), false);
    assert.deepEqual(classifyQuotaObservation(stale, provider), { status: "stale" });
  });

  test(`${provider} ignores an older poll without suppressing a reset`, () => {
    const floors: AppServerCacheFloors = new Map();
    const accept = (usage?: ReturnType<typeof reading>) =>
      acceptQuotaObservation(floors, "account", provider, usage);
    assert.equal(accept(reading(0, manual)), true);
    assert.equal(accept(reading(5, first)), false);
    assert.equal(accept(reading(100, newer)), true);
    assert.equal(accept(reading(0, manual)), false);
    assert.equal(accept(undefined), true);
    assert.equal(floors.has("account"), false);
  });
}

test("measured windows distinguish fractions, percentages, counts and missing evidence", () => {
  assert.equal(antigravityRemainingPercentage({ remainingFraction: 0.9 }), 90);
  assert.equal(antigravityRemainingPercentage({ remainingPercentage: 0.9 }), 0.9);
  assert.equal(antigravityRemainingPercentage({ used: 1, total: 10 }), 90);
  for (const invalid of [
    { remainingFraction: 90, used: 1, total: 10 },
    { remainingPercentage: 101, remainingFraction: 1 },
    { remainingPercentage: " " },
    { remainingFraction: -1 },
    { used: 11, total: 10 },
    { used: null, total: 10 },
    { used: 0, total: 0 },
    { unlimited: true, used: 0, total: 10 },
  ]) {
    assert.equal(antigravityRemainingPercentage(invalid), null);
  }
});

test("a measured zero expires at reset or its retention deadline, whichever comes first", () => {
  const now = 1_800_000_000_000;
  const window = { remainingPercentage: 0, retainedUntil: now + 1000 };
  for (const resetAt of [new Date(now).toISOString(), now, now / 1000, String(now / 1000)]) {
    assert.equal(antigravityRemainingPercentage({ ...window, resetAt }, now - 1), 0);
    assert.equal(antigravityRemainingPercentage({ ...window, resetAt }, now), null);
  }
  assert.equal(antigravityRemainingPercentage({ ...window, resetAt: null }, now), 0);
  assert.equal(antigravityRemainingPercentage({ ...window, resetAt: 0 }, now), 0);
  assert.equal(antigravityRemainingPercentage(window, now + 1000), null);
});

test("other providers retain their own rules for empty readings and incomplete windows", () => {
  assert.equal(classifyQuotaObservation({}, "claude").status, "fresh");
  assert.equal(
    classifyQuotaObservation({ quotas: {}, message: "offline" }, "claude").status,
    "error"
  );
  assert.equal(classifyQuotaObservation({}, "codex").status, "error");
  assert.deepEqual(
    classifyQuotaObservation({ quotas: { weekly: { used: 0, total: 1 } } }, "codex"),
    {
      status: "partial",
      missingWindows: ["session"],
    }
  );
});

test("a pending Codex redemption still rejects old projections after a transport change", () => {
  const floors: AppServerCacheFloors = new Map();
  const reset = beginAppServerResetObservation(floors, "codex");
  assert.equal(reset(manual, true), true);
  const projection = { fetchedAt: newer, source: "upstream-response", oauthUsageFetchedAt: first };
  assert.equal(acceptQuotaObservation(floors, "codex", "codex", projection), false);
  assert.equal(
    acceptQuotaObservation(floors, "codex", "codex", { ...projection, oauthUsageFetchedAt: newer }),
    true
  );
  pruneAppServerCacheFloors(floors, new Set());
  assert.equal(floors.size, 0);
});

const connections = [
  { id: "acp", provider: "agy-acp" },
  { id: "hermes", provider: "google-ai-ultra-hermes" },
];

test("a delayed batch cannot overwrite a manual balance or its error state", () => {
  const floors: AppServerCacheFloors = new Map();
  const previous = { acp: reading(10, first), hermes: reading(20, first) };
  selectQuotaReadings(floors, connections, previous);
  const atDispatch = new Map(floors);
  const fresh = reading(40, manual);
  acceptQuotaObservation(floors, "acp", "agy-acp", fresh);
  const batch = selectQuotaReadings(floors, connections, previous, atDispatch, {
    acp: "Old error",
    hermes: "Offline",
  });
  assert.deepEqual(batch.retained, ["acp"]);
  assert.deepEqual(preserveQuotaEntries(previous, { acp: fresh }, batch.retained), {
    acp: fresh,
    hermes: previous.hermes,
  });
  const errors = batch.updateErrors({ acp: null });
  assert.deepEqual(errors, { acp: null, hermes: "Offline" });
  const next = (hermes: ReturnType<typeof reading> & { _stale?: boolean }) =>
    selectQuotaReadings(floors, connections, { acp: fresh, hermes }, new Map(floors)).updateErrors(
      errors
    );
  assert.equal(next(previous.hermes), errors);
  assert.equal(next({ ...reading(80, manual), _stale: true }), errors);
  assert.deepEqual(next(reading(0, newer)), { acp: null });
});

test("an incomplete or equal-time cache read cannot erase a manual stale warning", () => {
  const floors: AppServerCacheFloors = new Map();
  const stale = {
    ...reading(20, first),
    _stale: true,
    _staleSince: first,
    _staleReason: "Offline",
  };
  const card = quotaCardReading(stale, [stale.quotas.weekly]);
  assert.deepEqual(card.stale, { since: first, reason: "Offline" });
  acceptQuotaObservation(floors, "acp", "agy-acp", stale);
  const poll = (acp: Parameters<typeof acceptQuotaObservation>[3]) =>
    acceptQuotaObservation(floors, "acp", "agy-acp", acp, new Map(floors));
  assert.equal(poll(reading(20, first)), false);
  assert.equal(poll({ fetchedAt: newer, quotas: {} }), false);
  assert.equal(
    poll({ fetchedAt: first, plan: null, quotas: {}, message: "Sign-in required" }),
    true
  );
  assert.equal(poll(reading(100, newer)), true);
});

test("reconnecting ACP drops only the prior profile's reading and clock", () => {
  const profile = { id: "acp", provider: "agy-acp", providerSpecificData: { importedAt: manual } };
  const acp = quotaCardReading(reading(10, first), []);
  const hermes = quotaCardReading(reading(20, first), []);
  const readings = { acp, hermes };
  const times = { acp: first, hermes: first };
  assert.deepEqual(currentProfileQuotas([profile], readings, times), {
    quotaData: { hermes },
    lastRefreshedAt: { hermes: first },
  });
  assert.equal(readings.acp, acp);
  assert.equal(times.acp, first);
  const current = quotaCardReading(reading(75, manual), []);
  assert.equal(
    currentProfileQuotas([profile], { acp: current }, { acp: manual }).quotaData.acp,
    current
  );
});
