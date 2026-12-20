import test from "node:test";
import assert from "node:assert/strict";

import { initState } from "../../open-sse/translator/index.ts";
import { openaiToOpenAIResponsesResponse } from "../../open-sse/translator/response/openai-responses.ts";
import { collectToolChoiceToolNames } from "../../open-sse/translator/response/openai-responses/declaredToolName.ts";
import { isRetainedBudgetExceeded } from "../../open-sse/utils/streamRetainedBudget.ts";

// #23658: tool calls a model writes into delta.content as XML must reach a Responses
// client as function_call items, not as visible output_text — but only for the request's
// tools, only on a normally finished turn, and never twice.

type Chunk = Record<string, unknown>;
type Event = { event: string; data: Record<string, unknown> };
type OutputItem = { type?: string; name?: string; arguments?: string; call_id?: string };
type RunOptions = {
  finishDelta?: Chunk;
  finish?: string | null;
  tools?: string[] | null;
  toolChoice?: unknown;
};

const usage = { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 };
const chunk = (delta: Chunk, finish: string | null = null, extra: Chunk = {}): Chunk => ({
  id: "c1",
  object: "chat.completion.chunk",
  model: "m",
  choices: [{ index: 0, delta, finish_reason: finish }],
  ...extra,
});

/**
 * Build an ATEM-dialect tool call the way Muse writes it.
 *
 * @param name - Tool name.
 * @param cmd - Value of the `cmd` parameter.
 * @returns The markup.
 */
const atemCall = (name: string, cmd: string): string =>
  `<atem:function_calls>\n<atem:invoke name="${name}">\n` +
  `<atem:parameter name="cmd">${cmd}</atem:parameter>\n</atem:invoke>\n</atem:function_calls>`;

const ATEM_CALL = atemCall("exec_command", "echo hello");

/**
 * Feed content chunks then (unless `finish` is null) a finish chunk through the
 * Chat -> Responses translator. A null `finish` ends the stream with an EOF flush instead.
 *
 * @param contents - The delta.content of each content chunk, in order.
 * @param options - Finish delta, finish reason, the request's declared tool names and its
 *   tool_choice (wired into the state the way the stream does it).
 * @returns Every event the translator emitted, plus the translator state.
 */
function run(
  contents: string[],
  {
    finishDelta = {},
    finish = "stop",
    tools = ["exec_command", "read_file"],
    toolChoice,
  }: RunOptions = {}
): { events: Event[]; state: Record<string, unknown> } {
  const state = initState("openai-responses") as Record<string, unknown>;
  if (tools) state.declaredToolNames = new Set(tools);
  if (toolChoice !== undefined) {
    state.toolChoiceToolNames = collectToolChoiceToolNames({ tool_choice: toolChoice });
  }
  const events: Event[] = [];
  const feed = (c: Chunk | null) =>
    events.push(...((openaiToOpenAIResponsesResponse(c, state) ?? []) as Event[]));
  for (const content of contents) feed(chunk({ content }));
  feed(finish === null ? null : chunk(finishDelta, finish, { usage }));
  return { events, state };
}

/**
 * Join the text of every output_text delta.
 *
 * @param events - Translator events.
 * @returns The text a Responses client would display.
 */
function visibleText(events: Event[]): string {
  return events
    .filter((e) => e.event === "response.output_text.delta")
    .map((e) => String(e.data.delta))
    .join("");
}

/**
 * Read the function_call items of the terminal response event.
 *
 * @param events - Translator events.
 * @returns The function_call output items.
 */
function terminalFunctionCalls(events: Event[]): OutputItem[] {
  const terminal = events.find((e) =>
    ["response.completed", "response.incomplete", "response.failed"].includes(e.event)
  );
  assert.ok(terminal, "the stream ends with a terminal event");
  const response = terminal.data.response as { output: OutputItem[] };
  return response.output.filter((item) => item.type === "function_call");
}

const structuredExec = {
  tool_calls: [
    {
      index: 0,
      id: "call_1",
      type: "function",
      function: { name: "exec_command", arguments: '{"cmd":"echo hello"}' },
    },
  ],
};

test("an ATEM tool call in content becomes a function_call item (#23658)", () => {
  const { events, state } = run([ATEM_CALL]);
  assert.equal(visibleText(events), "");
  const calls = terminalFunctionCalls(events);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "exec_command");
  assert.deepEqual(JSON.parse(String(calls[0].arguments)), { cmd: "echo hello" });
  assert.equal(state.finishReason, "tool_calls");
});

test("a tool call split mid-tag across chunks is converted and never leaks (#23658)", () => {
  const cut = ATEM_CALL.indexOf("em:invoke");
  const { events } = run(["Running it now.\n<at", ATEM_CALL.slice(3, cut), ATEM_CALL.slice(cut)]);
  assert.equal(visibleText(events).trim(), "Running it now.");
  const calls = terminalFunctionCalls(events);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "exec_command");
});

test("prose before the tool call stays as message text (#23658)", () => {
  const { events } = run(["Let me check.\n", ATEM_CALL]);
  assert.equal(visibleText(events).trim(), "Let me check.");
  assert.equal(terminalFunctionCalls(events).length, 1);
});

test("a textual copy of a structured tool call is not emitted twice (#23658)", () => {
  const { events } = run([ATEM_CALL], { finishDelta: structuredExec });
  const calls = terminalFunctionCalls(events);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].call_id, "call_1");
});

test("a distinct textual call next to a structured call is kept (#23658)", () => {
  const { events } = run([atemCall("read_file", "README.md")], { finishDelta: structuredExec });
  const calls = terminalFunctionCalls(events);
  assert.deepEqual(calls.map((c) => c.name).sort(), ["exec_command", "read_file"]);
  assert.equal(new Set(calls.map((c) => c.call_id)).size, 2);
});

for (const [label, args] of [
  ["malformed JSON", '{"cmd": "echo'],
  ["a JSON array", "[]"],
]) {
  test(`a same-name call stays text when the structured arguments are ${label} (#23658)`, () => {
    const unreadable = {
      tool_calls: [
        {
          index: 0,
          id: "call_1",
          type: "function",
          function: { name: "exec_command", arguments: args },
        },
      ],
    };
    const { events } = run([atemCall("exec_command", "ls")], { finishDelta: unreadable });
    const calls = terminalFunctionCalls(events);
    assert.equal(calls.length, 1, "only the structured call is a function_call");
    assert.equal(calls[0].call_id, "call_1");
    assert.match(visibleText(events), /<invoke name="exec_command">[\s\S]*ls/);
  });
}

test("calls completed in separate chunks get distinct call ids (#23658)", () => {
  const { events } = run([ATEM_CALL, atemCall("exec_command", "ls")]);
  const calls = terminalFunctionCalls(events);
  assert.equal(calls.length, 2);
  assert.equal(new Set(calls.map((c) => c.call_id)).size, 2);
});

test("a call to a tool the request did not declare stays text (#23658)", () => {
  const { events, state } = run([atemCall("delete_everything", "now")]);
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /<invoke name="delete_everything">/);
  assert.equal(state.finishReason, "stop");
});

test("without declared tools the text passes through unchanged and in place (#23658)", () => {
  const contents = ["Example:\n", ATEM_CALL, "\nThat is how a call looks."];
  const { events, state } = run(contents, { tools: null });
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.equal(visibleText(events), contents.join(""));
  assert.equal(state.finishReason, "stop");
});

test('tool_choice "none" leaves the textual call as text, unchanged and in place (#23658)', () => {
  const contents = ["Example:\n", ATEM_CALL, "\nDone."];
  const { events, state } = run(contents, { toolChoice: "none" });
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.equal(visibleText(events), contents.join(""));
  assert.equal(state.finishReason, "stop");
});

test("an allowed_tools choice keeps a call to a tool it does not list as text (#23658)", () => {
  const toolChoice = {
    type: "allowed_tools",
    allowed_tools: { mode: "auto", tools: [{ type: "function", function: { name: "read_file" } }] },
  };
  const { events, state } = run([ATEM_CALL], { toolChoice });
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /<invoke name="exec_command">[\s\S]*echo hello/);
  assert.equal(state.finishReason, "stop");

  const allowed = run([atemCall("read_file", "README.md")], { toolChoice });
  assert.deepEqual(
    terminalFunctionCalls(allowed.events).map((c) => c.name),
    ["read_file"]
  );
});

test("a forced function keeps a call to any other tool as text (#23658)", () => {
  const toolChoice = { type: "function", function: { name: "read_file" } };
  const { events, state } = run([ATEM_CALL], { toolChoice });
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /<invoke name="exec_command">[\s\S]*echo hello/);
  assert.equal(state.finishReason, "stop");

  const forced = run([atemCall("read_file", "README.md")], { toolChoice });
  assert.deepEqual(
    terminalFunctionCalls(forced.events).map((c) => c.name),
    ["read_file"]
  );
});

test("a Claude-shaped forced tool keeps a call to any other tool as text (#23658)", () => {
  const toolChoice = { type: "tool", name: "read_file" };
  const { events } = run([ATEM_CALL], { toolChoice });
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /<invoke name="exec_command">[\s\S]*echo hello/);

  const forced = run([atemCall("read_file", "README.md")], { toolChoice });
  assert.deepEqual(
    terminalFunctionCalls(forced.events).map((c) => c.name),
    ["read_file"]
  );
});

test("a tool only the identity ledger knows is not promoted when tools[] omits it (#23658)", () => {
  // A Responses allowed_tools choice reaches the stream as a narrowed tools[]; the
  // namespace identity ledger still lists the tools it filtered out.
  const state = initState("openai-responses") as Record<string, unknown>;
  state.declaredToolNames = new Set(["read_file"]);
  state.requestToolIdentityMap = new Map([
    ["ns__exec_command", { namespace: "ns", name: "exec_command" }],
  ]);
  const events: Event[] = [];
  const feed = (c: Chunk) =>
    events.push(...((openaiToOpenAIResponsesResponse(c, state) ?? []) as Event[]));
  feed(chunk({ content: atemCall("ns__exec_command", "ls") }));
  feed(chunk({}, "stop", { usage }));
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /<invoke name="ns__exec_command">/);
});

test("collectToolChoiceToolNames reads every tool_choice shape (#23658)", () => {
  const names = (toolChoice: unknown) => {
    const set = collectToolChoiceToolNames({ tool_choice: toolChoice });
    return set ? [...set].sort() : null;
  };
  assert.deepEqual(names("none"), []);
  assert.equal(names("auto"), null);
  assert.equal(names("required"), null);
  assert.equal(names(undefined), null);
  assert.deepEqual(names({ type: "function", function: { name: "a" } }), ["a"]);
  assert.deepEqual(names({ type: "function", name: "a" }), ["a"]);
  // Claude-shaped forced tool, as translated for a Claude-format upstream.
  assert.deepEqual(names({ type: "tool", name: "a" }), ["a"]);
  assert.equal(names({ type: "any" }), null);
  assert.deepEqual(
    names({
      type: "allowed_tools",
      allowed_tools: { mode: "auto", tools: [{ function: { name: "b" } }] },
    }),
    ["b"]
  );
  assert.deepEqual(
    names({ type: "allowed_tools", mode: "required", tools: [{ type: "function", name: "c" }] }),
    ["c"]
  );
});

test("a truncated turn delivers the textual call as text, not as a call (#23658)", () => {
  const { events, state } = run([ATEM_CALL], { finish: "length" });
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /echo hello/);
  assert.equal(state.finishReason, "length");
});

test("an early EOF delivers the textual call as text, not as a call (#23658)", () => {
  const { events } = run([ATEM_CALL], { finish: null });
  assert.ok(events.some((e) => e.event === "response.failed"));
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.match(visibleText(events), /echo hello/);
});

test("an unfinished tag held at the end of the turn is released as text (#23658)", () => {
  const { events, state } = run(["See the <inv"]);
  assert.equal(visibleText(events), "See the <inv");
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.equal(state.finishReason, "stop");
});

test("plain text without markup is unchanged (#23658)", () => {
  const { events, state } = run(["Hello ", "world"]);
  assert.equal(visibleText(events), "Hello world");
  assert.equal(terminalFunctionCalls(events).length, 0);
  assert.equal(state.finishReason, "stop");
});

test("held tool-call markup is charged to the retained-state budget (#23658)", () => {
  const previous = process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES;
  process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES = "16";
  try {
    const state = initState("openai-responses") as Record<string, unknown>;
    state.declaredToolNames = new Set(["exec_command"]);
    openaiToOpenAIResponsesResponse(
      chunk({ content: `<invoke name="exec_command">\n<parameter name="cmd">${"x".repeat(64)}` }),
      state
    );
    assert.equal(isRetainedBudgetExceeded(state), true);
  } finally {
    if (previous === undefined) delete process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES;
    else process.env.OMNIROUTE_MAX_STREAM_RETAINED_BYTES = previous;
  }
});
