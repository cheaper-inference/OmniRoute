import assert from "node:assert/strict";
import test from "node:test";

import { estimateBatchCost } from "../../../../src/lib/batches/costEstimator";

function estimate(rows: unknown[]) {
  return estimateBatchCost({
    model: "gpt-4o",
    endpoint: "/v1/chat/completions",
    jsonl: rows.map((row) => JSON.stringify(row)).join("\r\n  \r\n"),
  });
}

test("batch estimates select body, then params, then an empty request for each row", () => {
  const mixed = estimate([
    { body: { max_tokens: 8 }, params: { max_tokens: 999 } },
    { body: null, params: { max_tokens: 16 } },
    { custom_id: "empty" },
  ]);
  const explicit = estimate([
    { body: { max_tokens: 8 } },
    { body: { max_tokens: 16 } },
    { body: {} },
  ]);
  assert.deepEqual(mixed, explicit);
  assert.equal(mixed.totalRequests, 3);
  assert.equal(mixed.estimatedOutputTokens, 8 + 16 + 256);
  assert.equal(mixed.estimatedInputTokens, 4 + 5 + 1);
});

test("nonpositive and string limits use the default without affecting the next row's cap", () => {
  const result = estimate([0, -1, "32", 2048].map((max_tokens) => ({ body: { max_tokens } })));
  assert.equal(result.estimatedOutputTokens, 3 * 256 + 1024);
});
