/**
 * The streaming quality check peeks at a clone of the upstream response and returns a replay
 * of it. The combo callers drop that replay and forward the original response. Cancelling the
 * replay must also cancel the clone branch that it reads from. Otherwise the clone branch stays
 * locked, and it keeps a copy of every later chunk until the original ends.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { setImmediate as nextTurn } from "node:timers/promises";

const { validateResponseQuality, releaseQualityClone } =
  await import("../../open-sse/services/combo/validateQuality.ts");

const noop = () => {};
const quiet = { info: noop, warn: noop, error: noop, debug: noop };
const encoder = new TextEncoder();
const frame = (text: string) =>
  encoder.encode(`data: {"choices":[{"delta":{"content":"${text}"}}]}\n\n`);
const sseHeaders = { "Content-Type": "text/event-stream" };

/** A source that never ends: one content frame, then more on demand. */
function openSource() {
  const state = { sent: 0, cancelled: false };
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        controller.enqueue(frame(state.sent === 0 ? "first" : `later ${state.sent}`));
        state.sent += 1;
      },
      cancel() {
        state.cancelled = true;
      },
    },
    { highWaterMark: 0 }
  );
  return { state, body };
}

test("a dropped quality replay cancels its clone branch and keeps no later chunk for it", async () => {
  const source = openSource();
  const original = new Response(source.body, { headers: sseHeaders });
  const clone = original.clone();
  const quality = await validateResponseQuality(clone, true, quiet);
  assert.equal(quality.valid, true);
  assert.ok(quality.clonedResponse);

  // What the combo callers do: drop the replay and forward the original.
  releaseQualityClone(clone, original, quality);
  await nextTurn();
  const client = original.body!.getReader();
  for (let i = 0; i < 20; i += 1) await client.read();

  assert.equal(clone.body!.locked, false, "the clone branch is released");
  const kept = await clone.body!.getReader().read();
  assert.equal(kept.done, true, "no later chunk is kept for the clone branch");

  await client.cancel();
  await nextTurn();
  assert.equal(source.state.cancelled, true, "the source stops when the client branch ends");
});

test("a quality replay still gives the client every byte when it is read to the end", async () => {
  const text = [frame("one"), frame("two"), encoder.encode("data: [DONE]\n\n")];
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of text) controller.enqueue(chunk);
      controller.close();
    },
  });
  const original = new Response(body, { headers: sseHeaders });
  const clone = original.clone();
  const quality = await validateResponseQuality(clone, true, quiet);
  assert.equal(quality.valid, true);
  assert.ok(quality.clonedResponse);
  const expected = text.map((chunk) => new TextDecoder().decode(chunk)).join("");
  assert.equal(await quality.clonedResponse.text(), expected);
  assert.equal(await original.text(), expected);
});

test("cancelling a quality replay while it waits for the next chunk does not fail", async () => {
  const failures: unknown[] = [];
  const onFailure = (reason: unknown) => failures.push(reason);
  process.on("unhandledRejection", onFailure);
  try {
    let sent = false;
    const stalled = new ReadableStream<Uint8Array>(
      {
        pull(controller) {
          if (sent) return new Promise<void>(noop);
          sent = true;
          controller.enqueue(frame("first"));
        },
      },
      { highWaterMark: 0 }
    );
    const original = new Response(stalled, { headers: sseHeaders });
    const clone = original.clone();
    const quality = await validateResponseQuality(clone, true, quiet);
    assert.ok(quality.clonedResponse);
    const replay = quality.clonedResponse.body!.getReader();
    await replay.read();
    const waiting = replay.read();
    await nextTurn();
    await replay.cancel();
    assert.deepEqual(await waiting, { done: true, value: undefined });
    await nextTurn();
    assert.deepEqual(failures, []);
  } finally {
    process.off("unhandledRejection", onFailure);
  }
});
