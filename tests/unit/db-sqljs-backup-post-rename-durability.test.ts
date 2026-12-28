import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// backup() persists pending writes before it copies the database file. When the directory fsync
// after the rename fails, the new image is already published, so the copy still has the latest
// data: backup() logs the fsync failure and keeps it pending, as flush() does, instead of
// rejecting. A write that failed before the rename was never published, so it still rejects.

type Adapter = Awaited<
  ReturnType<typeof import("../../src/lib/db/adapters/sqljsAdapter").createSqlJsAdapter>
>;

const openAdapters: Adapter[] = [];
const dataDirs: string[] = [];

async function openAdapter(sqliteFile: string): Promise<Adapter> {
  const { createSqlJsAdapter } = await import("../../src/lib/db/adapters/sqljsAdapter");
  const adapter = await createSqlJsAdapter(sqliteFile);
  openAdapters.push(adapter);
  return adapter;
}

function makeDataDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-sqljs-backup-dirfsync-"));
  dataDirs.push(dir);
  return dir;
}

/** Make the next fsync of `dir` throw, and count the fsyncs of `dir`. */
function patchDirectoryFsync(dir: string) {
  const origOpenSync = fs.openSync;
  const origFsyncSync = fs.fsyncSync;
  const origCloseSync = fs.closeSync;
  const dirFds = new Set<number>();
  const state = { calls: 0, failNext: false, failedAt: 0 };

  fs.openSync = ((p: fs.PathLike, flags: fs.OpenMode, mode?: fs.Mode) => {
    const fd = origOpenSync(p, flags, mode);
    if (String(p) === dir) dirFds.add(fd);
    return fd;
  }) as typeof fs.openSync;
  fs.closeSync = ((fd: number) => {
    dirFds.delete(fd);
    return origCloseSync(fd);
  }) as typeof fs.closeSync;
  fs.fsyncSync = ((fd: number) => {
    if (dirFds.has(fd)) {
      state.calls++;
      if (state.failNext) {
        state.failNext = false;
        state.failedAt = state.calls;
        throw new Error("simulated directory fsync EIO");
      }
    }
    return origFsyncSync(fd);
  }) as typeof fs.fsyncSync;

  const restore = () => {
    fs.openSync = origOpenSync;
    fs.closeSync = origCloseSync;
    fs.fsyncSync = origFsyncSync;
  };
  return { state, restore };
}

test.after(() => {
  for (const adapter of openAdapters) {
    if (adapter.open) adapter.close();
  }
  for (const dir of dataDirs) {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test(
  "sql.js backup() copies the published image when the directory fsync after the rename fails, and retries the fsync",
  { skip: process.platform === "win32" },
  async () => {
    const { SqlJsPostRenameDurabilityError } =
      await import("../../src/lib/db/adapters/sqljsAdapter");
    const dataDir = makeDataDir();
    const sqliteFile = path.join(dataDir, "storage.sqlite");
    const backupFile = path.join(dataDir, "backup.sqlite");
    const fsyncPatch = patchDirectoryFsync(dataDir);
    const origConsoleError = console.error;
    const logged: unknown[][] = [];
    try {
      const adapter = await openAdapter(sqliteFile);
      adapter.exec("CREATE TABLE t (id INTEGER PRIMARY KEY, v TEXT)");
      adapter.exec("INSERT INTO t (v) VALUES ('first')");
      adapter.flush();
      assert.ok(fsyncPatch.state.calls >= 1, "the first save should fsync the directory");

      adapter.exec("INSERT INTO t (v) VALUES ('second')");
      fsyncPatch.state.failNext = true;
      console.error = (...args: unknown[]) => {
        logged.push(args);
      };
      await adapter.backup(backupFile);
      console.error = origConsoleError;

      assert.ok(
        fsyncPatch.state.failedAt > 0,
        "backup() should have hit the failing directory fsync"
      );
      assert.ok(
        logged.some((args) => args.some((arg) => arg instanceof SqlJsPostRenameDurabilityError)),
        "backup() should log the post-rename directory fsync failure"
      );
      assert.deepEqual(
        fs.readFileSync(backupFile),
        fs.readFileSync(sqliteFile),
        "the backup should be a copy of the published image"
      );

      const copy = await openAdapter(backupFile);
      const rows = copy.prepare("SELECT v FROM t ORDER BY id").all() as Array<{ v: string }>;
      assert.deepEqual(
        rows.map((row) => row.v),
        ["first", "second"],
        "the backup should hold the write made just before backup()"
      );

      // The directory fsync is still pending, so the next save retries it.
      adapter.flush();
      assert.ok(
        fsyncPatch.state.calls > fsyncPatch.state.failedAt,
        "the pending directory fsync should be retried"
      );
    } finally {
      console.error = origConsoleError;
      fsyncPatch.restore();
    }
  }
);

test("sql.js backup() still rejects when the write fails before the rename", async () => {
  const dataDir = makeDataDir();
  const sqliteFile = path.join(dataDir, "storage.sqlite");
  const backupFile = path.join(dataDir, "backup.sqlite");
  const adapter = await openAdapter(sqliteFile);
  adapter.exec("CREATE TABLE t (id INTEGER PRIMARY KEY, v TEXT)");
  adapter.checkpoint();

  const origWriteFileSync = fs.writeFileSync;
  try {
    fs.writeFileSync = (() => {
      throw new Error("simulated write EIO");
    }) as typeof fs.writeFileSync;
    adapter.exec("INSERT INTO t (v) VALUES ('unsaved')");
    await assert.rejects(() => adapter.backup(backupFile), /simulated write EIO/);
  } finally {
    fs.writeFileSync = origWriteFileSync;
  }
  assert.equal(fs.existsSync(backupFile), false, "no backup should be written after a failed save");
});
