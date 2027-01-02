import assert from "node:assert/strict";
import test from "node:test";

import { createFinishOnceGuard } from "../../open-sse/executors/deepseek-web-done-terminator.ts";
import { createDeepSeekDsmlNormalizer } from "../../open-sse/utils/deepseekDsmlStream.ts";

function normalizeInvocation(args: string) {
  const normalize = createDeepSeekDsmlNormalizer("openai", "deepseek", null, {
    tools: [{ type: "function", function: { name: "lookup" } }],
  });
  assert.ok(normalize);
  const content = '<|DSML|invoke name="lookup">' + args + "</|DSML|invoke>";
  return {
    content,
    frames: normalize({ choices: [{ index: 0, delta: { content }, finish_reason: "stop" }] }),
  };
}

test("DSML accepts JSON object arguments with nested arrays", () => {
  const { frames } = normalizeInvocation('{"items":[1,2]}');
  const calls = frames[0]?.choices?.[0]?.delta?.tool_calls;
  assert.ok(Array.isArray(calls));
  assert.partialDeepStrictEqual(calls, [
    { function: { name: "lookup", arguments: '{"items":[1,2]}' } },
  ]);
  assert.equal(frames.at(-1)?.choices?.[0]?.finish_reason, "tool_calls");
});

test("DSML preserves malformed JSON and top-level arrays as visible content", () => {
  for (const args of ['{"broken":', "[1,2]"]) {
    const { content, frames } = normalizeInvocation(args);
    assert.equal(frames[0]?.choices?.[0]?.delta?.content, content);
    assert.equal(frames.at(-1)?.choices?.[0]?.finish_reason, "stop");
  }
});

test("repeated completion signals flush a pending invocation only once", () => {
  const reasons: unknown[] = [];
  const guard = createFinishOnceGuard(() => {
    const { frames } = normalizeInvocation('{"items":[1]}');
    reasons.push(frames.at(-1)?.choices?.[0]?.finish_reason);
  });
  guard.finishOnce();
  guard.finishOnce();
  assert.deepEqual(reasons, ["tool_calls"]);
});
