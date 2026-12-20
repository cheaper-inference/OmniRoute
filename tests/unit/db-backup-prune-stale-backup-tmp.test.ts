// A process that dies during a backup copy leaves `db_*.sqlite.tmp` in the backup folder (the copy
// is written to `<name>.tmp` and renamed when whole). Nothing removed it. The scheduled cleanup
// pass now removes such a file once nothing has written to it for an hour; a copy that is still
// running keeps touching its temp file, so a recent one stays.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-backup-stale-tmp-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const cleanup = await import("../../src/lib/db/cleanup.ts");

const HOUR_MS = 60 * 60 * 1000;

function backupDir() {
  return path.join(TEST_DATA_DIR, "db_backups");
}

function writeAged(name: string, ageMs: number) {
  const file = path.join(backupDir(), name);
  fs.writeFileSync(file, "partial copy");
  const time = new Date(Date.now() - ageMs);
  fs.utimesSync(file, time, time);
  return file;
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(backupDir(), { recursive: true });
  core.getDbInstance();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

test("a backup temp file idle for hours is removed by the scheduled cleanup pass", async () => {
  const stale = writeAged("db_2026-12-01T10-00-00-000Z_auto.sqlite.tmp", 5 * HOUR_MS);

  await cleanup.runScheduledCleanupPass("startup");

  assert.equal(fs.existsSync(stale), false, "the dead temp copy must go");
});

test("a backup temp file with a recent write is a live copy and stays", async () => {
  const live = writeAged("db_2026-12-01T10-00-00-000Z_auto.sqlite.tmp", 1000);

  await cleanup.runScheduledCleanupPass("startup");

  assert.equal(fs.existsSync(live), true, "a running copy must not be removed");
});

test("only backup temp copies go: finished backups and other temp files stay", async () => {
  const finished = writeAged("db_2026-12-01T10-00-00-000Z_manual.sqlite", 5 * HOUR_MS);
  const other = writeAged("notes.tmp", 5 * HOUR_MS);
  const lease = writeAged(".migration-lease-abc.tmp", 5 * HOUR_MS);
  const stale = writeAged("db_2026-12-01T09-00-00-000Z_auto.sqlite.tmp", 5 * HOUR_MS);

  await cleanup.runScheduledCleanupPass("startup");

  assert.equal(fs.existsSync(stale), false);
  assert.equal(fs.existsSync(finished), true, "a finished backup is not a temp copy");
  assert.equal(fs.existsSync(other), true, "an unrelated temp file stays");
  assert.equal(fs.existsSync(lease), true, "a lease temp file stays");
});
