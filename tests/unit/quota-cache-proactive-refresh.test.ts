/**
 * The background refresh must replace an active reading before it expires. Codex windows older than
 * ACTIVE_TTL_MS read as unknown, so a late refresh leaves the account without quota data.
 */
import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "quota-proactive-refresh-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_QUOTA_FETCH_MIN_INTERVAL_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const { getQuotaCacheState } = await import("../../src/domain/quotaCacheState.ts");
const { setCodexUsageFetchForTests } = await import("../../open-sse/services/usage/codex.ts");

test.afterEach(() => {
  setCodexUsageFetchForTests(null);
  quotaCache.stopBackgroundRefresh();
  quotaCache.__clearForTests();
  mock.timers.reset();
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

/** Wait (in real time) until the tick that just fired has finished its reads. */
async function tickSettled() {
  while (getQuotaCacheState().tickRunning) await new Promise((resolve) => setImmediate(resolve));
}

test("an active Codex window stays known while the background refresh runs", async () => {
  const start = Date.now();
  mock.timers.enable({ apis: ["setInterval", "Date"], now: start });
  const conn = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-active",
    accessToken: "test-token-0000",
    isActive: true,
  });
  const id = String(conn.id);
  const resetAt = Math.floor(start / 1000) + 86_400;
  const unknownAt: number[] = [];
  const check = () => {
    if (!quotaCache.getQuotaWindowStatus(id, "session"))
      unknownAt.push((Date.now() - start) / 1000);
  };

  // Each read takes longer than the one before, so the old reading must outlive the request.
  let reads = 0;
  setCodexUsageFetchForTests(async () => {
    reads += 1;
    mock.timers.tick(reads * 1000);
    check();
    return Response.json({
      rate_limit: {
        primary_window: { used_percent: 40, limit_window_seconds: 18_000, reset_at: resetAt },
      },
    });
  });

  quotaCache.startBackgroundRefresh();
  // The first reading lands just after a tick, as a completed refresh does.
  mock.timers.tick(500);
  quotaCache.setQuotaCache(id, "codex", {
    session: { remainingPercentage: 60, resetAt: new Date(resetAt * 1000).toISOString() },
  });

  // Look just before each tick, during each read and right after it, for fifteen minutes.
  for (let minute = 1; minute <= 15; minute++) {
    mock.timers.tick(start + minute * 60_000 - 1 - Date.now());
    check();
    mock.timers.tick(1);
    await tickSettled();
    check();
  }

  assert.ok(reads > 0, "the background refresh read the quota");
  assert.deepEqual(unknownAt, [], "seconds at which the window was unknown");
});
