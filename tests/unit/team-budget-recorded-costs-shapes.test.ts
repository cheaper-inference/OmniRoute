import assert from "node:assert/strict";
import test from "node:test";

import { parseBillingShapeCounts, parseShapeCounts } from "../../src/lib/usage/teamCostShapes.ts";

const tokens = { input: 10, output: 5, cacheRead: 2, cacheCreation: 1, reasoning: 3 };
const legacy = "[10,5,2,1,3]";

test("billing shape parser preserves complete legacy counts without inventing costs", () => {
  assert.deepEqual(parseShapeCounts(JSON.stringify({ [legacy]: 2 }), 2), [
    { shape: tokens, count: 2 },
  ]);
});

test("billing maps keep measured entries alongside corrupt and unpriced legacy requests", () => {
  const shape = JSON.stringify([10, 5, 2, 1, 3, null, 0.25, "ocr", "page"]);
  const raw = JSON.stringify({ legacy_invalid: 1, legacy_unpriced: 2, [shape]: 1 });
  assert.deepEqual(parseBillingShapeCounts(raw, 4), {
    entries: [
      {
        shape: { ...tokens, calculatedCostUsd: 0.25, endpoint: "ocr", billingUnit: "page" },
        count: 1,
      },
    ],
    unpricedRequests: 3,
    invalid: true,
  });
  assert.deepEqual(parseShapeCounts(raw, 4), []);
});

test("billing shape parser rejects invalid request totals and malformed token tuples", () => {
  assert.deepEqual(parseBillingShapeCounts(null, -1), {
    entries: [],
    unpricedRequests: 0,
    invalid: true,
  });
  for (const key of ["[10,5,2,1]", "[10,5,2,1,3,4]", "[10,5,2,1,-1]", "[10,5,2,1,0.5]"]) {
    assert.deepEqual(parseBillingShapeCounts(JSON.stringify({ [key]: 1 }), 1), {
      entries: [],
      unpricedRequests: 1,
      invalid: true,
    });
  }
});
