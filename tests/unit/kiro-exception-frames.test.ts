import test from "node:test";
import assert from "node:assert/strict";

import { KiroExecutor } from "../../open-sse/executors/kiro.ts";
import {
  ensureStreamReadiness,
  hasStreamReadinessSignal,
} from "../../open-sse/utils/streamReadiness.ts";
import { shouldRetryStreamEarlyEof } from "../../src/sse/handlers/chatHelpers.ts";

const enc = new TextEncoder();

function crc32(buf: Uint8Array) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function header(name: string, value: string) {
  const n = enc.encode(name);
  const v = enc.encode(value);
  const out = new Uint8Array(1 + n.length + 1 + 2 + v.length);
  let o = 0;
  out[o++] = n.length;
  out.set(n, o);
  o += n.length;
  out[o++] = 7;
  out[o++] = (v.length >> 8) & 0xff;
  out[o++] = v.length & 0xff;
  out.set(v, o);
  return out;
}

// AWS EventStream frame: prelude (total, headers length, CRC) + headers + payload + message CRC.
function frame(headers: Record<string, string>, payload?: unknown) {
  const h = Object.entries(headers).map(([k, v]) => header(k, v));
  const hBytes = new Uint8Array(h.reduce((n, b) => n + b.length, 0));
  let o = 0;
  for (const b of h) {
    hBytes.set(b, o);
    o += b.length;
  }
  const body = payload === undefined ? new Uint8Array() : enc.encode(JSON.stringify(payload));
  const total = 12 + hBytes.length + body.length + 4;
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  view.setUint32(0, total, false);
  view.setUint32(4, hBytes.length, false);
  view.setUint32(8, crc32(out.slice(0, 8)), false);
  out.set(hBytes, 12);
  out.set(body, 12 + hBytes.length);
  view.setUint32(total - 4, crc32(out.slice(0, total - 4)), false);
  return out;
}

const event = (type: string, payload: unknown) =>
  frame(
    { ":message-type": "event", ":event-type": type, ":content-type": "application/json" },
    payload
  );

async function run(frames: Uint8Array[]) {
  const response = new Response(
    new ReadableStream({
      start(c) {
        for (const f of frames) c.enqueue(f);
        c.close();
      },
    }),
    { status: 200, headers: { "Content-Type": "application/vnd.amazon.eventstream" } }
  );
  const text = await new KiroExecutor().transformEventStreamToSSE(response, "kiro-model").text();
  const frames_ = text
    .split("\n")
    .filter((l) => l.startsWith("data: "))
    .map((l) => l.slice(6).trim());
  const json = frames_.filter((p) => p !== "[DONE]").map((p) => JSON.parse(p));
  return {
    text,
    done: frames_.at(-1) === "[DONE]",
    errors: json.filter((p) => p.error).map((p) => p.error),
    finishes: json
      .flatMap((p) => (p.choices || []).map((c: { finish_reason?: string }) => c.finish_reason))
      .filter(Boolean),
  };
}

test("an exception frame after partial text fails the stream instead of finishing with stop", async () => {
  const out = await run([
    event("assistantResponseEvent", { content: "partial" }),
    frame(
      {
        ":message-type": "exception",
        ":exception-type": "ThrottlingException",
        ":content-type": "application/json",
      },
      { message: "Rate exceeded for this account" }
    ),
    event("messageStopEvent", {}),
  ]);
  assert.equal(out.errors.length, 1);
  assert.equal(out.errors[0].code, "ThrottlingException");
  assert.match(out.errors[0].message, /Rate exceeded/);
  assert.deepEqual(out.finishes, []);
  assert.equal(out.done, true);
});

test("a throttling exception is reported as a rate limit (429)", async () => {
  const out = await run([
    frame(
      { ":message-type": "exception", ":exception-type": "ThrottlingException" },
      { message: "Slow down" }
    ),
  ]);
  assert.equal(out.errors[0].status, 429);
  assert.equal(out.errors[0].type, "rate_limit_error");
  // Nothing but the error was sent, so the readiness gate does not hand the stream off
  // and the request can still fail over to another account.
  assert.equal(hasStreamReadinessSignal(out.text), false);
});

test("a non-throttling exception keeps its type and is not a rate limit", async () => {
  const out = await run([
    frame(
      { ":message-type": "exception", ":exception-type": "ValidationException" },
      { message: "Bad input" }
    ),
  ]);
  assert.equal(out.errors[0].code, "ValidationException");
  assert.equal(out.errors[0].message, "Bad input");
  assert.notEqual(out.errors[0].type, "rate_limit_error");
});

test("an error frame carries its code and message from the headers", async () => {
  const out = await run([
    frame({
      ":message-type": "error",
      ":error-code": "InternalFailure",
      ":error-message": "Backend broke",
    }),
  ]);
  assert.equal(out.errors.length, 1);
  assert.equal(out.errors[0].code, "InternalFailure");
  assert.match(out.errors[0].message, /Backend broke/);
  assert.equal(out.done, true);
});

test("normal event frames still finish with stop and no error", async () => {
  const out = await run([
    event("assistantResponseEvent", { content: "hi" }),
    event("messageStopEvent", {}),
  ]);
  assert.deepEqual(out.errors, []);
  assert.deepEqual(out.finishes, ["stop"]);
  assert.equal(out.done, true);
});

// The readiness gate holds the response until it sees a content frame. An error-only first frame
// used to leave it as STREAM_EARLY_EOF 502, which buys a same-connection retry of a throttled
// account. The mapped status has to reach the gate's result.
const log = { info() {}, warn() {}, debug() {}, error() {} };

async function throughGate(frames: Uint8Array[], provider: string) {
  const response = new Response(
    new ReadableStream({
      start(c) {
        for (const f of frames) c.enqueue(f);
        c.close();
      },
    }),
    { status: 200, headers: { "Content-Type": "application/vnd.amazon.eventstream" } }
  );
  const sse = new KiroExecutor(provider).transformEventStreamToSSE(response, "kiro-model");
  return ensureStreamReadiness(sse, { timeoutMs: 2_000, provider, model: "kiro-model", log });
}

const exceptionFrame = (type: string, message: string) =>
  frame({ ":message-type": "exception", ":exception-type": type }, { message });

for (const provider of ["kiro", "amazon-q"]) {
  test(`${provider}: an error-only first frame keeps its 429 through the readiness gate`, async () => {
    const result = await throughGate(
      [exceptionFrame("ThrottlingException", "Slow down")],
      provider
    );
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.response.status, 429);
    assert.equal(result.code, "ThrottlingException");
    assert.equal(result.type, "rate_limit_error");
    assert.equal(result.upstreamFailure, true);
    assert.equal(shouldRetryStreamEarlyEof(result.code, 0), false, "no same-connection retry");
    const body = (await result.response.json()) as { error?: { code?: string; message?: string } };
    assert.equal(body.error?.code, "rate_limit_exceeded");
    assert.match(body.error?.message ?? "", /Slow down/);
  });
}

test("kiro: a validation exception and an error frame keep their mapped statuses at the gate", async () => {
  const validation = await throughGate(
    [exceptionFrame("ValidationException", "Bad input")],
    "kiro"
  );
  assert.equal(validation.ok, false);
  if (!validation.ok) {
    assert.equal(validation.response.status, 400);
    assert.equal(validation.code, "ValidationException");
  }
  const failure = await throughGate(
    [
      frame({
        ":message-type": "error",
        ":error-code": "InternalFailure",
        ":error-message": "Backend broke",
      }),
    ],
    "kiro"
  );
  assert.equal(failure.ok, false);
  if (!failure.ok) {
    assert.equal(failure.response.status, 502);
    assert.equal(failure.code, "InternalFailure");
    assert.equal(shouldRetryStreamEarlyEof(failure.code, 0), false);
  }
});

test("kiro: an exception after partial text is past the gate, so the stream is handed off", async () => {
  const result = await throughGate(
    [
      event("assistantResponseEvent", { content: "partial" }),
      exceptionFrame("ThrottlingException", "Rate exceeded"),
    ],
    "kiro"
  );
  assert.equal(result.ok, true);
  if (!result.ok) return;
  const text = await result.response.text();
  assert.match(text, /"code":"ThrottlingException"/);
});

test("guard: another provider's error-only frame keeps the STREAM_EARLY_EOF classification", async () => {
  const response = new Response(
    new ReadableStream({
      start(c) {
        c.enqueue(
          enc.encode(
            `data: ${JSON.stringify({ error: { message: "slow down", status: 429 } })}\n\n`
          )
        );
        c.close();
      },
    }),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
  const result = await ensureStreamReadiness(response, {
    timeoutMs: 2_000,
    provider: "openai-compatible-chat",
    model: "probe",
    log,
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "STREAM_EARLY_EOF");
  assert.equal(result.response.status, 502);
});
