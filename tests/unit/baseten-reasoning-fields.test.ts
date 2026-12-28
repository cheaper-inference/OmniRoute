import assert from "node:assert/strict";
import test from "node:test";

import { mapBasetenReasoningParams } from "../../open-sse/executors/base/basetenReasoning.ts";

const optIn = "GLM-5.2";

test("explicit none takes precedence and removes only nested effort fields", () => {
  const input = Object.freeze({
    reasoning_effort: "NONE",
    reasoning: Object.freeze({ effort: "max", summary: "auto" }),
    output_config: Object.freeze({ effort: "high", format: "json" }),
  });
  assert.deepEqual(mapBasetenReasoningParams(input, "baseten", optIn), {
    reasoning_effort: "none",
    reasoning: { summary: "auto" },
    output_config: { format: "json" },
  });
});

test("auto leaves model defaults in control and adds thinking only to opt-in models", () => {
  const input = { reasoning_effort: "Auto", output_config: { effort: "high" } };
  const enabled = mapBasetenReasoningParams(input, "baseten", optIn);
  assert.deepEqual(enabled, { chat_template_args: { enable_thinking: true } });
  assert.deepEqual(mapBasetenReasoningParams(enabled, "baseten", optIn), enabled);
  assert.deepEqual(mapBasetenReasoningParams(input, "baseten", "GLM-5.3"), {});
});

test("nested reasoning wins over output config and logs a clamp only on the first pass", () => {
  const input = { reasoning: { effort: "low" }, output_config: { effort: "max" } };
  const messages: string[] = [];
  const log = { info: (tag: string, message: string) => messages.push(tag + " " + message) };
  const mapped = mapBasetenReasoningParams(input, "baseten", optIn, log);
  assert.deepEqual(mapped, {
    reasoning_effort: "high",
    chat_template_args: { enable_thinking: true },
  });
  assert.deepEqual(mapBasetenReasoningParams(mapped, "baseten", optIn, log), mapped);
  assert.equal(messages.length, 1);
  assert.match(messages[0], /REASONING_SANITIZE.*GLM-5\.2.*low.*high/);
});

test("output config supplies effort without replacing non-object template arguments", () => {
  const input = { output_config: { effort: "HIGH" }, chat_template_args: ["keep"] };
  assert.deepEqual(mapBasetenReasoningParams(input, "baseten", optIn), {
    reasoning_effort: "high",
    chat_template_args: ["keep"],
  });
  for (const model of [undefined, "GLM-5.20"]) {
    assert.equal(mapBasetenReasoningParams(input, "baseten", model), input);
  }
});
