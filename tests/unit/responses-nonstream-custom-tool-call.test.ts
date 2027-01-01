import test from "node:test";
import assert from "node:assert/strict";

const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");
const { parseSSEToResponsesOutput } = await import("../../open-sse/handlers/sseParser.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type ChatReply = {
  choices: Array<{
    finish_reason: string;
    message: {
      content?: string;
      tool_calls?: Array<{
        id: string;
        type: string;
        function: { name: string; arguments: string };
      }>;
    };
  }>;
};

const PATCH = "*** Begin Patch\n*** Update File: a.txt\n@@\n-old\n+new\n*** End Patch";

const PATCH_CALL = {
  type: "custom_tool_call",
  call_id: "call_patch",
  name: "apply_patch",
  input: PATCH,
};

function toChat(output: unknown[], extra: Record<string, unknown> = {}): ChatReply {
  return translateNonStreamingResponse(
    {
      id: "resp_custom",
      object: "response",
      model: "gpt-test",
      status: "completed",
      output,
      usage: { input_tokens: 3, output_tokens: 2, total_tokens: 5 },
      ...extra,
    },
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI
  ) as ChatReply;
}

test("Responses to Chat, non-streaming: a custom tool call becomes a function call with the raw input", () => {
  const reply = toChat([
    { type: "custom_tool_call", call_id: "call_patch", name: "apply_patch", input: PATCH },
  ]);
  const choice = reply.choices[0];
  assert.equal(choice.message.tool_calls?.length, 1);
  assert.equal(choice.message.tool_calls?.[0].id, "call_patch");
  assert.equal(choice.message.tool_calls?.[0].function.name, "apply_patch");
  assert.deepEqual(JSON.parse(choice.message.tool_calls![0].function.arguments), { input: PATCH });
  assert.equal(choice.finish_reason, "tool_calls");
});

test("Responses to Chat, non-streaming: text, a function call and a custom tool call all arrive in order", () => {
  const reply = toChat([
    { type: "message", role: "assistant", content: [{ type: "output_text", text: "Working." }] },
    { type: "function_call", call_id: "call_a", name: "lookup", arguments: '{"q":"x"}' },
    { type: "custom_tool_call", call_id: "call_b", name: "apply_patch", input: PATCH },
  ]);
  const message = reply.choices[0].message;
  assert.equal(message.content, "Working.");
  assert.deepEqual(
    message.tool_calls?.map((call) => call.function.name),
    ["lookup", "apply_patch"]
  );
});

test("Responses to Chat, non-streaming: a custom tool call without input gets an empty input", () => {
  const reply = toChat([{ type: "custom_tool_call", call_id: "call_empty", name: "apply_patch" }]);
  assert.deepEqual(JSON.parse(reply.choices[0].message.tool_calls![0].function.arguments), {
    input: "",
  });
});

test("Responses to Chat, non-streaming: a custom tool call whose input never finished is not a call", () => {
  for (const status of ["in_progress", "incomplete"]) {
    const reply = toChat([{ ...PATCH_CALL, input: "*** Begin Patch\n*** Upd", status }], {
      status: "incomplete",
      incomplete_details: { reason: "max_output_tokens" },
    });
    assert.equal(reply.choices[0].message.tool_calls, undefined, status);
    assert.equal(reply.choices[0].finish_reason, "length", status);
  }
});

test("Responses to Chat, non-streaming: a stream cut inside a custom tool call gives no call", () => {
  const events = [
    { type: "response.created", response: { id: "resp_cut", status: "in_progress", output: [] } },
    {
      type: "response.output_item.added",
      output_index: 0,
      item: { ...PATCH_CALL, input: "", status: "in_progress" },
    },
    { type: "response.custom_tool_call_input.delta", output_index: 0, delta: "*** Begin Patch" },
  ];
  const sse = events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");
  const cut = translateNonStreamingResponse(
    parseSSEToResponsesOutput(sse, "gpt-test"),
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI
  ) as ChatReply;
  assert.equal(cut.choices[0].message.tool_calls, undefined);

  const finished = toChat([{ ...PATCH_CALL, status: "completed" }]);
  assert.equal(finished.choices[0].message.tool_calls?.length, 1);
});
