import { test } from "node:test";
import assert from "node:assert/strict";

import {
  createRecoverableStream,
  scanOpenAiSseText,
  textCarriesTurnEnd,
} from "../../open-sse/services/streamRecovery.ts";

// #21283: an upstream that resets AFTER the turn's own terminal marker (finish_reason / [DONE]
// already forwarded) delivered a complete turn — only the socket close was lost. The read-error
// path used to surface that as a terminal 502, and the mid-stream continuation refused with
// `not-continuable` because there was nothing left to continue.

const enc = new TextEncoder();

function steppingClock() {
  let t = 0;
  return () => {
    t += 1000;
    return t;
  };
}

function streamFrom(chunks: string[], opts: { truncateError?: Error } = {}) {
  let i = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (i < chunks.length) {
        controller.enqueue(enc.encode(chunks[i++]));
        return;
      }
      if (opts.truncateError) controller.error(opts.truncateError);
      else controller.close();
    },
  });
}

async function readAll(
  stream: ReadableStream<Uint8Array>
): Promise<{ text: string; errored: Error | null }> {
  const reader = stream.getReader();
  const dec = new TextDecoder();
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) text += dec.decode(value, { stream: true });
    }
    return { text, errored: null };
  } catch (error) {
    return { text, errored: error as Error };
  }
}

const reset = () => Object.assign(new Error("terminated"), { code: "ECONNRESET" });
const ROLE = 'data: {"choices":[{"delta":{"role":"assistant"}}]}\n\n';
const content = (s: string) => `data: {"choices":[{"delta":{"content":${JSON.stringify(s)}}}]}\n\n`;
const finish = (reason: string) =>
  `data: {"choices":[{"delta":{},"finish_reason":${JSON.stringify(reason)}}]}\n\n`;

test("a reset after finish_reason closes the turn cleanly instead of a terminal 502", async () => {
  const upstream = streamFrom([ROLE, content("The answer is 42."), finish("stop")], {
    truncateError: reset(),
  });
  const stream = createRecoverableStream(upstream, async () => null, {
    finalize: () => {},
    now: steppingClock(),
    // Continuation is configured: the refusal path is what turned the cut into a 502.
    continueStream: async () => streamFrom([content("ignored"), "data: [DONE]\n\n"]),
  });

  const { text, errored } = await readAll(stream);
  assert.equal(errored, null, `the client must not see a transport error: ${errored?.message}`);
  const scan = scanOpenAiSseText(text);
  assert.equal(scan.text, "The answer is 42.", "the delivered answer survives the reset");
  assert.equal(
    scan.finishReason,
    "stop",
    "the upstream's own finish reason is what the client keeps"
  );
});

test("a reset after finish_reason=length also closes cleanly (the turn was complete)", async () => {
  const upstream = streamFrom([ROLE, content("partial"), finish("length")], {
    truncateError: reset(),
  });
  const stream = createRecoverableStream(upstream, async () => null, {
    finalize: () => {},
    now: steppingClock(),
    continueStream: async () => streamFrom([content("ignored"), "data: [DONE]\n\n"]),
  });

  const { text, errored } = await readAll(stream);
  assert.equal(errored, null);
  const scan = scanOpenAiSseText(text);
  assert.equal(scan.finishReason, "length");
  assert.equal(scan.text, "partial");
});

test("with continuation disabled (the default), a reset after finish_reason still closes cleanly", async () => {
  // Continuation is opt-in and OFF by default, so the terminal probe must not depend on it.
  const upstream = streamFrom([ROLE, content("done"), finish("stop")], {
    truncateError: reset(),
  });
  const stream = createRecoverableStream(upstream, async () => null, {
    finalize: () => {},
    now: steppingClock(),
    // no continueStream
  });

  const { text, errored } = await readAll(stream);
  assert.equal(errored, null, `the client must not see a transport error: ${errored?.message}`);
  const scan = scanOpenAiSseText(text);
  assert.equal(scan.text, "done");
  assert.equal(scan.finishReason, "stop");
});

test("a terminal marker split across two reads is still recognized", async () => {
  const upstream = streamFrom(
    [ROLE, content("split"), 'data: {"choices":[{"delta":{},"finish_re', 'ason":"stop"}]}\n\n'],
    {
      truncateError: reset(),
    }
  );
  const stream = createRecoverableStream(upstream, async () => null, {
    finalize: () => {},
    now: steppingClock(),
  });

  const { errored } = await readAll(stream);
  assert.equal(errored, null);
});

test("a reset BEFORE any terminal marker still surfaces the error (unchanged)", async () => {
  const upstream = streamFrom([ROLE, content("half an ans")], { truncateError: reset() });
  const stream = createRecoverableStream(upstream, async () => null, {
    finalize: () => {},
    now: steppingClock(),
    // No continuation available: this cut is not recoverable, so the error must not be hidden.
  });

  const { errored } = await readAll(stream);
  assert.ok(errored, "a cut before the terminal marker keeps its error");
  assert.equal(errored?.message, "terminated");
});

test("the turn-end probe recognizes an OpenAI finish_reason, not only [DONE]", () => {
  assert.equal(textCarriesTurnEnd('data: {"choices":[{"delta":{},"finish_reason":"stop"}]}'), true);
  assert.equal(textCarriesTurnEnd("data: [DONE]"), true);
  assert.equal(textCarriesTurnEnd('data: {"choices":[{"delta":{"content":"hi"}}]}'), false);
  // An arbitrary "finish_reason"-shaped string that is not a terminal value stays non-terminal.
  assert.equal(textCarriesTurnEnd('{"finish_reason":"nonsense"}'), false);
});
