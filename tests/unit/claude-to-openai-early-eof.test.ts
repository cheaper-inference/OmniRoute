import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// A Claude stream that ends with no `message_delta` stop reason and no `message_stop` is a cut turn, flagged as
// `stream_early_eof`. Chat clients already got that error before this file existed (claude-chat-cut-stream.test.ts).
// New here: the translator flags the cut for the other clients too, and the call log keeps what had arrived.

const harness = await createChatPipelineHarness("claude-to-openai-early-eof");
const { claudeToOpenAIResponse } =
  await import("../../open-sse/translator/response/claude-to-openai.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const ORIGINAL_FETCH = globalThis.fetch;

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "sk-test-0000" });
});
test.afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
});
test.after(() => harness.cleanup());

type TranslatorState = Record<string, unknown> & {
  upstreamError?: { status: number; code: string; message: string };
};

const event = (type: string, payload: object) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...payload })}\n\n`;

const messageStart = event("message_start", {
  message: {
    id: "msg_1",
    type: "message",
    role: "assistant",
    model: "claude-sonnet-4-5",
    content: [],
    usage: { input_tokens: 5, output_tokens: 0 },
  },
});

const head =
  messageStart +
  event("content_block_start", { index: 0, content_block: { type: "text", text: "" } }) +
  event("content_block_delta", {
    index: 0,
    delta: { type: "text_delta", text: "Hello, the answer is" },
  });

const tail =
  event("content_block_stop", { index: 0 }) +
  event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 6 } }) +
  event("message_stop", {});

function feed(chunks: object[], state: TranslatorState) {
  for (const chunk of chunks) claudeToOpenAIResponse(chunk, state);
  return claudeToOpenAIResponse(null, state);
}

const start = {
  type: "message_start",
  message: { id: "msg_1", model: "claude-sonnet-4-5", usage: { input_tokens: 5 } },
};
const text = { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Hi" } };
const stop = {
  type: "message_delta",
  delta: { stop_reason: "end_turn" },
  usage: { output_tokens: 1 },
};

test("translator: a flush after content with no stop reason flags stream_early_eof", () => {
  const state: TranslatorState = {};
  feed([start, text], state);
  assert.equal(state.upstreamError?.status, 502);
  assert.equal(state.upstreamError?.code, "stream_early_eof");
});

test("translator: a flush after a message_delta stop reason is no cut", () => {
  const state: TranslatorState = {};
  feed([start, text, stop], state);
  assert.equal(state.upstreamError, undefined);
});

test("translator: a flush after message_stop is no cut", () => {
  const state: TranslatorState = {};
  feed([start, text, { type: "message_stop" }], state);
  assert.equal(state.upstreamError, undefined);
});

test("translator: an upstream that sent [DONE] finished, so a flush is no cut", () => {
  const state: TranslatorState = { doneMarkerSeen: true };
  feed([start, text], state);
  assert.equal(state.upstreamError, undefined);
});

test("translator: a flush with no stream at all flags nothing", () => {
  const state: TranslatorState = {};
  feed([], state);
  assert.equal(state.upstreamError, undefined);
});

async function streamBody(upstream: string) {
  globalThis.fetch = async () =>
    new Response(upstream, { status: 200, headers: { "Content-Type": "text/event-stream" } });
  const response = await harness.handleChat(
    harness.buildRequest({
      body: {
        model: "claude/claude-sonnet-4-5",
        stream: true,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  assert.equal(response.status, 200);
  return response.text();
}

test("control: a complete Claude stream ends with finish_reason stop", async () => {
  const body = await streamBody(head + tail);
  assert.match(body, /"finish_reason":"stop"/);
  assert.ok(!/"finish_reason":"error"/.test(body));
});

test("a Claude upstream cut after content is not delivered as a clean completion", async () => {
  const body = await streamBody(head);
  const cleanStop = /"finish_reason":"stop"/.test(body);
  const flagged = /"finish_reason":"error"/.test(body) || /"error":\{/.test(body);
  assert.ok(
    flagged && !cleanStop,
    `cleanStop=${cleanStop} flagged=${flagged} tail=${JSON.stringify(body.slice(-260))}`
  );
});

test("a Claude upstream cut inside a tool call is reported as an error to a Responses client", async () => {
  globalThis.fetch = async () =>
    new Response(
      head +
        event("content_block_stop", { index: 0 }) +
        event("content_block_start", {
          index: 1,
          content_block: { type: "tool_use", id: "toolu_1", name: "remove", input: {} },
        }) +
        event("content_block_delta", {
          index: 1,
          delta: { type: "input_json_delta", partial_json: '{"path":"/srv/da' },
        }),
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  const response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      body: { model: "claude/claude-sonnet-4-5", stream: true, input: "hi" },
    })
  );
  const body = await response.text();
  assert.ok(!/event: response\.completed/.test(body), body.slice(-600));
  assert.match(body, /event: (response\.failed|error)/);
});

type LoggedBody = {
  error?: { message?: string };
  choices?: Array<{
    finish_reason?: string | null;
    message?: { content?: string; tool_calls?: unknown[] };
  }>;
};

async function chatOnce(upstream: string) {
  globalThis.fetch = async () =>
    new Response(upstream, { status: 200, headers: { "Content-Type": "text/event-stream" } });
  const response = await harness.handleChat(
    harness.buildRequest({
      body: {
        model: "claude/claude-sonnet-4-5",
        stream: true,
        temperature: 0,
        messages: [{ role: "user", content: "cache probe" }],
      },
    })
  );
  await response.text();
  assert.ok(await harness.callLogsDb.waitForCallLogSaves(10_000));
  const row = await harness.waitFor(harness.getLatestCallLog, 10_000);
  assert.ok(row, "no call-log row");
  return row as { status: number; responseBody: LoggedBody };
}

const cacheEntries = () => harness.semanticCacheModule.getCacheStats().memoryEntries;

test("control: a complete temperature-0 reply is stored in the semantic cache", async () => {
  const row = await chatOnce(head + tail);
  assert.equal(row.status, 200);
  assert.ok(await harness.waitFor(() => cacheEntries() === 1), "the reply was not cached");
});

test("a cut turn is logged as failed, with the error and the partial reply", async () => {
  const cut =
    head +
    event("content_block_stop", { index: 0 }) +
    event("content_block_start", {
      index: 1,
      content_block: { type: "tool_use", id: "toolu_1", name: "remove", input: {} },
    }) +
    event("content_block_delta", {
      index: 1,
      delta: { type: "input_json_delta", partial_json: '{"name":"da' },
    });
  const row = await chatOnce(cut);
  assert.equal(row.status, 502);
  assert.equal(row.responseBody.error?.message, "Upstream stream ended without a terminal marker");
  const choice = row.responseBody.choices?.[0];
  assert.equal(choice?.message?.content, "Hello, the answer is");
  // The log writer shortens nested values of a failed row, so the call is only counted here.
  assert.equal(choice?.message?.tool_calls?.length, 1);
  assert.equal(choice?.finish_reason ?? null, null);
  assert.equal(cacheEntries(), 0, "a cut turn was stored in the semantic cache");
});

async function completionOf(targetFormat: string, sourceFormat: string, frames: string) {
  let done: { status?: number; responseBody?: LoggedBody } = {};
  await new Response(
    new Response(frames).body!.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat,
        sourceFormat,
        provider: "openai",
        model: "m",
        onComplete: (payload: typeof done) => {
          done = payload;
        },
      } as never)
    )
  ).text();
  assert.equal(done.status, 502);
  assert.ok(done.responseBody?.error, "the error object is gone");
  const choice = done.responseBody?.choices?.[0];
  assert.equal(choice?.finish_reason ?? null, null);
  return choice?.message;
}

const cutCall = { id: "toolu_1", name: "remove", args: '{"name":"da' };
const loggedCall = [
  { id: "toolu_1", type: "function", function: { name: "remove", arguments: '{"name":"da' } },
];

test("a cut Claude stream hands the partial tool call to the completion body", async () => {
  const message = await completionOf(
    "claude",
    "openai",
    head +
      event("content_block_start", {
        index: 1,
        content_block: { type: "tool_use", id: cutCall.id, name: cutCall.name, input: {} },
      }) +
      event("content_block_delta", {
        index: 1,
        delta: { type: "input_json_delta", partial_json: cutCall.args },
      })
  );
  assert.equal(message?.content, "Hello, the answer is");
  assert.deepEqual(message?.tool_calls, loggedCall);
});

test("a cut Chat upstream does the same for a Claude client", async () => {
  const chunk = (delta: object) =>
    `data: ${JSON.stringify({
      id: "chatcmpl-1",
      object: "chat.completion.chunk",
      model: "m",
      choices: [{ index: 0, delta, finish_reason: null }],
    })}\n\n`;
  const message = await completionOf(
    "openai",
    "claude",
    chunk({ role: "assistant", content: "Half of the answer" }) +
      chunk({
        tool_calls: [
          {
            index: 0,
            id: cutCall.id,
            type: "function",
            function: { name: cutCall.name, arguments: cutCall.args },
          },
        ],
      })
  );
  assert.equal(message?.content, "Half of the answer");
  assert.deepEqual(message?.tool_calls, loggedCall);
});

const redactedThinking =
  event("content_block_start", {
    index: 0,
    content_block: { type: "redacted_thinking", data: "opaque" },
  }) + event("content_block_stop", { index: 0 });

const toolCallAt = (index: number, id: string) =>
  event("content_block_start", {
    index,
    content_block: { type: "tool_use", id, name: cutCall.name, input: {} },
  }) +
  event("content_block_delta", {
    index,
    delta: { type: "input_json_delta", partial_json: cutCall.args },
  });

// The redacted block has no Responses output item, so the two translators of this stream keep the
// same call under different indexes.
test("a cut call that the state holds twice is logged once", async () => {
  const message = await completionOf(
    "claude",
    "openai-responses",
    messageStart + redactedThinking + toolCallAt(1, cutCall.id)
  );
  assert.deepEqual(message?.tool_calls, loggedCall);
});

test("two cut calls with the same name and arguments are both logged", async () => {
  const message = await completionOf(
    "claude",
    "openai-responses",
    messageStart +
      redactedThinking +
      toolCallAt(1, cutCall.id) +
      event("content_block_stop", { index: 1 }) +
      toolCallAt(2, "toolu_2")
  );
  assert.deepEqual(
    message?.tool_calls?.map((call) => (call as { id?: string }).id),
    [cutCall.id, "toolu_2"]
  );
});

test("a cut Claude stream is a failed turn for an Antigravity client", async () => {
  const message = await completionOf("claude", "antigravity", head);
  assert.equal(message?.content, "Hello, the answer is");
});

test("a cut Responses upstream keeps its partial text in the completion body", async () => {
  const message = await completionOf(
    "openai-responses",
    "openai",
    event("response.created", {
      response: { id: "resp_1", status: "in_progress", model: "gpt-5", output: [] },
    }) + event("response.output_text.delta", { output_index: 0, delta: "Half of the answer" })
  );
  assert.equal(message?.content, "Half of the answer");
});
