import test from "node:test";
import assert from "node:assert/strict";
import {
  ChatAdmissionController,
  type ChatAdmissionShedEvent,
} from "../../src/shared/middleware/chatBodyAdmission.ts";

test("shed metadata distinguishes an oversized queued reservation from occupied queue bytes", async () => {
  const events: ChatAdmissionShedEvent[] = [];
  const controller = new ChatAdmissionController(1, 1024, 0, (event) => events.push(event), {
    maxInflightBytes: 8192,
  });
  const held = controller.tryAcquireHeavy();
  assert.ok(held);
  assert.equal(await controller.acquireHeavyWithin(1000, undefined, 2048, "test-lane"), null);
  assert.equal(events.length, 1);
  assert.equal(events[0].reason, "queued_bytes_budget");
  assert.equal(events[0].queuedBytes, 0);
  assert.equal(events[0].requestedBytes, 2048);
  assert.equal(events[0].maxQueuedBytes, 1024);
  assert.equal(events[0].maxInflightBytes, 8192);
  assert.equal(events[0].activeHealthyHeadroom, 0);
  assert.equal(events[0].healthyHeadroom, 0);
  assert.ok((events[0].waitedMs ?? -1) >= 0);
  held.release();
});

test("byte-budget rejection records the requested charge and active bytes without payloads", async () => {
  const events: ChatAdmissionShedEvent[] = [];
  const controller = new ChatAdmissionController(1, 1024, 0, (event) => events.push(event), {
    maxInflightBytes: 4096,
  });
  const held = controller.tryAcquireBudget(4096);
  assert.ok(held);
  const result = await controller.acquireBudgetWithin(1024, 0, undefined, "test-lane");
  assert.equal(result.status, "unavailable");
  assert.equal(events[0].reason, "inflight_bytes_budget");
  assert.equal(events[0].requestedBytes, 1024);
  assert.equal(events[0].inflightBytes, 4096);
  assert.ok((events[0].waitedMs ?? -1) >= 0);
  held.release();
});
