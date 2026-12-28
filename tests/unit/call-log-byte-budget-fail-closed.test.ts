import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { ZodError } from "zod";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const rows = await import("./helpers/callLogByteBudgetRows.ts");
const { cleanupCallLogArtifactsOverByteBudget, rotateCallLogs } =
  await import("../../src/lib/usage/callLogs.ts");
const { sumCallLogArtifactBytes } = await import("../../src/lib/usage/callLogByteBudgetQueries.ts");

const { callLogsDirectory } = fixture;
const UNSAFE_HALF_TOTAL_BYTES = 5_000_000_000_000_000;
const BUDGET_BYTES = 1;
const SEEDED_ARTIFACT_COUNT = 2;
const ROWS_PAST_INT64_RANGE = 1025;

function seedRowsOverTheSafeTotal(): void {
  rows.seedArtifactsWithRecordedSizes([UNSAFE_HALF_TOTAL_BYTES, UNSAFE_HALF_TOTAL_BYTES]);
}

function pruneOverBudget(): number {
  return cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, BUDGET_BYTES);
}

test.beforeEach(fixture.resetByteBudgetTestEnvironment);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("valid sizes whose total exceeds the safe integer range fail closed with ZodError", () => {
  seedRowsOverTheSafeTotal();
  assert.throws(pruneOverBudget, ZodError);
  assert.equal(fixture.countReferencedCallLogs(), SEEDED_ARTIFACT_COUNT);
});

test("rotation stops before the orphan sweep when the recorded total is not a safe integer", () => {
  seedRowsOverTheSafeTotal();
  const orphanPath = rows.writeAgedOrphanFile();
  process.env.CALL_LOG_MAX_TOTAL_MB = "0";
  rotateCallLogs();
  assert.equal(fs.existsSync(orphanPath), false);
  const secondOrphanPath = rows.writeAgedOrphanFile();
  process.env.CALL_LOG_MAX_TOTAL_MB = "1";
  rotateCallLogs();
  assert.equal(fs.existsSync(secondOrphanPath), true);
  assert.equal(fixture.countReferencedCallLogs(), SEEDED_ARTIFACT_COUNT);
});

test("a total of valid sizes past the 64-bit range fails with ZodError, not integer overflow", () => {
  fixture.seedCallLogArtifacts({
    relativePaths: fixture.buildRelativePaths(ROWS_PAST_INT64_RANGE),
    sizeBytes: Number.MAX_SAFE_INTEGER,
    shouldWriteFiles: false,
  });
  assert.throws(sumCallLogArtifactBytes, ZodError);
});
