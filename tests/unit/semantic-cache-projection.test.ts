import assert from "node:assert/strict";
import test from "node:test";

import { isCompleteTextProjection } from "../../open-sse/services/cache/semanticProjection.ts";

const text = { type: "text", text: "hello" };
const message = { role: "user", content: [text, { type: "input_text", text: "world" }] };

test("plain text and fully represented message content can be projected", () => {
  assert.equal(isCompleteTextProjection("hello", 1, true), true);
  assert.equal(
    isCompleteTextProjection(
      [message, { type: "message", role: "assistant", content: "ok" }],
      2,
      true
    ),
    true
  );
  assert.equal(isCompleteTextProjection([{ role: "user", content: [] }], 0, false), true);
});

test("one malformed or unrepresented part prevents a complete projection", () => {
  for (const part of [
    null,
    false,
    [],
    {},
    { type: "image", text: "x" },
    { type: "text", text: 42 },
    { ...text, extra: true },
  ]) {
    assert.equal(
      isCompleteTextProjection([{ role: "user", content: [text, part] }], 1, false),
      false
    );
  }
});

test("unknown message fields and non-message items prevent projection", () => {
  for (const item of [
    null,
    1,
    [],
    { ...message, tool_calls: [] },
    { ...message, type: "function_call" },
  ]) {
    assert.equal(isCompleteTextProjection([message, item], 0, false), false);
  }
});

test("history depth and instruction exclusion apply to the entire conversation", () => {
  for (const role of ["system", "developer"]) {
    const entries = [{ role, content: "rules" }, message];
    assert.equal(isCompleteTextProjection(entries, 1, false), false);
    assert.equal(isCompleteTextProjection(entries, 2, true), false);
    assert.equal(isCompleteTextProjection(entries, 2, false), true);
  }
});
