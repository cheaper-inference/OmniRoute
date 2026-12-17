import test from "node:test";
import assert from "node:assert/strict";
import {
  mergeProviderLimitsCacheEntry,
  toProviderLimitsCacheEntry,
} from "../../src/lib/usage/providerLimitsCache.ts";
import { antigravityRemainingPercentage } from "../../open-sse/services/antigravityQuotaFamily.ts";
import { classifyQuotaObservation } from "../../src/app/(dashboard)/dashboard/providers/[id]/hooks/providerQuotaRefresh.ts";

test("an older dashboard poll cannot undo a manual quota refresh or suppress a newer reset", async () => {
  const { acceptQuotaObservation } =
    await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaObservations.ts");
  const floors: Parameters<typeof acceptQuotaObservation>[0] = new Map();
  for (const provider of ["antigravity", "agy", "agy-acp", "google-ai-ultra-hermes"]) {
    const id = `quota-${provider}`;
    const older = { fetchedAt: new Date(1000).toISOString(), source: "scheduled" };
    const manual = { fetchedAt: new Date(2000).toISOString(), source: "manual" };
    const reset = { fetchedAt: new Date(3000).toISOString(), source: "quota-snapshot" };
    assert.equal(acceptQuotaObservation(floors, id, provider, manual), true);
    assert.equal(acceptQuotaObservation(floors, id, provider, older), false);
    assert.equal(acceptQuotaObservation(floors, id, provider, manual), true);
    assert.equal(acceptQuotaObservation(floors, id, provider, reset), true);
    assert.equal(acceptQuotaObservation(floors, id, provider, manual), false);
    assert.equal(acceptQuotaObservation(floors, id, provider, undefined), true);
    assert.equal(floors.has(id), false);
  }
});

for (const provider of ["antigravity", "agy", "agy-acp", "google-ai-ultra-hermes"]) {
  test(`${provider} requires a measurement or an attested empty quota map`, () => {
    const reading = (usage: Record<string, unknown>) =>
      toProviderLimitsCacheEntry(usage, "manual", undefined, provider);
    const previous = reading({ quotas: { gemini_weekly: { remainingPercentage: 70 } } });
    const stale = reading({
      quotas: previous.quotas,
      _stale: true,
      _staleSince: previous.fetchedAt,
    });
    assert.equal(mergeProviderLimitsCacheEntry(provider, stale, previous), previous);
    for (const usage of [
      {},
      { speed: { tokensPerSecond: 10 } },
      { quotas: {}, modelQuotas: {}, plan: "Pro" },
      { quotas: { gemini_weekly: { remainingPercentage: 0, fractionReported: false } } },
      {
        quotas: {
          gemini_weekly: { remainingPercentage: 90, resetAt: new Date(1000).toISOString() },
        },
      },
      { modelQuotas: { model: { remainingFraction: 0, resetAt: 1_700_000_000_000 } } },
      { quotas: { monthly: { remainingPercentage: 100, quotaSource: "localUsageHistory" } } },
      { quotas: { credits: { remaining: null } } },
      { quotas: { credits: { remaining: -1 } } },
      { quotas: { credits: { remaining: 0, quotaSource: "localUsageHistory" } } },
      { modelQuotas: { model: {} }, error: "unavailable" },
      { quotas: {}, quotasComplete: true, error: "unavailable" },
    ]) {
      assert.equal(classifyQuotaObservation(usage, provider).status, "error");
      const failed = reading(usage);
      assert.ok(failed.message);
      assert.equal(mergeProviderLimitsCacheEntry(provider, failed, previous), previous);
      const other = { ...previous, quotaProvider: "other" };
      assert.equal(mergeProviderLimitsCacheEntry(provider, failed, other), failed);
    }
    for (const usage of [
      { quotas: { monthly: { remainingPercentage: 0 } } },
      { quotas: { gemini_weekly: { remainingFraction: 1 } } },
      { modelQuotas: { model: { used: 0, total: 100 } } },
      { quotas: { credits: { used: 0, total: 0, remaining: 0 } } },
      { quotas: {}, quotasComplete: true },
    ]) {
      assert.equal(classifyQuotaObservation(usage, provider).status, "fresh");
      const merged = mergeProviderLimitsCacheEntry(provider, reading(usage), previous);
      assert.notEqual(merged, previous);
      if (usage.quotasComplete) assert.deepEqual(merged.quotas, {});
    }
  });
}

test("a measured zero expires at reset even if the retention deadline is later", () => {
  const now = 1_800_000_000_000;
  const window = { remainingPercentage: 0, retainedUntil: now + 1000 };
  for (const resetAt of [new Date(now).toISOString(), now, now / 1000, String(now / 1000)]) {
    assert.equal(antigravityRemainingPercentage({ ...window, resetAt }, now - 1), 0);
    assert.equal(antigravityRemainingPercentage({ ...window, resetAt }, now), null);
  }
  assert.equal(antigravityRemainingPercentage({ ...window, resetAt: null }, now), 0);
  assert.equal(antigravityRemainingPercentage({ ...window, resetAt: 0 }, now), 0);
});

test("equivalent reset timestamps retain a partial balance only until its own deadline", (t) => {
  const now = 1_800_000_000_000;
  t.mock.timers.enable({ apis: ["Date"], now });
  const deadline = now + 90_000;
  const read = (weekly: object) =>
    toProviderLimitsCacheEntry(
      {
        quotas: { gemini_session: { remainingPercentage: 90 }, gemini_weekly: weekly },
      },
      "manual",
      undefined,
      "agy-acp"
    );
  const first = read({ remainingPercentage: 12.5, resetAt: deadline / 1000 });
  const missing = { fractionReported: false, resetAt: new Date(deadline).toISOString() };
  const next = mergeProviderLimitsCacheEntry("agy-acp", read(missing), first);
  assert.deepEqual(next.quotas?.gemini_weekly, {
    remainingPercentage: 12.5,
    resetAt: deadline / 1000,
    observedAt: now,
    retainedUntil: deadline,
  });
  const changed = { ...missing, resetAt: deadline + 1000 };
  assert.deepEqual(
    mergeProviderLimitsCacheEntry("agy-acp", read(changed), first).quotas?.gemini_weekly,
    changed
  );
  t.mock.timers.tick(90_000);
  assert.deepEqual(
    mergeProviderLimitsCacheEntry("agy-acp", read(missing), next).quotas?.gemini_weekly,
    missing
  );
});

test("empty observations keep the existing rules for other providers", () => {
  assert.equal(classifyQuotaObservation({}, "claude").status, "fresh");
  assert.equal(classifyQuotaObservation({}, "codex").status, "error");
});

test("mergeProviderLimitsCacheEntry preserves previous usable quotas when next returns empty {} + message", () => {
  const previous = {
    quotas: {
      claude: { used: 0, total: 100, remainingPercentage: 100 },
    },
    plan: "Google AI Pro",
    message: null,
    fetchedAt: "2026-12-14T00:00:00.000Z",
    source: "manual",
  };
  const next = {
    quotas: {},
    plan: "Google AI Pro",
    message: "agy: temporary read failure",
    fetchedAt: "2026-12-14T00:05:00.000Z",
    source: "manual",
  };
  const merged = mergeProviderLimitsCacheEntry("agy-acp", next, previous);
  assert.equal(merged, previous);
});

for (const provider of ["antigravity", "agy", "agy-acp"]) {
  test(`${provider} keeps only fresh measurements from partial polls`, (t) => {
    const now = Date.now();
    t.mock.timers.enable({ apis: ["Date"], now });
    const weekly = { remainingPercentage: 0, resetAt: new Date(now + 600_000).toISOString() };
    const session = { remainingPercentage: 90 };
    const reading = (extra = {}) =>
      toProviderLimitsCacheEntry(
        {
          plan: "Pro",
          quotas: { gemini_session: session },
          quotaGroups: [{ id: "gemini", windows: { session } }],
          ...extra,
        },
        "manual",
        undefined,
        provider
      );
    const first = reading({
      quotas: {
        gemini_weekly: weekly,
        claude_gpt_weekly: {
          remainingPercentage: 50,
          resetAt: new Date(now + 30_000).toISOString(),
        },
        estimate: { remainingPercentage: 0, quotaSource: "localUsageHistory" },
      },
    });
    t.mock.timers.tick(60_000);
    const partial = mergeProviderLimitsCacheEntry(provider, reading(), first);
    const carried = partial.quotas?.gemini_weekly as Record<string, unknown>;
    assert.deepEqual(carried, { ...weekly, observedAt: now, retainedUntil: now + 300_000 });
    assert.equal(partial.quotas?.claude_gpt_weekly, undefined);
    assert.equal(partial.quotas?.estimate, undefined);
    assert.deepEqual(partial.quotaGroups?.[0].windows, { session, weekly: carried });
    assert.equal(antigravityRemainingPercentage(carried), 0);
    for (const next of [reading({ quotasComplete: true }), reading({ plan: "Trial" })]) {
      assert.equal(
        mergeProviderLimitsCacheEntry(provider, next, partial).quotas?.gemini_weekly,
        undefined
      );
    }
    const other = { ...partial, quotaProvider: "other" };
    assert.equal(
      mergeProviderLimitsCacheEntry(provider, reading(), other).quotas?.gemini_weekly,
      undefined
    );
    t.mock.timers.tick(120_000);
    const second = mergeProviderLimitsCacheEntry(provider, reading(), partial);
    assert.deepEqual(second.quotas?.gemini_weekly, carried);
    t.mock.timers.tick(120_000);
    assert.equal(antigravityRemainingPercentage(carried), null);
    assert.equal(
      mergeProviderLimitsCacheEntry(provider, reading(), second).quotas?.gemini_weekly,
      undefined
    );
  });
}

test("classifyQuotaObservation reports error for non-codex empty-quota message payloads and stale when _stale=true", () => {
  assert.deepEqual(
    classifyQuotaObservation(
      { quotas: {}, message: "Google AI Ultra: usage endpoint gave no reading." },
      "google-ai-ultra-hermes"
    ),
    { status: "error" }
  );
  assert.deepEqual(
    classifyQuotaObservation(
      { quotas: { monthly: { used: 10, total: 100 } }, _stale: true },
      "google-ai-ultra-hermes"
    ),
    { status: "stale" }
  );
  assert.deepEqual(
    classifyQuotaObservation(
      { quotas: { monthly: { used: 10, total: 100 } } },
      "google-ai-ultra-hermes"
    ),
    { status: "fresh" }
  );
});
