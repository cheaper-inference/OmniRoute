import test from "node:test";
import assert from "node:assert/strict";
import { ChatAdmissionController } from "../../src/shared/middleware/chatBodyAdmission.ts";

test("a parked tenant owns the freed slot before a fresh arrival can acquire it", async () => {
  const controller = new ChatAdmissionController(1, 8192, 0, () => {});
  const initial = controller.tryAcquireHeavy();
  assert.ok(initial);
  const waiting = controller.acquireHeavyWithin(1000, undefined, 1024, "tenant-b");
  assert.equal(controller.waitingCount, 1);
  initial.release();
  // Same synchronous turn: the waiter continuation has not executed yet.
  assert.equal(controller.tryAcquireHeavy(), null);
  const lease = await waiting;
  assert.ok(lease);
  assert.equal(controller.activeHeavy, 1);
  assert.equal(controller.queuedBytes, 0);
  lease.release();
  assert.equal(controller.activeHeavy, 0);
});

test("aborting after slot handoff returns it to the next queued tenant", async () => {
  const controller = new ChatAdmissionController(1, 8192, 0, () => {});
  const initial = controller.tryAcquireHeavy();
  assert.ok(initial);
  const abort = new AbortController();
  const first = controller.acquireHeavyWithin(1000, abort.signal, 1024, "tenant-a");
  const second = controller.acquireHeavyWithin(1000, undefined, 1024, "tenant-b");
  initial.release();
  abort.abort();
  assert.equal(await first, null);
  const lease = await second;
  assert.ok(lease);
  assert.equal(controller.shedTotal, 0);
  assert.equal(controller.queuedBytes, 0);
  lease.release();
  assert.equal(controller.activeHeavy, 0);
});
