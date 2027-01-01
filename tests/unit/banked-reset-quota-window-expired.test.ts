/**
 * #22706 / #22772: auto-apply reads the real quota cache. A window whose reset time has
 * passed still carries its last usage there; getQuotaWindowStatus() flags it, and
 * readBankedResetWindows() must read it as unknown instead of as stale usage.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "banked-reset-window-expired-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";

const core = await import("../../src/lib/db/core.ts");
const cache = await import("../../src/domain/quotaCache.ts");
const { readBankedResetWindows } = await import("../../src/lib/usage/bankedResetQuota.ts");

const NOW = Date.parse("2026-12-12T12:00:00.000Z");
const HOUR = 3_600_000;
const iso = (offset: number) => new Date(NOW + offset).toISOString();

test.beforeEach((t) => {
  t.mock.timers.enable({ apis: ["Date"], now: NOW });
  cache.__clearForTests();
});

test.after(() => {
  cache.__clearForTests();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("a window past its reset reads as unknown, not as stale usage (#22706)", () => {
  cache.setQuotaCache("conn-expired-weekly", "cursor", {
    session: { remainingPercentage: 90, resetAt: iso(3 * HOUR) },
    weekly: { remainingPercentage: 0, resetAt: iso(-60_000) },
  });

  const windows = readBankedResetWindows(
    (id, window) => cache.getQuotaWindowStatus(id, window),
    "conn-expired-weekly"
  );

  assert.equal(windows.weekly, null);
  assert.deepEqual(windows.session, { usedPercentage: 10, resetAt: iso(3 * HOUR) });
  assert.equal(windows.walled, null);
});
