// Stored media expired after CALL_LOG_RETENTION_DAYS or 7 days and never read the call log age saved in
// Settings > Storage, so with 90 days saved a generated video was still deleted after 7.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-media-retention-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  CALL_LOG_RETENTION_DAYS: process.env.CALL_LOG_RETENTION_DAYS,
  MEDIA_STORE_MAX_MB: process.env.MEDIA_STORE_MAX_MB,
};
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { MEDIA_DIR, NO_OWNER_TAG, resolveMediaPath, writeMediaFile } =
  await import("../../src/lib/media/mediaStore.ts");

const DAY_MS = 24 * 60 * 60 * 1000;
const MIB = 1024 ** 2;

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(MEDIA_DIR as string, { recursive: true });
  delete process.env.CALL_LOG_RETENTION_DAYS;
  delete process.env.MEDIA_STORE_MAX_MB;
});

test.after(() => {
  core.resetDbInstance();
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Stores one new file, which sweeps the folder; returns the ages, in days, that are left. */
function agesLeftAfterWrite(ages: number[], sizeOfEach = 10): number[] {
  const planted = ages.map((age) => {
    const id = `${NO_OWNER_TAG}__${String(age).padStart(32, "0")}.mp4`;
    const file = path.join(MEDIA_DIR as string, id);
    fs.writeFileSync(file, "");
    fs.truncateSync(file, sizeOfEach);
    const when = new Date(Date.now() - age * DAY_MS);
    fs.utimesSync(file, when, when);
    return { age, id };
  });
  assert.ok(writeMediaFile(Buffer.from("fresh clip"), "mp4", NO_OWNER_TAG), "the new file is kept");
  return planted.filter(({ id }) => resolveMediaPath(id) !== null).map(({ age }) => age);
}

const saveDays = (callLogs: number) => updateDatabaseSettings({ retention: { callLogs } } as never);

test("media is kept for the age saved on the page", () => {
  saveDays(90);
  assert.deepEqual(agesLeftAfterWrite([3, 30, 120]), [3, 30]);
});

test("CALL_LOG_RETENTION_DAYS wins over the saved age", () => {
  saveDays(90);
  process.env.CALL_LOG_RETENTION_DAYS = "14";
  assert.deepEqual(agesLeftAfterWrite([3, 10, 30]), [3, 10]);
});

test("media expires after 7 days when nothing is set", () => {
  assert.deepEqual(agesLeftAfterWrite([3, 10, 30]), [3]);
});

test("the size cap still evicts the oldest file inside a longer saved age", () => {
  saveDays(90);
  process.env.MEDIA_STORE_MAX_MB = "1";
  assert.deepEqual(agesLeftAfterWrite([20, 30], Math.round(0.8 * MIB)), [20]);
});
