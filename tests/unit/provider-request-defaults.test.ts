import assert from "node:assert/strict";
import test from "node:test";

import { applyProviderRequestDefaults } from "../../open-sse/services/providerRequestDefaults.ts";

test("provider defaults floor token counts and leave at least one output token", () => {
  const body = Object.freeze({ model: "sample" });
  const defaults = { maxTokens: 12.9, temperature: 0, thinkingBudgetTokens: 20 };
  const result = applyProviderRequestDefaults(body, defaults);
  assert.deepEqual(result, {
    model: "sample",
    max_tokens: 12,
    temperature: 0,
    thinking: { type: "enabled", budget_tokens: 11 },
  });
  assert.equal(applyProviderRequestDefaults(result, defaults), result);
});

test("each explicit output limit bounds missing thinking budgets without introducing another limit", () => {
  for (const key of ["max_tokens", "max_completion_tokens", "max_output_tokens"]) {
    const thinking = Object.freeze({ type: "enabled", display: "summarized" });
    const body = Object.freeze({ [key]: 8, temperature: 0, thinking });
    assert.deepEqual(
      applyProviderRequestDefaults(body, {
        maxTokens: 100,
        temperature: 1,
        thinkingBudgetTokens: 25,
      }),
      {
        ...body,
        thinking: { ...thinking, budget_tokens: 7 },
      }
    );
  }
});

test("explicit thinking choices and single-token output limits remain untouched", () => {
  for (const body of [
    { max_tokens: 1 },
    { max_tokens: 20, thinking: { type: "disabled" } },
    { max_tokens: 20, thinking: { type: "adaptive" } },
    { max_tokens: 20, thinking: { type: "enabled", budget_tokens: 5 } },
  ]) {
    assert.equal(applyProviderRequestDefaults(body, { thinkingBudgetTokens: 10 }), body);
  }
});

test("invalid defaults and non-record inputs pass through without allocating replacements", () => {
  const body = { model: "sample" };
  assert.equal(
    applyProviderRequestDefaults(body, {
      temperature: NaN,
      maxTokens: Infinity,
      thinkingBudgetTokens: -1,
    }),
    body
  );
  assert.equal(applyProviderRequestDefaults(body, null), body);
  for (const value of [null, ["message"], "text"]) {
    assert.equal(applyProviderRequestDefaults(value, { maxTokens: 10 }), value);
  }
});
