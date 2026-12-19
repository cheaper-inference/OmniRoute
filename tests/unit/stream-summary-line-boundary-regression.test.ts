import test from "node:test";
import assert from "node:assert/strict";
import {
  advancePendingLineBytes,
  MAX_PENDING_SSE_LINE_BYTES as CAP,
} from "../../open-sse/utils/streamSummaryHelpers.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

const enc = new TextEncoder();

test("interior lines obey the inclusive byte cap, including CRLF boundaries", () => {
  // One buffer reused for both boundaries; the first and last lines are short.
  const chunk = new Uint8Array(CAP + 4).fill(120);
  chunk[0] = 10;
  chunk[CAP + 1] = 10;
  chunk[CAP + 2] = 13;
  chunk[CAP + 3] = 10;
  assert.equal(advancePendingLineBytes(0, chunk), 0);
  chunk[CAP + 1] = 120;
  chunk[CAP + 2] = 10;
  assert.equal(advancePendingLineBytes(0, chunk), null);
});

test("carry and split UTF-8 bytes count independently of CR/LF framing", () => {
  const euro = enc.encode("€");
  assert.equal(advancePendingLineBytes(CAP - 3, euro.subarray(0, 2)), CAP - 1);
  assert.equal(advancePendingLineBytes(CAP - 1, euro.subarray(2)), CAP);
  assert.equal(advancePendingLineBytes(CAP, enc.encode("\r\n")), 0);
  assert.equal(advancePendingLineBytes(CAP, enc.encode("\r")), 0);
  assert.equal(advancePendingLineBytes(0, enc.encode("\nend")), 3);
  assert.equal(advancePendingLineBytes(CAP, enc.encode("\rend")), 3);
  assert.equal(advancePendingLineBytes(CAP - 1, enc.encode("\r\nend")), 3);
  assert.equal(advancePendingLineBytes(CAP, enc.encode("\nabc\ndef")), 3);
  assert.equal(advancePendingLineBytes(CAP, enc.encode("x\n")), null);
  assert.equal(advancePendingLineBytes(0, enc.encode("\nabc")), 3);
  assert.equal(advancePendingLineBytes(CAP, enc.encode("x")), null);
});

test("real readers admit an exact-cap comment followed by split CRLF across sibling formats", async () => {
  for (const sourceFormat of [FORMATS.OPENAI, FORMATS.RESPONSES, FORMATS.CLAUDE]) {
    const line = new Uint8Array(CAP).fill(120);
    line[0] = 58;
    const failures: string[] = [];
    const transform = createSSEStream({
      mode: "passthrough",
      sourceFormat,
      provider: "openai",
      model: "test",
      onFailure: (payload: { code?: string }) => {
        failures.push(String(payload.code));
        return false;
      },
    } as never);
    const source = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(line);
        controller.enqueue(enc.encode("\r"));
        controller.enqueue(enc.encode("\n\n"));
        if (sourceFormat === FORMATS.CLAUDE) {
          controller.enqueue(
            enc.encode(
              'event: message_start\ndata: {"type":"message_start","message":{"id":"m","model":"test"}}\n\nevent: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"ok"}}\n\nevent: message_stop\ndata: {"type":"message_stop"}\n\n'
            )
          );
        }
        controller.close();
      },
    });
    const reader = source.pipeThrough(transform).getReader();
    for (;;) {
      const { done } = await reader.read();
      if (done) break;
    }
    assert.deepEqual(failures, [], sourceFormat);
  }
});

test("native SSE stream refuses an oversized interior line before parsing the chunk", async () => {
  const chunk = new Uint8Array(CAP + 4).fill(120);
  chunk[0] = 10;
  chunk[1] = 58; // comment, so an unguarded parser does not echo the oversized payload
  chunk[CAP + 2] = 10;
  chunk[CAP + 3] = 10;
  const failures: string[] = [];
  const transform = createSSEStream({
    mode: "passthrough",
    sourceFormat: FORMATS.OPENAI,
    provider: "openai",
    model: "test",
    onFailure: (payload: { code?: string }) => {
      failures.push(String(payload.code));
      return false;
    },
  } as never);
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(chunk);
      controller.close();
    },
  });
  const reader = source.pipeThrough(transform).getReader();
  let output = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      output += new TextDecoder().decode(value);
    }
  } catch {
    // The native stream may signal the refusal as a stream error after the error frame.
  }
  assert.deepEqual(failures, ["invalid_sse_payload"]);
  assert.equal((output.match(/"error"/g) ?? []).length, 1);
  assert.ok(!output.includes("xxxxxxxx"));
});
