import test from "node:test";
import assert from "node:assert/strict";

import {
  OPENAI_CHAT_ERROR_FRAME,
  OPENAI_RESPONSES_ERROR_FRAME,
  withEarlyStreamKeepalive,
} from "../../open-sse/utils/earlyStreamKeepalive.ts";

// Once the stream is committed to HTTP 200 the status is gone, so a client that decides on
// retry from the error text alone needs either a transient-failure phrase or a status code.
const RETRYABLE_TEXT = /stream was interrupted|(?<![a-z0-9])(?:429|500|502|503|504)(?![a-z0-9])/i;
const GENERIC_MESSAGE = "Upstream stream failed before completion.";
const decoder = new TextDecoder();

type FramePayload = {
  type?: string;
  code?: string | null;
  message: string;
  error: { message: string; type?: string; code?: string };
  response?: { error: { message: string; type?: string; code?: string } };
};

function dataJson(frame: string): FramePayload {
  const line = frame.split("\n").find((entry) => entry.startsWith("data: "));
  assert.ok(line, `no data line in ${JSON.stringify(frame)}`);
  return JSON.parse(line.slice("data: ".length));
}

// What a client sees when the handler fails after the keepalive threshold, per route format.
async function inBandFrame(errorFrame?: Uint8Array): Promise<string> {
  const handler = new Promise<Response>((_resolve, reject) =>
    setTimeout(() => reject(new Error("private upstream failure")), 40)
  );
  const response = await withEarlyStreamKeepalive(handler, {
    thresholdMs: 5,
    intervalMs: 250,
    slowPathDeadlineMs: 0,
    ...(errorFrame ? { errorFrame } : {}),
  });
  return response.text();
}

test("the chat error frame names a transient interruption and keeps its type", () => {
  const payload = dataJson(decoder.decode(OPENAI_CHAT_ERROR_FRAME));
  assert.match(payload.error.message, RETRYABLE_TEXT);
  assert.ok(payload.error.message.startsWith(GENERIC_MESSAGE));
  assert.equal(payload.error.type, "stream_error");
});

// #23063: the Responses error frame is a terminal response.failed event, so the wording
// lives in response.error.message, once.
test("the responses error frame names a transient interruption in response.error.message", () => {
  const frame = decoder.decode(OPENAI_RESPONSES_ERROR_FRAME);
  const payload = dataJson(frame);
  assert.equal(payload.type, "response.failed");
  assert.match(payload.response?.error.message, RETRYABLE_TEXT);
  assert.ok(payload.response?.error.message.startsWith(GENERIC_MESSAGE));
  assert.equal(frame.split("stream was interrupted").length - 1, 1);
  assert.equal(payload.response?.error.type, "stream_error");
  assert.equal(payload.response?.error.code, "stream_error");
});

test("the default (Anthropic) error frame names a transient interruption and keeps its type", async () => {
  const text = await inBandFrame();
  assert.match(text, /event: error\ndata: /);
  // A client that surfaces the raw data line as its error text sees the whole payload.
  assert.match(text, RETRYABLE_TEXT);
  const payload = dataJson(text);
  assert.ok(payload.error.message.startsWith(GENERIC_MESSAGE));
  assert.equal(payload.error.type, "stream_error");
  assert.doesNotMatch(text, /private upstream failure/);
});

test("a handler failure on the chat route is framed with the retryable wording", async () => {
  const text = await inBandFrame(OPENAI_CHAT_ERROR_FRAME);
  assert.match(dataJson(text).error.message, RETRYABLE_TEXT);
  assert.doesNotMatch(text, /private upstream failure/);
});

test("a real upstream error message is passed on unchanged", async () => {
  const body = JSON.stringify({ error: { message: "bad input", type: "invalid_request_error" } });
  const handler = new Promise<Response>((resolve) =>
    setTimeout(() => resolve(new Response(body, { status: 400 })), 40)
  );
  const response = await withEarlyStreamKeepalive(handler, {
    thresholdMs: 5,
    intervalMs: 250,
    slowPathDeadlineMs: 0,
    errorFrame: OPENAI_CHAT_ERROR_FRAME,
  });
  const payload = dataJson(await response.text());
  assert.equal(payload.error.message, "bad input");
});

// A 5xx with an empty body that arrives after the stream committed to 200.
for (const [name, errorFrame] of [
  ["chat", OPENAI_CHAT_ERROR_FRAME],
  ["responses", OPENAI_RESPONSES_ERROR_FRAME],
  ["messages", undefined],
] as const) {
  test(`${name}: an empty upstream error body after the commit gets the retryable message`, async () => {
    const handler = new Promise<Response>((resolve) =>
      setTimeout(() => resolve(new Response("", { status: 502 })), 40)
    );
    const response = await withEarlyStreamKeepalive(handler, {
      thresholdMs: 5,
      intervalMs: 250,
      slowPathDeadlineMs: 0,
      ...(errorFrame ? { errorFrame } : {}),
    });
    const text = await response.text();
    const payload = dataJson(text);
    // The text each client reads: chat error.message, responses response.error.message
    // (#23063), messages the raw data line.
    const errorMessage =
      name === "responses" ? payload.response?.error.message : payload.error.message;
    const clientText = name === "messages" ? text : errorMessage;
    assert.match(clientText, RETRYABLE_TEXT);
    assert.ok(errorMessage.startsWith(GENERIC_MESSAGE));
    if (name === "responses") {
      assert.equal(payload.type, "response.failed");
      assert.equal(text.split("stream was interrupted").length - 1, 1);
    }
  });
}
