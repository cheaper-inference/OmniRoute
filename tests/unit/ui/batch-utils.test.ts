import assert from "node:assert/strict";
import { test } from "node:test";
import {
  mapBatchApiToRecord,
  mapFileApiToRecord,
} from "../../../src/app/(dashboard)/dashboard/batch/batch-utils";
import { formatBatchResponse } from "../../../src/app/api/v1/batches/formatBatchResponse";
import type { BatchRecord } from "../../../src/lib/db/batches";

const batch: BatchRecord = {
  id: "batch-1",
  endpoint: "/v1/chat/completions",
  completionWindow: "24h",
  status: "completed",
  inputFileId: "input",
  outputFileId: "output",
  errorFileId: null,
  createdAt: 10,
  inProgressAt: 11,
  expiresAt: 80,
  finalizingAt: 12,
  completedAt: 13,
  failedAt: null,
  expiredAt: null,
  cancellingAt: null,
  cancelledAt: null,
  requestCountsTotal: 5,
  requestCountsCompleted: 4,
  requestCountsFailed: 1,
  metadata: { tag: "demo" },
  errors: null,
  model: "example",
  usage: { total_tokens: 12 },
};

test("the dashboard restores lifecycle fields and counts from a formatted batch", () => {
  assert.deepEqual(mapBatchApiToRecord(formatBatchResponse(batch)), batch);
});

test("missing counters default independently without discarding reported failures", () => {
  const input = {
    id: "batch-2",
    endpoint: "/v1/embeddings",
    completion_window: "24h",
    status: "failed",
    input_file_id: "in",
    created_at: 0,
  } as const;
  for (const request_counts of [undefined, null, { failed: 3, total: null }]) {
    const result = mapBatchApiToRecord({ ...input, request_counts });
    assert.deepEqual(
      [result.requestCountsTotal, result.requestCountsCompleted, result.requestCountsFailed],
      [0, 0, request_counts?.failed ?? 0]
    );
    assert.equal(result.createdAt, 0);
  }
});

test("file mapping preserves a zero size and null expiry and drops API-only fields", () => {
  const file = {
    id: "f",
    filename: "empty.jsonl",
    bytes: 0,
    purpose: "batch",
    created_at: 12,
    expires_at: null,
    object: "file",
  };
  assert.deepEqual(mapFileApiToRecord(file), {
    id: "f",
    filename: "empty.jsonl",
    bytes: 0,
    purpose: "batch",
    createdAt: 12,
    expiresAt: null,
  });
});
