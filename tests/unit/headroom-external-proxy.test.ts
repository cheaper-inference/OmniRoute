import assert from "node:assert/strict";
import childProcess from "node:child_process";
import { EventEmitter } from "node:events";
import fsPromises from "node:fs/promises";
import { PassThrough } from "node:stream";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";

const originalDataDir = process.env.DATA_DIR;
const dataDir = fs.mkdtempSync(path.join(originalDataDir || os.tmpdir(), "headroom-external-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core");
const { updateSettings } = await import("../../src/lib/db/settings");
const { POST: start } = await import("../../src/app/api/headroom/start/route");
const { POST: stop } = await import("../../src/app/api/headroom/stop/route");
const { getHeadroomStatus } = await import("../../src/lib/headroom/detect");

const url = "http://127.0.0.1:9878";
const proxyDir = path.join(dataDir, "headroom");
const pidFile = path.join(proxyDir, "proxy.pid");
const external = { success: true, running: true, external: true, alreadyRunning: true };

test.before(async () => {
  await core.ensureDbInitialized();
  await updateSettings({ headroomUrl: url });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

const HEADROOM_BINARY = "/tmp/headroom";

/** A port-owner lookup (lsof/ss/netstat in portProbe) that finds no listener. */
function noListenerLookup() {
  const lookup = Object.assign(new EventEmitter(), { stdout: new PassThrough(), kill: () => true });
  setImmediate(() => lookup.emit("close", 0));
  return lookup;
}

function mockProcess(t: TestContext, cliInstalled = false) {
  const exec = t.mock.method(childProcess, "execFileSync", () => {
    if (cliInstalled) return HEADROOM_BINARY;
    throw new Error("Headroom CLI unavailable");
  });
  const spawn = t.mock.method(childProcess, "spawn", (command: string) => {
    // Stop looks up the port owner before signalling anything.
    if (command !== HEADROOM_BINARY) return noListenerLookup();
    assert.ok(cliInstalled, "Start must only spawn an installed CLI");
    const child = Object.assign(new childProcess.ChildProcess(), { pid: 12345, unref() {} });
    // A real child emits "spawn" before it can exit.
    setImmediate(() => {
      child.emit("spawn");
      setImmediate(() => child.emit("exit", 1));
    });
    return child;
  });
  const headroomSpawns = () =>
    spawn.mock.calls.filter((call) => call.arguments[0] === HEADROOM_BINARY).length;
  const kill = t.mock.method(process, "kill", () => true);
  syncBuiltinESMExports();
  t.after(() => {
    t.mock.restoreAll();
    syncBuiltinESMExports();
  });
  return { exec, spawn, kill, headroomSpawns };
}

test("Start reuses the configured healthy local proxy without CLI lookup, spawn or PID file", async (t) => {
  const { exec, kill, headroomSpawns } = mockProcess(t);
  const fetchHealth = t.mock.method(globalThis, "fetch", async () => new Response());

  const response = await start();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), external);
  assert.equal(fetchHealth.mock.callCount(), 1);
  assert.equal(fetchHealth.mock.calls[0].arguments[0], `${url}/health`);
  assert.equal(exec.mock.callCount(), 0);
  assert.equal(headroomSpawns(), 0);
  assert.equal(fs.existsSync(proxyDir), false);

  const stopped = await stop();
  assert.equal(stopped.status, 409);
  assert.deepEqual(await stopped.json(), { stopped: false, reason: "not_running" });
  assert.equal(kill.mock.callCount(), 0);
});

test("only local callers can Start a healthy loopback proxy without the CLI", async (t) => {
  mockProcess(t);
  t.mock.method(globalThis, "fetch", async () => new Response());

  const local = await getHeadroomStatus(url);
  assert.equal(local.installed, false);
  assert.equal(local.running, true);
  assert.equal(local.canStart, true);

  const remote = await getHeadroomStatus(url, { allowLocalProbe: false });
  assert.equal(remote.running, true);
  assert.equal(remote.canStart, false);
});

test("Start reuses the proxy that became healthy as the spawned child exited", async (t) => {
  const { kill, headroomSpawns } = mockProcess(t, true);
  const fetchHealth = t.mock.method(globalThis, "fetch", async () => new Response());
  fetchHealth.mock.mockImplementationOnce(async () => new Response(null, { status: 503 }));

  const response = await start();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), external);
  assert.deepEqual(
    fetchHealth.mock.calls.map((call) => call.arguments[0]),
    [`${url}/health`, `${url}/health`]
  );
  assert.equal(headroomSpawns(), 1);
  assert.equal(fs.existsSync(pidFile), false);
  assert.equal((await stop()).status, 409);
  assert.equal(kill.mock.callCount(), 0);
});

test("Start reports the early exit if the local proxy stays unhealthy", async (t) => {
  const { headroomSpawns } = mockProcess(t, true);
  const fetchHealth = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 503 })
  );

  const response = await start();
  assert.equal(response.status, 500);
  assert.match((await response.json()).error.message, /headroom proxy exited early/);
  assert.equal(fetchHealth.mock.callCount(), 2);
  assert.equal(headroomSpawns(), 1);
  assert.equal(fs.existsSync(pidFile), false);
});

test(
  "Start preserves an existing managed proxy even if the CLI is gone",
  { skip: os.platform() !== "linux" && "reads the proxy identity from /proc" },
  async (t) => {
    const { exec, headroomSpawns } = mockProcess(t);
    // A PID file only counts when that process is a Headroom proxy on the configured port.
    const readFile = fsPromises.readFile;
    t.mock.method(fsPromises, "readFile", (file: unknown, ...rest: unknown[]) =>
      file === "/proc/12345/cmdline"
        ? Promise.resolve(["headroom", "proxy", "--port", "9878", ""].join("\0"))
        : (readFile as (...args: unknown[]) => Promise<unknown>)(file, ...rest)
    );
    syncBuiltinESMExports();
    const fetchHealth = t.mock.method(globalThis, "fetch", async () => new Response());
    fs.mkdirSync(proxyDir, { recursive: true });
    fs.writeFileSync(pidFile, "12345");
    t.after(() => fs.unlinkSync(pidFile));

    const response = await start();
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true, pid: 12345, alreadyRunning: true });
    assert.equal(exec.mock.callCount(), 0);
    assert.equal(headroomSpawns(), 0);
    assert.equal(fetchHealth.mock.callCount(), 0);
    assert.equal(fs.readFileSync(pidFile, "utf8"), "12345");
  }
);
