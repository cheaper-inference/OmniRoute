import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { createStreamController, pipeWithDisconnect } from "../../open-sse/utils/streamHandler.ts";
import { translateResponse } from "../../open-sse/translator/index.ts";
import { transformOpenAISSEToGeminiSSE } from "../../open-sse/translator/response/openai-to-gemini-sse.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

// A Claude upstream can close the connection before `message_stop`. A Chat client must be told how
// the turn ended, exactly once: a finish_reason when the turn was over, an error when it was cut.

const event = (type: string, extra: object = {}) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...extra })}\n\n`;
const start = event("message_start", {
  message: {
    id: "msg_1",
    type: "message",
    role: "assistant",
    content: [],
    model: "synthetic",
    usage: { input_tokens: 10, output_tokens: 2 },
  },
});
const text =
  event("content_block_start", { index: 0, content_block: { type: "text", text: "" } }) +
  event("content_block_delta", { index: 0, delta: { type: "text_delta", text: "hello" } });
const tool = (json: string) =>
  event("content_block_start", {
    index: 0,
    content_block: { type: "tool_use", id: "toolu_1", name: "read", input: {} },
  }) +
  event("content_block_delta", {
    index: 0,
    delta: { type: "input_json_delta", partial_json: json },
  });
const end = (reason: string) =>
  event("content_block_stop", { index: 0 }) +
  event("message_delta", { delta: { stop_reason: reason }, usage: { output_tokens: 2 } });
const stop = event("message_stop");

type Chunk = {
  choices?: { delta?: { content?: string }; finish_reason?: string | null }[];
  usage?: { prompt_tokens?: number; completion_tokens?: number };
  error?: { message?: string };
};

async function run(wire: string, chunk: number, clientFormat: string = FORMATS.OPENAI) {
  const statuses: number[] = [];
  const failures: string[] = [];
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.CLAUDE,
    sourceFormat: clientFormat,
    clientResponseFormat: clientFormat,
    model: "synthetic",
    provider: "synthetic",
    pendingRequestId: false,
    onComplete: (x) => {
      statuses.push(x.status);
    },
    onFailure: (x) => {
      failures.push(String(x.code));
      return true;
    },
  });
  const bytes = new TextEncoder().encode(wire);
  let offset = 0;
  const upstream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= bytes.length) return controller.close();
      controller.enqueue(bytes.slice(offset, offset + chunk));
      offset += chunk;
    },
  });
  // The disconnect-aware pipe can add its own end of stream, so the count below needs it.
  const piped = pipeWithDisconnect(
    new Response(upstream, { headers: { "content-type": "text/event-stream" } }),
    transform,
    createStreamController({
      provider: "synthetic",
      model: "synthetic",
      clientResponseFormat: clientFormat,
    })
  );
  return { statuses, failures, output: await new Response(piped).text() };
}

/** Every frame that ends the turn for a Chat client, in the order the client reads them. */
function readChat(output: string) {
  const data = [...output.matchAll(/^data: (.+)$/gm)].map((match) => match[1]);
  const chunks = data.filter((line) => line !== "[DONE]").map((line) => JSON.parse(line) as Chunk);
  const ends = chunks.flatMap((chunk) => {
    if (chunk.error) return [`error: ${chunk.error.message}`];
    const reason = chunk.choices?.find((choice) => choice.finish_reason)?.finish_reason;
    return reason ? [reason] : [];
  });
  return {
    ends,
    text: chunks.map((chunk) => chunk.choices?.[0]?.delta?.content ?? "").join(""),
    done: data.filter((line) => line === "[DONE]").length,
    usage: chunks.filter((chunk) => chunk.usage).map((chunk) => chunk.usage),
  };
}

const CUT = "error: Upstream stream ended without a terminal marker";
const EMPTY = "error: Provider returned empty content";
const cases = [
  { name: "cut in the middle of the text", wire: start + text, end: CUT, text: "hello" },
  { name: "cut in the middle of a tool call", wire: start + tool('{"path":"/a'), end: CUT },
  { name: "cut before any text", wire: start, end: EMPTY },
  { name: "cut stream without message_start", wire: text, end: CUT, text: "hello" },
  {
    name: "whole answer without message_stop",
    wire: start + text + end("end_turn"),
    end: "stop",
    text: "hello",
  },
  {
    name: "whole tool call without message_stop",
    wire: start + tool('{"path":"/a"}') + end("tool_use"),
    end: "tool_calls",
  },
  {
    name: "answer cut by the token limit, without message_stop",
    wire: start + text + end("max_tokens"),
    end: "length",
    text: "hello",
  },
  {
    name: "complete answer",
    wire: start + text + end("end_turn") + stop,
    end: "stop",
    text: "hello",
  },
];

const CHUNK_SIZES = (wire: string) => [wire.length, 1, 7];

for (const { name, wire, end: expected, text: expectedText = "" } of cases) {
  test(`Chat client, Claude upstream: ${name} ends the turn exactly once`, async () => {
    for (const chunk of CHUNK_SIZES(wire)) {
      const { statuses, failures, output } = await run(wire, chunk);
      const label = `${chunk}-byte chunks`;
      const chat = readChat(output);
      const cut = expected === CUT || expected === EMPTY;
      assert.deepEqual(chat.ends, [expected], label);
      assert.deepEqual(statuses, [cut ? 502 : 200], label);
      assert.deepEqual(failures, cut ? ["stream_early_eof"] : [], label);
      assert.equal(chat.text, expectedText, label);
      assert.equal(chat.done, 1, label);
      if (!cut) {
        assert.equal(chat.usage.length, 1, label);
        assert.equal(chat.usage[0]?.prompt_tokens, 10, label);
        assert.equal(chat.usage[0]?.completion_tokens, 2, label);
      }
    }
  });
}

test("Chat client, Claude upstream: a turn that stopped without output keeps one empty-content error", async () => {
  const wire =
    start +
    event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 0 } });
  for (const chunk of CHUNK_SIZES(wire)) {
    const chat = readChat((await run(wire, chunk)).output);
    assert.deepEqual(chat.ends, [EMPTY], `${chunk}-byte chunks`);
    assert.equal(chat.done, 1);
  }
});

test("Chat client, Claude upstream: a turn closed by message_stop alone is not a cut", async () => {
  const wire = start + text + event("content_block_stop", { index: 0 }) + stop;
  for (const chunk of CHUNK_SIZES(wire)) {
    const { statuses, output } = await run(wire, chunk);
    assert.deepEqual(readChat(output).ends, ["stop"], `${chunk}-byte chunks`);
    assert.deepEqual(statuses, [200]);
  }
});

test("Chat client, Claude upstream: the end of the stream keeps an earlier upstream error", () => {
  const upstreamError = { status: 529, message: "Overloaded" };
  const state = { upstreamError };
  assert.deepEqual(translateResponse(FORMATS.CLAUDE, FORMATS.OPENAI, null, state), []);
  assert.equal(state.upstreamError, upstreamError);
});

/** What the /v1beta route sends: it converts the Chat stream. */
async function readGemini(wire: string) {
  const { output } = await run(wire, wire.length);
  const chatStream = new Response(output, { headers: { "content-type": "text/event-stream" } });
  const text = await transformOpenAISSEToGeminiSSE(chatStream, "synthetic").text();
  return [...text.matchAll(/^data: (.+)$/gm)].map((match) => JSON.parse(match[1]) as GeminiChunk);
}
type GeminiChunk = {
  error?: { code?: number; status?: string; message?: string };
  candidates?: {
    content?: { parts?: { functionCall?: { name?: string; args?: unknown } }[] };
    finishReason?: string;
  }[];
};

test("/v1beta client, Claude upstream: a cut answer ends in one Google-format error", async () => {
  const chunks = await readGemini(start + text);
  const errors = chunks.flatMap((chunk) => (chunk.error ? [chunk.error] : []));
  assert.equal(errors.length, 1, JSON.stringify(chunks));
  assert.equal(errors[0].code, 502);
  assert.equal(errors[0].message, "Upstream stream ended without a terminal marker");
  assert.equal(typeof errors[0].status, "string");
  assert.ok(chunks.at(-1)?.error, "the error is the last thing the client reads");
});

test("/v1beta client, Claude upstream: a finished tool call without message_stop arrives", async () => {
  const chunks = await readGemini(start + tool('{"path":"/a"}') + end("tool_use"));
  const calls = chunks.flatMap((chunk) =>
    (chunk.candidates?.[0]?.content?.parts ?? []).flatMap((part) => part.functionCall ?? [])
  );
  assert.deepEqual(
    calls.map(({ name, args }) => ({ name, args })),
    [{ name: "read", args: { path: "/a" } }]
  );
  assert.ok(!chunks.some((chunk) => chunk.error), JSON.stringify(chunks));
});
