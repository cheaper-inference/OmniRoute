/**
 * /v1beta/models/{m}:generateContent converts the Gemini body (sent by Antigravity's
 * agy client) to the internal chat body before Reasoning Routing Rules and the
 * translators run. generationConfig.thinkingConfig was dropped there.
 *
 * It now follows the antigravity-to-openai rule: thinkingLevel maps to reasoning_effort,
 * a positive thinkingBudget is bucketed into an effort tier (<= 2048 low, <= 16384 medium,
 * above high); a zero or dynamic budget carries no effort.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { antigravityToOpenAIRequest } =
  await import("../../../open-sse/translator/request/antigravity-to-openai.ts");
const { extractReasoningIntent } = await import("../../../src/lib/reasoningRouting/policy.ts");

type Out = { reasoning_effort?: string; max_tokens?: number };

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

test("a thinkingBudget is bucketed into an effort tier, as antigravity-to-openai does", () => {
  for (const [budget, expected] of [
    [1024, "low"],
    [2048, "low"],
    [4096, "medium"],
    [16384, "medium"],
    [24576, "high"],
  ] as const) {
    const fromV1beta = convert({ thinkingConfig: { thinkingBudget: budget } }).reasoning_effort;
    const fromAntigravity = (
      antigravityToOpenAIRequest(
        "gemini-4-neon",
        {
          request: {
            contents: [{ role: "user", parts: [{ text: "hi" }] }],
            generationConfig: { thinkingConfig: { thinkingBudget: budget } },
          },
        },
        false
      ) as Out
    ).reasoning_effort;
    assert.equal(fromV1beta, expected, `v1beta budget ${budget}`);
    assert.equal(fromV1beta, fromAntigravity, `same rule as antigravity-to-openai for ${budget}`);
  }
  for (const budget of [0, -1]) {
    assert.equal(
      "reasoning_effort" in convert({ thinkingConfig: { thinkingBudget: budget } }),
      false
    );
  }
});

test("an explicit thinkingLevel wins over a budget", () => {
  const out = convert({ thinkingConfig: { thinkingLevel: "high", thinkingBudget: 1024 } });
  assert.equal(out.reasoning_effort, "high");
});

test("no thinkingConfig keeps the body unchanged", () => {
  const out = convert({ maxOutputTokens: 1024 });
  assert.equal(out.max_tokens, 1024);
  assert.equal("reasoning_effort" in out, false);
  assert.equal("reasoning_effort" in convert({ thinkingConfig: { thinkingLevel: "  " } }), false);
});

test("Reasoning Routing sees the client's effort after the /v1beta conversion", () => {
  const intent = extractReasoningIntent(
    "gemini-4-neon",
    convert({ thinkingConfig: { thinkingLevel: "high" } })
  );
  assert.equal(intent.effort, "high");
  assert.equal(intent.hasReasoningSignal, true);
});
