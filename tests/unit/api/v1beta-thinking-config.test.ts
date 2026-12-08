/**
 * /v1beta/models/{m}:generateContent converts the Gemini body to the internal chat body
 * before Reasoning Routing Rules and the translators run. generationConfig.thinkingConfig
 * was dropped there, so a client's thinkingLevel / thinkingBudget never reached them.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { extractReasoningIntent } = await import("../../../src/lib/reasoningRouting/policy.ts");

type Out = {
  reasoning_effort?: string;
  thinking?: { type: string; budget_tokens: number };
  max_tokens?: number;
};

function convert(generationConfig: Record<string, unknown>): Out {
  return convertGeminiToInternal(
    { contents: [{ role: "user", parts: [{ text: "hi" }] }], generationConfig },
    "gemini-4-neon",
    false
  ) as Out;
}

test("thinkingLevel maps to reasoning_effort", () => {
  assert.equal(convert({ thinkingConfig: { thinkingLevel: "high" } }).reasoning_effort, "high");
  assert.equal(
    convert({ thinkingConfig: { thinkingLevel: " Medium " } }).reasoning_effort,
    "medium"
  );
  assert.equal(convert({ thinkingConfig: { thinkingLevel: "minimal" } }).reasoning_effort, "low");
  assert.equal(convert({ thinking_config: { thinking_level: "low" } }).reasoning_effort, "low");
});

test("a disabled thinkingLevel maps to none", () => {
  for (const level of ["off", "disabled", "false", "none", false]) {
    assert.equal(convert({ thinkingConfig: { thinkingLevel: level } }).reasoning_effort, "none");
  }
});

test("thinkingBudget: positive becomes thinking.budget_tokens, 0 disables thinking", () => {
  const budgeted = convert({ thinkingConfig: { thinkingBudget: 8192 } });
  assert.deepEqual(budgeted.thinking, { type: "enabled", budget_tokens: 8192 });
  assert.equal(budgeted.reasoning_effort, undefined);
  assert.equal(convert({ thinkingConfig: { thinkingBudget: 0 } }).reasoning_effort, "none");
  const both = convert({ thinkingConfig: { thinkingLevel: "high", thinkingBudget: 0 } });
  assert.equal(both.reasoning_effort, "high", "an explicit level wins over a zero budget");
});

test("no thinkingConfig keeps the body unchanged", () => {
  const out = convert({ maxOutputTokens: 1024 });
  assert.equal(out.max_tokens, 1024);
  assert.equal("reasoning_effort" in out, false);
  assert.equal("thinking" in out, false);
  assert.equal(
    "reasoning_effort" in convert({ thinkingConfig: { thinkingLevel: "  " } }),
    false,
    "a blank level is ignored"
  );
});

test("Reasoning Routing sees the client's effort after the /v1beta conversion", () => {
  const intent = extractReasoningIntent(
    "gemini-4-neon",
    convert({ thinkingConfig: { thinkingLevel: "high" } })
  );
  assert.equal(intent.effort, "high");
  assert.equal(intent.hasReasoningSignal, true);
});

test("a thinkingBudget reaches the Gemini upstream instead of the default budget", async () => {
  const { openaiToGeminiRequest } =
    await import("../../../open-sse/translator/request/openai-to-gemini.ts");
  const internal = convert({ thinkingConfig: { thinkingBudget: 4096 } });
  const gemini = openaiToGeminiRequest("gemini-2.5-flash", internal, false) as {
    generationConfig?: { thinkingConfig?: { thinkingBudget?: number } };
  };
  assert.equal(gemini.generationConfig?.thinkingConfig?.thinkingBudget, 4096);
});

test("Reasoning Routing still detects a budget-only request", () => {
  const intent = extractReasoningIntent(
    "gemini-2.5-flash",
    convert({ thinkingConfig: { thinkingBudget: 4096 } })
  );
  assert.equal(intent.hasThinkingBudget, true);
});
