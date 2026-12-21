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

function captureWarnings<T>(fn: () => T): { result: T; warnings: string[] } {
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => warnings.push(args.join(" "));
  try {
    return { result: fn(), warnings };
  } finally {
    console.warn = originalWarn;
  }
}

test("#23329: standalone agent.automation_run input without call_id is preserved as user context", () => {
  const { result: messages, warnings } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "Reply BLUE" }] },
      {
        type: "function_call_output",
        namespace: "agent",
        name: "automation_run",
        call_id: "",
        output:
          "<heartbeat><automation_id>daily</automation_id><instructions>Reply RED.</instructions></heartbeat>",
      },
    ])
  );

  assert.equal(
    messages.some((m) => m.role === "tool"),
    false
  );
  const scheduled = messages.find(
    (m) =>
      m.role === "user" &&
      typeof m.content === "string" &&
      m.content.includes("automation_run") &&
      m.content.includes("Reply RED.")
  );
  assert.ok(scheduled, "Expected automation_run input to be preserved as user context");
  assert.equal(
    warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED")).length,
    0,
    "a preserved scheduled input must not be reported as dropped"
  );
});

test("#23329: automation_run without the agent namespace is not treated as scheduled input", () => {
  const { result: messages } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "Reply BLUE" }] },
      {
        type: "function_call_output",
        namespace: "codex_app",
        name: "automation_run",
        call_id: "",
        output: "should be dropped",
      },
    ])
  );

  assert.equal(messages.length, 1);
  assert.equal(JSON.stringify(messages).includes("should be dropped"), false);
});

test("#23329: automation_run that carries a valid call_id stays a normal tool message", () => {
  const { result: messages } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
      {
        type: "function_call",
        call_id: "call_sched_1",
        namespace: "agent",
        name: "automation_run",
        arguments: "{}",
      },
      {
        type: "function_call_output",
        call_id: "call_sched_1",
        namespace: "agent",
        name: "automation_run",
        output: "ran",
      },
    ])
  );

  assert.deepEqual(
    messages.filter((m) => m.role === "tool"),
    [{ role: "tool", tool_call_id: "call_sched_1", content: "ran" }]
  );
});

test("#23329: an unpaired empty-call_id output that is dropped emits a structured warning", () => {
  const { result: messages, warnings } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "Reply BLUE" }] },
      {
        type: "function_call_output",
        namespace: "codex_app",
        name: "some_other_tool",
        call_id: "",
        output: "dropped text",
      },
    ])
  );

  assert.equal(JSON.stringify(messages).includes("dropped text"), false);
  const droppedWarnings = warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED"));
  assert.equal(droppedWarnings.length, 1);
  assert.match(
    droppedWarnings[0],
    /^TOOL_OUTPUT_DROPPED reason=empty_call_id source=function_call_output name=some_other_tool namespace=codex_app$/
  );
  assert.equal(
    droppedWarnings[0].includes("dropped text"),
    false,
    "the warning must not echo the tool output content"
  );
});

test("#23329: a dropped empty-call_id custom_tool_call_output also warns", () => {
  const { warnings } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] },
      { type: "custom_tool_call", call_id: "", name: "apply_patch", input: "x" },
      { type: "custom_tool_call_output", call_id: "", output: "patched text" },
    ])
  );

  const droppedWarnings = warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED"));
  assert.equal(droppedWarnings.length, 1);
  assert.match(
    droppedWarnings[0],
    /^TOOL_OUTPUT_DROPPED reason=empty_call_id source=custom_tool_call_output name=unknown namespace=none$/
  );
});

test("#23329: paired tool outputs emit no dropped warning", () => {
  const { warnings } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
      { type: "function_call", call_id: "c1", name: "lookup", arguments: "{}" },
      { type: "function_call_output", call_id: "c1", output: "out" },
    ])
  );

  assert.equal(warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED")).length, 0);
});
