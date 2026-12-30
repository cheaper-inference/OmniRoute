import assert from "node:assert/strict";
import test from "node:test";

import { MAX_INPUT_CHARS } from "../../open-sse/executors/notrack-web/constants.ts";
import {
  messagesToInput,
  messagesToInputWithTools,
  renderMessageLine,
} from "../../open-sse/executors/notrack-web/messages.ts";

test("notrack-web: rendering skips blank messages and preserves named speakers", () => {
  assert.equal(messagesToInput([]), "");
  assert.equal(
    messagesToInput([
      { role: "system", content: "  " },
      { role: "user", content: " question " },
    ]),
    "question"
  );
  assert.equal(
    messagesToInputWithTools(
      [
        { role: "user", name: "Ada", content: " question " },
        { role: "assistant", content: "  ", tool_calls: [] },
        { role: "assistant", name: "Lee", content: " answer " },
      ],
      ""
    ),
    "[User(Ada)]\nquestion\n\n[Assistant(Lee)]\nanswer"
  );
});

test("notrack-web: rendering labels tool results by name, call ID or an unknown marker", () => {
  const result = { role: "tool", content: " result " };
  assert.equal(renderMessageLine(result), "[Tool Result: ?]\nresult");
  const identified = { ...result, tool_call_id: "call_1" };
  assert.equal(renderMessageLine(identified), "[Tool Result: call_1]\nresult");
  assert.equal(
    renderMessageLine({ ...identified, name: "lookup" }),
    "[Tool Result: lookup]\nresult"
  );
});

test("notrack-web: rendering keeps incomplete tool calls in order before assistant text", () => {
  const rendered = renderMessageLine({
    role: "assistant",
    tool_calls: [{}, { function: { name: "lookup" } }],
    content: " follow-up ",
  });
  assert.deepEqual(rendered?.split("\n\n"), [
    "[Assistant]",
    '<\u200btool_call>{"name":"","arguments":{}}</\u200btool_call>',
    '<\u200btool_call>{"name":"lookup","arguments":{}}</\u200btool_call>',
    "follow-up",
  ]);
});

test("notrack-web: rendering preserves the exact limit and both ends of oversized input", () => {
  const exact = "x".repeat(MAX_INPUT_CHARS);
  assert.equal(messagesToInput([{ role: "user", content: exact }]), exact);
  const user = { role: "user", content: "first" + exact + "last" };
  for (const rendered of [
    messagesToInput([user]),
    messagesToInputWithTools([user], "instructions"),
  ]) {
    assert.ok(rendered.length <= MAX_INPUT_CHARS);
    assert.ok(rendered.includes("first"));
    assert.ok(rendered.includes("[…truncated…]"));
    assert.ok(rendered.endsWith("last"));
  }
  const combined = messagesToInput([
    { role: "system", content: exact },
    { role: "user", content: "latest" },
  ]);
  assert.ok(combined.length <= MAX_INPUT_CHARS);
  assert.ok(combined.endsWith("latest"));
});
