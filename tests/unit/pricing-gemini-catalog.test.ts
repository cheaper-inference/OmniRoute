import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-gemini-rates-"));
process.env.DATA_DIR = dataDir;
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getPricingForModel, updatePricing } = await import("../../src/lib/db/settings/pricing.ts");
const { calculateCostDetailed } = await import("../../src/lib/usage/costCalculator.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
});

const pro = "gemini-3.1-pro-preview";

test("native Gemini Flash requests are priced without a catalog sync", async () => {
  for (const [model, expected] of [
    ["gemini-3.1-flash-lite", 0.1775],
    ["gemini-3-flash-preview", 0.355],
    ["gemini-2.5-flash-lite", 0.051],
  ] as const) {
    const result = await calculateCostDetailed("gemini", model, {
      input: 200_000,
      cacheRead: 100_000,
      output: 100_000,
      reasoning: 50_000,
    });
    assert.equal(result.priced, true, model);
    assert.ok(Math.abs(result.costUsd - expected) < 1e-12, model);
  }
  assert.equal(await getPricingForModel("gemini", "unlisted-gemini-model"), null);
});

test("native Gemini 3.8 Flash switches rates when the promotion ends without a restart", async (t) => {
  const switchAt = Date.parse("2027-01-01T00:00:00Z");
  let now = switchAt - 1;
  t.mock.method(Date, "now", () => now);
  t.after(() => invalidateDbCache("pricing"));
  const usage = { input: 200_000, cacheRead: 100_000, output: 100_000, reasoning: 50_000 };
  invalidateDbCache("pricing");
  const before = await calculateCostDetailed("gemini", "gemini-3.8-flash", usage);
  assert.ok(Math.abs(before.costUsd - 0.4575) < 1e-12);
  now = switchAt;
  invalidateDbCache("pricing");
  const after = await calculateCostDetailed("gemini", "gemini-3.8-flash", usage);
  assert.ok(Math.abs(after.costUsd - 0.915) < 1e-12);
});

test("Gemini 3.1 Pro switches rates only above 200k total input tokens", async () => {
  const usage = { input: 200_000, cacheRead: 100_000, output: 2_000, reasoning: 500 };
  const atLimit = await calculateCostDetailed("gemini", pro, usage);
  assert.ok(Math.abs(atLimit.costUsd - 0.244) < 1e-12);
  const long = { ...usage, input: 250_000 };
  const above = await calculateCostDetailed("gemini", pro, long);
  assert.ok(Math.abs(above.costUsd - 0.676) < 1e-12);
  const aggregate = await calculateCostDetailed("gemini", pro, long, { aggregatedTokens: true });
  assert.ok(Math.abs(aggregate.costUsd - 0.344) < 1e-12);
  const reported = await calculateCostDetailed("gemini", pro, { ...long, cost_usd: 0.11 });
  assert.equal(reported.costUsd, 0.11);
});

test("a flat Gemini override wins even on long prompts", async () => {
  await updatePricing({ gemini: { [pro]: { input: 1, output: 3 } } });
  const custom = await calculateCostDetailed("gemini", pro, { input: 300_000, output: 1_000 });
  assert.ok(Math.abs(custom.costUsd - 0.303) < 1e-12);

  await updatePricing({
    gemini: { [pro]: { input: 1, output: 3, long_context: { threshold: 50_000, input: 5 } } },
  });
  const tier = await calculateCostDetailed("gemini", pro, { input: 100_000, output: 1_000 });
  assert.ok(Math.abs(tier.costUsd - 0.503) < 1e-12);
});
