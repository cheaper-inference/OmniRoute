// #23817: the MCP audit log keeps its own connection to the database file. A restore must close it.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import Database from "better-sqlite3";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-restore-audit-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { backupDbFileAwaited, restoreDbBackup } = await import("../../src/lib/db/backup.ts");
const {
  __setBetterSqliteLoaderForTests,
  closeAuditDb,
  getAuditStats,
  logToolCall,
  queryAuditEntries,
} = await import("../../open-sse/mcp-server/audit.ts");

const auditedTools = () =>
  core
    .getDbInstance()
    .prepare<{ tool_name: string }>("SELECT tool_name FROM mcp_tool_audit ORDER BY id")
    .all()
    .map((row) => row.tool_name);

test.after(() => {
  closeAuditDb();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a tool call after a restore is logged in the restored database", async () => {
  core.getDbInstance();
  const backup = await backupDbFileAwaited("manual", { mandatory: true });
  // What the Endpoint page asks for: this opens the audit connection.
  await getAuditStats();
  await logToolCall("before_restore", {}, {}, 1, true);
  assert.deepEqual(auditedTools(), ["before_restore"]);

  await restoreDbBackup(backup!.filename);
  await logToolCall("after_restore", {}, {}, 1, true);

  assert.deepEqual(auditedTools(), ["after_restore"]);
});

test("requests made together share one connection, and a restore closes it", async () => {
  core.getDbInstance();
  closeAuditDb();
  const opened: Database.Database[] = [];
  __setBetterSqliteLoaderForTests(
    () =>
      function countedDatabase(file: string) {
        opened.push(new Database(file));
        return opened.at(-1);
      }
  );
  try {
    // The Endpoint page asks for both at once.
    await Promise.all([getAuditStats(), queryAuditEntries({ limit: 1, offset: 0 })]);
    assert.equal(opened.length, 1);

    await core.swapDbFileForRestore(async () => {
      assert.equal(opened[0].open, false);
    });
  } finally {
    __setBetterSqliteLoaderForTests(null);
    for (const db of opened) db.close();
  }
});

test("the audit connection stays closed while the files are being replaced", async () => {
  const before = auditedTools();
  await getAuditStats();
  assert.ok(globalThis.__omnirouteMcpAuditDb, "the audit connection is open before the swap");

  await core.swapDbFileForRestore(async () => {
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
    await logToolCall("during_swap", {}, {}, 1, true);
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
  });

  await logToolCall("after_swap", {}, {}, 1, true);
  assert.deepEqual(auditedTools(), [...before, "after_swap"]);
});

test("a connection opened just as the swap begins is not kept", async () => {
  core.getDbInstance();
  closeAuditDb();
  let opened: Database.Database | undefined;
  __setBetterSqliteLoaderForTests(
    () =>
      function openedLate(file: string) {
        globalThis.__omnirouteDbSwapInProgress = true;
        return (opened = new Database(file));
      }
  );
  try {
    await logToolCall("opened_late", {}, {}, 1, true);
    assert.equal(opened?.open, false);
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
  } finally {
    __setBetterSqliteLoaderForTests(null);
    globalThis.__omnirouteDbSwapInProgress = false;
    opened?.close();
  }
});

test("a connection that was still opening when the swap began is not kept", async () => {
  core.getDbInstance();
  closeAuditDb();
  let attempts = 0;
  // Without the better-sqlite3 binding, the audit log waits for node:sqlite before it opens the file.
  __setBetterSqliteLoaderForTests(() => {
    attempts += 1;
    globalThis.__omnirouteDbSwapInProgress = true;
    throw new Error("Could not locate the bindings file");
  });
  try {
    await logToolCall("opened_late", {}, {}, 1, true);
    assert.equal(attempts, 1);
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
  } finally {
    __setBetterSqliteLoaderForTests(null);
    globalThis.__omnirouteDbSwapInProgress = false;
  }
});
