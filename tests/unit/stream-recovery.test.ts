import { test } from "node:test";
import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";

import { STREAM_RECOVERY } from "../../open-sse/config/constants.ts";
import {
  HoldbackBuffer,
  TruncatedStreamError,
  isRetryableStreamError,
  hasTerminalMarker,
  createRecoverableStream,
} from "../../open-sse/services/streamRecovery.ts";

const enc = (s: string) => new TextEncoder().encode(s);

/** Build a mock upstream stream that emits `chunks` then ends via close or error. */
function makeStream(chunks: string[], end: "close" | Error): ReadableStream<Uint8Array> {
  let i = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (i < chunks.length) {
        controller.enqueue(enc(chunks[i++]));
        return;
      }
      if (end instanceof Error) controller.error(end);
      else controller.close();
    },
  });
}

async function readAll(
  rs: ReadableStream<Uint8Array>
): Promise<{ text: string; errored: Error | null }> {
  const reader = rs.getReader();
  const dec = new TextDecoder();
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) text += dec.decode(value, { stream: true });
    }
    return { text, errored: null };
  } catch (e) {
    return { text, errored: e as Error };
  }
}

const econnreset = () => Object.assign(new Error("socket reset"), { code: "ECONNRESET" });

test("STREAM_RECOVERY constants mirror the free-claude-code values", () => {
  assert.equal(STREAM_RECOVERY.HOLDBACK_MS, 750);
  assert.equal(STREAM_RECOVERY.BUFFER_MAX_BYTES, 65536);
  assert.equal(STREAM_RECOVERY.EARLY_RETRY_MAX, 4);
  assert.equal(STREAM_RECOVERY.EMPTY_TURN_RETRY_MAX, 4);
});

test("HoldbackBuffer holds chunks until flushed, then commits", () => {
  // Frozen clock so neither the time nor the byte threshold trips.
  const hb = new HoldbackBuffer({ now: () => 1000 });
  assert.deepEqual(hb.push(enc("data: a\n\n")), []);
  assert.deepEqual(hb.push(enc("data: b\n\n")), []);
  assert.equal(hb.committed, false);
  assert.equal(hb.hasBuffered, true);

  const flushed = hb.flush();
  assert.equal(Buffer.concat(flushed).toString("utf8"), "data: a\n\ndata: b\n\n");
  assert.equal(hb.committed, true);
  assert.equal(hb.hasBuffered, false);
});

test("HoldbackBuffer auto-commits once buffered bytes exceed BUFFER_MAX_BYTES", () => {
  const hb = new HoldbackBuffer({ now: () => 0 });
  const emitted = hb.push(enc("x".repeat(STREAM_RECOVERY.BUFFER_MAX_BYTES + 1)));
  assert.equal(hb.committed, true, "should commit once buffer exceeds max bytes");
  assert.equal(emitted.length, 1, "the over-cap chunk flushes immediately");
});

test("HoldbackBuffer auto-commits once the holdback window elapses", () => {
  let clock = 0;
  const hb = new HoldbackBuffer({ now: () => clock });
  assert.deepEqual(hb.push(enc("data: first\n\n")), [], "first chunk still held");
  clock = STREAM_RECOVERY.HOLDBACK_MS; // window elapsed
  const emitted = hb.push(enc("data: second\n\n"));
  assert.equal(hb.committed, true, "should commit once the holdback window elapses");
  assert.equal(
    Buffer.concat(emitted).toString("utf8"),
    "data: first\n\ndata: second\n\n",
    "flush releases everything buffered so far"
  );
});

test("HoldbackBuffer passes chunks straight through once committed", () => {
  const hb = new HoldbackBuffer({ now: () => 0 });
  hb.flush(); // commit with nothing buffered
  const out = hb.push(enc("data: post\n\n"));
  assert.equal(Buffer.concat(out).toString("utf8"), "data: post\n\n");
});

test("HoldbackBuffer.discard drops buffered chunks without committing", () => {
  const hb = new HoldbackBuffer({ now: () => 0 });
  hb.push(enc("data: a\n\n"));
  hb.discard();
  assert.equal(hb.committed, false, "discard must not commit — a retry is still possible");
  assert.equal(hb.hasBuffered, false);
});

test("TruncatedStreamError is a named Error", () => {
  const err = new TruncatedStreamError("stream ended without terminal marker");
  assert.ok(err instanceof Error);
  assert.equal(err.name, "TruncatedStreamError");
  assert.match(err.message, /terminal marker/);
});

test("isRetryableStreamError: truncation and transient transport errors are retryable", () => {
  assert.equal(isRetryableStreamError(new TruncatedStreamError("x")), true);

  for (const code of ["ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "UND_ERR_SOCKET"]) {
    const err = Object.assign(new Error("socket"), { code });
    assert.equal(isRetryableStreamError(err), true, `${code} should be retryable`);
  }

  const timeout = Object.assign(new Error("body timeout"), { name: "BodyTimeoutError" });
  assert.equal(isRetryableStreamError(timeout), true);

  const terminated = new Error("terminated");
  assert.equal(isRetryableStreamError(terminated), true);
});

test("isRetryableStreamError: client aborts and unknown errors are NOT retryable", () => {
  const abort = Object.assign(new Error("aborted"), { name: "AbortError" });
  assert.equal(isRetryableStreamError(abort), false, "client cancellation must not be retried");

  assert.equal(isRetryableStreamError(new Error("some unrelated failure")), false);
  assert.equal(isRetryableStreamError(null), false);
  assert.equal(isRetryableStreamError("nope"), false);
});

test("hasTerminalMarker detects OpenAI, Anthropic, Responses, and Gemini stream terminators", () => {
  assert.equal(hasTerminalMarker(enc("data: {...}\n\ndata: [DONE]\n\n")), true);
  assert.equal(hasTerminalMarker(enc("event: message_stop\ndata: {}\n\n")), true);
  assert.equal(
    hasTerminalMarker(
      enc(
        'data: {"candidates":[{"content":{"role":"model","parts":[{"functionCall":{"name":"read","args":{"path":"README.md"}}}]},"finishReason":"STOP"}]}\n\n'
      )
    ),
    true
  );
  assert.equal(
    hasTerminalMarker(
      enc(
        'data: {"candidates":[{"content":{"role":"model","parts":[{"text":"partial"}]},"finishReason":null}]}\n\n'
      )
    ),
    false
  );
  assert.equal(
    hasTerminalMarker(
      enc('data: {"candidates":[{"content":{"role":"model","parts":[{"text":"partial"}]}}]}\n\n')
    ),
    false
  );
  assert.equal(hasTerminalMarker(enc('data: {"choices":[]}\n\n')), false);
  assert.equal(hasTerminalMarker(enc("")), false);
});

test("createRecoverableStream passes a clean short Gemini SSE stream straight through without 4x retry", async () => {
  let reopened = 0;
  let finalizeCount = 0;
  const geminiChunks = [
    'data: {"candidates":[{"content":{"role":"model","parts":[{"text":"thinking...","thought":true}]}}]}\n\n',
    'data: {"candidates":[{"content":{"role":"model","parts":[{"functionCall":{"name":"read","args":{"path":"docs/AI/LOCAL_DEV.md"}}},{"thoughtSignature":"sig123"}]},"finishReason":"STOP"}],"usageMetadata":{"promptTokenCount":100,"candidatesTokenCount":25}}\n\n',
  ];
  const attempt1 = makeStream(geminiChunks, "close");

  const rs = createRecoverableStream(
    attempt1,
    async () => {
      reopened++;
      return makeStream(geminiChunks, "close");
    },
    { finalize: () => finalizeCount++, now: () => 0 }
  );

  const { text, errored } = await readAll(rs);
  assert.equal(errored, null);
  assert.equal(
    reopened,
    0,
    "completed Gemini SSE stream with finishReason must not trigger early-retry"
  );
  assert.equal(text, geminiChunks.join(""));
  assert.equal(finalizeCount, 1);
});

test("createRecoverableStream retries an early truncation transparently", async () => {
  let finalizeCount = 0;
  let reopened = 0;
  // Attempt 1 emits 2 held chunks then the socket resets before any commit.
  const attempt1 = makeStream(["data: a\n\n", "data: b\n\n"], econnreset());
  const attempt2 = makeStream(["data: x\n\n", "data: [DONE]\n\n"], "close");

  const rs = createRecoverableStream(
    attempt1,
    async () => {
      reopened++;
      return attempt2;
    },
    { finalize: () => finalizeCount++, now: () => 0 } // frozen clock: no time-based commit
  );

  const { text, errored } = await readAll(rs);
  assert.equal(errored, null);
  assert.equal(reopened, 1, "should re-open exactly once");
  assert.equal(text, "data: x\n\ndata: [DONE]\n\n", "client sees ONLY the recovered attempt");
  assert.equal(finalizeCount, 1, "finalize runs exactly once");
});

test("createRecoverableStream emits the held partial and closes when reopen fails", async () => {
  let finalizeCount = 0;
  // Graceful end with NO terminal marker = silent truncation; reopen can't recover.
  const attempt1 = makeStream(["data: partial\n\n"], "close");

  const rs = createRecoverableStream(attempt1, async () => null, {
    finalize: () => finalizeCount++,
    now: () => 0,
  });

  const { text, errored } = await readAll(rs);
  assert.equal(errored, null);
  assert.equal(text, "data: partial\n\n", "best-effort: held bytes are still delivered");
  assert.equal(finalizeCount, 1);
});

test("createRecoverableStream propagates errors once committed (never replays)", async () => {
  let reopened = 0;
  let finalizeCount = 0;
  const big = "x".repeat(STREAM_RECOVERY.BUFFER_MAX_BYTES + 10); // forces immediate commit
  const attempt1 = makeStream([big, "data: more\n\n"], econnreset());

  const rs = createRecoverableStream(
    attempt1,
    async () => {
      reopened++;
      return makeStream(["data: nope\n\n"], "close");
    },
    { finalize: () => finalizeCount++, now: () => 0 }
  );

  const { errored } = await readAll(rs);
  assert.ok(errored, "a post-commit failure must surface to the client");
  assert.equal(reopened, 0, "must NOT re-open after the client has already seen bytes");
  assert.equal(finalizeCount, 1);
});

test("createRecoverableStream passes a clean short stream straight through", async () => {
  let reopened = 0;
  let finalizeCount = 0;
  const attempt1 = makeStream(["data: hi\n\n", "data: [DONE]\n\n"], "close");

  const rs = createRecoverableStream(
    attempt1,
    async () => {
      reopened++;
      return null;
    },
    { finalize: () => finalizeCount++, now: () => 0 }
  );

  const { text, errored } = await readAll(rs);
  assert.equal(errored, null);
  assert.equal(reopened, 0, "a clean stream must not trigger recovery");
  assert.equal(text, "data: hi\n\ndata: [DONE]\n\n");
  assert.equal(finalizeCount, 1);
});

test("createRecoverableStream stops after maxEarlyRetries", async () => {
  let reopened = 0;
  let finalizeCount = 0;
  const attempt1 = makeStream(["data: t\n\n"], "close"); // truncated (no terminal marker)

  const rs = createRecoverableStream(
    attempt1,
    async () => {
      reopened++;
      return makeStream(["data: t\n\n"], "close"); // every retry truncates too
    },
    { finalize: () => finalizeCount++, now: () => 0, maxEarlyRetries: 2 }
  );

  const { errored } = await readAll(rs);
  assert.equal(errored, null);
  assert.equal(reopened, 2, "should re-open exactly maxEarlyRetries times, then give up");
  assert.equal(finalizeCount, 1);
});

test("createRecoverableStream finalizes on client cancel", async () => {
  let finalizeCount = 0;
  const attempt1 = makeStream(["data: a\n\n"], "close");
  const rs = createRecoverableStream(attempt1, async () => null, {
    finalize: () => finalizeCount++,
    now: () => 0,
  });

  const reader = rs.getReader();
  await reader.cancel("client gone");
  assert.equal(finalizeCount, 1);
});

test("createRecoverableStream does not spend an upstream re-open after a client cancel", async () => {
  let reopened = 0;
  let finalizeCount = 0;
  const attempt1 = makeStream(["data: a\n\n"], "close");
  const rs = createRecoverableStream(
    attempt1,
    async () => {
      reopened++;
      return makeStream(["data: t\n\n"], "close");
    },
    { finalize: () => finalizeCount++, now: () => 0 }
  );

  const reader = rs.getReader();
  await reader.cancel("client gone");
  await new Promise((r) => setTimeout(r, 10)); // let any in-flight pull settle
  assert.equal(reopened, 0, "a client cancel must never trigger a transparent re-open");
  assert.equal(finalizeCount, 1);
});

const assistantDelta = 'data: {"choices":[{"delta":{"content":"partial answer"}}]}\n\n';

for (const phase of ["early reopen", "mid-stream continuation"]) {
  test(`createRecoverableStream cancels a body returned after cancellation during ${phase}`, async () => {
    const opening = Promise.withResolvers<void>();
    const opened = Promise.withResolvers<ReadableStream<Uint8Array>>();
    const open = () => {
      opening.resolve();
      return opened.promise;
    };
    const cancellations: unknown[] = [];
    let pulls = 0;
    const replacement = new ReadableStream<Uint8Array>(
      {
        pull() {
          pulls++;
        },
        cancel(reason) {
          cancellations.push(reason);
        },
      },
      { highWaterMark: 0 }
    );
    let finalized = 0;
    let now = 0;
    const continuing = phase === "mid-stream continuation";
    const initial = makeStream([assistantDelta], new TruncatedStreamError());
    const stream = createRecoverableStream(initial, continuing ? async () => null : open, {
      finalize: () => finalized++,
      now: () => (continuing ? (now += 1000) : 0),
      ...(continuing ? { continueStream: open } : {}),
    });
    const reader = stream.getReader();
    if (continuing) {
      assert.deepEqual(await reader.read(), { value: enc(assistantDelta), done: false });
    }
    const pendingRead = reader.read();
    await opening.promise;
    const reason = new Error("client disconnected");
    await reader.cancel(reason);
    assert.deepEqual(await pendingRead, { value: undefined, done: true });
    assert.equal(finalized, 1);

    opened.resolve(replacement);
    await setImmediate();
    assert.deepEqual(cancellations, [reason]);
    assert.equal(pulls, 0);
    assert.equal(replacement.locked, false);
    assert.equal(finalized, 1);
  });
}

test("createRecoverableStream cancels and releases the reader draining a continuation", async () => {
  const draining = Promise.withResolvers<void>();
  const acknowledged = Promise.withResolvers<void>();
  const cancellations: unknown[] = [];
  const replacement = new ReadableStream<Uint8Array>(
    {
      pull() {
        draining.resolve();
      },
      cancel(reason) {
        cancellations.push(reason);
        return acknowledged.promise;
      },
    },
    { highWaterMark: 0 }
  );
  let finalized = 0;
  let continuations = 0;
  let now = 0;
  const initial = makeStream([assistantDelta], new TruncatedStreamError());
  const stream = createRecoverableStream(initial, async () => null, {
    finalize: () => finalized++,
    now: () => (now += 1000),
    continueStream: async () => {
      continuations++;
      return replacement;
    },
  });
  const reader = stream.getReader();
  assert.deepEqual(await reader.read(), { value: enc(assistantDelta), done: false });
  const pendingRead = reader.read();
  await draining.promise;

  const reason = new Error("client disconnected");
  const cancelled = reader.cancel(reason);
  try {
    assert.equal(
      await Promise.race([cancelled.then(() => true), setImmediate(false)]),
      true,
      "downstream teardown should not wait for upstream cancellation to settle"
    );
    assert.deepEqual(await pendingRead, { value: undefined, done: true });
    assert.deepEqual(cancellations, [reason]);
    assert.equal(replacement.locked, false);
    assert.equal(continuations, 1);
    assert.equal(finalized, 1);
  } finally {
    acknowledged.resolve();
  }
});

test("continues a committed Responses stream after a split CRLF frame and read error", async () => {
  const prefix = "Text already delivered to the client.";
  const delta = (text: string) =>
    JSON.stringify({
      type: "response.output_text.delta",
      delta: text,
      item_id: "msg_0",
      output_index: 0,
      content_index: 0,
    });
  const initial = makeStream([`data: ${delta(prefix)}\r\n\r`, "\n"], new TruncatedStreamError());
  let prefill: string | undefined;
  let clock = 0;
  const recovered = createRecoverableStream(initial, async () => null, {
    finalize() {},
    now: () => (clock += STREAM_RECOVERY.HOLDBACK_MS + 1),
    continueStream: async (text) => {
      prefill = text;
      return makeStream([`data: ${delta(prefix + " More.")}\r\n\r\ndata: [DONE]\r\n\r\n`], "close");
    },
  });
  const { text, errored } = await readAll(recovered);
  assert.equal(prefill, prefix);
  assert.equal(errored, null);
  assert.ok(text.startsWith(`data: ${delta(prefix)}\r\n\r\n`));
  assert.match(text, /"delta":" More\."/);
});
