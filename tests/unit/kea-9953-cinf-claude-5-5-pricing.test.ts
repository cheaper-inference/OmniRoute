// KEA-9953: Cheaper Inference had no static price for the claude-*-5.5 models,
// so calculateCostDetailed reported priced: false and the UI showed "No price set".
// Rates are USD per 1M tokens, the charged values on the Cheaper Inference
// "Models & pricing" page read on 2026-12-05.
import test from "node:test";
import assert from "node:assert/strict";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { CHEAPER_INFERENCE_CLAUDE_5_5_PRICING } from "../../src/shared/constants/pricing/inference-hosts.ts";

// Charged [input, output] per 1M tokens from the pricing page.
const PAGE_RATES = {
  "claude-haiku-5.5": [0.083, 0.414],
  "claude-haiku-5.5-batch": [0.043, 0.213],
  "claude-opus-5.5": [3.37, 16.85],
  "claude-opus-5.5-batch": [1.7, 8.5],
  "claude-opus-5.5-fast": [5.2, 26],
  "claude-sonnet-5.5": [1.58, 7.92],
  "claude-sonnet-5.5-batch": [0.85, 4.25],
} as const;

const MODEL_IDS = Object.keys(PAGE_RATES) as Array<keyof typeof PAGE_RATES>;

type Claude55Id = (typeof MODEL_IDS)[number];

type RateRow = {
  input: number;
  output: number;
  cached: number;
  reasoning: number;
  cache_creation: number;
};

test.after(() => {
  resetDbInstance();
});

function rowFor(id: Claude55Id): RateRow {
  const row = CHEAPER_INFERENCE_CLAUDE_5_5_PRICING[id];
  assert.ok(row, `missing CHEAPER_INFERENCE_CLAUDE_5_5_PRICING row for ${id}`);
  return row;
}

// computeCostFromPricing bills prompt input as already including cache read and
// cache creation: those tokens leave the input bucket and use cached / cache_creation.
// Output is billed on output. Rates are USD per 1M tokens. This fixture sends no
// reasoning tokens, so the reasoning rate does not change the total.
function expectedCostUsd(
  row: RateRow,
  tokens: { input: number; output: number; cacheRead?: number; cacheCreation?: number }
): number {
  const cacheRead = tokens.cacheRead ?? 0;
  const cacheCreation = tokens.cacheCreation ?? 0;
  const freshInput = Math.max(0, tokens.input - cacheRead - cacheCreation);
  return (
    (freshInput * row.input +
      cacheRead * row.cached +
      tokens.output * row.output +
      cacheCreation * row.cache_creation) /
    1_000_000
  );
}

for (const id of MODEL_IDS) {
  test(`${id} on cheaperinference is priced for 1M input and 1M output`, async () => {
    const row = rowFor(id);
    const tokens = { input: 1_000_000, output: 1_000_000 };
    const result = await calculateCostDetailed("cheaperinference", id, tokens);
    assert.equal(result.priced, true, id);
    const expected = row.input + row.output;
    assert.ok(
      Math.abs(expected - expectedCostUsd(row, tokens)) < 1e-9,
      `${id}: no-cache formula must be input + output`
    );
    assert.ok(
      Math.abs(result.costUsd - expected) < 1e-9,
      `${id}: expected ${expected}, got ${result.costUsd}`
    );
  });

  test(`${id} on cheaperinference bills cache read and cache creation on their rates`, async () => {
    const row = rowFor(id);
    const tokens = {
      input: 1_000_000,
      output: 1_000_000,
      cacheRead: 200_000,
      cacheCreation: 100_000,
    };
    const result = await calculateCostDetailed("cheaperinference", id, tokens);
    assert.equal(result.priced, true, id);
    const expected = expectedCostUsd(row, tokens);
    assert.ok(
      Math.abs(result.costUsd - expected) < 1e-9,
      `${id}: expected ${expected}, got ${result.costUsd}`
    );
  });

  test(`${id} reasoning rate matches output`, () => {
    const row = rowFor(id);
    assert.equal(row.reasoning, row.output, id);
  });

  test(`${id} matches the charged page price and the cache ratio`, () => {
    const row = rowFor(id);
    const [input, output] = PAGE_RATES[id];
    assert.equal(row.input, input, `${id} input`);
    assert.equal(row.output, output, `${id} output`);
    assert.ok(Math.abs(row.cached - input * 0.1) < 1e-9, `${id} cached = 0.1 x input`);
    assert.ok(
      Math.abs(row.cache_creation - input * 1.25) < 1e-9,
      `${id} cache_creation = 1.25 x input`
    );
    for (const value of Object.values(row)) assert.ok(value > 0, `${id} has a zero rate`);
  });
}
