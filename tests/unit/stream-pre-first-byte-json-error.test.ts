// @ts-nocheck
/**
 * A failure before the first stream byte on a stream:true request used to answer with an
 * SSE-framed body (`data: {...}` + `data: [DONE]`, text/event-stream) under the error status.
 * OpenAI and Anthropic answer such a failure with a JSON error body, and their SDKs parse it as one
 * JSON object. Two-call tests: the same request fails twice through handleChatCore and the bytes
 * the client reads must stay identical; the retry hint is sent only when the failing error has one.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pre-stream-json-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const noop = { debug() {}, info() {}, warn() {}, error() {} };
const BODY = { model: "gpt-4o", stream: true, messages: [{ role: "user", content: "hi" }] };

async function failBeforeFirstByte(error, body = BODY) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw error();
  };
  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openai", model: "gpt-4o", extendedContext: false },
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      log: noop,
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "text/event-stream" }),
      },
      userAgent: "unit-test",
      isCombo: false,
    });
    return { result, text: await result.response.clone().text() };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const capacity = (retryAfterMs) => () =>
  Object.assign(new Error("account queue is full"), {
    code: "SEMAPHORE_QUEUE_FULL",
    ...(retryAfterMs === undefined ? {} : { retryAfterMs }),
  });
const upstream = (retryAfterMs) => () =>
  Object.assign(new Error("socket closed"), {
    code: "ECONNRESET",
    status: 503,
    ...(retryAfterMs === undefined ? {} : { retryAfterMs }),
  });

const assertJsonError = ({ result, text }, status) => {
  const response = result.response;
  assert.equal(result.success, false);
  assert.equal(response.status, status);
  assert.match(response.headers.get("content-type") ?? "", /^application\/json/);
  assert.equal(response.headers.get("x-accel-buffering"), null);
  assert.doesNotMatch(text, /^data:|\[DONE\]/);
  const json = JSON.parse(text);
  assert.equal(typeof json.error.message, "string");
  return json;
};

test("two calls: a capacity failure before the first byte is one JSON error with the real status, twice", async () => {
  const first = await failBeforeFirstByte(capacity());
  const second = await failBeforeFirstByte(capacity());
  const a = assertJsonError(first, 429);
  const b = assertJsonError(second, 429);
  assert.deepEqual(b, a, "the same failure gives the same body");
  assert.equal(first.result.response.headers.get("retry-after"), null);
  assert.equal(first.result.response.headers.get("retry-after-ms"), null);
});

test("two calls: a thrown upstream error with a code is one JSON error with its status, twice", async () => {
  const first = await failBeforeFirstByte(upstream());
  const second = await failBeforeFirstByte(upstream());
  assert.deepEqual(assertJsonError(second, 503), assertJsonError(first, 503));
  assert.equal(first.result.response.headers.get("retry-after"), null);
});

test("a thrown error that carries a retry hint sends Retry-After and retry-after-ms", async () => {
  const out = await failBeforeFirstByte(upstream(2500));
  assertJsonError(out, 503);
  assert.equal(out.result.response.headers.get("retry-after"), "3");
  assert.equal(out.result.response.headers.get("retry-after-ms"), "2500");
});

test("a non-stream request fails with the same JSON envelope (the two paths now agree on the shape)", async () => {
  const stream = await failBeforeFirstByte(upstream());
  const plain = await failBeforeFirstByte(upstream(), { ...BODY, stream: false });
  assert.match(plain.result.response.headers.get("content-type") ?? "", /^application\/json/);
  assert.deepEqual(
    Object.keys(JSON.parse(plain.text).error).sort(),
    Object.keys(JSON.parse(stream.text).error).sort()
  );
});
