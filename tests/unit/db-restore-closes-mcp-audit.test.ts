// #23817: the MCP audit log keeps its own connection to the database file. A restore must close it.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-restore-audit-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { backupDbFileAwaited, restoreDbBackup } = await import("../../src/lib/db/backup.ts");
const { __setBetterSqliteLoaderForTests, closeAuditDb, getAuditStats, logToolCall } =
  await import("../../open-sse/mcp-server/audit.ts");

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

test("the audit connection stays closed while the files are being replaced", async () => {
  await getAuditStats();
  assert.ok(globalThis.__omnirouteMcpAuditDb, "the audit connection is open before the swap");

  await core.swapDbFileForRestore(async () => {
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
    await logToolCall("during_swap", {}, {}, 1, true);
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
  });

  await logToolCall("after_swap", {}, {}, 1, true);
  assert.deepEqual(auditedTools(), ["after_restore", "after_swap"]);
});

test("a connection that was still opening when the swap began is not kept", async () => {
  closeAuditDb();
  // Without the better-sqlite3 binding, the audit log waits for node:sqlite before it opens the file.
  __setBetterSqliteLoaderForTests(() => {
    globalThis.__omnirouteDbSwapInProgress = true;
    throw new Error("Could not locate the bindings file");
  });
  try {
    await logToolCall("opened_late", {}, {}, 1, true);
    assert.equal(globalThis.__omnirouteMcpAuditDb, undefined);
  } finally {
    __setBetterSqliteLoaderForTests(null);
    globalThis.__omnirouteDbSwapInProgress = false;
  }
});
