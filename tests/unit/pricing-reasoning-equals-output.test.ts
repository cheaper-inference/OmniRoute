// OpenAI bills reasoning tokens as output tokens, and Google's output price includes thinking
// tokens, so no default row of these providers has its own, higher reasoning price.
// https://developers.openai.com/api/docs/pricing
// https://ai.google.dev/gemini-api/docs/pricing
import test from "node:test";
import assert from "node:assert/strict";
import { getDefaultPricing } from "../../src/shared/constants/pricing.ts";

type Row = { output?: number; reasoning?: number; long_context?: Row };

// Rows whose whole price is corrected in a separate change.
const REPRICED_SEPARATELY = new Set([
  "openai/gpt-5.4-pro",
  "openai/gpt-5.4-mini",
  "openai/gpt-5.4-nano",
  "gemini/gemini-2.5-pro",
]);

for (const provider of ["openai", "cx", "gemini"]) {
  test(`${provider}: no row prices reasoning above output`, () => {
    const high: string[] = [];
    for (const [model, row] of Object.entries(
      getDefaultPricing()[provider] as Record<string, Row>
    )) {
      if (REPRICED_SEPARATELY.has(`${provider}/${model}`)) continue;
      for (const rates of [row, row.long_context]) {
        if (rates?.reasoning !== undefined && rates.reasoning > (rates.output ?? 0)) {
          high.push(`${model}=${rates.reasoning}/${rates.output}`);
        }
      }
    }
    assert.deepEqual(high, []);
  });
}
