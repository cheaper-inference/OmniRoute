import assert from "node:assert/strict";
import test from "node:test";

import {
  createMuseSparkStreamFinishNormalizer,
  isResponsesTerminalLine,
  normalizeMuseSparkFinishReason,
} from "../../open-sse/executors/opencodeMuseSpark.ts";

test("mixed choices only rewrite length below the truncation boundary", () => {
  for (const count of [89, 90]) {
    const choices = [null, 42, [], { finish_reason: "tool_calls" }, { finish_reason: "length" }];
    normalizeMuseSparkFinishReason({ choices, usage: { completion_tokens: count } }, 100);
    assert.deepEqual(choices, [
      null,
      42,
      [],
      { finish_reason: "tool_calls" },
      { finish_reason: count === 89 ? "stop" : "length" },
    ]);
  }
});
test("non-numeric usage does not establish a completion count", () => {
  for (const usage of [null, "unknown", [], { completion_tokens: "1" }]) {
    const choice = { finish_reason: "length" };
    normalizeMuseSparkFinishReason({ choices: [choice], usage }, 100);
    assert.equal(choice.finish_reason, "length");
  }
});
test("mixed stream frames retain the last numeric usage across malformed fields", () => {
  const normalize = createMuseSparkStreamFinishNormalizer(100);
  for (const line of [
    'data: {"usage":{"completion_tokens":12}}',
    'data: {"usage":false,"choices":[null,42]}',
    "data: []",
  ]) {
    assert.equal(normalize(line), line);
  }
  assert.equal(
    normalize('data: {"choices":[null,42,{"finish_reason":"length"}]}'),
    'data: {"choices":[null,42,{"finish_reason":"stop"}]}'
  );
});
test("terminal detection requires a recognized string event type", () => {
  for (const line of ["data: null", "data: []", 'data: {"type":["response.done"]}', "data: {"]) {
    assert.equal(isResponsesTerminalLine(line), false);
  }
  assert.equal(isResponsesTerminalLine('data: {"type":"response.done"}'), true);
});
