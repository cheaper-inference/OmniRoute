// Default prices against the vendor price pages:
// https://platform.claude.com/docs/en/about-claude/pricing
// https://ai.google.dev/gemini-api/docs/pricing and https://ai.google.dev/gemini-api/docs/changelog
import test from "node:test";
import assert from "node:assert/strict";
import { getDefaultPricing } from "../../src/shared/constants/pricing.ts";

// provider, model, input, output, cached read, cache write
const ROWS: Array<[string, string, number, number, number, number]> = [
  ["anthropic", "claude-opus-4-5-20251101", 5, 25, 0.5, 6.25],
  ["gemini", "gemini-2.5-pro", 0.75, 3.75, 0.075, 0.75],
  ["gemini", "gemini-4-argon", 4, 20, 0.2, 4],
  ["gemini", "gemini-4-carbon", 4, 20, 0.2, 4],
  ["antigravity", "gemini-4-argon", 4, 20, 0.2, 4],
  ["antigravity", "gemini-4-carbon-high", 4, 20, 0.2, 4],
];

for (const [provider, model, input, output, cached, cacheWrite] of ROWS) {
  test(`${provider}/${model} is ${input}/${output}`, () => {
    const row = getDefaultPricing()[provider]?.[model];
    assert.ok(row, "row exists");
    assert.equal(row.input, input);
    assert.equal(row.output, output);
    assert.equal(row.reasoning, output);
    assert.equal(row.cached, cached);
    assert.equal(row.cache_creation, cacheWrite);
  });
}
