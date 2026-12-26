import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import Database from "better-sqlite3";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-restore-stale-handle-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = randomBytes(32).toString("hex");

const core = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { restoreDbBackup } = await import("../../src/lib/db/backup.ts");
const { tryOpenSync } = await import("../../src/lib/db/adapters/driverFactory.ts");
const { getExistingDbInstance, setDbInstance } = await import("../../src/lib/db/singleton.ts");

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seedBackup() {
  await createApiKey("key A", "restore-test");
  const backupId = "db_2002-01-01T00-00-00-000Z_manual.sqlite";
  fs.mkdirSync(core.DB_BACKUPS_DIR, { recursive: true });
  await core.getDbInstance().backup(path.join(core.DB_BACKUPS_DIR, backupId));
  const { id: liveOnlyKeyId } = await createApiKey("key B", "restore-test");
  return { backupId, liveOnlyKeyId };
}

async function restoreWhilePolling(backupId: string, poll: () => void) {
  let finished = false;
  const restore = restoreDbBackup(backupId).finally(() => {
    finished = true;
  });

  const polling = (async () => {
    while (!finished) {
      poll();
      await sleep(5);
    }
  })();

  try {
    const [result] = await Promise.all([restore, polling]);
    return result;
  } finally {
    await restore;
  }
}

async function observeRestoredKeys(liveOnlyKeyId: string) {
  const findKey = "SELECT id FROM api_keys WHERE id = ?";
  const liveOnlyKeyVisible = Boolean(core.getDbInstance().prepare(findKey).get(liveOnlyKeyId));
  const { id: newKeyId } = await createApiKey("key C", "restore-test");
  const onDisk = new Database(core.SQLITE_FILE, { readonly: true, fileMustExist: true });
  try {
    return {
      liveOnlyKeyVisible,
      newKeyPersisted: Boolean(onDisk.prepare(findKey).get(newKeyId)),
    };
  } finally {
    onDisk.close();
  }
}

test("a second bundle cannot keep the deleted SQLite file open during restore", async () => {
  const secondBundle: typeof core = await import(
    new URL("../../src/lib/db/core.ts?bundle=2", import.meta.url).href
  );
  assert.notEqual(secondBundle.getDbInstance, core.getDbInstance);
  const { backupId, liveOnlyKeyId } = await seedBackup();

  let blockedDuringSwap = false;
  const result = await restoreWhilePolling(backupId, () => {
    const singletonWasEmpty = !getExistingDbInstance();
    try {
      secondBundle.getDbInstance();
    } catch (error) {
      if (!(error instanceof secondBundle.DbRestoreInProgressError)) throw error;
      if (singletonWasEmpty) blockedDuringSwap = true;
    }
  });

  assert.deepEqual(
    {
      blockedDuringSwap,
      apiKeyCount: result.apiKeyCount,
      ...(await observeRestoredKeys(liveOnlyKeyId)),
    },
    { blockedDuringSwap: true, apiKeyCount: 1, liveOnlyKeyVisible: false, newKeyPersisted: true }
  );
});

test("restore closes a handle registered outside the swap guard before reopening", async (t) => {
  const { backupId, liveOnlyKeyId } = await seedBackup();
  let handle: ReturnType<typeof tryOpenSync> = null;
  t.after(() => {
    if (handle?.open && handle !== getExistingDbInstance()) handle.close();
  });

  await restoreWhilePolling(backupId, () => {
    if (handle || getExistingDbInstance()) return;
    handle = tryOpenSync(core.SQLITE_FILE, { fileMustExist: true });
    assert.ok(handle, "the live file must be openable through the driver");
    assert.ok(handle.prepare("SELECT id FROM api_keys WHERE id = ?").get(liveOnlyKeyId));
    setDbInstance(handle);
  });

  assert.ok(handle, "the driver must open a handle during the swap");
  assert.deepEqual(
    { staleHandleOpen: handle.open, ...(await observeRestoredKeys(liveOnlyKeyId)) },
    { staleHandleOpen: false, liveOnlyKeyVisible: false, newKeyPersisted: true }
  );
});
