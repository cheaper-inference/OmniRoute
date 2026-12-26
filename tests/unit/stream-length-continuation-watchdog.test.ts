import { test } from "node:test";
import assert from "node:assert/strict";

import { createRecoverableStream } from "../../open-sse/services/streamRecovery.ts";
import { createThroughputWatchdog } from "../../open-sse/services/throughputWatchdog.ts";
import { wrapLengthContinuation } from "../../open-sse/services/streamLengthContinuation.ts";
import { notifyStreamHoldRelease } from "../../open-sse/services/streamHoldSignal.ts";

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const IDENTITY = { id: "chatcmpl-first", object: "chat.completion.chunk", created: 1, model: "m" };

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const delta = (content: string) =>
  frame({ ...IDENTITY, choices: [{ index: 0, delta: { content } }] });
const terminal = (reason: string) =>
  frame({ ...IDENTITY, choices: [{ index: 0, delta: {}, finish_reason: reason }] });
const DONE = "data: [DONE]\n\n";

function streamOf(...parts: string[]): ReadableStream<Uint8Array> {
  let index = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (index >= parts.length) return controller.close();
      controller.enqueue(encoder.encode(parts[index++]));
    },
  });
}

async function readAll(stream: ReadableStream<Uint8Array>): Promise<string> {
  const reader = stream.getReader();
  let out = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value, { stream: true });
  }
  return out;
}

const useful = (text: string) => delta(text);

test("restartWindow forgets older samples and waits a full window before judging again", () => {
  let clock = 0;
  const watchdog = createThroughputWatchdog({
    enabled: true,
    warmupMs: 0,
    windowMs: 30_000,
    minUsefulBytesPerSecond: 4,
    minUsefulBytes: 1,
    now: () => clock,
  });
  assert.equal(watchdog.observe(useful("x".repeat(400))).abort, false);
  clock = 40_000;
  watchdog.restartWindow();
  assert.equal(watchdog.observe(useful("Fim.")).abort, false, "the hold is not counted");
  clock = 40_000 + 29_000;
  assert.equal(watchdog.observe(useful("a")).abort, false, "still inside the new window");
  clock = 40_000 + 31_000;
  assert.equal(
    watchdog.observe(useful("b")).abort,
    true,
    "a stream that stays slow after the restart is still aborted"
  );
});

test("a healthy extension with a slow start is not aborted when the held frames are released", async () => {
  let clock = 0;
  let aborts = 0;
  const relay = wrapLengthContinuation(
    streamOf(delta("Primeiro trecho."), terminal("length"), DONE),
    { model: "m", messages: [{ role: "user", content: "hi" }], stream: true },
    {
      signal: new AbortController().signal,
      continuationTimeoutMs: 30_000,
      maxExtraOutputTokens: 2_048,
      maxBufferedBytes: 65_536,
      clientOutputLimit: null,
      reopen: async () => {
        clock += 40_000; // the extension took 40 s of fake time before it answered
        return streamOf(delta("o trecho. Fim."), terminal("stop"), DONE);
      },
    }
  );
  const recoverable = createRecoverableStream(relay, async () => null, {
    finalize: () => {},
    now: () => clock,
    throughputWatchdog: {
      enabled: true,
      warmupMs: 0,
      windowMs: 30_000,
      minUsefulBytesPerSecond: 4,
      minUsefulBytes: 1,
      now: () => clock,
    },
    onWatchdogAbort: () => {
      aborts += 1;
    },
  });
  const client = await readAll(recoverable);
  assert.equal(aborts, 0, "the held validation interval is not output silence");
  assert.ok(
    client.includes("o trecho. Fim.".slice("o trecho.".length)),
    "the suffix reached the client"
  );
  assert.ok(client.includes('"finish_reason":"stop"'));
});

test("a reopened stream can restart the watchdog when it releases held frames", async () => {
  let clock = 0;
  let aborts = 0;
  let sentPrefix = false;
  const retry = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        if (!sentPrefix) {
          sentPrefix = true;
          controller.enqueue(encoder.encode(delta("Prefix.")));
          return;
        }
        clock += 40_000;
        notifyStreamHoldRelease(retry);
        controller.enqueue(encoder.encode(delta("Suffix.") + terminal("stop") + DONE));
        controller.close();
      },
    },
    { highWaterMark: 0 }
  );
  const recovered = createRecoverableStream(streamOf(), async () => retry, {
    finalize: () => {},
    maxEarlyRetries: 1,
    now: () => clock,
    throughputWatchdog: {
      enabled: true,
      warmupMs: 0,
      windowMs: 30_000,
      minUsefulBytesPerSecond: 4,
      minUsefulBytes: 1,
      now: () => clock,
    },
    onWatchdogAbort: () => {
      aborts += 1;
    },
  });

  const client = await readAll(recovered);
  assert.equal(aborts, 0);
  assert.ok(client.includes("Suffix."));
});
