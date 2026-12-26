import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const rows = await import("./helpers/callLogByteBudgetRows.ts");
const { cleanupCallLogArtifactsOverByteBudget } = await import("../../src/lib/usage/callLogs.ts");

const { callLogsDirectory, buildCallLogId } = fixture;
const MEBIBYTE = 1024 * 1024;
const BUDGET_BYTES = MEBIBYTE;
const NEWEST_VALID_SIZE_BYTES = 2 * MEBIBYTE;
const SINGLE_ROW_LIMIT = 1;
const OLDER_UNSIZED_SIZES = [null, 0, -1, "bad"];
const NEWEST_INDEX = OLDER_UNSIZED_SIZES.length;

function seedUnsizedRowsBeforeAValidOne(): string[] {
  return rows.seedArtifactsWithRecordedSizes([...OLDER_UNSIZED_SIZES, NEWEST_VALID_SIZE_BYTES]);
}

function assertOnlyTheNewestValidRowWasPruned(artifactPaths: string[]): void {
  for (const [index, artifactPath] of artifactPaths.entries()) {
    const isNewest = index === NEWEST_INDEX;
    assert.equal(fs.existsSync(artifactPath), !isNewest, artifactPath);
    assert.equal(fixture.readCallLogRow(buildCallLogId(index)).relativePath === null, isNewest);
  }
}

test.beforeEach(fixture.resetByteBudgetTestEnvironment);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("older rows without a positive recorded size keep their files", () => {
  const artifactPaths = seedUnsizedRowsBeforeAValidOne();
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, BUDGET_BYTES), 1);
  assertOnlyTheNewestValidRowWasPruned(artifactPaths);
});

test("a one-row pass still skips older unsized rows and prunes the valid one", () => {
  const artifactPaths = seedUnsizedRowsBeforeAValidOne();
  assert.equal(
    cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, BUDGET_BYTES, SINGLE_ROW_LIMIT),
    1
  );
  assertOnlyTheNewestValidRowWasPruned(artifactPaths);
});
