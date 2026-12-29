import test from "node:test";
import assert from "node:assert/strict";

const { classifyChoicelessErrorFrame } = await import("../../open-sse/utils/streamErrorFormat.ts");

// The text of a choice-less frame's `detail` is read to a bounded depth: a hostile or broken
// gateway cannot make the walk run out of stack.

test("a deeply nested detail does not overflow the stack and still yields a message", () => {
  let detail: unknown = { msg: "deep failure" };
  for (let depth = 0; depth < 20000; depth++) detail = [detail];
  const frame = classifyChoicelessErrorFrame({ detail });
  assert.ok(frame, "the frame is still an error frame");
  assert.ok(frame.message.length > 0);
  assert.ok(frame.message.length < 2000, "the message stays short");
});

test("a wide detail list keeps a bounded message", () => {
  const detail = Array.from({ length: 5000 }, (_, i) => ({ msg: `field ${i} is wrong` }));
  const frame = classifyChoicelessErrorFrame({ detail });
  assert.ok(frame);
  assert.match(frame.message, /field 0 is wrong/);
  assert.ok(frame.message.length < 2000, "the message stays short");
});

test("a normal detail list is joined as before", () => {
  const frame = classifyChoicelessErrorFrame({
    detail: [{ msg: "first" }, { msg: "second" }],
  });
  assert.equal(frame?.message, "first; second");
});
