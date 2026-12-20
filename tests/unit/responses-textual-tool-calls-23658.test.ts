import test from "node:test";
import assert from "node:assert/strict";

import { initState } from "../../open-sse/translator/index.ts";
import { openaiToOpenAIResponsesResponse } from "../../open-sse/translator/response/openai-responses.ts";

// #23658: tool calls a model writes into delta.content as XML must reach a Responses
// client as function_call items, not as visible output_text.

type Chunk = Record<string, unknown>;
type Event = { event: string; data: Record<string, unknown> };
type OutputItem = { type?: string; name?: string; arguments?: string; content?: unknown };

const usage = { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 };
const chunk = (delta: Chunk, finish: string | null = null, extra: Chunk = {}): Chunk => ({
  id: "c1",
  object: "chat.completion.chunk",
  model: "m",
  choices: [{ index: 0, delta, finish_reason: finish }],
  ...extra,
});

const ATEM_CALL =
  '<atem:function_calls>\n<atem:invoke name="exec_command">\n' +
  '<atem:parameter name="cmd">echo hello</atem:parameter>\n</atem:invoke>\n</atem:function_calls>';

/**
 * Feed content chunks then a finish chunk through the Chat -> Responses translator.
 *
 * @param contents - The delta.content of each content chunk, in order.
 * @param finishDelta - Extra delta fields for the finish chunk (for example tool_calls).
 * @returns Every event the translator emitted, plus the translator state.
 */
function run(
  contents: string[],
  finishDelta: Chunk = {}
): { events: Event[]; state: Record<string, unknown> } {
  const state = initState("openai-responses") as Record<string, unknown>;
  const events: Event[] = [];
  for (const content of contents) {
    events.push(...((openaiToOpenAIResponsesResponse(chunk({ content }), state) ?? []) as Event[]));
  }
  const finish = chunk(finishDelta, "stop", { usage });
  events.push(...((openaiToOpenAIResponsesResponse(finish, state) ?? []) as Event[]));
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
 * Read the function_call items of the terminal response.completed event.
 *
 * @param events - Translator events.
 * @returns The function_call output items.
 */
function completedFunctionCalls(events: Event[]): OutputItem[] {
  const completed = events.find((e) => e.event === "response.completed");
  assert.ok(completed, "the stream completes");
  const response = completed.data.response as { output: OutputItem[] };
  return response.output.filter((item) => item.type === "function_call");
}

test("an ATEM tool call in content becomes a function_call item (#23658)", () => {
  const { events, state } = run([ATEM_CALL]);
  assert.equal(visibleText(events), "");
  const calls = completedFunctionCalls(events);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "exec_command");
  assert.deepEqual(JSON.parse(String(calls[0].arguments)), { cmd: "echo hello" });
  assert.equal(state.finishReason, "tool_calls");
});

test("a tool call split mid-tag across chunks is converted and never leaks (#23658)", () => {
  const cut = ATEM_CALL.indexOf("em:invoke");
  const { events } = run(["Running it now.\n<at", ATEM_CALL.slice(3, cut), ATEM_CALL.slice(cut)]);
  assert.equal(visibleText(events).trim(), "Running it now.");
  const calls = completedFunctionCalls(events);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "exec_command");
});

test("prose before the tool call stays as message text (#23658)", () => {
  const { events } = run(["Let me check.\n", ATEM_CALL]);
  assert.equal(visibleText(events).trim(), "Let me check.");
  assert.equal(completedFunctionCalls(events).length, 1);
});

test("a textual copy of a structured tool call is not emitted twice (#23658)", () => {
  const structured = {
    tool_calls: [
      {
        index: 0,
        id: "call_1",
        type: "function",
        function: { name: "exec_command", arguments: '{"cmd":"echo hello"}' },
      },
    ],
  };
  const { events } = run([ATEM_CALL], structured);
  const calls = completedFunctionCalls(events);
  assert.equal(calls.length, 1);
  assert.equal((calls[0] as { call_id?: string }).call_id, "call_1");
});

test("an unfinished tag held at the end of the turn is released as text (#23658)", () => {
  const { events, state } = run(["See the <inv"]);
  assert.equal(visibleText(events), "See the <inv");
  assert.equal(completedFunctionCalls(events).length, 0);
  assert.equal(state.finishReason, "stop");
});

test("plain text without markup is unchanged (#23658)", () => {
  const { events, state } = run(["Hello ", "world"]);
  assert.equal(visibleText(events), "Hello world");
  assert.equal(completedFunctionCalls(events).length, 0);
  assert.equal(state.finishReason, "stop");
});
