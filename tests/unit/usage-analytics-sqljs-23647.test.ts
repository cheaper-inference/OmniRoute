/**
 * #23647: on the sql.js fallback driver, `Database.export()` closes and reopens the
 * database, so every save drops temp tables. The analytics and history rollups from
 * #22825 were temp tables, built by writes that schedule exactly such a save.
 *
 * On sql.js the rollups now read their sources directly: no temp table, nothing for a
 * save to drop, and no write (so no save) from a read-only compute.
 *
 * sql.js is forced in a child process, the way the driver tests do it, because the
 * driver is chosen once per process.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const CHILD = `
  const core = await import("./src/lib/db/core.ts");
  await core.ensureDbInitialized();
  const db = core.getDbInstance();
  const out = { driver: db.driver };
  try {
    const insert = db.prepare(
      "INSERT INTO usage_history (provider, model, tokens_input, tokens_output, success, timestamp) VALUES (?, ?, ?, ?, ?, ?)"
    );
    for (let i = 0; i < 12; i++) {
      insert.run(i % 2 ? "openai" : "claude", "m" + (i % 3), 100, 10, 1, new Date(Date.now() - i * 3_600_000).toISOString());
    }
    db.flush?.();

    const usageAnalytics = await import("./src/lib/db/usageAnalytics.ts");
    const options = { sinceIso: null, untilIso: null, apiKeyWhere: "", apiKeyParams: {}, rawCutoffDate: new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10) };

    // 1. The rollup is still readable after a save.
    const rollup = usageAnalytics.materializeAnalyticsRollup(options, "UTC");
    try {
      db.flush?.();
      try {
        out.summaryAfterSave = usageAnalytics.getUsageSummary(rollup.unifiedSource, rollup.unifiedParams);
      } catch (error) {
        out.summaryAfterSaveError = String(error && error.message);
      }
    } finally {
      rollup.dispose();
    }

    // 2. The routes create no temp table on sql.js.
    const ddl = [];
    const spy = (name) => {
      const original = db[name];
      db[name] = function (sql, ...rest) {
        if (/\\b(TEMP\\s+TABLE|TABLE\\s+temp\\.)/i.test(String(sql))) ddl.push(String(sql).trim().slice(0, 80));
        return original.call(this, sql, ...rest);
      };
    };
    spy("prepare");
    spy("exec");
    const analytics = await import("./src/app/api/usage/analytics/route.ts");
    const history = await import("./src/app/api/usage/history/route.ts");
    const a = await analytics.GET(new Request("http://localhost/api/usage/analytics?range=all"));
    out.analyticsStatus = a.status;
    out.analyticsRequests = (await a.json())?.summary?.totalRequests;
    const h = await history.GET(new Request("http://localhost/api/usage/history"));
    out.historyStatus = h.status;
    out.historyRequests = (await h.json())?.totalRequests;
    out.tempTableDdl = ddl;
  } finally {
    await core.shutdownDbInstance();
  }
  console.log("RESULT " + JSON.stringify(out));
`;

test("on sql.js, analytics and history rollups survive a save and create no temp table", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-sqljs-rollup-23647-"));
  try {
    const child = spawnSync(
      process.execPath,
      ["--import", "tsx/esm", "--input-type=module", "-e", CHILD],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          DATA_DIR: dir,
          NODE_ENV: "test",
          APP_LOG_TO_FILE: "false",
          DISABLE_SQLITE_AUTO_BACKUP: "true",
          API_KEY_SECRET: "test-sqljs-rollup-secret",
          OMNIROUTE_PACK_BOOT_SMOKE: "1",
          OMNIROUTE_PACK_BOOT_FORCE_SQLJS: "1",
        },
        encoding: "utf8",
        timeout: 180_000,
      }
    );
    const line = child.stdout.split("\n").find((l) => l.startsWith("RESULT "));
    assert.ok(line, `no result (status ${child.status})\n${child.stdout}\n${child.stderr}`);
    const out = JSON.parse(line.slice("RESULT ".length));

    assert.equal(out.driver, "sql.js");
    assert.equal(out.summaryAfterSaveError, undefined, "rollup unreadable after a save");
    assert.equal(out.summaryAfterSave?.totalRequests, 12);
    assert.equal(out.analyticsStatus, 200);
    assert.equal(out.analyticsRequests, 12);
    assert.equal(out.historyStatus, 200);
    assert.equal(out.historyRequests, 12);
    assert.deepEqual(out.tempTableDdl, []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
