import test from "node:test";
import assert from "node:assert/strict";

const { openaiResponsesToOpenAIRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");

type Msg = Record<string, unknown>;

function translate(input: Msg[]): Msg[] {
  const result = openaiResponsesToOpenAIRequest(
    "gpt-4o",
    { model: "gpt-4o", input },
    false,
    null
  ) as { messages: Msg[] };
  return result.messages;
}

test("#23329: standalone send_message_to_thread handoff without call_id is preserved as user context", () => {
  const messages = translate([
    { type: "message", role: "user", content: [{ type: "input_text", text: "Reply BLUE" }] },
    {
      type: "function_call_output",
      name: "send_message_to_thread",
      call_id: "",
      output: "Correction: reply RED instead.",
    },
  ]);

  assert.equal(
    messages.some((m) => m.role === "tool"),
    false
  );
  const handoffMsg = messages.find(
    (m) =>
      m.role === "user" &&
      typeof m.content === "string" &&
      m.content.includes("send_message_to_thread") &&
      m.content.includes("Correction: reply RED instead.")
  );
  assert.ok(handoffMsg, "Expected send_message_to_thread handoff to be preserved as user context");
});

test("#23329: arbitrary empty-call_id function_call_output without a matching call remains dropped (#2893)", () => {
  const messages = translate([
    { type: "message", role: "user", content: [{ type: "input_text", text: "Reply BLUE" }] },
    {
      type: "function_call_output",
      name: "some_other_tool",
      call_id: "",
      output: "should still be dropped",
    },
  ]);

  assert.equal(messages.length, 1);
  assert.equal(messages[0].role, "user");
  assert.equal(JSON.stringify(messages).includes("should still be dropped"), false);
});

test("#23329: paired send_message_to_thread with valid call_id stays a normal tool message", () => {
  const messages = translate([
    { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
    {
      type: "function_call",
      call_id: "call_handoff_1",
      name: "send_message_to_thread",
      arguments: "{}",
    },
    {
      type: "function_call_output",
      name: "send_message_to_thread",
      call_id: "call_handoff_1",
      output: "delivered",
    },
  ]);

  const toolMsg = messages.find((m) => m.role === "tool");
  assert.deepEqual(toolMsg, {
    role: "tool",
    tool_call_id: "call_handoff_1",
    content: "delivered",
  });
});

test("#23329: a handoff between two pending calls does not take the oldest pending call's id", () => {
  const messages = translate([
    { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
    { type: "function_call", call_id: "c1", name: "lookup", arguments: "{}" },
    { type: "function_call", call_id: "c2", name: "lookup", arguments: "{}" },
    { type: "function_call_output", call_id: "c2", output: "out-2" },
    {
      type: "function_call_output",
      name: "send_message_to_thread",
      call_id: "",
      output: "Handoff: reply RED.",
    },
    { type: "function_call_output", call_id: "c1", output: "out-1" },
  ]);

  assert.deepEqual(
    messages.filter((m) => m.role === "tool"),
    [
      { role: "tool", tool_call_id: "c2", content: "out-2" },
      { role: "tool", tool_call_id: "c1", content: "out-1" },
    ]
  );
  const handoffMsg = messages.find(
    (m) =>
      m.role === "user" &&
      typeof m.content === "string" &&
      m.content.includes("send_message_to_thread") &&
      m.content.includes("Handoff: reply RED.")
  );
  assert.ok(handoffMsg, "Expected the handoff as user context, not as the output of c1");
});

test("#23329: a send_message_to_thread handoff without output does not throw and is dropped", () => {
  const messages = translate([
    { type: "message", role: "user", content: [{ type: "input_text", text: "Reply BLUE" }] },
    { type: "function_call_output", name: "send_message_to_thread", call_id: "" },
  ]);

  assert.equal(messages.length, 1);
  assert.equal(messages[0].role, "user");
  assert.equal(
    messages.some((m) => m.role === "tool"),
    false
  );
});

const delegation =
  "<codex_delegation>\n  <source_thread_id>parent</source_thread_id>\n  <input>Reply BLUE</input>\n</codex_delegation>";

for (const namespace of ["codex_tui", "codex_app"]) {
  test(`${namespace} create_thread delivers the initial task without a call_id`, () => {
    const messages = translate([
      { type: "message", role: "user", content: "Environment context" },
      {
        type: "function_call_output",
        namespace,
        name: "create_thread",
        output: delegation,
      },
    ]);

    assert.deepEqual(messages.slice(1), [
      { role: "user", content: `[Cross-thread handoff (create_thread)]\n${delegation}` },
    ]);
  });

  test(`${namespace} create_thread leaves a pending call available for its id-less output`, () => {
    const messages = translate([
      { type: "function_call", call_id: "c1", name: "lookup", arguments: "{}" },
      {
        type: "function_call_output",
        namespace,
        name: "create_thread",
        call_id: "",
        output: delegation,
      },
      { type: "function_call_output", output: "result" },
    ]);

    assert.deepEqual(
      messages.filter((m) => m.role === "tool"),
      [{ role: "tool", tool_call_id: "c1", content: "result" }]
    );
  });
}

test("ordinary create_thread results still pair with their call", () => {
  for (const result of [
    { namespace: "codex_tui", call_id: "c1", output: delegation },
    { namespace: "codex_tui", output: '{"threadId":"child"}' },
    { namespace: "codex_app", call_id: "c1", output: delegation },
    { namespace: "codex_app", output: '{"threadId":"child"}' },
    { namespace: "other", output: delegation },
  ]) {
    const messages = translate([
      { type: "function_call", call_id: "c1", name: "create_thread", arguments: "{}" },
      { type: "function_call_output", name: "create_thread", ...result },
    ]);
    assert.deepEqual(messages.at(-1), { role: "tool", tool_call_id: "c1", content: result.output });
  }
});
