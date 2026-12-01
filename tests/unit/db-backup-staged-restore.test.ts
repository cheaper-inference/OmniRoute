import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-backup-staged-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const backupDb = await import("../../src/lib/db/backup.ts");

function insertConnection(id: string) {
  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      "INSERT INTO provider_connections (id, provider, auth_type, name, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
    .run(id, "openai", "apikey", id, 1, now, now);
}

function countConnection(id: string): number {
  const row = core
    .getDbInstance()
    .prepare("SELECT COUNT(*) AS cnt FROM provider_connections WHERE id = ?")
    .get(id) as { cnt: number };
  return row.cnt;
}

// Live DB holds `live-only`; the stored backup does not. A restore that fails must leave
// `live-only` on disk and readable.
async function seedLiveAndBackup(backupId: string) {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  for (let i = 0; i < 20; i++) insertConnection(`backup-conn-${i}`);
  fs.mkdirSync(core.DB_BACKUPS_DIR, { recursive: true });
  await core.getDbInstance().backup(path.join(core.DB_BACKUPS_DIR, backupId));
  insertConnection("live-only");
}

function stagedLeftovers(): string[] {
  return fs.readdirSync(TEST_DATA_DIR).filter((name) => name.endsWith(".tmp"));
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("restoreDbBackup keeps the live database when the copy fails", async () => {
  const backupId = "db_2002-01-01T00-00-00-000Z_manual.sqlite";
  await seedLiveAndBackup(backupId);

  const originalCopy = fs.copyFileSync;
  fs.copyFileSync = () => {
    throw Object.assign(new Error("ENOSPC: no space left on device, copyfile"), {
      code: "ENOSPC",
    });
  };
  try {
    await assert.rejects(() => backupDb.restoreDbBackup(backupId), /ENOSPC/);
  } finally {
    fs.copyFileSync = originalCopy;
  }

  assert.ok(fs.existsSync(core.SQLITE_FILE), "live database file must still exist");
  assert.equal(countConnection("live-only"), 1, "live rows must survive a failed restore");
  assert.deepEqual(stagedLeftovers(), [], "no staged file may be left behind");
});

test("restoreDbBackup rejects a short copy and keeps the live database", async () => {
  const backupId = "db_2002-01-02T00-00-00-000Z_manual.sqlite";
  await seedLiveAndBackup(backupId);

  const originalCopy = fs.copyFileSync;
  fs.copyFileSync = (src, dest) => {
    const bytes = fs.readFileSync(src);
    fs.writeFileSync(dest, bytes.subarray(0, Math.floor(bytes.length / 2)));
  };
  try {
    await assert.rejects(() => backupDb.restoreDbBackup(backupId), /incomplete/);
  } finally {
    fs.copyFileSync = originalCopy;
  }

  assert.equal(countConnection("live-only"), 1, "live rows must survive a short copy");
  assert.deepEqual(stagedLeftovers(), [], "no staged file may be left behind");
});

test("restoreDbBackup keeps the live connection usable while copying the backup", async (t) => {
  const backupId = "db_2002-01-05T00-00-00-000Z_manual.sqlite";
  await seedLiveAndBackup(backupId);
  const liveDb = core.getDbInstance();
  const backupPath = path.join(core.DB_BACKUPS_DIR, backupId);

  const originalCopy = fs.copyFileSync;
  const copy = t.mock.method(
    fs,
    "copyFileSync",
    (source: fs.PathLike, destination: fs.PathLike, mode?: number) => {
      if (source === backupPath) {
        assert.equal(core.getDbInstance(), liveDb);
        assert.equal(countConnection("live-only"), 1);
      }
      originalCopy(source, destination, mode);
    }
  );

  const result = await backupDb.restoreDbBackup(backupId);

  assert.ok(copy.mock.calls.some(({ arguments: [source] }) => source === backupPath));
  assert.equal(result.connectionCount, 20);
  assert.equal(countConnection("live-only"), 0);
});

test("restoreDbBackup rejects a second restore while the first prepares its safety backup", async (t) => {
  const backupId = "db_2002-01-06T00-00-00-000Z_manual.sqlite";
  await seedLiveAndBackup(backupId);
  const liveDb = core.getDbInstance();

  const safetyBackupReady = Promise.withResolvers<void>();
  const resumeRestore = Promise.withResolvers<void>();
  const originalBackup = liveDb.backup.bind(liveDb);
  t.mock.method(
    liveDb,
    "backup",
    async (destination: string) => {
      const result = await originalBackup(destination);
      safetyBackupReady.resolve();
      await resumeRestore.promise;
      return result;
    },
    { times: 1 }
  );

  const firstRestore = backupDb.restoreDbBackup(backupId);
  try {
    await Promise.race([safetyBackupReady.promise, firstRestore]);
    await assert.rejects(() => backupDb.restoreDbBackup(backupId), core.DbRestoreInProgressError);
  } finally {
    resumeRestore.resolve();
    await firstRestore;
  }

  assert.equal((await firstRestore).connectionCount, 20);
  assert.equal(countConnection("backup-conn-0"), 1);
  assert.equal(countConnection("live-only"), 0);
  assert.deepEqual(stagedLeftovers(), []);
});

test("restoreDbBackup blocks concurrent access until the restored database is open", async (t) => {
  const backupId = "db_2002-01-03T00-00-00-000Z_manual.sqlite";
  await seedLiveAndBackup(backupId);

  const originalRename = fs.renameSync;
  let concurrentError: unknown;
  t.mock.method(fs, "renameSync", (source: fs.PathLike, destination: fs.PathLike) => {
    if (destination === core.SQLITE_FILE) {
      // This runs after the live connection is closed, just before replacing the file.
      try {
        core.getDbInstance();
      } catch (error) {
        concurrentError = error;
      }
    }
    originalRename(source, destination);
  });

  const result = await backupDb.restoreDbBackup(backupId);

  assert.deepEqual(
    {
      accessError: concurrentError instanceof Error ? concurrentError.name : undefined,
      restoredConnections: result.connectionCount,
      backupRow: countConnection("backup-conn-0"),
      liveOnlyRow: countConnection("live-only"),
    },
    {
      accessError: "DbRestoreInProgressError",
      restoredConnections: 20,
      backupRow: 1,
      liveOnlyRow: 0,
    }
  );
  assert.ok(concurrentError instanceof core.DbRestoreInProgressError);
});

test("restoreDbBackup allows the old database to reopen after the rename fails", async (t) => {
  const backupId = "db_2002-01-04T00-00-00-000Z_manual.sqlite";
  await seedLiveAndBackup(backupId);
  const liveDb = core.getDbInstance();

  const originalRename = fs.renameSync;
  const renameError = Object.assign(new Error("EIO: restore rename failed"), { code: "EIO" });
  t.mock.method(fs, "renameSync", (source: fs.PathLike, destination: fs.PathLike) => {
    if (destination === core.SQLITE_FILE) throw renameError;
    originalRename(source, destination);
  });

  await assert.rejects(() => backupDb.restoreDbBackup(backupId), renameError);

  assert.notEqual(core.getDbInstance(), liveDb, "the live database must open a fresh connection");
  assert.equal(countConnection("live-only"), 1, "live rows must survive a failed rename");
  assert.deepEqual(stagedLeftovers(), [], "no staged file may be left behind");
});
