import assert from "node:assert/strict";
import test from "node:test";

import {
  _clearBucketsForTest,
  isBucketSaturated,
  isModelWindowSaturated,
  recordUsage,
  updateAccountBuckets,
} from "@/lib/quota/accountBuckets";

const now = Date.UTC(2026, 8, 21);

test("an invalid reset keeps a saturated bucket until a new reading clears it", (t) => {
  t.after(_clearBucketsForTest);
  recordUsage("unknown-reset", "5h", 100, "invalid-date", now);
  const later = now + 24 * 3600_000;
  assert.equal(isBucketSaturated("unknown-reset", "5h", later), true);
  recordUsage("unknown-reset", "5h", 50, null, later);
  assert.equal(isBucketSaturated("unknown-reset", "5h", later), false);
});

test("a custom window label keeps its bucket name while metadata selects the model", (t) => {
  t.after(_clearBucketsForTest);
  const reset = now + 60_000;
  updateAccountBuckets(
    "custom-label",
    {
      quotas: {},
      modelQuotas: {
        "Studio limit": {
          remainingPercentage: 0,
          resetAt: new Date(reset).toISOString(),
          claudeQuota: {
            kind: "weekly_scoped",
            active: true,
            severity: "critical",
            scopeKey: "model:fable",
            modelId: "claude-fable-5-1",
            modelDisplayName: "Fable",
          },
        },
      },
    },
    now
  );
  assert.equal(isBucketSaturated("custom-label", "7d:Studio limit", now), true);
  assert.equal(isModelWindowSaturated("custom-label", "claude-sonnet-5", now), false);
  assert.equal(isModelWindowSaturated("custom-label", "claude-fable-5-1", reset - 1), true);
  assert.equal(isModelWindowSaturated("custom-label", "claude-fable-5-1", reset), false);
});
