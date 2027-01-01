import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-compliance-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.APP_LOG_RETENTION_DAYS = "10";
process.env.CALL_LOG_RETENTION_DAYS = "5";

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");

function resetDb() {
  core.resetDbInstance();
  if (fs.existsSync(TEST_DATA_DIR)) {
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(() => {
  resetDb();
  updateDatabaseSettings({ retention: { usageHistory: 5 } });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("compliance audit log initialization, writes and filtered reads work end to end", () => {
  compliance.initAuditLog();
  compliance.logAuditEvent({
    action: "settings.update",
    actor: "admin",
    target: "system-settings",
    details: { changed: ["theme"] },
    resourceType: "settings",
    status: "success",
    requestId: "req-123",
    ipAddress: "127.0.0.1",
  });
  compliance.logAuditEvent({
    action: "apiKey.create",
    details: '"manual note"',
  });

  const all = compliance.getAuditLog();
  const filtered = compliance.getAuditLog({
    action: "settings.update",
    actor: "admin",
    limit: 1,
    offset: 0,
  });

  assert.equal(all.length, 2);
  assert.equal(all[0].action, "apiKey.create");
  assert.equal(all[0].actor, "system");
  assert.equal(all[0].details, "manual note");
  assert.equal(filtered[0].resourceType, "settings");
  assert.equal(filtered[0].resource_type, "settings");
  assert.equal(filtered[0].status, "success");
  assert.equal(filtered[0].requestId, "req-123");
  assert.equal(filtered[0].request_id, "req-123");
  assert.equal(filtered[0].ip, "127.0.0.1");
  assert.deepEqual(filtered[0].metadata, { changed: ["theme"] });
  assert.deepEqual(filtered, [
    {
      ...filtered[0],
      action: "settings.update",
      actor: "admin",
      target: "system-settings",
      details: { changed: ["theme"] },
      ip_address: "127.0.0.1",
    },
  ]);
});

test("compliance audit log supports structured filters, totals and secret redaction", () => {
  compliance.initAuditLog();

  compliance.logAuditEvent({
    action: "provider.credentials.updated",
    actor: "admin",
    target: "openai:primary",
    resourceType: "provider_credentials",
    status: "success",
    requestId: "req-provider-1",
    details: {
      apiKey: "sk-secret",
      nested: {
        refreshToken: "refresh-secret",
      },
      providerSpecificData: {
        extraApiKeys: ["sk-extra-1", "sk-extra-2"],
        token: "token-secret",
        userToken: "user-token-secret",
        cookie: "cookie-secret",
      },
      changedFields: ["defaultModel"],
    },
    ipAddress: "10.0.0.4",
    createdAt: "2026-04-14T10:00:00.000Z",
  });
  compliance.logAuditEvent({
    action: "provider.validation.ssrf_blocked",
    actor: "admin",
    target: "provider-node",
    resourceType: "provider_validation",
    status: "blocked",
    requestId: "req-provider-2",
    metadata: {
      reason: "Blocked private or local provider URL",
      baseUrl: "http://127.0.0.1:11434/v1",
    },
    createdAt: "2026-04-14T11:00:00.000Z",
  });

  const filtered = compliance.getAuditLog({
    resourceType: "provider_validation",
    status: "blocked",
    requestId: "req-provider-2",
    from: "2026-04-14T10:30:00.000Z",
    to: "2026-04-14T12:00:00.000Z",
  });

  assert.equal(compliance.countAuditLog({ actor: "admin" }), 2);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].action, "provider.validation.ssrf_blocked");
  assert.deepEqual(filtered[0].metadata, {
    reason: "Blocked private or local provider URL",
    baseUrl: "http://127.0.0.1:11434/v1",
  });

  const updatedEntry = compliance.getAuditLog({ action: "provider.credentials.updated" })[0];
  assert.deepEqual(updatedEntry.details, {
    apiKey: "[redacted]",
    nested: {
      refreshToken: "[redacted]",
    },
    providerSpecificData: {
      extraApiKeys: "[redacted]",
      token: "[redacted]",
      userToken: "[redacted]",
      cookie: "[redacted]",
    },
    changedFields: ["defaultModel"],
  });
  assert.deepEqual(updatedEntry.metadata, updatedEntry.details);
});

test("compliance noLog helpers cover missing ids, in-memory overrides and persisted DB values", () => {
  const db = core.getDbInstance();
  const now = new Date().toISOString();

  db.prepare(
    "INSERT INTO api_keys (id, name, key, machine_id, allowed_models, no_log, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).run("persisted-no-log", "Persisted", "sk-persisted", null, "[]", 1, now);

  assert.equal(compliance.isNoLog(""), false);
  assert.equal(compliance.isNoLog("persisted-no-log"), true);

  compliance.setNoLog("manual-no-log", true);
  assert.equal(compliance.isNoLog("manual-no-log"), true);

  compliance.setNoLog("manual-no-log", false);
  assert.equal(compliance.isNoLog("manual-no-log"), false);
  assert.deepEqual(compliance.getRetentionDays(), { app: 10, call: 5 });
});

test("cleanupExpiredLogs removes stale rows across all log tables and records an audit entry", async () => {
  compliance.initAuditLog();
  const db = core.getDbInstance();

  const oldCallTs = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString();
  const oldAppTs = new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString();
  const freshTs = new Date().toISOString();

  db.prepare("INSERT INTO usage_history (provider, model, timestamp) VALUES (?, ?, ?)").run(
    "openai",
    "gpt-4o",
    oldCallTs
  );
  db.prepare("INSERT INTO usage_history (provider, model, timestamp) VALUES (?, ?, ?)").run(
    "openai",
    "gpt-4o",
    freshTs
  );

  db.prepare("INSERT INTO call_logs (id, timestamp, method, path) VALUES (?, ?, ?, ?)").run(
    "call-old",
    oldCallTs,
    "POST",
    "/v1/chat/completions"
  );
  db.prepare("INSERT INTO call_logs (id, timestamp, method, path) VALUES (?, ?, ?, ?)").run(
    "call-new",
    freshTs,
    "POST",
    "/v1/chat/completions"
  );

  db.prepare("INSERT INTO proxy_logs (id, timestamp, status, proxy_type) VALUES (?, ?, ?, ?)").run(
    "proxy-old",
    oldCallTs,
    "ok",
    "http"
  );
  db.prepare("INSERT INTO proxy_logs (id, timestamp, status, proxy_type) VALUES (?, ?, ?, ?)").run(
    "proxy-new",
    freshTs,
    "ok",
    "http"
  );

  db.prepare("INSERT INTO request_detail_logs (id, call_log_id, timestamp) VALUES (?, ?, ?)").run(
    "rdl-old",
    "call-old",
    oldCallTs
  );
  db.prepare("INSERT INTO request_detail_logs (id, call_log_id, timestamp) VALUES (?, ?, ?)").run(
    "rdl-new",
    "call-new",
    freshTs
  );

  db.prepare("INSERT INTO mcp_tool_audit (tool_name, created_at) VALUES (?, ?)").run(
    "memory_search",
    oldAppTs
  );
  db.prepare("INSERT INTO mcp_tool_audit (tool_name, created_at) VALUES (?, ?)").run(
    "memory_add",
    freshTs
  );

  compliance.logAuditEvent({
    action: "admin.cleanup.seed",
    actor: "admin",
    details: { seeded: true },
  });
  db.prepare("UPDATE audit_log SET timestamp = ? WHERE action = ?").run(
    oldAppTs,
    "admin.cleanup.seed"
  );

  const result = await compliance.cleanupExpiredLogs();
  const usageCount = (db.prepare("SELECT COUNT(*) as count FROM usage_history").get() as any).count;
  const callCount = (db.prepare("SELECT COUNT(*) as count FROM call_logs").get() as any).count;
  const proxyCount = (db.prepare("SELECT COUNT(*) as count FROM proxy_logs").get() as any).count;
  const requestDetailCount = (
    db.prepare("SELECT COUNT(*) as count FROM request_detail_logs") as any
  ).get().count;
  const mcpAuditCount = (db.prepare("SELECT COUNT(*) as count FROM mcp_tool_audit").get() as any)
    .count;
  const auditEntries = compliance.getAuditLog();
  const auditActions = auditEntries.map((entry) => entry.action);

  assert.deepEqual(result, {
    deletedUsage: 1,
    deletedCallLogs: 1,
    deletedProxyLogs: 1,
    deletedRequestDetailLogs: 1,
    deletedAuditLogs: 1,
    deletedMcpAuditLogs: 1,
    trimmedCallLogs: 0,
    trimmedProxyLogs: 0,
    appRetentionDays: 10,
    callRetentionDays: 5,
    callLogsMaxRows: result.callLogsMaxRows,
    proxyLogsMaxRows: result.proxyLogsMaxRows,
  });
  assert.equal(usageCount, 1);
  assert.equal(callCount, 1);
  assert.equal(proxyCount, 1);
  assert.equal(requestDetailCount, 1);
  assert.equal(mcpAuditCount, 1);
  assert.ok(auditActions.includes("compliance.cleanup"));
  const cleanupEntry = auditEntries.find((entry) => entry.action === "compliance.cleanup");
  assert.equal(cleanupEntry.resourceType, "maintenance");
  assert.equal(cleanupEntry.status, "success");
  assert.equal(cleanupEntry.target, "log-retention");
});

test("cleanupExpiredLogs tolerates missing tables and logAuditEvent failures without breaking", async () => {
  compliance.initAuditLog();
  const db = core.getDbInstance();

  db.exec(`
    DROP TABLE usage_history;
    DROP TABLE call_logs;
    DROP TABLE proxy_logs;
    DROP TABLE request_detail_logs;
    DROP TABLE audit_log;
    DROP TABLE mcp_tool_audit;
  `);

  compliance.logAuditEvent({
    action: "will.fail.silently",
    details: { reason: "table dropped" },
  });

  const result = await compliance.cleanupExpiredLogs();

  assert.deepEqual(result, {
    deletedUsage: 0,
    deletedCallLogs: 0,
    deletedProxyLogs: 0,
    deletedRequestDetailLogs: 0,
    deletedAuditLogs: 0,
    deletedMcpAuditLogs: 0,
    trimmedCallLogs: 0,
    trimmedProxyLogs: 0,
    appRetentionDays: 10,
    callRetentionDays: 5,
    callLogsMaxRows: result.callLogsMaxRows,
    proxyLogsMaxRows: result.proxyLogsMaxRows,
  });
});

// This pass runs at boot and removes usage rows that the daily summaries are built
// from. Without a rollup first, whatever aged out while the process was down leaves
// the summaries with the rows.
test("cleanupExpiredLogs rolls usage into the daily summary before deleting it", async () => {
  const db = core.getDbInstance();
  db.exec("DELETE FROM usage_history; DELETE FROM daily_usage_summary");
  const oldTs = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const insert = db.prepare(
    "INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp) VALUES (?, ?, ?, ?, ?)"
  );
  insert.run("openai", "gpt-4o", 100, 50, oldTs);
  insert.run("openai", "gpt-4o", 100, 50, oldTs);

  const result = await compliance.cleanupExpiredLogs();

  assert.equal(result.deletedUsage, 2, "the stale rows are removed");
  const summary = db
    .prepare("SELECT COALESCE(SUM(total_requests), 0) AS n FROM daily_usage_summary")
    .get() as { n: number };
  assert.equal(summary.n, 2, "and they reached the daily summary first");
});

test("cleanupExpiredLogs keeps the usage rows when the rollup fails", async () => {
  const db = core.getDbInstance();
  db.exec("DELETE FROM usage_history; DELETE FROM daily_usage_summary");
  const oldTs = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  db.prepare(
    "INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp) VALUES (?, ?, ?, ?, ?)"
  ).run("openai", "gpt-4o", 100, 50, oldTs);
  db.exec(
    `CREATE TEMP TRIGGER fail_rollup BEFORE INSERT ON daily_usage_summary
     BEGIN SELECT RAISE(ABORT, 'injected rollup failure'); END`
  );

  try {
    const result = await compliance.cleanupExpiredLogs();
    assert.equal(result.deletedUsage, 0, "nothing is deleted when the rollup failed");
  } finally {
    db.exec("DROP TRIGGER IF EXISTS temp.fail_rollup");
  }

  const remaining = (db.prepare("SELECT COUNT(*) AS n FROM usage_history").get() as { n: number })
    .n;
  assert.equal(remaining, 1, "the uncounted row is still on disk");
});

// daily_usage_summary replaces a day's totals on every rollup, so the boot pass must
// never roll up and delete only part of a day: the next periodic rollup would rebuild
// that day from the rows left and drop the ones the boot pass removed.
test("cleanupExpiredLogs never splits a day between the boot pass and the next rollup", async () => {
  const { rollupUsageHistoryBeforeDate } = await import("../../src/lib/usage/aggregateHistory.ts");
  const db = core.getDbInstance();
  db.exec("DELETE FROM usage_history; DELETE FROM daily_usage_summary");
  // The five-day usage policy keeps the entire UTC day starting 2026-11-05.
  mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-11-10T03:18:00.000Z") });
  try {
    const insert = db.prepare(
      "INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp) VALUES (?, ?, ?, ?, ?)"
    );
    insert.run("openai", "gpt-4o", 100, 50, "2026-11-05T03:17:00.000Z");
    insert.run("openai", "gpt-4o", 100, 50, "2026-11-05T03:19:00.000Z");

    await compliance.cleanupExpiredLogs();
    // The periodic retention job rolls up every whole day before its own cutoff.
    const later = await rollupUsageHistoryBeforeDate("2026-11-06");
    assert.equal(later.errors, 0);
  } finally {
    mock.timers.reset();
  }

  const summary = db
    .prepare(
      "SELECT COALESCE(SUM(total_requests), 0) AS n FROM daily_usage_summary WHERE date = '2026-11-05'"
    )
    .get() as { n: number };
  assert.equal(summary.n, 2, "both requests of the split day stay in the summary");
});

test("cleanupExpiredLogs deletes 25,000+ stale proxy_logs rows in 10k batches and yields event loop", async () => {
  compliance.initAuditLog();
  const db = core.getDbInstance();
  const oldCallTs = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString();
  const freshTs = new Date().toISOString();

  const insertProxy = db.prepare(
    "INSERT INTO proxy_logs (id, timestamp, status, proxy_type) VALUES (?, ?, ?, ?)"
  );
  db.transaction(() => {
    for (let i = 0; i < 25_000; i++) {
      insertProxy.run(`proxy-stale-${i}`, oldCallTs, "ok", "http");
    }
    insertProxy.run("proxy-fresh-keep", freshTs, "ok", "http");
  })();

  const observedStaleCounts: number[] = [];
  let cleanupDone = false;
  const countStale = () =>
    (
      db.prepare("SELECT COUNT(*) as cnt FROM proxy_logs WHERE id LIKE 'proxy-stale-%'").get() as {
        cnt: number;
      }
    ).cnt;

  const pollBetweenBatches = () => {
    if (cleanupDone) return;
    observedStaleCounts.push(countStale());
    setImmediate(pollBetweenBatches);
  };
  setImmediate(pollBetweenBatches);

  try {
    const result = await compliance.cleanupExpiredLogs();
    cleanupDone = true;
    assert.equal(result.deletedProxyLogs, 25_000);
    const remaining = (
      db.prepare("SELECT COUNT(*) as cnt FROM proxy_logs").get() as { cnt: number }
    ).cnt;
    assert.equal(remaining, 1);
    assert.ok(
      observedStaleCounts.some((cnt) => cnt > 0 && cnt < 25_000),
      `expected intermediate stale row counts between 10k batches, got [${observedStaleCounts.join(", ")}]`
    );
  } finally {
    cleanupDone = true;
  }
});

test("cleanupExpiredLogs preserves partial batch deletion counts when a later batch fails", async () => {
  compliance.initAuditLog();
  const db = core.getDbInstance();
  db.prepare("DELETE FROM proxy_logs").run();
  const oldCallTs = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString();

  const insertProxy = db.prepare(
    "INSERT INTO proxy_logs (id, timestamp, status, proxy_type) VALUES (?, ?, ?, ?)"
  );
  db.transaction(() => {
    for (let i = 0; i < 15_000; i++) {
      insertProxy.run(`proxy-partial-${i}`, oldCallTs, "ok", "http");
    }
  })();

  db.exec(`
    CREATE TRIGGER fail_second_proxy_batch
    BEFORE DELETE ON proxy_logs
    WHEN (SELECT COUNT(*) FROM proxy_logs) <= 5000
    BEGIN
      SELECT RAISE(ABORT, 'simulated second batch failure');
    END;
  `);

  try {
    const result = await compliance.cleanupExpiredLogs();
    assert.equal(result.deletedProxyLogs, 10_000);
    const remaining = (
      db.prepare("SELECT COUNT(*) as cnt FROM proxy_logs").get() as { cnt: number }
    ).cnt;
    assert.equal(remaining, 5_000);

    const auditRow = db
      .prepare(
        "SELECT details FROM audit_log WHERE action = 'compliance.cleanup' ORDER BY id DESC LIMIT 1"
      )
      .get() as { details: string } | undefined;
    assert.ok(auditRow, "compliance.cleanup audit event must be recorded");
    const details = JSON.parse(auditRow.details) as { deletedProxyLogs: number };
    assert.equal(details.deletedProxyLogs, 10_000);
  } finally {
    db.exec("DROP TRIGGER IF EXISTS fail_second_proxy_batch");
    db.prepare("DELETE FROM proxy_logs").run();
  }
});
