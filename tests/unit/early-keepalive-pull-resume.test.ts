import test from "node:test";
import assert from "node:assert/strict";
import { withEarlyStreamKeepalive } from "../../open-sse/utils/earlyStreamKeepalive.ts";

const encoder = new TextEncoder();
const nextTurn = () => new Promise<void>((resolve) => setImmediate(resolve));

// An upstream the test can count reads on, behind a handler that resolves after the threshold so
// the wrapper takes the slow path and forwards the body itself.
function slowPathResponse(onCancel: () => void = () => {}) {
  const state = { pulled: 0 };
  const upstream = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        state.pulled++;
        controller.enqueue(encoder.encode(`data: ${state.pulled}\n\n`));
      },
      cancel: onCancel,
    },
    { highWaterMark: 0 }
  );
  const handler = new Promise<Response>((resolve) =>
    setTimeout(
      () =>
        resolve(
          new Response(upstream, { status: 200, headers: { "content-type": "text/event-stream" } })
        ),
      30
    )
  );
  return { state, handler };
}

// The wrapper stops reading once the client queue is full. Wait until its read count is steady.
async function untilWrapperWaits(state: { pulled: number }) {
  while (state.pulled < 1) await nextTurn();
  let last = -1;
  for (let steady = 0; steady < 3;) {
    await nextTurn();
    steady = state.pulled === last ? steady + 1 : 0;
    last = state.pulled;
  }
}

test("the wrapper reads the next upstream chunk as soon as the client drains the queue", async () => {
  const { state, handler } = slowPathResponse();
  const wrapped = await withEarlyStreamKeepalive(handler, { thresholdMs: 5, intervalMs: 1000 });
  const reader = wrapped.body!.getReader();
  await reader.read(); // the startup frame; then the client reads only on demand
  await untilWrapperWaits(state);

  // One event-loop turn is far shorter than the 10 ms of a poll timer: only a resume that the
  // stream's own pull() triggers reads the upstream again within it.
  for (let i = 0; i < 20; i++) {
    const before = state.pulled;
    await reader.read();
    await nextTurn();
    assert.ok(state.pulled > before, `round ${i}: no upstream read right after the queue drained`);
  }
  await reader.cancel();
});

test("a client that cancels while the wrapper waits for room releases the upstream", async () => {
  let upstreamCancelled = false;
  const { state, handler } = slowPathResponse(() => {
    upstreamCancelled = true;
  });
  const wrapped = await withEarlyStreamKeepalive(handler, { thresholdMs: 5, intervalMs: 1000 });
  const reader = wrapped.body!.getReader();
  await reader.read();
  await untilWrapperWaits(state);

  await reader.cancel();
  await nextTurn();
  const afterCancel = state.pulled;
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.equal(upstreamCancelled, true);
  assert.equal(state.pulled, afterCancel, "the wrapper kept reading after the client cancelled");
});

test("a client that aborts while the wrapper waits for room ends the stream", async () => {
  const controller = new AbortController();
  const { state, handler } = slowPathResponse();
  const wrapped = await withEarlyStreamKeepalive(handler, {
    thresholdMs: 5,
    intervalMs: 1000,
    signal: controller.signal,
  });
  const reader = wrapped.body!.getReader();
  await reader.read();
  await untilWrapperWaits(state);

  controller.abort();
  let chunks = 0;
  for (;;) {
    const next = await reader.read();
    if (next.done) break;
    chunks++;
  }
  assert.ok(chunks <= 1, `read ${chunks} chunks after the abort`);
});
