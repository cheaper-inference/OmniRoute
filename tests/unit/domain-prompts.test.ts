import assert from "node:assert/strict";
import test from "node:test";
import { interpolate, renderPrompt } from "../../src/domain/prompts.ts";

test("interpolation preserves unknown placeholders and substitutes repeated and empty values", () => {
  assert.equal(
    interpolate("{step_2}:{empty}:{missing}:{step_2}", { step_2: "done", empty: "" }),
    "done::{missing}:done"
  );
});

test("the execution prompt inserts request text literally without reinterpreting placeholders", () => {
  const request = "$& {plan_context}";
  const prompt = renderPrompt("execute", { plan_context: "Plan", original_request: request });
  assert.equal(prompt.user, "Plan\nRequest: " + request);
});
