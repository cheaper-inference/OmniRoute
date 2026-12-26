import assert from "node:assert/strict";
import test from "node:test";

import { batchStatusTone } from "../../src/app/(dashboard)/dashboard/batch/components/batchStatusTone.ts";

test("completed and cancelled batches surface partial failures as errors", () => {
  assert.equal(batchStatusTone("completed"), "success");
  assert.equal(batchStatusTone("cancelled"), "default");
  for (const status of ["completed_with_failures", "cancelled_with_failures", "failed"]) {
    assert.equal(batchStatusTone(status), "error", status);
  }
});

test("in-progress, finalizing and expired batches warn about partial failures", () => {
  assert.equal(batchStatusTone("in_progress"), "info");
  assert.equal(batchStatusTone("finalizing"), "primary");
  assert.equal(batchStatusTone("expired"), "default");
  for (const status of ["in_progress", "finalizing", "expired"]) {
    assert.equal(batchStatusTone(`${status}_with_failures`), "warning", status);
  }
});

test("transitional states warn while unrecognized statuses remain neutral", () => {
  assert.equal(batchStatusTone("validating"), "warning");
  assert.equal(batchStatusTone("cancelling"), "warning");
  assert.equal(batchStatusTone(""), "default");
  assert.equal(batchStatusTone("queued_with_failures"), "default");
});
