import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// A Claude stream that ends with no `message_delta` stop reason and no `message_stop` is a cut turn. The OpenAI to
// Claude, Gemini to OpenAI and Responses translators flag it as `stream_early_eof`. The Claude to OpenAI translator
// did not, so the pipeline appended its own usage chunk and `[DONE]` with no finish reason.

const harness = await createChatPipelineHarness("claude-to-openai-early-eof");
const { claudeToOpenAIResponse } =
  await import("../../open-sse/translator/response/claude-to-openai.ts");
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

const head =
  event("message_start", {
    message: {
      id: "msg_1",
      type: "message",
      role: "assistant",
      model: "claude-sonnet-4-5",
      content: [],
      usage: { input_tokens: 5, output_tokens: 0 },
    },
  }) +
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
