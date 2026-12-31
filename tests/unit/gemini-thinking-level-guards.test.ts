import test from "node:test";
import assert from "node:assert/strict";

// #24924: the client's thinkingLevel is passed on, so a level that no provider knows, a model
// that does not reason and the operator's AUTO mode must not turn it into a refused request.
const { effortFromGeminiThinkingLevel } =
  await import("../../open-sse/translator/helpers/geminiThinkingEffort.ts");
const { antigravityToOpenAIRequest } =
  await import("../../open-sse/translator/request/antigravity-to-openai.ts");
const { getThinkingBudgetConfig, setThinkingBudgetConfig, ThinkingMode } =
  await import("../../open-sse/services/thinkingBudget.ts");

const effort = (model: string, thinkingConfig: Record<string, unknown>) =>
  antigravityToOpenAIRequest(
    model,
    {
      request: {
        contents: [{ role: "user", parts: [{ text: "hi" }] }],
        generationConfig: { thinkingConfig },
      },
    },
    false
  ).reasoning_effort;

test("a level outside the known vocabulary asks for nothing", () => {
  for (const level of ["THINKING_LEVEL_UNSPECIFIED", "foo", "  ", 100]) {
    assert.equal(effortFromGeminiThinkingLevel(level), undefined, String(level));
  }
  for (const [level, expected] of [
    ["LOW", "low"],
    [" Medium ", "medium"],
    ["HIGH", "high"],
    ["XHIGH", "xhigh"],
    ["max", "max"],
    ["ultra", "ultra"],
    ["auto", "auto"],
    ["MINIMAL", "low"],
    ["none", "none"],
  ]) {
    assert.equal(effortFromGeminiThinkingLevel(level), expected);
  }
});

test("an unknown level does not hide the budget sent with it", () => {
  const config = { thinkingLevel: "THINKING_LEVEL_UNSPECIFIED", thinkingBudget: 20000 };
  assert.equal(effort("gpt-5", config), "high");
});

test("Antigravity: the level is not sent to a model that does not reason", () => {
  assert.equal(effort("gpt-5", { thinkingLevel: "HIGH" }), "high");
  assert.equal(effort("gpt-4o", { thinkingLevel: "HIGH" }), undefined);
});

test("Antigravity: AUTO mode ignores the client's level", () => {
  const before = getThinkingBudgetConfig();
  try {
    setThinkingBudgetConfig({ mode: ThinkingMode.AUTO });
    assert.equal(effort("gpt-5", { thinkingLevel: "HIGH" }), undefined);
  } finally {
    setThinkingBudgetConfig(before);
  }
});
