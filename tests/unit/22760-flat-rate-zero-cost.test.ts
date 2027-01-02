/**
 * #22760 -- a flat-rate plan reports `usage.cost = 0` ("this call is not billed,
 * it is the subscription"), but a row with a *stored* cost is never priced from the
 * price table, so `opencode-go` usage stayed at $0 forever and the
 * `includeFlatRateEstimates` toggle had no effect.
 *
 * The fix drops a reported cost of exactly 0 for flat-rate providers on both paths:
 * the write path (`readReportedCost` -> `provider_cost_usd`) and the compute path
 * (`computeCostFromPricing`'s exact-cost shortcut), so the row is priced from its
 * tokens when the operator opted into flat-rate estimates. A *positive* reported
 * cost is still authoritative, and non-flat-rate providers keep storing 0.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { calculateCostDetailed, computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { readReportedCost } from "../../src/lib/usage/creditMeteredProviders.ts";

// $1/1M input, $2/1M output -> 1M+1M tokens = $3 at the metered rate.
const PRICING = { input: 1, output: 2 };
const TOKENS = { input: 1_000_000, output: 1_000_000, cost_usd: 0 };

test("write path: a flat-rate plan's reported $0 is not stored as a provider cost", () => {
  const { providerCostUsd, providerCredits } = readReportedCost("opencode-go", {
    cost_usd: 0,
  });
  assert.equal(
    providerCostUsd,
    null,
    "storing the subscription's cost_usd=0 pins usage_history at $0 forever (#22760)"
  );
  assert.equal(providerCredits, null);
});

test("write path: a real (positive) reported cost on a flat-rate plan is kept", () => {
  const { providerCostUsd } = readReportedCost("opencode-go", { cost_usd: 0.02 });
  assert.equal(providerCostUsd, 0.02);
});

test("write path: non-flat-rate providers keep a reported $0", () => {
  const { providerCostUsd } = readReportedCost("openai", { cost_usd: 0 });
  assert.equal(providerCostUsd, 0);
});

test("write path: credit-metered reporting is untouched", () => {
  const { providerCredits, providerCostUsd } = readReportedCost("kiro", { provider_credits: 3 });
  assert.equal(providerCredits, 3);
  assert.equal(providerCostUsd, null);
});

test("compute path: the exact-cost shortcut no longer wins with a flat-rate $0", () => {
  assert.equal(
    computeCostFromPricing(PRICING, TOKENS, { provider: "opencode-go" }),
    3,
    "without flatRateAsZero the row prices from its tokens"
  );
});

test("compute path: flatRateAsZero still masks flat-rate providers to $0", () => {
  assert.equal(
    computeCostFromPricing(PRICING, TOKENS, { provider: "opencode-go", flatRateAsZero: true }),
    0
  );
});

test("compute path: without pricing rows the flat-rate estimate stays $0", () => {
  assert.equal(computeCostFromPricing(null, TOKENS, { provider: "opencode-go" }), 0);
});

test("compute path: a positive reported cost still wins over pricing", () => {
  assert.equal(
    computeCostFromPricing(PRICING, { ...TOKENS, cost_usd: 0.5 }, { provider: "opencode-go" }),
    0.5
  );
});

test("detailed path: a flat-rate $0 prices from tokens instead of short-circuiting", async () => {
  const result = await calculateCostDetailed("opencode-go", "kimi-k3.1-pro", TOKENS);
  assert.equal(result.costUsd, 12);
  assert.equal(result.priced, true);
});

test("detailed path: a positive reported cost still wins on a flat-rate plan", async () => {
  const result = await calculateCostDetailed("opencode-go", "kimi-k3.1-pro", {
    ...TOKENS,
    cost_usd: 0.5,
  });
  assert.equal(result.costUsd, 0.5);
  assert.equal(result.priced, true);
});

test("detailed path: non-flat-rate providers keep a reported $0", async () => {
  const result = await calculateCostDetailed("openai", "gpt-4o", TOKENS);
  assert.equal(result.costUsd, 0);
  assert.equal(result.priced, true);
});
