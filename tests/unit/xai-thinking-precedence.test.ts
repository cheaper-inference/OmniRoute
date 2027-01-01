import assert from "node:assert/strict";
import test from "node:test";

import { applyThinking } from "../../src/lib/providers/xai/thinking.ts";

test("native effort wins without consuming lower priority fields or mutating the input", () => {
  const reasoning = Object.freeze({ effort: "MAX", summary: "auto" });
  const request = Object.freeze({
    reasoning,
    reasoning_effort: "low",
    thinking: { type: "enabled", budget_tokens: 4000 },
  });

  const result = applyThinking(request);
  assert.deepEqual(result, { ...request, reasoning: { effort: "high", summary: "auto" } });
  assert.equal(request.reasoning.effort, "MAX");
});

test("an already normalized native effort reuses its object on a fresh request copy", () => {
  const request = { reasoning: { effort: "xhigh" }, reasoning_effort: "minimal" };
  const result = applyThinking(request);
  assert.notEqual(result, request);
  assert.equal(result.reasoning, request.reasoning);
  assert.equal(result.reasoning_effort, "minimal");
});

test("invalid native effort falls through to chat before a Gemini budget", () => {
  const thinkingConfig = { thinkingBudget: 16000 };
  const result = applyThinking({
    reasoning: { effort: "unknown" },
    reasoning_effort: "LOW",
    thinkingConfig,
  });
  assert.deepEqual(result, { reasoning: { effort: "low" }, thinkingConfig });
});
