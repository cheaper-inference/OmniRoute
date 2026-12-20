import test from "node:test";
import assert from "node:assert/strict";

test("independently evaluated admission modules share capacity and monitoring state", async () => {
  const first = await import("../../src/shared/middleware/chatBodyAdmission.ts");
  // A distinct module URL models separate Next.js server bundle copies.
  const second = await import(
    new URL("../../src/shared/middleware/chatBodyAdmission.ts?duplicate=monitor", import.meta.url)
      .href
  ) as typeof first;
  const controller = first.perConnectionAdmissionController.getController("inference");
  assert.strictEqual(second.perConnectionAdmissionController, first.perConnectionAdmissionController);
  assert.strictEqual(second.perConnectionAdmissionController.getController("monitor"), controller);
  const before = second.perConnectionAdmissionController.snapshot();
  const lease = controller.tryAcquireBudget(1024);
  assert.ok(lease);
  try {
    assert.equal(second.perConnectionAdmissionController.snapshot().inflightBytes,
      before.inflightBytes + 1024);
  } finally {
    lease.release();
  }
  assert.equal(second.perConnectionAdmissionController.snapshot().inflightBytes, before.inflightBytes);
  controller.recordShed("queue_timeout", "synthetic-test-lane");
  const after = second.perConnectionAdmissionController.snapshot();
  assert.equal(after.shedTotal, before.shedTotal + 1);
  assert.equal(after.shedsByReason.queue_timeout, (before.shedsByReason.queue_timeout ?? 0) + 1);
});
