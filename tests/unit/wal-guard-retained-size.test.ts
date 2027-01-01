import test from "node:test";
import assert from "node:assert/strict";

const wal = await import("../../src/lib/db/walMaintenance.ts");
const { trackDbFileUser } = await import("../../src/lib/db/dbFileUsers.ts");

const MB = 1024 * 1024;
const restartOk = {
  ok: true,
  busy: false,
  skipped: false,
  logFrames: 120,
  checkpointedFrames: 120,
  error: null,
};

test("the WAL guard warning reports the retained file size apart from pending frames", () => {
  const message = wal.formatWalGuardWarning(300 * MB, 256 * MB, restartOk);
  assert.match(message, /retainedFileMb=300\b/);
  assert.match(message, /guardMb=256\b/);
  assert.match(message, /pendingFrames=0\b/);
});

test("pending frames are the frames the checkpoint did not move; null counts stay unknown", () => {
  const busy = { ...restartOk, ok: false, busy: true, logFrames: 120, checkpointedFrames: 80 };
  assert.match(wal.formatWalGuardWarning(300 * MB, 256 * MB, busy), /pendingFrames=40\b/);
  const unknown = { ...restartOk, logFrames: null, checkpointedFrames: null };
  assert.match(wal.formatWalGuardWarning(300 * MB, 256 * MB, unknown), /pendingFrames=unknown/);
});

test("the WAL guard warning does not claim the guard caps disk use", () => {
  const message = wal.formatWalGuardWarning(300 * MB, 256 * MB, restartOk);
  assert.match(message, /keeps its allocated size/);
  assert.doesNotMatch(message, /\bcap(s|ped)?\b/i);
});

test("the WAL guard does not restart the WAL while something else reads the file", async (t) => {
  const checkpoints: string[] = [];
  const db = {
    open: true,
    pragma: (sql: string) => {
      checkpoints.push(sql);
      return [{ busy: 0, log: 0, checkpointed: 0 }];
    },
  } as unknown as Parameters<typeof wal.runWalGuard>[0];
  const warnings: string[] = [];
  t.mock.method(console, "warn", (line: string) => warnings.push(line));
  const guard = () => wal.runWalGuard(db, 300 * MB, 256 * MB, { sqliteFile: "x.sqlite" });

  let finish = () => {};
  const scan = trackDbFileUser(new Promise<void>((resolve) => (finish = resolve)));
  guard();
  assert.deepEqual(checkpoints, []);
  assert.match(warnings[0], /retainedFileMb=300 guardMb=256.*skipped/);

  finish();
  await scan;
  await new Promise((resolve) => setImmediate(resolve));
  guard();
  assert.deepEqual(checkpoints, ["wal_checkpoint(RESTART)"]);
});
