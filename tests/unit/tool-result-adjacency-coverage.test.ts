import test from "node:test";
import assert from "node:assert/strict";

const { enforceToolResultAdjacency } =
  await import("../../open-sse/translator/request/openai-to-claude/toolResultAdjacency.ts");

// Pins the ordering-repair contract: a tool_result that arrives in a later user turn
// (after intervening user text, as OpenAI-compatible clients send it) is moved to sit
// immediately after the assistant turn holding the matching tool_use.
test("enforceToolResultAdjacency: moves a tool_result adjacent to its tool_use turn", () => {
  const out = enforceToolResultAdjacency([
    { role: "assistant", content: [{ type: "tool_use", id: "A", name: "f", input: {} }] },
    { role: "user", content: [{ type: "text", text: "wait" }] },
    { role: "user", content: [{ type: "tool_result", tool_use_id: "A", content: "ok" }] },
  ]);
  assert.equal(out.length, 3);
  assert.equal(out[0].role, "assistant");
  assert.equal(out[1].content[0].type, "tool_result");
  assert.equal(out[1].content[0].tool_use_id, "A");
  assert.equal(out[2].content[0].text, "wait");
});

// An unmatched tool_result (no assistant tool_use with that id) is preserved as text,
// never silently dropped, so the Claude-format pass still sees the content.
test("enforceToolResultAdjacency: converts an unmatched tool_result to unpaired text", () => {
  const out = enforceToolResultAdjacency([
    { role: "user", content: [{ type: "tool_result", tool_use_id: "ghost", content: "x" }] },
  ]);
  assert.equal(out.length, 1);
  assert.equal(out[0].content[0].type, "text");
  assert.ok(String(out[0].content[0].text).includes("[Unpaired tool result ghost]"));
});

test("parallel results follow call order while unrelated user text stays in place", () => {
  const assistant = {
    role: "assistant",
    content: [
      { type: "text", text: "checking" },
      { type: "tool_use", id: "A", name: "first", input: {} },
      { type: "tool_use", id: "B", name: "second", input: {} },
    ],
  };
  const first = { type: "tool_result", tool_use_id: "A", content: "one" };
  const second = { type: "tool_result", tool_use_id: "B", content: "two" };
  const note = { type: "text", text: "continue" };
  const pending = {
    role: "assistant",
    content: [{ type: "tool_use", id: "C", name: "third", input: {} }],
  };
  const out = enforceToolResultAdjacency([
    assistant,
    { role: "user", content: [second, note, first] },
    pending,
  ]);
  assert.deepEqual(out, [
    assistant,
    { role: "user", content: [first, second] },
    { role: "user", content: [note] },
    pending,
  ]);
});

test("a missing result id cannot consume a pending call or discard the returned text", () => {
  const assistant = {
    role: "assistant",
    content: [{ type: "tool_use", id: "A", name: "lookup", input: {} }],
  };
  const valid = { type: "tool_result", tool_use_id: "A", content: "matched" };
  const unpaired = { type: "tool_result", content: [{ type: "text", text: "unmatched" }] };
  assert.deepEqual(
    enforceToolResultAdjacency([assistant, { role: "user", content: [unpaired, valid] }]),
    [
      assistant,
      { role: "user", content: [valid] },
      {
        role: "user",
        content: [{ type: "text", text: "[Unpaired tool result unknown]\nunmatched" }],
      },
    ]
  );
});

test("a repeated call id in one turn leaves the second result visible as unpaired text", () => {
  const out = enforceToolResultAdjacency([
    {
      role: "assistant",
      content: [
        { type: "tool_use", id: "A", name: "first", input: {} },
        { type: "tool_use", id: "A", name: "second", input: {} },
      ],
    },
    {
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: "A", content: "first output" },
        { type: "tool_result", tool_use_id: "A", content: "second output" },
      ],
    },
  ]);
  assert.deepEqual(out.at(-1), {
    role: "user",
    content: [{ type: "text", text: "[Unpaired tool result A]\nsecond output" }],
  });
});
