// "Purge Expired Logs" and the retention badge of Settings > Storage used CALL_LOG_RETENTION_DAYS or
// 7 days and never read the age saved on that page. With 90 days saved, the button deleted every
// request log older than 7 days.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-purge-logs-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const SAVED_ENV = process.env.CALL_LOG_RETENTION_DAYS;

const core = await import("../../src/lib/db/core.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const purgeLogs = await import("../../src/app/api/settings/purge-logs/route.ts");
const storageHealth = await import("../../src/app/api/storage/health/route.ts");

const DAY_MS = 24 * 60 * 60 * 1000;

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  delete process.env.CALL_LOG_RETENTION_DAYS;
  await updateSettings({ requireLogin: false });
});

test.after(() => {
  if (SAVED_ENV === undefined) delete process.env.CALL_LOG_RETENTION_DAYS;
  else process.env.CALL_LOG_RETENTION_DAYS = SAVED_ENV;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Presses the button with logs of 3, 10, 30 and 120 days; returns the ages that are left. */
async function agesLeftAfterPurge(): Promise<number[]> {
  const db = core.getDbInstance();
  const insert = db.prepare("INSERT INTO call_logs (id, timestamp) VALUES (?, ?)");
  for (const age of [3, 10, 30, 120]) {
    insert.run(String(age), new Date(Date.now() - age * DAY_MS).toISOString());
  }
  const response = await purgeLogs.POST(
    new Request("http://localhost/api/settings/purge-logs", { method: "POST" })
  );
  assert.equal(response.status, 200);
  const { deleted } = (await response.json()) as { deleted: number };
  const rows = db.prepare("SELECT id FROM call_logs").all() as Array<{ id: string }>;
  assert.equal(deleted, 4 - rows.length, "the answer counts what was deleted");
  return rows.map((row) => Number(row.id)).sort((a, b) => a - b);
}

async function daysOnTheBadge(): Promise<number> {
  const response = await storageHealth.GET();
  assert.equal(response.status, 200);
  const body = (await response.json()) as { retentionDays: { call: number } };
  return body.retentionDays.call;
}

const CASES: Array<{ name: string; saved?: number; env?: string; days: number; left: number[] }> = [
  { name: "the age saved on the page", saved: 90, days: 90, left: [3, 10, 30] },
  {
    name: "CALL_LOG_RETENTION_DAYS over the saved age",
    saved: 90,
    env: "14",
    days: 14,
    left: [3, 10],
  },
  { name: "7 days when nothing is set", days: 7, left: [3] },
];

for (const { name, saved, env, days, left } of CASES) {
  const arrange = () => {
    if (saved !== undefined) updateDatabaseSettings({ retention: { callLogs: saved } } as never);
    if (env !== undefined) process.env.CALL_LOG_RETENTION_DAYS = env;
  };

  test(`Purge Expired Logs follows ${name}`, async () => {
    arrange();
    assert.deepEqual(await agesLeftAfterPurge(), left);
  });

  test(`the retention badge follows ${name}`, async () => {
    arrange();
    assert.equal(await daysOnTheBadge(), days);
  });
}
