// #23817: a restore must not touch the database files while another connection has them open.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { nativeCoverageArgs } from "../_helpers/nativeCoverageArgs.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-restore-waits-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { runReadQueryInWorker } = await import("../../src/lib/db/readQueryOffThread.ts");
const { trackDbFileUser, waitForDbFileUsers } = await import("../../src/lib/db/dbFileUsers.ts");
const { backupDbFileAwaited, listDbBackups, restoreDbBackup } =
  await import("../../src/lib/db/backup.ts");
const { runVacuumSnapshotInChild } = await import("../../src/lib/db/cleanup/backupPrune.ts");
const { runExportChild, __setLogExportChildOptionsForTest } =
  await import("../../src/lib/logExport/childRunner.ts");

const longRead = () => {
  let finish = () => {};
  void trackDbFileUser(new Promise<void>((resolve) => (finish = resolve)));
  return () => finish();
};

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a restore waits for a worker that is reading the database", async () => {
  core.getDbInstance();
  const order: string[] = [];
  const read = runReadQueryInWorker(core.SQLITE_FILE!, "multiTurnConversationCount").then(() =>
    order.push("read")
  );
  await core.swapDbFileForRestore(async () => void order.push("swap"));
  await read;
  assert.deepEqual(order, ["read", "swap"]);
});

test("the database stays available while a restore waits", async () => {
  const finish = longRead();
  let swapped = false;
  const restore = core.swapDbFileForRestore(async () => void (swapped = true));
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(swapped, false);
  assert.deepEqual(core.getDbInstance().prepare("SELECT 1 AS one").get(), { one: 1 });
  finish();
  await restore;
  assert.equal(swapped, true);
});

test("two restores that waited for the same read do not run together", async () => {
  const finish = longRead();
  let active = 0;
  let together = 0;
  const swap = () =>
    core.swapDbFileForRestore(async () => {
      together = Math.max(together, ++active);
      await new Promise((resolve) => setTimeout(resolve, 10));
      active--;
    });
  const both = Promise.allSettled([swap(), swap()]);
  finish();
  const results = await both;
  assert.equal(together, 1);
  assert.deepEqual(results.map((result) => result.status).sort(), ["fulfilled", "rejected"]);
});

test("a read does not start while the files are being replaced", async () => {
  await core.swapDbFileForRestore(async () => {
    await assert.rejects(
      runReadQueryInWorker(core.SQLITE_FILE!, "multiTurnConversationCount"),
      core.DbRestoreInProgressError
    );
  });
});

test("a restore waits for the database health check", async () => {
  core.getDbInstance();
  const order: string[] = [];
  const health = core.runManagedDbHealthCheck({ autoRepair: false }).then(() => {
    order.push("health check");
  });
  await core.swapDbFileForRestore(async () => void order.push("swap"));
  await health;
  assert.deepEqual(order, ["health check", "swap"]);
});

test("a restore waits for the snapshot that backup cleanup takes", async () => {
  core.getDbInstance();
  const order: string[] = [];
  const snapshot = runVacuumSnapshotInChild({
    sqliteFile: core.SQLITE_FILE!,
    tempPath: path.join(TEST_DATA_DIR, "cleanup-snapshot.sqlite"),
  }).then((created) => order.push(`snapshot ${created}`));
  await core.swapDbFileForRestore(async () => void order.push("swap"));
  await snapshot;
  assert.deepEqual(order, ["snapshot true", "swap"]);
});

test("a restore waits for a log export", async () => {
  core
    .getDbInstance()
    .prepare("INSERT INTO call_logs (id, timestamp, model, status) VALUES ('row', '', 'm', 200)")
    .run();
  __setLogExportChildOptionsForTest({
    modulePath: path.join(import.meta.dirname, "fixtures/logExportTestDestination.ts"),
    coveragePreload: nativeCoverageArgs()[1],
  });
  const order: string[] = [];
  try {
    const exported = runExportChild(
      {
        kind: "start",
        destination: { id: "fixture", type: "child-test-sink", name: "fixture" },
        config: { secret: "", output: path.join(TEST_DATA_DIR, "export.jsonl"), mode: "discard" },
        batchSize: 1,
        maxRowsPerRun: 1,
        includeBodies: false,
        maxBodyBytes: 0,
        cursorRowId: 0,
      },
      (_cursor, count) => void order.push(`batch of ${count}`),
      []
    ).then(() => order.push("export"));
    await core.swapDbFileForRestore(async () => void order.push("swap"));
    await exported;
  } finally {
    __setLogExportChildOptionsForTest(null);
  }
  assert.deepEqual(order, ["batch of 1", "export", "swap"]);
});

test("the safety copy holds what was written while a restore waited for a read", async () => {
  const addConnection = (id: string) =>
    core
      .getDbInstance()
      .prepare(
        "INSERT INTO provider_connections (id, provider, auth_type, name, is_active, created_at, updated_at) VALUES (?, 'openai', 'apikey', ?, 1, '', '')"
      )
      .run(id, id);
  addConnection("in-the-backup");
  const backup = await backupDbFileAwaited("manual", { mandatory: true });
  const finish = longRead();
  const restore = restoreDbBackup(backup!.filename);
  // Time for a safety copy that does not wait for the read.
  await new Promise((resolve) => setTimeout(resolve, 300));
  addConnection("written-while-waiting");
  finish();
  await restore;
  const safetyCopy = (await listDbBackups()).find(({ reason }) => reason === "pre-restore");
  assert.equal(safetyCopy?.connectionCount, 2);
});

test("the wait ends at its limit, and a failed read counts as finished", async () => {
  const finish = longRead();
  assert.equal(await waitForDbFileUsers(10), false);
  finish();
  await assert.rejects(trackDbFileUser(Promise.reject(new Error("read failed"))), /read failed/);
  assert.equal(await waitForDbFileUsers(1_000), true);
});
