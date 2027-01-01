import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";
import { createManagementSessionHeaders } from "../helpers/managementSession.ts";

const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-restore-peer-"));
const dataDir = path.join(sandbox, "data");
process.env.DATA_DIR = dataDir;
const core = await import("../../src/lib/db/core.ts");
const restoreRoute = await import("../../src/app/api/db-backups/route.ts");
const importRoute = await import("../../src/app/api/db-backups/import/route.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { backupDbFileAwaited } = await import("../../src/lib/db/backup.ts");
const { getAuditStats, closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");

const liveFile = core.SQLITE_FILE!;
const backupsDir = core.DB_BACKUPS_DIR!;
const candidate = "from-backup";
const before = "current-live";
const fixtureMarker = "restore-peer-fixture";
const put = (value: string) =>
  core
    .getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value(namespace,key,value) VALUES ('test',?,?)")
    .run(fixtureMarker, value);
const read = () =>
  core
    .getDbInstance()
    .prepare<{ value: string }>("SELECT value FROM key_value WHERE namespace='test' AND key=?")
    .get(fixtureMarker)?.value;

await updateSettings({ requireLogin: true });
put(candidate);
const backup = await backupDbFileAwaited("manual", { mandatory: true });
assert.ok(backup);
const upload = fs.readFileSync(path.join(backupsDir, backup.filename));
const snapshotNames = () =>
  fs
    .readdirSync(backupsDir)
    .filter((name) => name.endsWith(".sqlite"))
    .sort();

test.after(() => {
  closeAuditDb();
  core.resetDbInstance();
  fs.rmSync(sandbox, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Use a second OS process: SQLite lock behaviour is not faithfully tested by an
// in-process mock. The SELECT loads the WAL pager, like a warmed-up standby.
function spawnPeer() {
  const child = spawn(
    process.execPath,
    [
      "-e",
      `const Database = require('better-sqlite3');
       const db = new Database(process.env.TEST_DB_FILE, { fileMustExist: true });
       db.prepare('SELECT count(*) FROM key_value').get();
       process.stdout.write('ready');
       process.stdin.resume();
       process.stdin.on('end', () => { db.close(); });`,
    ],
    { env: { ...process.env, TEST_DB_FILE: liveFile }, stdio: ["pipe", "pipe", "inherit"] }
  );
  const exited = once(child, "close");
  return { child, exited };
}

function peerReady(peer: ReturnType<typeof spawnPeer>) {
  return Promise.race([
    once(peer.child.stdout, "data").then(([data]) => assert.equal(String(data), "ready")),
    peer.exited.then(([code, signal]) =>
      assert.fail(`peer exited before ready: ${code}/${signal}`)
    ),
  ]);
}

async function send(operation: "restore" | "import") {
  const restoring = operation === "restore";
  const headers = await createManagementSessionHeaders({
    "content-type": restoring ? "application/json" : "application/octet-stream",
  });
  return (restoring ? restoreRoute : importRoute).POST(
    new NextRequest(`http://localhost/api/db-backups${restoring ? "" : "/import"}`, {
      method: "POST",
      headers,
      body: restoring ? JSON.stringify({ backupId: backup!.filename }) : new Uint8Array(upload),
    })
  );
}

function assertLiveContents(expected: string) {
  assert.equal(read(), expected);
  const db = core.getDbInstance();
  assert.equal(db.pragma("journal_mode", { simple: true }), "wal");
  assert.equal(db.pragma("quick_check", { simple: true }), "ok");
  assert.equal(
    fs.readdirSync(dataDir).some((name) => name.includes(".restore-")),
    false
  );
}

for (const operation of ["restore", "import"] as const) {
  test(`${operation}: reject a second process before the safety copy, then succeed after it stops`, async () => {
    put(before);
    const previousBackups = snapshotNames();
    const peer = spawnPeer();
    try {
      await peerReady(peer);
      const conflict = await send(operation);
      const body = await conflict.json();
      assert.equal(conflict.status, 409, JSON.stringify(body));
      assert.match(body.error, /stop other processes using this data directory/i);
      assert.match(body.error, /without querying it/);
      assert.match(body.error, /after the last check/);
      assert.deepEqual(snapshotNames(), previousBackups);
      assertLiveContents(before);
      put("write-after-refusal");
      assertLiveContents("write-after-refusal");
      if (operation === "restore") {
        peer.child.stdin.end();
        assert.deepEqual(await peer.exited, [0, null]);
      } else {
        peer.child.kill("SIGKILL");
        assert.deepEqual(await peer.exited, [null, "SIGKILL"]);
      }
      // A connection opened in this server must not be mistaken for a standby.
      await getAuditStats();
      assert.ok(globalThis.__omnirouteMcpAuditDb);
      const allowed = await send(operation);
      assert.equal(allowed.status, 200, JSON.stringify(await allowed.json()));
      assertLiveContents(candidate);
    } finally {
      peer.child.kill("SIGKILL");
      await peer.exited;
    }
  });
}

test("a peer that connects after the safety copy still prevents the swap", async () => {
  put(before);
  const countPreImportCopies = () =>
    snapshotNames().filter((name) => name.endsWith("_pre-import.sqlite")).length;
  const copiesBefore = countPreImportCopies();
  const db = core.getDbInstance();
  const backupFile = db.backup;
  let peer: ReturnType<typeof spawnPeer> | undefined;
  db.backup = async (destination) => {
    await backupFile.call(db, destination);
    peer = spawnPeer();
    await peerReady(peer);
  };
  try {
    const result = await send("import");
    assert.ok(peer, "the early check must pass and the safety copy must finish");
    assert.equal(result.status, 409, JSON.stringify(await result.json()));
    assert.equal(countPreImportCopies(), copiesBefore + 1);
    assertLiveContents(before);
    put("write-after-late-refusal");
    assertLiveContents("write-after-late-refusal");
  } finally {
    db.backup = backupFile;
    if (peer) {
      peer.child.stdin.end();
      await peer.exited;
    }
  }
});

test("a refused replacement does not close the audit handle before a queued insert", async () => {
  const { assertDbFileReplaceable } = await import("../../src/lib/db/restoreFileGuard.ts");
  const { logToolCall } = await import("../../open-sse/mcp-server/audit.ts");
  const main = core.getDbInstance();
  const peer = spawnPeer();
  let descriptor: PropertyDescriptor | undefined;
  try {
    await peerReady(peer);
    await getAuditStats();
    const property = "__omnirouteMcpAuditDb";
    descriptor = Object.getOwnPropertyDescriptor(globalThis, property);
    let handle = globalThis.__omnirouteMcpAuditDb;
    assert.ok(handle);
    let probe: Promise<void> | undefined;
    Object.defineProperty(globalThis, property, {
      configurable: true,
      get() {
        // Let the real guard run before the logger resumes from getDb().
        probe ??= Promise.resolve().then(() => {
          assert.throws(() => assertDbFileReplaceable(liveFile, main), {
            name: "DbFileInUseError",
          });
        });
        return handle;
      },
      set(value: typeof handle) {
        handle = value;
      },
    });
    await logToolCall("restore-audit-overlap", {}, {}, 1, true);
    assert.ok(probe, "the guard must contend while an audit insert is pending");
    await probe;
    const row = main
      .prepare<{ count: number }>(
        "SELECT count(*) AS count FROM mcp_tool_audit WHERE tool_name = ?"
      )
      .get("restore-audit-overlap");
    assert.equal(row?.count, 1);
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "__omnirouteMcpAuditDb", descriptor);
    peer.child.stdin.end();
    await peer.exited;
  }
});

test("the check does not wait for a peer on the main handle, and restores its busy timeout", async (t) => {
  const { assertDbFileReplaceable } = await import("../../src/lib/db/restoreFileGuard.ts");
  const main = core.getDbInstance();
  const busyTimeout = () => Number(main.pragma("busy_timeout", { simple: true }));
  const configured = busyTimeout();
  assert.ok(configured > 0);
  const immediate = main.immediate.bind(main);
  const during: number[] = [];
  t.mock.method(main, "immediate", (fn: () => void) => {
    during.push(busyTimeout());
    return immediate(fn);
  });
  const peer = spawnPeer();
  try {
    await peerReady(peer);
    assert.throws(() => assertDbFileReplaceable(liveFile, main), { name: "DbFileInUseError" });
    assert.equal(busyTimeout(), configured, "restored after a refusal");
  } finally {
    peer.child.stdin.end();
    await peer.exited;
  }
  assertDbFileReplaceable(liveFile, main);
  assert.equal(busyTimeout(), configured, "restored after an allowed check");
  assert.deepEqual(during, [0, 0]);
});

for (const failing of ["locking_mode = EXCLUSIVE", "busy_timeout = 2000"]) {
  test(`a failed "${failing}" still cleans up the rest of the main handle`, async (t) => {
    const { assertDbFileReplaceable } = await import("../../src/lib/db/restoreFileGuard.ts");
    const main = core.getDbInstance();
    main.pragma("busy_timeout = 2000");
    const pragma = main.pragma.bind(main);
    const mocked = t.mock.method(main, "pragma", (sql: string, options?: { simple?: boolean }) => {
      if (sql === failing) throw new Error("injected pragma failure");
      return pragma(sql, options);
    });
    assert.throws(() => assertDbFileReplaceable(liveFile, main), /injected pragma failure/);
    mocked.mock.restore();
    if (failing.startsWith("locking")) {
      assert.equal(Number(main.pragma("busy_timeout", { simple: true })), 2000);
    }
    main.pragma("busy_timeout = 2000");
    assert.equal(main.pragma("locking_mode", { simple: true }), "normal");
    // Another process can use the file, so the exclusive lock was released.
    const peer = spawnPeer();
    try {
      await peerReady(peer);
    } finally {
      peer.child.stdin.end();
      await peer.exited;
    }
  });
}

test("a failed rename after the last check leaves the old file in WAL mode", async (t) => {
  put(before);
  const rename = fs.renameSync;
  let attempts = 0;
  t.mock.method(fs, "renameSync", (source: fs.PathLike, target: fs.PathLike) => {
    if (target === liveFile) {
      attempts++;
      throw Object.assign(new Error("injected rename failure"), { code: "EIO" });
    }
    return rename(source, target);
  });
  const result = await send("restore");
  assert.equal(result.status, 500, JSON.stringify(await result.json()));
  assert.equal(attempts, 1);
  // Check the on-disk header before getDbInstance() can itself enable WAL on reopen.
  assert.deepEqual([...fs.readFileSync(liveFile).subarray(18, 20)], [2, 2]);
  assertLiveContents(before);
});
