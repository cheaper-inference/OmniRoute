import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const { cleanupCallLogArtifactsOverByteBudget } = await import("../../src/lib/usage/callLogs.ts");

const { callLogsDirectory, buildCallLogId, buildRelativePaths } = fixture;
function seed(count: number, sizeBytes: number, shouldWriteFiles = true): string[] {
  const relativePaths = buildRelativePaths(count);
  fixture.seedCallLogArtifacts({ relativePaths, sizeBytes, shouldWriteFiles });
  return relativePaths;
}

test.beforeEach(fixture.resetByteBudgetTestEnvironment);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("removes the oldest artifacts until the budget fits and keeps the newest", () => {
  const relativePaths = seed(10, 100);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 450), 6);
  assert.equal(fixture.countReferencedCallLogs(), 4);
  for (const [index, relativePath] of relativePaths.entries()) {
    const isOldest = index < 6;
    assert.equal(fs.existsSync(path.join(callLogsDirectory, relativePath)), !isOldest);
  }
});

test("cleared rows become missing and drop every artifact column", () => {
  seed(5, 100);
  cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 200);
  const clearedRow = fixture.readCallLogRow(buildCallLogId(0));
  assert.deepEqual(clearedRow, {
    detailState: "missing",
    relativePath: null,
    sizeBytes: null,
    sha256: null,
  });
  assert.equal(fixture.readCallLogRow(buildCallLogId(4)).detailState, "ready");
});

test("clears at most the batch limit per pass and drains on later passes", () => {
  seed(250, 10, false);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 500, 100), 100);
  assert.equal(fixture.countReferencedCallLogs(), 150);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 500, 100), 100);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 500, 100), 0);
  assert.equal(fixture.countReferencedCallLogs(), 50);
});

test("removes nothing when the artifacts already fit the budget", () => {
  seed(3, 100);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 1000), 0);
  assert.equal(fixture.countReferencedCallLogs(), 3);
});

test("rejects a disabled, negative or non-finite budget without removing anything", () => {
  seed(3, 100);
  for (const rejectedBudget of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, rejectedBudget), 0);
  }
  assert.equal(fixture.countReferencedCallLogs(), 3);
});
