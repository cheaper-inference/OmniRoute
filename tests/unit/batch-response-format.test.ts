import assert from "node:assert/strict";
import { test } from "node:test";
import { formatBatchResponse } from "../../src/app/api/v1/batches/formatBatchResponse";
import type { BatchRecord } from "../../src/lib/db/batches";

const batch: BatchRecord = {
  id: "batch-1",
  endpoint: "/v1/embeddings",
  completionWindow: "24h",
  status: "validating",
  inputFileId: "file-1",
  createdAt: 100,
  requestCountsTotal: 0,
  requestCountsCompleted: 0,
  requestCountsFailed: 0,
  apiKeyId: "owner",
  outputExpiresAfterSeconds: 3600,
  outputExpiresAfterAnchor: "created_at",
};

test("a new batch exposes only public fields and initializes optional results to null", () => {
  assert.deepEqual(formatBatchResponse(batch), {
    id: "batch-1",
    object: "batch",
    endpoint: "/v1/embeddings",
    errors: null,
    input_file_id: "file-1",
    completion_window: "24h",
    status: "validating",
    output_file_id: null,
    error_file_id: null,
    created_at: 100,
    in_progress_at: null,
    expires_at: null,
    finalizing_at: null,
    completed_at: null,
    failed_at: null,
    expired_at: null,
    cancelling_at: null,
    cancelled_at: null,
    request_counts: { total: 0, completed: 0, failed: 0 },
    metadata: null,
    model: null,
    usage: null,
  });
});
test("cancellation preserves partial results and distinct transition timestamps", () => {
  const response = formatBatchResponse({
    ...batch,
    status: "cancelled",
    cancellingAt: 190,
    cancelledAt: 200,
    requestCountsTotal: 10,
    requestCountsCompleted: 6,
    requestCountsFailed: 1,
    outputFileId: "results",
    errorFileId: "errors",
    usage: { total_tokens: 42 },
  });
  assert.equal(response.status, "cancelled");
  assert.equal(response.cancelling_at, 190);
  assert.equal(response.cancelled_at, 200);
  assert.deepEqual(response.request_counts, { total: 10, completed: 6, failed: 1 });
  assert.equal(response.output_file_id, "results");
  assert.equal(response.error_file_id, "errors");
  assert.deepEqual(response.usage, { total_tokens: 42 });
});
