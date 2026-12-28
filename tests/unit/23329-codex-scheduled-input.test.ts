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
    /^TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=function_call_output\/some_other_tool\/codex_app$/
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
    /^TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=custom_tool_call_output\/unknown\/none$/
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

test("#23329: several dropped empty-call_id outputs in one request emit one warning with the count", () => {
  const { warnings } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
      { type: "function_call_output", call_id: "", name: "first_tool", output: "one" },
      { type: "function_call_output", call_id: "", name: "second_tool", output: "two" },
      { type: "custom_tool_call_output", call_id: "", output: "three" },
      { type: "message", role: "tool", content: "four" },
    ])
  );

  const droppedWarnings = warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED"));
  assert.equal(droppedWarnings.length, 1, "one warning per request, not one per item");
  assert.match(droppedWarnings[0], /^TOOL_OUTPUT_DROPPED reason=empty_call_id count=4 items=/);
  assert.match(
    droppedWarnings[0],
    /items=function_call_output\/first_tool\/none,function_call_output\/second_tool\/none,custom_tool_call_output\/unknown\/none,tool_message\/unknown\/none$/
  );
});

test("#23329: the dropped warning lists at most five items and keeps the full count", () => {
  const input: Msg[] = [
    { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
  ];
  for (let i = 0; i < 7; i++) {
    input.push({ type: "function_call_output", call_id: "", name: `tool_${i}`, output: "x" });
  }
  const { warnings } = captureWarnings(() => translate(input));

  const droppedWarnings = warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED"));
  assert.equal(droppedWarnings.length, 1);
  assert.match(droppedWarnings[0], /count=7 /);
  const items = droppedWarnings[0].split(" items=")[1].split(",");
  assert.equal(items.length, 5);
  assert.deepEqual(
    items.map((entry) => entry.split("/")[1]),
    ["tool_0", "tool_1", "tool_2", "tool_3", "tool_4"]
  );
});

test("#23329: name and namespace are logged as short tokens of letters, digits and _.:-", () => {
  const { warnings } = captureWarnings(() =>
    translate([
      { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
      {
        type: "function_call_output",
        call_id: "",
        name: "bad name\nTOOL_OUTPUT_DROPPED forged=1 " + "a".repeat(100),
        namespace: "ns with spaces/and,commas",
        output: "secret-output-text",
      },
    ])
  );

  const droppedWarnings = warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED"));
  assert.equal(droppedWarnings.length, 1);
  const line = droppedWarnings[0];
  assert.equal(line.includes("\n"), false, "no line break reaches the log");
  assert.equal(line.includes("secret-output-text"), false, "the output is never logged");
  const [source, name, namespace] = line.split(" items=")[1].split("/");
  assert.equal(source, "function_call_output");
  for (const token of [name, namespace]) {
    assert.match(token, /^[A-Za-z0-9_.:-]{1,64}$/);
  }
  assert.equal(name.length, 64);
  assert.equal(name.startsWith("bad_name_TOOL_OUTPUT_DROPPED_forged"), true);
  assert.equal(namespace, "ns_with_spaces_and_commas");
});

test("#23329: a scheduled input between a pending call and its output keeps the call group adjacent", async () => {
  // Measure the body the request pipeline sends: translateRequest runs the per-format
  // translator and then repairs displaced tool results (translator/index.ts), as chatCore does.
  await import("../../open-sse/translator/bootstrap.ts");
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const { result: body } = captureWarnings(
    () =>
      translateRequest(
        "openai-responses",
        "openai",
        "gpt-4o",
        {
          model: "gpt-4o",
          input: [
            { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
            { type: "function_call", call_id: "c1", name: "lookup", arguments: "{}" },
            {
              type: "function_call_output",
              namespace: "agent",
              name: "automation_run",
              call_id: "",
              output: "Reply RED.",
            },
            { type: "function_call_output", call_id: "c1", output: "out" },
          ],
        },
        true,
        null,
        "openai",
        null
      ) as { messages: Msg[] }
  );
  const messages = body.messages;

  // Chat Completions needs the tool result right after the assistant turn that called it;
  // the scheduled input may only come after the call group.
  assert.deepEqual(
    messages.map((m) => m.role),
    ["user", "assistant", "tool", "user"]
  );
  assert.equal(messages[2].tool_call_id, "c1");
  assert.equal(String(messages[3].content).startsWith("[Scheduled input (automation_run)]"), true);
});

/** The messages translateRequest sends for `input`, and the drop warnings it logged. */
async function sendThroughPipeline(input: Msg[]): Promise<{ messages: Msg[]; dropped: string[] }> {
  await import("../../open-sse/translator/bootstrap.ts");
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const { result, warnings } = captureWarnings(
    () =>
      translateRequest(
        "openai-responses",
        "openai",
        "gpt-4o",
        { model: "gpt-4o", input },
        true,
        null,
        "openai",
        null
      ) as { messages: Msg[] }
  );
  return {
    messages: result.messages,
    dropped: warnings.filter((w) => w.startsWith("TOOL_OUTPUT_DROPPED")),
  };
}

const USER_TURN: Msg = {
  type: "message",
  role: "user",
  content: [{ type: "input_text", text: "Reply BLUE" }],
};

test('#23329: a dropped role:"tool" message with an empty tool_call_id is reported as tool_message', async () => {
  const { messages, dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    { type: "message", role: "tool", tool_call_id: "", content: "role tool text" },
  ]);

  assert.deepEqual(
    messages.map((m) => m.role),
    ["user"]
  );
  assert.equal(JSON.stringify(messages).includes("role tool text"), false);
  assert.deepEqual(dropped, [
    "TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=tool_message/unknown/none",
  ]);
});

for (const [label, output] of [
  ["an empty output", { output: "" }],
  ["a whitespace-only output", { output: " \n " }],
  ["an empty list of parts", { output: [] }],
  ["no output", {}],
] as [string, Msg][]) {
  test(`#23329: an automation_run input with ${label} is dropped with a warning`, async () => {
    const { messages, dropped } = await sendThroughPipeline([
      structuredClone(USER_TURN),
      {
        type: "function_call_output",
        namespace: "agent",
        name: "automation_run",
        call_id: "",
        ...output,
      },
    ]);

    assert.deepEqual(
      messages.map((m) => m.role),
      ["user"]
    );
    assert.equal(JSON.stringify(messages).includes("Scheduled input"), false);
    assert.deepEqual(dropped, [
      "TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=function_call_output/automation_run/agent",
    ]);
  });
}

test("#23329: a whitespace-only call_id counts as empty when an output is dropped", async () => {
  const { messages, dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    { type: "function_call_output", name: "some_other_tool", call_id: "   ", output: "blank id" },
  ]);

  assert.deepEqual(
    messages.map((m) => m.role),
    ["user"]
  );
  assert.equal(JSON.stringify(messages).includes("blank id"), false);
  assert.deepEqual(dropped, [
    "TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=function_call_output/some_other_tool/none",
  ]);
});

test("#23329: a scheduled input with a whitespace-only call_id keeps the text and image parts", async () => {
  const imageUrl = "data:image/png;base64,iVBORw0KGgo=";
  const { messages, dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    {
      type: "function_call_output",
      namespace: "agent",
      name: "automation_run",
      call_id: "   ",
      output: [
        { type: "input_text", text: "Describe this image." },
        { type: "input_image", image_url: imageUrl },
      ],
    },
  ]);

  assert.equal(
    messages.some((m) => m.role === "tool"),
    false
  );
  const scheduledIndex = messages.findIndex(
    (m) =>
      m.role === "user" &&
      typeof m.content === "string" &&
      m.content.startsWith("[Scheduled input (automation_run)]\nDescribe this image.")
  );
  assert.notEqual(scheduledIndex, -1, "the text parts are kept as labelled user context");
  assert.equal(
    String(messages[scheduledIndex].content).includes(imageUrl),
    false,
    "the image is not inlined as text"
  );
  const imageMessage = messages[scheduledIndex + 1];
  assert.equal(imageMessage?.role, "user");
  assert.deepEqual(
    (imageMessage.content as { image_url?: { url?: string } }[]).map((part) => part.image_url?.url),
    [imageUrl]
  );
  assert.deepEqual(dropped, []);
});

test("#23329: control characters in name or namespace never reach the log", async () => {
  const { dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    {
      type: "function_call_output",
      name: "tool\r\n\u001b[31mred",
      namespace: "ns\u0000\u2028x",
      call_id: "",
      output: "x",
    },
  ]);

  assert.deepEqual(dropped, [
    "TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=function_call_output/tool____31mred/ns__x",
  ]);
});

test("#23329: an automation_run input with a null output is dropped with a warning", async () => {
  const { messages, dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    {
      type: "function_call_output",
      namespace: "agent",
      name: "automation_run",
      call_id: "",
      output: null,
    },
  ]);

  assert.deepEqual(
    messages.map((m) => m.role),
    ["user"]
  );
  assert.equal(JSON.stringify(messages).includes("Scheduled input"), false);
  assert.deepEqual(dropped, [
    "TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=function_call_output/automation_run/agent",
  ]);
});

test("#23329: a null automation_run output does not take the place of a pending call's output", async () => {
  const { messages, dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    { type: "function_call", call_id: "c1", name: "lookup", arguments: "{}" },
    {
      type: "function_call_output",
      namespace: "agent",
      name: "automation_run",
      call_id: "",
      output: null,
    },
    { type: "function_call_output", call_id: "c1", output: "out" },
  ]);

  assert.deepEqual(
    messages.map((m) => m.role),
    ["user", "assistant", "tool"]
  );
  assert.equal(messages[2].tool_call_id, "c1");
  assert.equal(messages[2].content, "out");
  assert.deepEqual(dropped, [
    "TOOL_OUTPUT_DROPPED reason=empty_call_id count=1 items=function_call_output/automation_run/agent",
  ]);
});

test('#23329: an automation_run input whose output is the text "null" still reaches the model', async () => {
  const { messages, dropped } = await sendThroughPipeline([
    structuredClone(USER_TURN),
    {
      type: "function_call_output",
      namespace: "agent",
      name: "automation_run",
      call_id: "",
      output: "null",
    },
  ]);

  assert.equal(
    messages.some(
      (m) => m.role === "user" && m.content === "[Scheduled input (automation_run)]\nnull"
    ),
    true
  );
  assert.deepEqual(dropped, []);
});
