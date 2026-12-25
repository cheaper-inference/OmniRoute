import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  computeBudgetTotals,
  toBudgetEntries,
} from "../../src/app/api/free-tier/summary/toBudgetEntry.ts";
import { applyFeed, type FeedModel, type MergedEntry } from "../../src/lib/radar/applyFeed.ts";
import { RadarFeedSchema } from "../../src/lib/radar/feedSchema.ts";
import { baselineToMergedEntries } from "../../src/lib/radar/index.ts";

const fixture = JSON.parse(
  readFileSync(new URL("../fixtures/radar-feed-canonical.json", import.meta.url), "utf8")
) as { models: Array<Record<string, unknown>> };

function rateOnlyRow(modelId: string) {
  return {
    ...fixture.models[0],
    provider: "test-radar",
    modelId,
    freeType: "recurring-monthly",
    budget: { kind: "rate_only" },
    contextWindow: null,
    capabilities: { tools: null, vision: null, thinking: null },
    metadataEvidenceUrls: [],
  };
}

function mergeRows(models: unknown[], baseline: MergedEntry[] = []) {
  const feed = RadarFeedSchema.parse({ ...fixture, schemaVersion: 2, models });
  return applyFeed({
    baseline,
    feed: feed.models as FeedModel[],
    localOverrides: new Map(),
    tombstones: new Set(),
  });
}

test("rate-only rows join the right gated bucket and a social pool counts once", () => {
  const pooledQuota = {
    gates: ["discord"],
    gatedTokensPerMonth: 12_000,
    gatedPoolId: "test-social-pool",
  };
  const merged = mergeRows([
    { ...rateOnlyRow("phone"), gates: ["phone"], gatedTokensPerMonth: 8_000 },
    { ...rateOnlyRow("shared-a"), ...pooledQuota },
    { ...rateOnlyRow("shared-b"), ...pooledQuota, gatedTokensPerMonth: 11_000 },
    { ...rateOnlyRow("card"), gates: ["card"], gatedTokensPerMonth: 3_000 },
    { ...rateOnlyRow("future"), gates: ["future-gate"], gatedTokensPerMonth: 500 },
    {
      ...rateOnlyRow("open"),
      budget: { kind: "per_model", tokensPerMonth: 1_000 },
      quotaUnit: "requests",
      gates: ["new-accounts-only"],
    },
  ]);
  assert.equal(merged.find((entry) => entry.modelId === "shared-b")?.poolKey, "test-social-pool");
  assert.equal(merged.find((entry) => entry.modelId === "shared-b")?.gatedTokensPerMonth, 11_000);
  assert.deepEqual(merged.find((entry) => entry.modelId === "future")?.gates, ["other"]);
  const entries = toBudgetEntries(merged);
  assert.deepEqual(entries.find((entry) => entry.modelId === "future")?.gates, ["other"]);
  const totals = computeBudgetTotals(entries, true);
  assert.equal(totals.steadyRecurringTokens, 1_000);
  assert.equal(totals.socialGatedRecurringTokens, 20_000);
  assert.equal(totals.gatedRecurringTokens, 3_500);
});

test("legacy and malformed rate-only rows gain no quota", () => {
  const merged = mergeRows([
    rateOnlyRow("legacy"),
    { ...rateOnlyRow("no-gates"), gatedTokensPerMonth: 2_000 },
    { ...rateOnlyRow("informational"), gates: ["new-accounts-only"], gatedTokensPerMonth: 2_000 },
    { ...rateOnlyRow("malformed"), gates: "phone", gatedTokensPerMonth: -1, gatedPoolId: 123 },
  ]);
  assert.deepEqual(
    merged.map((entry) => entry.monthlyTokens),
    [0, 0, 0, 0]
  );
  assert.equal(merged[3].gates, undefined);
  assert.equal(merged[3].gatedTokensPerMonth, undefined);
  assert.equal(merged[3].poolKey, null);
});

test("recurring rows from the feed without a pool ID keep the release pool in the summary", () => {
  const row = rateOnlyRow("shared-recurring");
  const baseline = baselineToMergedEntries([
    {
      provider: row.provider,
      modelId: row.modelId,
      displayName: "Shared recurring quota",
      freeType: "recurring-monthly",
      monthlyTokens: 9_000,
      creditTokens: 0,
      poolKey: "release-recurring",
      tos: "ok",
    },
  ]);
  const release = computeBudgetTotals(toBudgetEntries(baseline), true);

  const entries = toBudgetEntries(mergeRows([row], baseline));
  const overlay = computeBudgetTotals(entries, true);
  assert.equal(overlay.poolCount, release.poolCount);
  assert.equal(overlay.modelCount, release.modelCount);
});

test("a per_model budget from the feed drops the release pool and counts the model's own quota", () => {
  const row = rateOnlyRow("own-quota");
  const baseline = baselineToMergedEntries([
    {
      provider: row.provider,
      modelId: row.modelId,
      displayName: "Own quota",
      freeType: "recurring-monthly",
      monthlyTokens: 9_000,
      creditTokens: 0,
      poolKey: "x",
      tos: "ok",
    },
  ]);
  const merged = mergeRows(
    [{ ...row, budget: { kind: "per_model", tokensPerMonth: 7_000 } }],
    baseline
  );
  const entry = merged.find((e) => e.modelId === row.modelId);
  assert.equal(entry?.poolKey, null);
  assert.equal(entry?.monthlyTokens, 7_000);
  const totals = computeBudgetTotals(toBudgetEntries(merged), true);
  assert.equal(totals.steadyRecurringTokens, 7_000);
});

test("release gates survive a missing field and an older gated feed can reuse the release pool", () => {
  const baseline = baselineToMergedEntries([
    {
      provider: "test-radar",
      modelId: "card-credit",
      displayName: "Card credit",
      freeType: "one-time-initial",
      monthlyTokens: 0,
      creditTokens: 30_000,
      poolKey: "release-pool",
      tos: "ok",
      gates: ["card"],
    },
  ]);
  assert.deepEqual(baseline[0].gates, ["card"]);
  const releaseEntries = toBudgetEntries(baseline);
  assert.deepEqual(releaseEntries[0].gates, ["card"]);
  assert.equal(computeBudgetTotals(releaseEntries, true).firstMonthRealisticTokens, 0);

  const [legacy] = mergeRows([rateOnlyRow("card-credit")], baseline);
  assert.deepEqual(legacy.gates, ["card"]);

  const [updated] = mergeRows(
    [
      {
        ...rateOnlyRow("card-credit"),
        gates: ["telegram"],
        gatedTokensPerMonth: 7_000,
        gatedPoolId: 123,
      },
    ],
    baseline
  );
  assert.deepEqual(updated.gates, ["telegram"]);
  assert.equal(updated.poolKey, "release-pool");
  assert.equal(updated.monthlyTokens, 7_000);

  const [explicit] = mergeRows(
    [
      {
        ...rateOnlyRow("card-credit"),
        gates: ["telegram"],
        gatedTokensPerMonth: 7_000,
        gatedPoolId: "feed-pool",
      },
    ],
    baseline
  );
  assert.equal(explicit.poolKey, "feed-pool");
});

test("a card-gated recurring release row stays out of the legacy steady total with the overlay", () => {
  const row = rateOnlyRow("card-daily");
  const baseline = baselineToMergedEntries([
    {
      provider: row.provider,
      modelId: row.modelId,
      displayName: "Card daily",
      freeType: "recurring-daily",
      monthlyTokens: 600_000,
      creditTokens: 0,
      poolKey: "card-pool",
      tos: "ok",
      gates: ["card"],
    },
  ]);
  const release = computeBudgetTotals(toBudgetEntries(baseline), true);
  assert.equal(release.steadyRecurringTokens, 0);
  assert.equal(release.gatedRecurringTokens, 600_000);

  // The row is absent from the feed: the release row, gates included, answers.
  const absent = computeBudgetTotals(
    toBudgetEntries(mergeRows([rateOnlyRow("other-row")], baseline)),
    true
  );
  assert.equal(absent.steadyRecurringTokens, release.steadyRecurringTokens);
  assert.equal(absent.gatedRecurringTokens, release.gatedRecurringTokens);

  // The feed lists the row as rate_only without gates: it still never counts as free.
  const listed = computeBudgetTotals(toBudgetEntries(mergeRows([row], baseline)), true);
  assert.equal(listed.steadyRecurringTokens, 0);
});
