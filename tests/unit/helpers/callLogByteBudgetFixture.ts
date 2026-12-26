import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { number, object, string } from "zod";
import { useDecollidedMigrationsDir } from "./decollidedMigrationsDir.ts";

useDecollidedMigrationsDir();
export const testDataDirectory = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-call-log-budget-")
);
const originalDataDirectory = process.env.DATA_DIR;
process.env.DATA_DIR = testDataDirectory;

export const core = await import("../../../src/lib/db/core.ts");
const { getCallLogsDir } = await import("../../../src/lib/usage/callLogArtifacts.ts");
const { resetCallLogRotateFence } = await import("../../../src/lib/usage/callLogRotation.ts");
const { resetPagerCorruption } = await import("../../../src/lib/db/healthCheck.ts");

const resolvedLogsDirectory = getCallLogsDir();
if (resolvedLogsDirectory === null) {
  throw new Error("The call logs directory must resolve inside the test data directory");
}
export const callLogsDirectory: string = resolvedLogsDirectory;

const callLogRowSchema = object({
  detailState: string(),
  relativePath: string().nullable(),
  sizeBytes: number().nullable(),
  sha256: string().nullable(),
});
const countRowSchema = object({ total: number() });
const SEED_INTERVAL_MILLISECONDS = 1000;
const ARTIFACT_SEQUENCE_WIDTH = 4;

export interface SeedOptions {
  relativePaths: string[];
  sizeBytes: number;
  shouldWriteFiles: boolean;
}

export function buildCallLogId(index: number): string {
  return `call-log-${String(index).padStart(ARTIFACT_SEQUENCE_WIDTH, "0")}`;
}

export function buildRelativePaths(count: number): string[] {
  return Array.from({ length: count }, (_, index) => `day/${buildCallLogId(index)}_200.json`);
}

function insertSeedRows(options: SeedOptions): void {
  const insertStatement = core.getDbInstance().prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, account,
       detail_state, artifact_relpath, artifact_size_bytes, artifact_sha256, has_request_body)
     VALUES (?, ?, 'POST', '/v1/chat/completions', 200, 'model', 'provider', 'account',
       'ready', ?, ?, 'checksum', 1)`
  );
  const baseTimestamp = Date.now() - options.relativePaths.length * SEED_INTERVAL_MILLISECONDS;
  for (const [index, relativePath] of options.relativePaths.entries()) {
    const timestamp = new Date(baseTimestamp + index * SEED_INTERVAL_MILLISECONDS);
    insertStatement.run(
      buildCallLogId(index),
      timestamp.toISOString(),
      relativePath,
      options.sizeBytes
    );
  }
}

export function seedCallLogArtifacts(options: SeedOptions): void {
  fs.mkdirSync(path.join(callLogsDirectory, "day"), { recursive: true });
  core.getDbInstance().immediate(() => {
    insertSeedRows(options);
  });
  if (options.shouldWriteFiles) {
    for (const relativePath of options.relativePaths) {
      fs.writeFileSync(path.join(callLogsDirectory, relativePath), "x".repeat(options.sizeBytes));
    }
  }
}

export function readCallLogRow(callLogId: string) {
  const row = core
    .getDbInstance()
    .prepare(
      `SELECT detail_state AS detailState, artifact_relpath AS relativePath,
         artifact_size_bytes AS sizeBytes, artifact_sha256 AS sha256
       FROM call_logs WHERE id = ?`
    )
    .get(callLogId);
  return callLogRowSchema.parse(row);
}

export function countReferencedCallLogs(): number {
  const row = core
    .getDbInstance()
    .prepare("SELECT COUNT(*) AS total FROM call_logs WHERE artifact_relpath IS NOT NULL")
    .get();
  return countRowSchema.parse(row).total;
}

export function resetByteBudgetTestEnvironment(): void {
  resetCallLogRotateFence();
  resetPagerCorruption();
  core.resetDbInstance();
  fs.rmSync(callLogsDirectory, { recursive: true, force: true });
  core.getDbInstance().prepare("DELETE FROM call_logs").run();
  delete process.env.CALL_LOG_MAX_TOTAL_MB;
}

export function cleanupByteBudgetTestEnvironment(): void {
  core.resetDbInstance();
  if (originalDataDirectory === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = originalDataDirectory;
  }
  fs.rmSync(testDataDirectory, { recursive: true, force: true });
}
