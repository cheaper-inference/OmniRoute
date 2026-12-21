import test from "node:test";
import assert from "node:assert/strict";

const { openaiToOpenAIResponsesResponse, openaiResponsesToOpenAIResponse } =
  await import("../../open-sse/translator/response/openai-responses.ts");
const { initState, initTranslators, translateResponse } =
  await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { createSSETransformStreamWithLogger } = await import("../../open-sse/utils/stream.ts");

initTranslators();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Rec = Record<string, any>;

// ── Chat upstream -> Responses client ───────────────────────────────────────────────────────
const chatChunk = (delta: Rec, finish: string | null = null): Rec => ({
  id: "c1",
  object: "chat.completion.chunk",
  model: "gpt-4.1",
  choices: [{ index: 0, delta, finish_reason: finish }],
});

test("Chat delta.refusal reaches a Responses client as a refusal part", () => {
  const state = initState(FORMATS.OPENAI_RESPONSES) as Rec;
  const events = [
    chatChunk({ role: "assistant", content: null, refusal: "" }),
    chatChunk({ refusal: "I cannot " }),
    chatChunk({ refusal: "help" }),
    chatChunk({}, "stop"),
    {
      id: "c1",
      object: "chat.completion.chunk",
      choices: [],
      usage: { prompt_tokens: 3, completion_tokens: 2 },
    },
  ].flatMap((c) => (openaiToOpenAIResponsesResponse(c, state) ?? []) as Rec[]);

  const refusalDeltas = events.filter((e) => e.event === "response.refusal.delta");
  assert.deepEqual(
    refusalDeltas.map((e) => e.data.delta),
    ["I cannot ", "help"]
  );
  assert.equal(events.filter((e) => e.event === "response.output_text.delta").length, 0);
  const done = events.find((e) => e.event === "response.refusal.done");
  assert.equal(done?.data.refusal, "I cannot help");
  const completed = events.find((e) => e.event === "response.completed");
  assert.deepEqual(completed?.data.response.output[0].content, [
    { type: "refusal", refusal: "I cannot help" },
  ]);
});

test("Chat text content still reaches a Responses client as output_text", () => {
  const state = initState(FORMATS.OPENAI_RESPONSES) as Rec;
  const events = [chatChunk({ role: "assistant", content: "hi" }), chatChunk({}, "stop")].flatMap(
    (c) => (openaiToOpenAIResponsesResponse(c, state) ?? []) as Rec[]
  );
  assert.equal(events.filter((e) => e.event === "response.output_text.delta").length, 1);
  assert.equal(events.filter((e) => e.event === "response.refusal.delta").length, 0);
});

// ── Gemini abort -> Responses client ────────────────────────────────────────────────────────
const enc = new TextEncoder();
const dec = new TextDecoder();

async function geminiToResponses(finishReason: string): Promise<string[]> {
  const stream = createSSETransformStreamWithLogger(
    FORMATS.GEMINI,
    FORMATS.OPENAI_RESPONSES,
    "gemini",
    null,
    null,
    "gemini-2.5-pro",
    "conn-1",
    { model: "gemini-2.5-pro", messages: [{ role: "user", content: "hi" }] },
    null,
    null
  );
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  let out = "";
  const reading = (async () => {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      out += dec.decode(value);
    }
  })();
  const frame = {
    candidates: [{ content: { parts: [{ text: "partial" }], role: "model" }, finishReason }],
    usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 1 },
  };
  await writer.write(enc.encode(`data: ${JSON.stringify(frame)}\n\n`));
  await writer.close();
  await reading.catch(() => {});
  return [...out.matchAll(/"type":"(response\.(?:completed|failed|incomplete))"/g)].map(
    (m) => m[1]
  );
}

// Failing an aborted turn is opt-in (#22154): the flag is read from the environment here.
function failOnAbort(t: { after: (fn: () => void) => void }, on: boolean) {
  const previous = process.env.RESPONSES_FAIL_ON_ABORT_FINISH;
  if (on) process.env.RESPONSES_FAIL_ON_ABORT_FINISH = "true";
  else delete process.env.RESPONSES_FAIL_ON_ABORT_FINISH;
  t.after(() => {
    if (previous === undefined) delete process.env.RESPONSES_FAIL_ON_ABORT_FINISH;
    else process.env.RESPONSES_FAIL_ON_ABORT_FINISH = previous;
  });
}

test("Gemini FINISH_REASON_UNSPECIFIED does not end a Responses stream as completed", async (t) => {
  failOnAbort(t, true);
  const terminals = await geminiToResponses("FINISH_REASON_UNSPECIFIED");
  assert.deepEqual(terminals, ["response.failed"]);
});

test("flag off: Gemini FINISH_REASON_UNSPECIFIED still ends as completed, as before", async (t) => {
  failOnAbort(t, false);
  const terminals = await geminiToResponses("FINISH_REASON_UNSPECIFIED");
  assert.deepEqual(terminals, ["response.completed"]);
});

test("Gemini STOP still ends a Responses stream as completed", async () => {
  const terminals = await geminiToResponses("STOP");
  assert.deepEqual(terminals, ["response.completed"]);
});

// ── Responses upstream -> Chat client ───────────────────────────────────────────────────────
const sse = (type: string, extra: Rec): Rec => ({ type, ...extra });

function responsesToChat(events: Rec[], client: string): Rec[] {
  const state = initState(client) as Rec;
  return [...events, null].flatMap(
    (e) => (translateResponse("openai-responses", client, e, state) ?? []) as Rec[]
  );
}

test("a repeated output_item.done does not open a second tool call", () => {
  const fc = {
    id: "fc_1",
    type: "function_call",
    call_id: "c1",
    name: "f",
    arguments: '{"a":1}',
    status: "completed",
  };
  const chunks = responsesToChat(
    [
      sse("response.created", { response: { id: "r1", status: "in_progress", output: [] } }),
      sse("response.output_item.added", { output_index: 0, item: { ...fc, arguments: "" } }),
      sse("response.output_item.done", { output_index: 0, item: fc }),
      sse("response.output_item.done", { output_index: 0, item: fc }),
      sse("response.completed", {
        response: {
          id: "r1",
          status: "completed",
          output: [fc],
          usage: { input_tokens: 1, output_tokens: 1 },
        },
      }),
    ],
    FORMATS.OPENAI
  );
  const calls = chunks.flatMap((c) => c.choices?.[0]?.delta?.tool_calls ?? []);
  assert.deepEqual([...new Set(calls.map((c) => c.index))], [0]);
  assert.equal(calls.filter((c) => c.id === "c1").length, 1);
  assert.equal(calls.filter((c) => c.function?.arguments === '{"a":1}').length, 1);
});

const customItem = {
  id: "ctc_1",
  type: "custom_tool_call",
  call_id: "call_ct1",
  name: "apply_patch",
  input: "*** Begin Patch",
};
const customEvents = [
  sse("response.created", { response: { id: "r1", status: "in_progress", output: [] } }),
  sse("response.output_item.added", { output_index: 0, item: { ...customItem, input: "" } }),
  sse("response.custom_tool_call_input.delta", {
    item_id: "ctc_1",
    output_index: 0,
    delta: "*** Begin Patch",
  }),
  sse("response.custom_tool_call_input.done", {
    item_id: "ctc_1",
    output_index: 0,
    input: "*** Begin Patch",
  }),
  sse("response.output_item.done", { output_index: 0, item: customItem }),
  sse("response.completed", {
    response: {
      id: "r1",
      status: "completed",
      output: [customItem],
      usage: { input_tokens: 5, output_tokens: 3 },
    },
  }),
];

test("a Responses custom_tool_call reaches a Chat client as a tool call", () => {
  const chunks = responsesToChat(customEvents, FORMATS.OPENAI);
  const calls = chunks.flatMap((c) => c.choices?.[0]?.delta?.tool_calls ?? []);
  assert.equal(calls[0]?.id, "call_ct1");
  assert.equal(calls[0]?.function?.name, "apply_patch");
  const args = calls.map((c) => c.function?.arguments ?? "").join("");
  assert.deepEqual(JSON.parse(args), { input: "*** Begin Patch" });
  const finish = chunks.map((c) => c.choices?.[0]?.finish_reason).filter(Boolean);
  assert.deepEqual(finish, ["tool_calls"]);
});

test("a Responses custom_tool_call reaches a Claude client as a tool_use block", () => {
  const out = responsesToChat(customEvents, FORMATS.CLAUDE);
  const start = out.find(
    (e) => e.type === "content_block_start" && e.content_block?.type === "tool_use"
  );
  // The Claude Code tool remapper may restyle the name (apply_patch -> ApplyPatch).
  assert.match(start?.content_block?.name ?? "", /^apply_?patch$/i);
});

test("a function_call still reaches a Chat client with its own arguments", () => {
  const fc = { id: "fc_1", type: "function_call", call_id: "c1", name: "f", arguments: '{"a":1}' };
  const state: Rec = {};
  const added = openaiResponsesToOpenAIResponse(
    sse("response.output_item.added", { output_index: 0, item: { ...fc, arguments: "" } }),
    state
  ) as Rec;
  const done = openaiResponsesToOpenAIResponse(
    sse("response.output_item.done", { output_index: 0, item: fc }),
    state
  ) as Rec;
  assert.equal(added.choices[0].delta.tool_calls[0].function.name, "f");
  assert.equal(done.choices[0].delta.tool_calls[0].function.arguments, '{"a":1}');
});
