import assert from "node:assert/strict";
import test from "node:test";

import { summarizeCacheWrites } from "../../src/lib/usage/cacheWriteSummary.ts";

test("partial pricing stays bounded by each row's token count", () => {
  const summary = summarizeCacheWrites([
    { cacheCreation: 10, cacheCreation5m: 6, cacheWriteCostUsd: 0.125, cacheWritePricedTokens: 6 },
    { cacheCreation: 8, cacheCreation1h: 8, cacheWriteCostUsd: 0.25, cacheWritePricedTokens: 20 },
    { cacheCreation: 3, cacheWriteCostUsd: 0, cacheWritePricedTokens: -1 },
  ]);
  assert.deepEqual(summary, {
    cacheWrite5mTotal: 6,
    cacheWrite1hTotal: 8,
    cacheWriteUnknownTotal: 7,
    cacheWriteUnreportedCalls: 0,
    cacheWriteInvalidCalls: 0,
    cacheWriteUnpricedTotal: 7,
    cacheWriteKnownTierCostUsd: 0.375,
  });
});

test("inconsistent tiers cannot contribute known costs or priced tokens", () => {
  const summary = summarizeCacheWrites([
    {
      cacheCreation: 5,
      cacheCreation5m: 4,
      cacheCreation1h: 3,
      cacheWriteCostUsd: 1,
      cacheWritePricedTokens: 5,
    },
    { cacheCreation: null },
  ]);
  assert.deepEqual(summary, {
    cacheWrite5mTotal: 0,
    cacheWrite1hTotal: 0,
    cacheWriteUnknownTotal: 5,
    cacheWriteUnreportedCalls: 1,
    cacheWriteInvalidCalls: 1,
    cacheWriteUnpricedTotal: 5,
    cacheWriteKnownTierCostUsd: null,
  });
});

test("zero cost is known while negative and non-finite costs leave tokens unpriced", () => {
  const row = { cacheCreation: 4, cacheCreation5m: 4, cacheWritePricedTokens: 4 };
  for (const cacheWriteCostUsd of [-1, Number.NaN, Infinity, null]) {
    const summary = summarizeCacheWrites([{ ...row, cacheWriteCostUsd }]);
    assert.equal(summary.cacheWriteKnownTierCostUsd, null);
    assert.equal(summary.cacheWriteUnpricedTotal, 4);
  }
  const free = summarizeCacheWrites([{ ...row, cacheWriteCostUsd: 0 }]);
  assert.equal(free.cacheWriteKnownTierCostUsd, 0);
  assert.equal(free.cacheWriteUnpricedTotal, 0);
});

test("cost alone cannot establish how many tokens were priced", () => {
  const summary = summarizeCacheWrites([
    { cacheCreation: 9, cacheCreation1h: 9, cacheWriteCostUsd: 0.125 },
    { cacheCreation: null, cacheWriteCostUsd: 0, cacheWritePricedTokens: 7 },
  ]);
  assert.equal(summary.cacheWriteKnownTierCostUsd, 0.125);
  assert.equal(summary.cacheWriteUnreportedCalls, 1);
  assert.equal(summary.cacheWriteUnpricedTotal, 9);
});
