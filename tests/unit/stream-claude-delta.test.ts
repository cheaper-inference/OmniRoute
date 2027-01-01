import assert from "node:assert/strict";
import test from "node:test";

import { TOOL_USE_NAMES_FIELD } from "../../open-sse/utils/sessionTurnToolNames.ts";
import {
  collectClaudeDelta,
  collectToolUseName,
  withToolUseNames,
} from "../../open-sse/utils/streamClaudeDelta.ts";

test("Claude deltas count string fields and keep empty text distinct from missing text", () => {
  const state = { accumulatedContent: "a", accumulatedReasoning: "" };
  for (const delta of [
    null,
    1,
    Object.assign([], { text: "ignored" }),
    { text: false, thinking: 3 },
  ]) {
    assert.deepEqual(collectClaudeDelta(delta, state), { contentLength: 0, hasText: false });
  }
  assert.deepEqual(collectClaudeDelta({ text: "", thinking: "why" }, state), {
    contentLength: 3,
    hasText: true,
  });
  collectClaudeDelta({ text: "b" }, state);
  assert.deepEqual(state, { accumulatedContent: "ab", accumulatedReasoning: "why" });
});

test("tool names come from record blocks and attach only to the first message", () => {
  const names: string[] = [];
  const block = { type: "tool_use", name: " lookup " };
  for (const content_block of [Object.assign([], block), null, { ...block, name: 7 }]) {
    collectToolUseName(names, { type: "content_block_start", content_block });
  }
  assert.deepEqual(names, []);
  collectToolUseName(names, { type: "content_block_start", content_block: block });
  const seen: unknown[] = [];
  const finish = withToolUseNames(
    (payload: { responseBody: unknown }) => seen.push(payload),
    names
  );
  assert.ok(finish);
  const message = {};
  const later = { message };
  for (const choices of [null, {}, [null, later], [{ message: [] }, later]]) {
    finish({ responseBody: { choices } });
    assert.equal(Object.hasOwn(message, TOOL_USE_NAMES_FIELD), false);
  }
  finish({ responseBody: { choices: [later] } });
  assert.deepEqual(Object.getOwnPropertyDescriptor(message, TOOL_USE_NAMES_FIELD)?.value, [
    "lookup",
  ]);
  assert.equal(JSON.stringify(message), "{}");
  assert.equal(seen.length, 5);
});
