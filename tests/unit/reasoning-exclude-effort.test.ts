import assert from "node:assert/strict";
import test from "node:test";

import {
  applyAdaptiveEffort,
  hasExplicitReasoningField,
} from "../../open-sse/services/adaptiveEffort.ts";
import { applyDefaultReasoningEffort } from "../../open-sse/services/defaultReasoningEffort.ts";

const model = "example/model";
const auto = { headerEffort: "auto", messages: [{ role: "user", content: "Hi" }] };

for (const exclude of [true, false]) {
  test(`exclude=${exclude} allows an effort without mutating the client request`, () => {
    const body = Object.freeze({ reasoning: Object.freeze({ exclude }) });
    assert.equal(hasExplicitReasoningField(body), false);
    assert.equal(applyDefaultReasoningEffort(body, model), body);
    assert.equal(applyAdaptiveEffort(body, {}), body);
    assert.deepEqual(applyDefaultReasoningEffort(body, model, "medium", "low"), {
      reasoning: { exclude, effort: "medium" },
    });
    assert.deepEqual(applyDefaultReasoningEffort(body, model, null, "high"), {
      reasoning: { exclude, effort: "high" },
    });
    assert.deepEqual(applyAdaptiveEffort(body, auto), { reasoning: { exclude, effort: "low" } });
  });
}

test("explicit efforts, budgets and other reasoning shapes still suppress injection", () => {
  for (const fields of [
    { reasoning_effort: "none" },
    { reasoningEffort: "low" },
    { effort: "low" },
    { output_config: { effort: "low" } },
    { thinking: false },
    { thinking: { type: "disabled" } },
    { thinking_budget: 512 },
    { enable_thinking: false },
    { chat_template_kwargs: { enable_thinking: false } },
    { generationConfig: { thinkingConfig: { thinkingLevel: "low" } } },
    { generation_config: { thinking_config: { thinking_level: "low" } } },
    { reasoning: { exclude: true, effort: "none" } },
    { reasoning: { exclude: true, effort: "low" } },
    { reasoning: { exclude: true, max_tokens: 1024 } },
    { reasoning: { exclude: true, enabled: false } },
    { reasoning: { exclude: true, unknown: true } },
    { reasoning: { exclude: "true" } },
    { reasoning: {} },
    { reasoning: null },
    { reasoning: false },
  ]) {
    const body = { reasoning: { exclude: true }, ...fields };
    assert.equal(hasExplicitReasoningField(body), true, JSON.stringify(fields));
    assert.equal(applyDefaultReasoningEffort(body, model, "xhigh"), body);
    assert.equal(applyAdaptiveEffort(body, auto), body);
  }
});
