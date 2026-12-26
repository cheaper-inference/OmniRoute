import assert from "node:assert/strict";
import test from "node:test";

import { openaiToGeminiRequest } from "../../open-sse/translator/request/openai-to-gemini.ts";
import {
  isGemini4PlusModel,
  isGeminiThinkingLevelModel,
  resolveNativeGeminiThinking,
} from "../../open-sse/services/thinkingBudget.ts";

const MODELS = ["gemini-4-helium", "gemini-helium"] as const;
const LEVELS = ["minimal", "low", "medium", "high", "xhigh"] as const;

function translatedThinkingConfig(model: string, extra: Record<string, unknown> = {}) {
  return openaiToGeminiRequest(
    model,
    { messages: [{ role: "user", content: "Hi" }], ...extra },
    false
  ).generationConfig.thinkingConfig;
}

test("Helium IDs are recognized as native thinking-level models", () => {
  for (const model of MODELS) {
    assert.equal(isGeminiThinkingLevelModel(model), true, model);
    assert.equal(isGemini4PlusModel(model), true, model);
    assert.equal(isGeminiThinkingLevelModel(`vertex/${model}`), true, `vertex/${model}`);
    assert.equal(isGeminiThinkingLevelModel(`zed-hosted/${model}`), true, `zed-hosted/${model}`);
  }
});

for (const model of MODELS) {
  for (const level of LEVELS) {
    test(`${model} preserves reasoning_effort ${level} as thinkingLevel without a budget`, () => {
      const thinkingConfig = translatedThinkingConfig(model, { reasoning_effort: level });
      assert.deepEqual(thinkingConfig, { thinkingLevel: level, includeThoughts: true });
      assert.equal("thinkingBudget" in (thinkingConfig ?? {}), false);
    });
  }

  test(`${model} defaults to the documented high thinking level without a budget`, () => {
    const thinkingConfig = translatedThinkingConfig(model);
    assert.deepEqual(thinkingConfig, { thinkingLevel: "high", includeThoughts: true });
    assert.equal("thinkingBudget" in (thinkingConfig ?? {}), false);
  });

  test(`${model} keeps the off-switch as minimal without a numeric budget`, () => {
    const thinkingConfig = translatedThinkingConfig(model, { reasoning_effort: "none" });
    assert.deepEqual(thinkingConfig, { thinkingLevel: "minimal", includeThoughts: false });
    assert.equal("thinkingBudget" in (thinkingConfig ?? {}), false);
  });
}

test("Helium native thinking resolution preserves every documented level", () => {
  for (const model of MODELS) {
    for (const level of LEVELS) {
      assert.deepEqual(
        resolveNativeGeminiThinking(model, { reasoning_effort: level }),
        { thinkingLevel: level, includeThoughts: true },
        `${model}: ${level}`
      );
    }
  }
});
