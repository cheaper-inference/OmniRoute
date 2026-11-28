import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  computeBudgetTotals,
  toBudgetEntries,
} from "../../src/app/api/free-tier/summary/toBudgetEntry.ts";
import { applyFeed, type FeedModel } from "../../src/lib/radar/applyFeed.ts";
import { RadarFeedSchema } from "../../src/lib/radar/feedSchema.ts";

const fixture = JSON.parse(
  readFileSync(new URL("../fixtures/radar-feed-canonical.json", import.meta.url), "utf8")
) as { models: Array<Record<string, unknown>> };

test("a newer catalog keeps known rows and normalizes new model enum values", () => {
  const row = {
    ...fixture.models[0],
    freeType: "recurring-monthly",
    contextWindow: null,
    capabilities: { tools: null, vision: null, thinking: null },
    metadataEvidenceUrls: [],
  };
  const feed = RadarFeedSchema.parse({
    ...fixture,
    schemaVersion: 2,
    models: [
      {
        ...row,
        modelId: "new-free-type",
        freeType: "trial-promo",
        budget: { kind: "per_model", tokensPerMonth: 1_000_000 },
      },
      {
        ...row,
        modelId: "new-tos-risk",
        tosRisk: "review",
        budget: { kind: "per_model", tokensPerMonth: 2_000_000 },
      },
      {
        ...row,
        modelId: "new-eligibility-gate",
        eligibilityGate: "new-gate",
        budget: { kind: "per_model", tokensPerMonth: 3_000_000 },
      },
    ],
  });
  assert.equal(feed.models[0].freeType, "other");
  assert.equal(feed.models[1].tosRisk, "other");
  assert.equal(feed.models[2].eligibilityGate, "other");

  const merged = applyFeed({
    baseline: [],
    feed: feed.models as FeedModel[],
    localOverrides: new Map(),
    tombstones: new Set(),
  });
  assert.equal(merged.find((entry) => entry.modelId === "new-free-type")?.freeType, "other");
  assert.equal(merged.find((entry) => entry.modelId === "new-tos-risk")?.tos, "unknown");

  const entries = toBudgetEntries(merged);
  assert.deepEqual(
    entries.map((entry) => entry.modelId),
    ["new-tos-risk", "new-eligibility-gate"]
  );
  assert.equal(entries[1].eligibilityGate, "other");
  const totals = computeBudgetTotals(entries, true);
  assert.equal(totals.steadyRecurringTokens, 2_000_000);
  assert.equal(totals.gatedRecurringTokens, 3_000_000);
});
