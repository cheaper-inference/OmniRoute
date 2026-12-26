// @ts-nocheck
/**
 * Claude Sonnet 5.5 cache hits cost $0.10 per million tokens (Anthropic pricing page, Prompt caching
 * "Hits and refreshes"); Sonnet 5 stays at $0.20. The two models used to share one price row.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-sonnet-55-price-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { calculateCost, computeCostFromPricing } =
  await import("../../src/lib/usage/costCalculator.ts");
const { getDefaultPricing } = await import("../../src/shared/constants/pricing.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// 1M prompt tokens, all of them cache hits, no output.
const allCacheHits = { prompt_tokens: 1_000_000, cache_read_input_tokens: 1_000_000 };

for (const [provider, model] of [
  ["claude", "claude-sonnet-5-5"],
  ["anthropic", "claude-sonnet-5-5"],
  ["antigravity", "claude-sonnet-5-5-low"],
  ["antigravity", "claude-sonnet-5-5-medium"],
  ["antigravity", "claude-sonnet-5-5-high"],
]) {
  test(`${provider}/${model}: 1M cache hits cost $0.10`, async () => {
    const cost = await calculateCost(provider, model, allCacheHits);
    assert.ok(Math.abs(cost - 0.1) < 1e-9, `${provider}/${model} cost ${cost}`);
  });
}

test("Sonnet 5.5 keeps its other rates", () => {
  const row = getDefaultPricing().anthropic["claude-sonnet-5-5"];
  assert.deepEqual(
    { input: row.input, output: row.output, cache_creation: row.cache_creation },
    { input: 2, output: 10, cache_creation: 2.5 }
  );
});

test("Sonnet 5 cache hits stay at $0.20", async () => {
  const cost = await calculateCost("anthropic", "claude-sonnet-5", allCacheHits);
  assert.ok(Math.abs(cost - 0.2) < 1e-9, `cost ${cost}`);
  assert.ok(
    Math.abs(
      computeCostFromPricing(getDefaultPricing().anthropic["claude-sonnet-5"], allCacheHits) - 0.2
    ) < 1e-9
  );
});
