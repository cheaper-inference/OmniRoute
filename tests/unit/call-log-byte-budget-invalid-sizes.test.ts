import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { ZodError } from "zod";
import type { RecordedSize } from "./helpers/callLogByteBudgetRows.ts";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const rows = await import("./helpers/callLogByteBudgetRows.ts");
const { cleanupCallLogArtifactsOverByteBudget, rotateCallLogs } =
  await import("../../src/lib/usage/callLogs.ts");
const { sumCallLogArtifactBytes } = await import("../../src/lib/usage/callLogByteBudgetQueries.ts");

const { callLogsDirectory, buildCallLogId } = fixture;
const INVALID_SIZE_TEXT = "bad";
const INT64_MAX = 9223372036854775807n;
const VALID_SIZE_BYTES = 200;
const NEGATIVE_SIZE_BYTES = -100;
const MASKED_TOTAL_BUDGET_BYTES = 100;
const INFINITE_SIZE_TEXT = "1e999";

function rotateAndExpectClearedSizes(sizes: RecordedSize[]): void {
  const artifactPaths = rows.seedArtifactsWithRecordedSizes(sizes);
  const orphanPath = rows.writeAgedOrphanFile();
  process.env.CALL_LOG_MAX_TOTAL_MB = "1";
  rotateCallLogs();
  for (const [index, artifactPath] of artifactPaths.entries()) {
    assert.equal(fixture.readCallLogRow(buildCallLogId(index)).sizeBytes, null);
    assert.equal(fs.existsSync(artifactPath), true);
  }
  assert.equal(fs.existsSync(orphanPath), false);
}

test.beforeEach(fixture.resetByteBudgetTestEnvironment);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("an invalid text size is cleared, its file kept, and the orphan sweep still runs", () => {
  rotateAndExpectClearedSizes([INVALID_SIZE_TEXT]);
});

test("an infinite size is cleared, its file kept, and the orphan sweep still runs", () => {
  rotateAndExpectClearedSizes([INFINITE_SIZE_TEXT]);
});

test("opposite infinite sizes are cleared instead of collapsing the total", () => {
  rotateAndExpectClearedSizes([Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]);
});

test("a negative size is cleared and cannot mask a valid row over the budget", () => {
  const [validArtifactPath, negativeArtifactPath] = rows.seedArtifactsWithRecordedSizes([
    VALID_SIZE_BYTES,
    NEGATIVE_SIZE_BYTES,
  ]);
  assert.equal(
    cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, MASKED_TOTAL_BUDGET_BYTES),
    1
  );
  assert.equal(fixture.readCallLogRow(buildCallLogId(0)).relativePath, null);
  assert.equal(fs.existsSync(validArtifactPath), false);
  const negativeRow = fixture.readCallLogRow(buildCallLogId(1));
  assert.equal(negativeRow.sizeBytes, null);
  assert.notEqual(negativeRow.relativePath, null);
  assert.equal(fs.existsSync(negativeArtifactPath), true);
});

test("sizes above the safe integer range fail the sum with ZodError, and rotation clears them", () => {
  rows.seedArtifactsWithRecordedSizes([INT64_MAX, INT64_MAX]);
  assert.throws(sumCallLogArtifactBytes, ZodError);
  const orphanPath = rows.writeAgedOrphanFile();
  process.env.CALL_LOG_MAX_TOTAL_MB = "1";
  rotateCallLogs();
  assert.equal(fixture.readCallLogRow(buildCallLogId(0)).sizeBytes, null);
  assert.equal(fixture.readCallLogRow(buildCallLogId(1)).sizeBytes, null);
  assert.equal(fixture.countReferencedCallLogs(), 2);
  assert.equal(fs.existsSync(orphanPath), false);
});
