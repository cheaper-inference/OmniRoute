import test from "node:test";
import assert from "node:assert/strict";

import { QoderExecutor, __test__ } from "../../open-sse/executors/qoder.ts";
import { projectStreamFailureEvent } from "../../open-sse/utils/streamErrorFormat.ts";

const { unwrapQoderEnvelope } = __test__;

const encoder = new TextEncoder();

const okFrame = 'data: {"choices":[{"delta":{"content":"par"}}]}\n\n';
const doneFrame = "data: [DONE]\n\n";

function sseResponse(body: string): Response {
  return new Response(body, { status: 200, headers: { "Content-Type": "text/event-stream" } });
}

function chunkedSseResponse(chunks: Uint8Array[]): Response {
  return new Response(
    new ReadableStream({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(chunk);
        controller.close();
      },
    }),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

function envelopeFrame(statusCodeValue: number, body: string): string {
  return `data: ${JSON.stringify({ statusCodeValue, body })}\n\n`;
}

// Triple-nested shapes Qoder sends for a queue throttle (10605) and a spent daily allowance (110).
const queueBody = JSON.stringify({
  code: "403",
  message: JSON.stringify({
    code: "10605",
    message: JSON.stringify({ isQueued: true, queueCount: 3, retryAfterSeconds: 30 }),
  }),
});
const billingBody = JSON.stringify({
  code: "403",
  message: JSON.stringify({ code: "110", message: "daily credits spent" }),
});

type Frame = { error?: { message: string; type: string; code?: string; status: number } };

function errorFrameOf(text: string): Frame["error"] {
  const line = text.split("\n").find((l) => l.startsWith("data:") && l.includes('"error"'));
  assert.ok(line, `an in-band error frame is expected in: ${JSON.stringify(text)}`);
  return (JSON.parse(line.slice(5)) as Frame).error;
}

test("a later envelope error becomes an in-band error frame, not data", async () => {
  const result = await unwrapQoderEnvelope(
    sseResponse(okFrame + envelopeFrame(429, "rate limit exceeded") + doneFrame)
  );

  assert.equal(
    result.status,
    200,
    "the first frame was fine: the HTTP status is already committed"
  );
  const text = await result.text();
  assert.ok(text.startsWith(okFrame), "frames before the error pass through byte for byte");
  assert.ok(!text.includes("statusCodeValue"), "the raw envelope must not reach the client");
  const error = errorFrameOf(text);
  assert.equal(error?.status, 429);
  assert.equal(error?.type, "provider_error");
  assert.match(error?.message ?? "", /qoder error 429.*rate limit exceeded/);
  assert.ok(!text.includes("[DONE]"), "nothing is forwarded after the error");
});

test("the in-band error frame is a failure the stream pipeline recognises, with its status", async () => {
  const result = await unwrapQoderEnvelope(
    sseResponse(okFrame + envelopeFrame(403, billingBody) + doneFrame)
  );

  const error = errorFrameOf(await result.text());
  const failure = projectStreamFailureEvent({ error });
  assert.ok(failure, "the stream pipeline must treat the frame as an upstream failure");
  assert.equal(failure.internalFailure.status, 429);
  assert.equal(failure.internalFailure.code, "qoder_billing_block");
});

test("a later 403 queue-throttle envelope keeps the busy classification", async () => {
  const result = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(403, queueBody)));

  const error = errorFrameOf(await result.text());
  assert.equal(error?.status, 503);
  assert.equal(error?.code, "upstream_busy");
});

test("a later 110 billing envelope keeps the billing classification", async () => {
  const result = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(403, billingBody)));

  const error = errorFrameOf(await result.text());
  assert.equal(error?.status, 429);
  assert.equal(error?.code, "qoder_billing_block");
});

test("a later plain 401 envelope is an authentication_error frame", async () => {
  const result = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(401, "bad token")));

  const error = errorFrameOf(await result.text());
  assert.equal(error?.status, 401);
  assert.equal(error?.type, "authentication_error");
});

test("a later envelope error is found when the frame is split at every byte", async () => {
  const encoded = encoder.encode(okFrame + envelopeFrame(429, "quota 🚫 exceeded") + doneFrame);

  for (let offset = 1; offset < encoded.length; offset += 1) {
    const result = await unwrapQoderEnvelope(
      chunkedSseResponse([encoded.slice(0, offset), encoded.slice(offset)])
    );
    const text = await result.text();
    assert.ok(text.startsWith(okFrame), `split at byte ${offset}`);
    assert.ok(!text.includes("statusCodeValue"), `split at byte ${offset}`);
    assert.match(errorFrameOf(text)?.message ?? "", /quota 🚫 exceeded/, `split at byte ${offset}`);
  }
});

test("a later envelope error is found when the stream sends one frame per chunk", async () => {
  const result = await unwrapQoderEnvelope(
    chunkedSseResponse([
      encoder.encode(okFrame),
      encoder.encode(okFrame),
      encoder.encode(envelopeFrame(429, "slow down")),
      encoder.encode(okFrame),
    ])
  );

  const text = await result.text();
  assert.ok(text.startsWith(okFrame + okFrame));
  assert.equal(errorFrameOf(text)?.status, 429);
  assert.equal(text.split("par").length - 1, 2, "no data frame follows the error");
});

test("a stream with a statusCodeValue of 200 in a later frame passes through unchanged", async () => {
  const body =
    okFrame +
    `data: ${JSON.stringify({ statusCodeValue: 200, body: "fine" })}\n\n` +
    okFrame +
    doneFrame;
  const encoded = encoder.encode(body);

  const result = await unwrapQoderEnvelope(
    chunkedSseResponse([encoded.slice(0, 7), encoded.slice(7, 90), encoded.slice(90)])
  );

  assert.equal(result.status, 200);
  assert.deepEqual(new Uint8Array(await result.arrayBuffer()), encoded);
});

test("a frame without a closing blank line at end of stream still passes through", async () => {
  const body = okFrame + 'data: {"choices":[{"delta":{"content":"end"}}]}';
  const result = await unwrapQoderEnvelope(sseResponse(body));

  assert.equal(await result.text(), body);
});

test("QoderExecutor: a later envelope error on an HTTP stream reaches the caller as an error frame", async () => {
  const executor = new QoderExecutor();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    sseResponse(okFrame + envelopeFrame(403, queueBody) + okFrame + doneFrame);

  try {
    const { response } = await executor.execute({
      model: "qoder-rome-30ba3b",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: { apiKey: "dashscope_test_key" },
    });

    assert.equal(response.status, 200);
    const text = await response.text();
    assert.ok(text.startsWith(okFrame));
    assert.ok(!text.includes("statusCodeValue"));
    assert.equal(errorFrameOf(text)?.code, "upstream_busy");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a later envelope status outside 400 to 599 becomes a valid error status", async () => {
  for (const status of [700, 99999, 429.5, 302]) {
    const result = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(status, "odd")));
    assert.equal(errorFrameOf(await result.text())?.status, 502, `status ${status}`);
  }
  // A status in range is kept.
  const kept = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(599, "edge")));
  assert.equal(errorFrameOf(await kept.text())?.status, 599);
});

test("a first-frame envelope status outside 400 to 599 is a 502 response, not a thrown error", async () => {
  for (const status of [700, 429.5]) {
    const result = await unwrapQoderEnvelope(sseResponse(envelopeFrame(status, "odd")));
    assert.equal(result.status, 502, `status ${status}`);
  }
});

test("a later queue-throttle envelope carries its Retry-After into the error frame", async () => {
  const result = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(403, queueBody)));

  const error = errorFrameOf(await result.text()) as { retry_after?: number; code?: string };
  assert.equal(error.code, "upstream_busy");
  assert.equal(error.retry_after, 30);
});

test("a later envelope without a retry hint adds no retry_after", async () => {
  const result = await unwrapQoderEnvelope(sseResponse(okFrame + envelopeFrame(429, "slow down")));

  assert.equal(
    (errorFrameOf(await result.text()) as { retry_after?: number }).retry_after,
    undefined
  );
});

test("a line split over three chunks does not stall the stream", async () => {
  const parts = [
    okFrame,
    'data: {"choices":[{"delta":{"content":"',
    "mid",
    "dle",
    '"}}]}\n\n',
    doneFrame,
  ];
  const result = await unwrapQoderEnvelope(
    chunkedSseResponse(parts.map((part) => encoder.encode(part)))
  );

  const reader = result.body!.getReader();
  let text = "";
  for (;;) {
    const next = await Promise.race([
      reader.read(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 1000)),
    ]);
    assert.notEqual(next, null, `the stream stalled after ${JSON.stringify(text)}`);
    if (next!.done) break;
    text += new TextDecoder().decode(next!.value);
  }
  assert.equal(text, parts.join(""));
});

// An unfinished line is held back only up to a cap; a longer one is forwarded as it arrives.
test("a long unfinished line after the first frame is forwarded, not held until its newline", async () => {
  const filler = encoder.encode("a".repeat(32 * 1024));
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const source = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(encoder.encode(okFrame));
      controller.enqueue(encoder.encode('data: {"choices":[{"delta":{"content":"'));
      for (let i = 0; i < 8; i += 1) controller.enqueue(filler);
      await gate;
      controller.enqueue(encoder.encode('"}}]}\n\n'));
      controller.enqueue(encoder.encode(envelopeFrame(429, "late limit")));
      controller.close();
    },
  });
  const result = await unwrapQoderEnvelope(
    new Response(source, { status: 200, headers: { "Content-Type": "text/event-stream" } })
  );

  const reader = result.body!.getReader();
  let received = 0;
  const startedAt = Date.now();
  while (received < 200 * 1024 && Date.now() - startedAt < 1500) {
    const next = await Promise.race([
      reader.read(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 300)),
    ]);
    if (next === null || next.done) break;
    received += next.value.byteLength;
  }
  release();
  assert.ok(
    received >= 200 * 1024,
    `the long line must be forwarded before its newline arrives (got ${received} bytes)`
  );

  // The next line is still checked: the envelope after the long line becomes an error frame.
  let rest = "";
  const decoder = new TextDecoder();
  for (;;) {
    const next = await reader.read();
    if (next.done) break;
    rest += decoder.decode(next.value, { stream: true });
  }
  assert.ok(!rest.includes("statusCodeValue"), "the raw envelope must not reach the client");
  assert.equal(errorFrameOf(rest)?.status, 429);
});
