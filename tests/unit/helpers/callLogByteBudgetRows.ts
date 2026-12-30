import fs from "node:fs";
import path from "node:path";

const fixture = await import("./callLogByteBudgetFixture.ts");

export type RecordedSize = number | bigint | string | null;

const MILLISECONDS_PER_HOUR = 3_600_000;
const ORPHAN_RELATIVE_PATH = path.join("day", "orphan_200.json");

export function overwriteRecordedSize(callLogId: string, sizeBytes: RecordedSize): void {
  fixture.core
    .getDbInstance()
    .prepare("UPDATE call_logs SET artifact_size_bytes = ? WHERE id = ?")
    .run(sizeBytes, callLogId);
}

export function writeAgedOrphanFile(): string {
  const orphanPath = path.join(fixture.callLogsDirectory, ORPHAN_RELATIVE_PATH);
  fs.mkdirSync(path.dirname(orphanPath), { recursive: true });
  fs.writeFileSync(orphanPath, "orphan");
  const agedDate = new Date(Date.now() - MILLISECONDS_PER_HOUR);
  fs.utimesSync(orphanPath, agedDate, agedDate);
  return orphanPath;
}

export function seedArtifactsWithRecordedSizes(sizes: RecordedSize[]): string[] {
  const relativePaths = fixture.buildRelativePaths(sizes.length);
  fixture.seedCallLogArtifacts({ relativePaths, sizeBytes: 0, shouldWriteFiles: true });
  for (const [index, sizeBytes] of sizes.entries()) {
    overwriteRecordedSize(fixture.buildCallLogId(index), sizeBytes);
  }
  return relativePaths.map((relativePath) => path.join(fixture.callLogsDirectory, relativePath));
}
