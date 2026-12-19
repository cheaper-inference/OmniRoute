import assert from "node:assert/strict";
import { test } from "node:test";
import { savingsReportSchema } from "../../../src/shared/types/cheaperInferenceSavings.ts";
import {
  buildSavingsReport,
  parseSavingsCatalog,
  quoteIsCurrent,
} from "../../../src/lib/usage/cheaperInferenceSavings.ts";
import type { UsageRow } from "../../../src/lib/db/cheaperInferenceUsage.ts";

const price = {
  id: "model1",
  model_type: "text",
  input_per_million: "1",
  output_per_million: "5",
  cache_read_per_million: "0.10",
  cache_write_per_million: "1.5",
  supported_endpoints: ["/v1/chat/completions"],
  supports_streaming: true,
};
const row: UsageRow = {
  provider: "original",
  model: "model1",
  requests: 100,
  currentCost: 5,
  inputTokens: 1_000_000,
  maxInputTokens: 20_000,
  cachedTokens: 200_000,
  cacheWriteTokens: 100_000,
  outputTokens: 100_000,
};
const at = 1_800_000_000_000;
function report(rows: UsageRow[], models: unknown[] = [price]) {
  return buildSavingsReport(
    "30d",
    rows,
    parseSavingsCatalog({ models }, at),
    { active: [], revision: "initial" },
    null,
    at
  );
}

test("reprices the same quantities, separates eligibility from matched totals, preserves negative deltas", () => {
  const view = report([
    row,
    { ...row, provider: "cheap", currentCost: 0.5 },
    { ...row, provider: "unknown", model: "different", currentCost: 1000 },
    { ...row, provider: "cheaperinference" },
    { ...row, provider: "other", comparisonOnly: "Combo routing is preserved" },
  ]);
  assert.deepEqual(savingsReportSchema.parse(view), view);
  assert.equal(view.totalRequests, 500);
  assert.equal(view.matchedRequests, 300);
  assert.equal(view.currentCost, 10.5);
  assert.ok(Math.abs(view.estimatedCost - 3 * 1.37) < 1e-10);
  assert.ok(Math.abs(view.savings - 6.39) < 1e-10);
  assert.ok(Math.abs(view.eligibleSavings - 3.63) < 1e-10);
  assert.equal(view.rows.filter((r) => r.eligible).length, 1);
  assert.ok(view.rows.some((r) => r.savings !== null && r.savings < 0 && !r.eligible));
  assert.equal(report([{ ...row, currentCost: 0 }]).quoteId, null);
});

test("never guesses prices or identities, and treats catalog aliases as comparison only", () => {
  const alias = { ...price, id: "updated", aliases: [row.model] };
  assert.equal(report([row], [alias]).matchedRequests, 100);
  assert.equal(report([row], [alias]).quoteId, null);
  assert.equal(report([row], [alias, price]).matchedRequests, 0);
  assert.equal(report([row], [{ ...price, cache_write_per_million: null }]).matchedRequests, 0);
  assert.equal(report([row], [{ ...price, input_token_price_threshold: 1000 }]).matchedRequests, 0);
  assert.equal(
    report([{ ...row, maxTotalTokens: 30_000 }], [{ ...price, context_length: 20000 }])
      .matchedRequests,
    0
  );
  assert.equal(
    report([{ ...row, maxOutputTokens: 1000 }], [{ ...price, max_output_tokens: 256 }])
      .matchedRequests,
    0
  );
  assert.throws(() => parseSavingsCatalog({ models: [{ ...price, input_per_million: "" }] }, at));
  assert.throws(() => parseSavingsCatalog({ models: [{ ...price, model_type: "image" }] }, at));
  const degraded = buildSavingsReport("7d", [row], null, { active: [], revision: "a" }, null);
  assert.ok(degraded.warning);
  assert.equal(degraded.quoteId, null);
});

test("limits charges per approval, binds selected routes and prices and expires approvals", () => {
  const models = Array.from({ length: 7 }, (_, i) => ({ ...price, id: "model" + i }));
  const usage = models.map(({ id }, i) => ({ ...row, model: id, currentCost: 20 - i }));
  const view = report(usage, models);
  assert.equal(view.rows.filter((r) => r.eligible).length, 5);
  assert.equal(view.rows.at(-1)?.eligible, false);
  assert.equal(view.quoteId, report([...usage].reverse(), models).quoteId);
  assert.notEqual(view.quoteId, report(usage.slice(1), models).quoteId);
  assert.notEqual(
    view.quoteId,
    report(
      usage,
      models.map((m) => ({ ...m, output_per_million: "6" }))
    ).quoteId
  );
  assert.ok(view.quoteId);
  assert.equal(quoteIsCurrent(view.quoteId, at + 10_000), true);
  assert.equal(quoteIsCurrent(view.quoteId, at + 301_000), false);
  assert.equal(quoteIsCurrent(view.quoteId, at - 1), false);
});
