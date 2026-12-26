import test from "node:test";
import assert from "node:assert/strict";
import { IngestByteAdmissionController } from "../../src/shared/middleware/ingestByteAdmission.ts";
import { createResponsesInProgressTracker } from "../../open-sse/utils/responsesKeepaliveFrame.ts";

test("a release wakes one waiter, and each waiter that acquires wakes the next", async () => {
  const controller = new IngestByteAdmissionController({ maxInflightBytes: 10, onShed() {} });
  const held = controller.tryAcquire(10);
  assert.ok(held);
  const first = controller.acquireWithin(3, 1_000, undefined, "lane-a");
  const second = controller.acquireWithin(3, 1_000, undefined, "lane-b");
  await new Promise((resolve) => setTimeout(resolve, 20));
  held.release();
  const results = await Promise.all([first, second]);
  assert.deepEqual(
    results.map((result) => result.status),
    ["acquired", "acquired"]
  );
  for (const result of results) if (result.status === "acquired") result.lease.release();
});

test("the wake chain stops at the first waiter that does not fit", async () => {
  const controller = new IngestByteAdmissionController({ maxInflightBytes: 10, onShed() {} });
  const held = controller.tryAcquire(10);
  assert.ok(held);
  const settled = new Map<string, string>();
  const wait = (lane: string, bytes: number) =>
    controller.acquireWithin(bytes, 5_000, undefined, lane).then((result) => {
      settled.set(lane, result.status);
      return result;
    });
  const first = wait("lane-a", 6);
  const second = wait("lane-b", 6);
  const third = wait("lane-c", 3);
  await new Promise((resolve) => setTimeout(resolve, 20));
  held.release();
  await new Promise((resolve) => setTimeout(resolve, 50));
  // lane-a took 6 of 10 and woke lane-b; lane-b needs 6 more, does not fit and parks again.
  // lane-c would fit in the 4 bytes left, but no waiter that acquired is left to wake it.
  assert.deepEqual([...settled], [["lane-a", "acquired"]]);
  assert.equal(controller.inflightBytes, 6);

  const firstResult = await first;
  assert.equal(firstResult.status, "acquired");
  if (firstResult.status === "acquired") firstResult.lease.release();
  const results = await Promise.all([second, third]);
  assert.deepEqual(
    results.map((result) => result.status),
    ["acquired", "acquired"]
  );
  for (const result of results) if (result.status === "acquired") result.lease.release();
});

test("a multibyte character split across chunks stays inside its own stream", () => {
  const frame = (id: string) =>
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.created",
        sequence_number: 1,
        response: { id, created_at: 1, model: "m" },
      })}\n`
    );
  const euro = new TextEncoder().encode("€");
  const streamA = createResponsesInProgressTracker();
  const streamB = createResponsesInProgressTracker();
  streamA.observe(euro.slice(0, 1));
  streamB.observe(frame("resp_stream_b"));
  assert.match(streamB.payload(), /resp_stream_b/);
});
