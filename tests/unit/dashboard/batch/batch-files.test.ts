import assert from "node:assert/strict";
import test from "node:test";

import {
  batchesForFile,
  formatBytes,
} from "../../../../src/app/(dashboard)/dashboard/batch/batchFiles";

test("file sizes keep the same units and precision at both thresholds", () => {
  assert.equal(formatBytes(1023), "1023 B");
  assert.equal(formatBytes(1024), "1.0 KB");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(1024 * 1024), "1.00 MB");
});

test("file associations include all three roles once per batch in input order", () => {
  const base = { endpoint: "/v1/chat/completions", status: "completed", inputFileId: "other" };
  const batches = [
    { ...base, id: "output", outputFileId: "file" },
    { ...base, id: "unrelated" },
    { ...base, id: "error", errorFileId: "file" },
    { ...base, id: "both", inputFileId: "file", outputFileId: "file" },
    { ...base, id: "input", inputFileId: "file" },
  ];
  assert.deepEqual(
    batchesForFile("file", batches).map((b) => b.id),
    ["output", "error", "both", "input"]
  );
  assert.deepEqual(batchesForFile("file"), []);
});
