import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { createRequire } from "node:module";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import test, { type TestContext } from "node:test";

const require = createRequire(import.meta.url);
const {
  createIdleInstaller,
  resolveProfilePath,
  hasLocalActivity,
  supportsIdleInstall,
} = require("../../electron/lib/idleInstall.js");

function fixture(t: TestContext, supported = true) {
  const dir = mkdtempSync(path.join(tmpdir(), "نمونه پروژه "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const statePath = path.join(dir, "desktop-updates.json");
  const clock = { ms: 0, idle: 999, work: false, installs: 0, fail: false };
  let sample = async () => !clock.work;
  const create = () =>
    createIdleInstaller({
      statePath,
      now: () => clock.ms,
      idleSeconds: () => clock.idle,
      sample: () => sample(),
      supported: () => supported,
      version: "3.8.56",
      install: () => {
        clock.installs++;
        if (clock.fail) throw new Error("private path");
      },
    });
  const controller = create();
  controller.downloaded("3.8.57");
  async function advance(seconds: number) {
    for (let i = 0; i < seconds; i++) {
      clock.ms += 1000;
      await controller.tick();
    }
    return controller.snapshot();
  }
  return {
    controller,
    create,
    clock,
    advance,
    statePath,
    dir,
    setSample: (next: () => Promise<boolean>) => {
      sample = next;
    },
  };
}

const enabled = { enabled: true, minutes: 1 };

test("manual by default, persists only valid opt-in settings and waits for two quiet clocks", async (t) => {
  const { controller, create, advance, clock } = fixture(t);
  assert.equal(controller.snapshot().enabled, false);
  await advance(100);
  assert.equal(clock.installs, 0);
  assert.throws(() => controller.configure({ enabled: "true", minutes: 1 }));
  assert.throws(() => controller.configure({ enabled: true, minutes: 0 }));
  controller.configure(enabled);
  assert.equal(create().snapshot().enabled, true);
  clock.idle = 4;
  assert.equal((await advance(100)).seconds, null);
  clock.idle = 62;
  clock.work = true;
  assert.equal((await advance(100)).seconds, null);
  clock.work = false;
  assert.equal((await advance(59)).seconds, null);
  assert.equal((await advance(1)).seconds, 30);
  clock.work = true;
  assert.equal((await advance(1)).seconds, null);
  assert.equal(clock.installs, 0);
  clock.work = false;
  await advance(95);
  assert.equal(clock.installs, 1);
});

test("Later persists for this download and prevents an automatic restart even after a relaunch", async (t) => {
  const { controller, advance, create, clock } = fixture(t);
  controller.configure(enabled);
  await advance(70);
  controller.later();
  assert.equal((await advance(180)).deferred, true);
  const restarted = create();
  restarted.downloaded("3.8.57");
  assert.equal(restarted.snapshot().deferred, true);
  restarted.downloaded("3.8.58");
  assert.equal(restarted.snapshot().deferred, false);
  assert.equal(clock.installs, 0);
});

test("the last check sees work that starts during the last second, including pending IPC cancellation", async (t) => {
  const { controller, clock, advance, setSample } = fixture(t);
  controller.configure(enabled);
  await advance(89);
  let reads = 0;
  setSample(async () => ++reads === 1);
  await advance(1);
  assert.equal(reads, 2);
  assert.equal(clock.installs, 0);
  setSample(async () => true);
  await advance(89);
  setSample(async () => {
    controller.later();
    return true;
  });
  await advance(1);
  assert.equal(clock.installs, 0);
});

test("an external router, unresponsive renderer, store or unsupported edition cannot trigger installation", async (t) => {
  assert.equal(supportsIdleInstall({ platform: "win32", storeEdition: true }), false);
  assert.equal(
    supportsIdleInstall({ platform: "win32", remoteServerUrl: "https://example.org" }),
    false
  );
  assert.equal(
    supportsIdleInstall({ platform: "win32", env: { PORTABLE_EXECUTABLE_FILE: "package.exe" } }),
    false
  );
  assert.equal(supportsIdleInstall({ platform: "linux", env: {} }), false);
  assert.equal(
    supportsIdleInstall({ platform: "linux", env: { APPIMAGE: "OmniRoute.AppImage" } }),
    true
  );
  const { controller, clock, advance } = fixture(t, false);
  assert.throws(() => controller.configure(enabled));
  await advance(120);
  assert.equal(clock.installs, 0);
  const probe = fixture(t);
  probe.controller.configure(enabled);
  probe.setSample(async () => {
    throw new Error("timeout");
  });
  await probe.advance(120);
  assert.equal(probe.clock.installs, 0);
});

test("relaunch requires the exact running version and verified readiness, with no retry loop", async (t) => {
  const { controller, advance, create, statePath } = fixture(t);
  controller.configure(enabled);
  await advance(91);
  const interrupted = create();
  assert.equal(interrupted.verify("3.8.57", false), false);
  assert.equal(interrupted.verify("3.8.56", true), false);
  assert.equal(interrupted.snapshot().enabled, false);
  assert.equal(interrupted.snapshot().recovery.version, "3.8.57");
  assert.match(readFileSync(statePath, "utf8"), /3\.8\.56/);
  const ready = create();
  assert.equal(ready.verify("3.8.57", true), true);
  assert.equal(ready.snapshot().verified, "3.8.57");
  assert.equal(create().snapshot().recovery, null);
});

test("failed installation retains a repair record and blocks automatic retries", async (t) => {
  const { controller, advance, create, statePath, clock } = fixture(t);
  clock.fail = true;
  controller.configure(enabled);
  await advance(180);
  assert.equal(clock.installs, 1);
  assert.equal(create().snapshot().enabled, false);
  assert.equal(create().snapshot().recovery.version, "3.8.57");
  assert.doesNotMatch(readFileSync(statePath, "utf8"), /private path/);
});

test("Windows and WSL paths retain spaces and Unicode, foreign paths never become relative profiles", (t) => {
  const windows = "G:\\Program Files\\Portable\\Scripts\\نمونه پروژه";
  const linux = "/mnt/g/Program Files/Portable/Scripts/نمونه پروژه";
  assert.equal(resolveProfilePath(windows, "win32"), windows);
  assert.equal(resolveProfilePath(linux, "linux"), linux);
  assert.throws(() => resolveProfilePath(windows, "linux"));
  assert.throws(() => resolveProfilePath(linux, "win32"));
  const { dir } = fixture(t);
  assert.equal(hasLocalActivity(dir), false);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  for (const job of ["scheduled", "approval", "worktree", "tool"]) {
    const file = path.join(folder, job);
    writeFileSync(file, "", "utf8");
    assert.equal(hasLocalActivity(dir), true);
    rmSync(file);
  }
});

test("rejects stale responses, replies from another port or window and malformed activity", async () => {
  const { checkChild, checkDashboard } = require("../../electron/lib/idleProbes.js");
  const child = Object.assign(new EventEmitter(), {
    connected: true,
    killed: false,
    exitCode: null,
    send: ({ seq }: { seq: number }) => {
      const reply = { type: "omniroute:idle-state", seq, port: 20128, busy: false, quietMs: 3000 };
      child.emit("message", { ...reply, seq: seq - 1 });
      child.emit("message", { ...reply, port: 20129 });
      child.emit("message", { ...reply, busy: "false" });
    },
  });
  assert.equal(await checkChild(child, 20128), false);
  assert.equal(child.listenerCount("message"), 0);
  const ipc = new EventEmitter();
  const contents = {
    send: (_channel: string, { seq }: { seq: number }) => {
      ipc.emit("idle-report", false, { seq, busy: false });
      ipc.emit("idle-report", true, { seq, busy: true });
    },
  };
  assert.equal(await checkDashboard(ipc, contents, (local: boolean) => local), false);
  assert.equal(ipc.listenerCount("idle-report"), 0);
});

test("disabling and suspension interrupt the countdown, leaving manual installation available", async (t) => {
  const { controller, clock, advance } = fixture(t);
  controller.configure(enabled);
  await advance(80);
  clock.ms += 600000;
  assert.equal((await advance(1)).seconds, null);
  await advance(70);
  controller.configure({ ...enabled, enabled: false });
  await advance(100);
  assert.equal(clock.installs, 0);
  await Promise.all([controller.manual(), controller.manual()]);
  assert.equal(clock.installs, 1);
});

test("corrupt update preferences remain untouched and block unattended installation", (t) => {
  const { create, statePath } = fixture(t);
  writeFileSync(statePath, "unfinished", "utf8");
  const restarted = create();
  assert.equal(restarted.snapshot().invalid, true);
  assert.throws(() => restarted.configure(enabled));
  assert.equal(readFileSync(statePath, "utf8"), "unfinished");
});
