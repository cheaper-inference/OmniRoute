import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const { cleanupCallLogArtifactsOverByteBudget } = await import("../../src/lib/usage/callLogs.ts");

const { callLogsDirectory, buildCallLogId, buildRelativePaths } = fixture;
const SHARED_PATH = "day/shared_200.json";
const OTHER_PATH = "day/other_200.json";

function absolutePathOf(relativePath: string): string {
  return path.join(callLogsDirectory, relativePath);
}

function pathAt(relativePaths: string[], index: number): string {
  const relativePath = relativePaths[index];
  if (relativePath === undefined) {
    throw new Error(`Seeded relative path ${index} is missing`);
  }
  return relativePath;
}

function seedDuplicates(): void {
  fixture.seedCallLogArtifacts({
    relativePaths: [SHARED_PATH, SHARED_PATH, OTHER_PATH],
    sizeBytes: 100,
    shouldWriteFiles: true,
  });
}

test.beforeEach(fixture.resetByteBudgetTestEnvironment);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("keeps a shared artifact file while another row still references it", () => {
  seedDuplicates();
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 100, 1), 1);
  assert.equal(fixture.countReferencedCallLogs(), 2);
  assert.equal(fs.existsSync(absolutePathOf(SHARED_PATH)), true);
});

test("removes a shared artifact file once its last row is cleared and spares the rest", () => {
  seedDuplicates();
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 100), 2);
  assert.equal(fixture.countReferencedCallLogs(), 1);
  assert.equal(fs.existsSync(absolutePathOf(SHARED_PATH)), false);
  assert.equal(fs.existsSync(absolutePathOf(OTHER_PATH)), true);
});

test("a file that cannot be removed does not stall the queue", () => {
  const relativePaths = buildRelativePaths(5);
  fixture.seedCallLogArtifacts({ relativePaths, sizeBytes: 100, shouldWriteFiles: true });
  const undeletablePath = absolutePathOf(pathAt(relativePaths, 0));
  fs.rmSync(undeletablePath);
  fs.mkdirSync(undeletablePath);
  fs.writeFileSync(path.join(undeletablePath, "keep.txt"), "kept");
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 200), 3);
  assert.equal(fixture.countReferencedCallLogs(), 2);
  assert.equal(fixture.readCallLogRow(buildCallLogId(0)).relativePath, null);
  assert.equal(fs.existsSync(absolutePathOf(pathAt(relativePaths, 1))), false);
  assert.equal(fs.existsSync(undeletablePath), true);
});

test("a database failure after a committed batch keeps the partial count", () => {
  const rowCount = 700;
  const committedBatchSize = 500;
  const maxClearedRows = 600;
  fixture.seedCallLogArtifacts({
    relativePaths: buildRelativePaths(rowCount),
    sizeBytes: 1,
    shouldWriteFiles: false,
  });
  const database = fixture.core.getDbInstance();
  database.exec(`CREATE TEMP TRIGGER fail_after_first_batch BEFORE UPDATE ON call_logs
    WHEN (SELECT COUNT(*) FROM call_logs WHERE artifact_relpath IS NULL) >= ${committedBatchSize}
    BEGIN SELECT RAISE(ABORT, 'simulated failure'); END`);
  const clearedRows = cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 100, maxClearedRows);
  database.exec("DROP TRIGGER fail_after_first_batch");
  assert.equal(clearedRows, committedBatchSize);
  assert.equal(fixture.countReferencedCallLogs(), rowCount - committedBatchSize);
});

test("a database failure inside the first batch rolls everything back", () => {
  fixture.seedCallLogArtifacts({
    relativePaths: buildRelativePaths(5),
    sizeBytes: 100,
    shouldWriteFiles: true,
  });
  const database = fixture.core.getDbInstance();
  database.exec(`CREATE TEMP TRIGGER fail_on_second_update BEFORE UPDATE ON call_logs
    WHEN (SELECT COUNT(*) FROM call_logs WHERE artifact_relpath IS NULL) >= 1
    BEGIN SELECT RAISE(ABORT, 'simulated failure'); END`);
  assert.equal(cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 100), 0);
  database.exec("DROP TRIGGER fail_on_second_update");
  assert.equal(fixture.countReferencedCallLogs(), 5);
});
