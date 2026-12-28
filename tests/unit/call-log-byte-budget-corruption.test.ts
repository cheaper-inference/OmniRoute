import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const { cleanupCallLogArtifactsOverByteBudget, rotateCallLogs } =
  await import("../../src/lib/usage/callLogs.ts");
const { isCallLogRotatePaused } = await import("../../src/lib/usage/callLogRotation.ts");

const { callLogsDirectory, buildRelativePaths } = fixture;
const PAGE_SIZE_HEADER_OFFSET = 16;
const MAX_PAGE_SIZE_ENCODING = 1;
const MAX_PAGE_SIZE_BYTES = 65536;
const INVALID_PAGE_TYPE = 0xff;
const MILLISECONDS_PER_HOUR = 3_600_000;

function corruptPagesContaining(databasePath: string, marker: string): number {
  const content = fs.readFileSync(databasePath);
  const encodedPageSize = content.readUInt16BE(PAGE_SIZE_HEADER_OFFSET);
  const pageBytes =
    encodedPageSize === MAX_PAGE_SIZE_ENCODING ? MAX_PAGE_SIZE_BYTES : encodedPageSize;
  const corruptedPages = new Set<number>();
  let offset = content.indexOf(marker);
  while (offset !== -1) {
    corruptedPages.add(Math.floor(offset / pageBytes));
    offset = content.indexOf(marker, offset + 1);
  }
  for (const pageIndex of corruptedPages) {
    content[pageIndex * pageBytes] = INVALID_PAGE_TYPE;
  }
  fs.writeFileSync(databasePath, content);
  return corruptedPages.size;
}

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("real page corruption propagates, pauses rotation and skips the orphan sweep", () => {
  fixture.resetByteBudgetTestEnvironment();
  fixture.seedCallLogArtifacts({
    relativePaths: buildRelativePaths(5),
    sizeBytes: 100,
    shouldWriteFiles: true,
  });
  const orphanPath = path.join(callLogsDirectory, "day", "orphan_200.json");
  fs.writeFileSync(orphanPath, "orphan");
  const oldDate = new Date(Date.now() - MILLISECONDS_PER_HOUR);
  fs.utimesSync(orphanPath, oldDate, oldDate);
  fixture.core.resetDbInstance();
  const databasePath = path.join(fixture.testDataDirectory, "storage.sqlite");
  assert.ok(corruptPagesContaining(databasePath, "day/call-log-0000") > 0);
  process.env.CALL_LOG_MAX_TOTAL_MB = "1";
  assert.throws(
    () => cleanupCallLogArtifactsOverByteBudget(callLogsDirectory, 100),
    /malformed|CORRUPT/i
  );
  rotateCallLogs();
  assert.equal(isCallLogRotatePaused(), true);
  assert.equal(fs.existsSync(orphanPath), true);
});
