import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const event = (type: string, extra: object = {}) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...extra })}\n\n`;
const start = event("message_start", {
  message: { id: "m", model: "synthetic", usage: { input_tokens: 10, output_tokens: 1 } },
});
const delta = event("content_block_delta", {
  index: 0,
  delta: { type: "text_delta", text: "héllo" },
});
const end = event("message_delta", {
  delta: { stop_reason: "end_turn" },
  usage: { output_tokens: 2 },
});
const stop = event("message_stop");
async function run(mode: string, wire: string, format: string = FORMATS.CLAUDE) {
  const completed: number[] = [],
    failures: string[] = [];
  const transform = createSSEStream({
    mode,
    sourceFormat: format,
    targetFormat: format,
    clientResponseFormat: format,
    model: "synthetic",
    provider: "synthetic",
    pendingRequestId: false,
    onComplete: (x) => completed.push(x.status),
    onFailure: (x) => {
      failures.push(x.code);
      return true;
    },
  });
  const bytes = new TextEncoder().encode(wire);
  let i = 0;
  const input = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (i === bytes.length) controller.close();
      else controller.enqueue(bytes.slice(i, ++i));
    },
  });
  let output = "",
    threw = false;
  try {
    output = await new Response(input.pipeThrough(transform)).text();
  } catch {
    threw = true;
  }
  return { completed, failures, threw, output };
}
for (const mode of ["translate", "passthrough"]) {
  // A cut stream (EOF without message_stop) is closed by the disconnect-aware
  // handler, which synthesizes an honest max_tokens terminal upstream of the
  // client; at the transform level it must simply never publish a success
  // terminal of its own.
  for (const [label, wire] of [
    ["before delta", start + delta],
    ["after delta", start + delta + end],
  ]) {
    test(`${mode} cut stream ${label} publishes no success terminal`, async () => {
      const r = await run(mode, wire);
      assert.doesNotMatch(r.output, /event: message_stop/);
      assert.ok(!r.output.includes("[DONE]"));
      assert.equal(r.threw, false, JSON.stringify(r));
    });
  }
  for (const [label, wire, code] of [
    [
      "spoofed payload",
      start + delta + end + `event: ping\ndata: {"type":"message_stop"}\n\n`,
      "invalid_sse_payload",
    ],
    ["bare event", start + delta + end + "event: message_stop\n\n", "invalid_sse_payload"],
    [
      "malformed stop",
      start + delta + end + "event: message_stop\ndata: {\n\n",
      "invalid_sse_payload",
    ],
    ["bare [DONE] without stop", start + delta + end + "data: [DONE]\n\n", "invalid_sse_payload"],
    [
      "bare error sharing the [DONE] frame",
      start + delta + end + stop + '{"error":{"message":"busy"}}\ndata: [DONE]\n\n',
      "invalid_sse_payload",
    ],
    [
      "named [DONE] after stop",
      start + delta + end + stop + "event: message_stop\ndata: [DONE]\n\n",
      "invalid_sse_payload",
    ],
  ]) {
    test(`${mode} rejects EOF ${label}`, async () => {
      const r = await run(mode, wire);
      assert.ok(!r.completed.includes(200), JSON.stringify(r));
      assert.deepEqual(r.failures, [code]);
    });
  }
  test(`${mode} classifies a truncated frame as premature EOF`, async () => {
    const r = await run(mode, start + delta + 'event: message_stop\ndata: {"type":');
    assert.deepEqual(r.failures, ["stream_early_eof"]);
    assert.ok(!r.completed.includes(200));
  });
  test(`${mode} preserves complete content preceding a malformed frame in one chunk`, async () => {
    const completed: number[] = [];
    const failures: string[] = [];
    const input = new ReadableStream<Uint8Array>({
      start(c) {
        c.enqueue(new TextEncoder().encode(start + delta + "event: message_stop\ndata: {\n\n"));
        c.close();
      },
    });
    const transform = createSSEStream({
      mode,
      sourceFormat: FORMATS.CLAUDE,
      targetFormat: FORMATS.CLAUDE,
      clientResponseFormat: FORMATS.CLAUDE,
      pendingRequestId: false,
      onComplete: (x) => completed.push(x.status),
      onFailure: (x) => {
        failures.push(x.code);
        return true;
      },
    });
    let output = "";
    const reader = input.pipeThrough(transform).getReader();
    try {
      for (;;) {
        const item = await reader.read();
        if (item.done) break;
        output += new TextDecoder().decode(item.value);
      }
    } catch {}
    assert.match(output, /héllo/);
    assert.deepEqual(failures, ["invalid_sse_payload"]);
    assert.ok(!completed.includes(200));
  });
  test(`${mode} accepts fragmented UTF-8 complete stream`, async () => {
    const r = await run(mode, start + delta + end + stop);
    assert.deepEqual(r.completed, [200]);
    assert.deepEqual(r.failures, []);
  });
  // #24005: some Claude-wire gateways append the OpenAI end-of-stream sentinel.
  for (const tail of [
    "data: [DONE]\n\n",
    "data: [DONE]\n",
    "data: [DONE]",
    ": keepalive\ndata: [DONE]\n\n",
  ]) {
    test(`${mode} ignores ${JSON.stringify(tail)} after message_stop`, async () => {
      const r = await run(mode, start + delta + end + stop + tail);
      assert.deepEqual(r.completed, [200], JSON.stringify(r));
      assert.deepEqual(r.failures, []);
      assert.equal(r.output.match(/event: message_stop/g)?.length, 1);
      assert.ok(!r.output.includes("[DONE]"));
    });
  }
  test(`${mode} retains genuine upstream error`, async () => {
    const r = await run(
      mode,
      start + delta + event("error", { error: { type: "overloaded_error", message: "busy" } })
    );
    assert.ok(!r.completed.includes(200));
    assert.ok(r.threw || r.failures.length);
    assert.ok(!r.failures.includes("stream_early_eof"));
  });
  test(`${mode} cancellation reaches the upstream`, async () => {
    let resolveCancelled: () => void = () => {};
    const cancelled = new Promise<void>((resolve) => {
      resolveCancelled = resolve;
    });
    const bytes = new TextEncoder().encode(start + delta);
    const input = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes);
      },
      cancel() {
        resolveCancelled();
      },
    });
    const transform = createSSEStream({
      mode,
      sourceFormat: FORMATS.CLAUDE,
      targetFormat: FORMATS.CLAUDE,
      clientResponseFormat: FORMATS.CLAUDE,
      pendingRequestId: false,
    });
    const reader = input.pipeThrough(transform).getReader();
    assert.equal((await reader.read()).done, false);
    await reader.cancel();
    await cancelled;
  });
  test(`${mode} rejects empty response`, async () => {
    const r = await run(mode, "");
    assert.ok(!r.completed.includes(200));
    assert.ok(r.threw || r.failures.length);
  });
  test(`${mode} accepts complete refusal`, async () => {
    const r = await run(
      mode,
      start + event("message_delta", { delta: { stop_reason: "refusal" } }) + stop
    );
    assert.deepEqual(r.completed, [200]);
  });
  test(`${mode} leaves OpenAI terminal handling unchanged`, async () => {
    const wire = `data: {"id":"x","choices":[{"index":0,"delta":{"content":"ok"},"finish_reason":null}]}\n\ndata: {"id":"x","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n`;
    const r = await run(mode, wire, FORMATS.OPENAI);
    assert.deepEqual(r.completed, [200]);
  });
}
