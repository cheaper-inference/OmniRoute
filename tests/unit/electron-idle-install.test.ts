import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { createRequire } from "node:module";
import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { hostname, tmpdir } from "node:os";
import test, { type TestContext } from "node:test";

const require = createRequire(import.meta.url);
const {
  createIdleInstaller,
  resolveProfilePath,
  hasLocalActivity,
  supportsIdleInstall,
  usesIdleUpdatePolicy,
  installWithUpdatePolicy,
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
  t.after(() => controller.releaseRestart());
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

test("forced shutdown waits for exit and bounds both the graceful and forced phases", async (t) => {
  const { waitForChildExit } = require("../../electron/lib/idleProbes.js");
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const child = Object.assign(new EventEmitter(), { exitCode: null, signalCode: null });
  let kills = 0;
  let finished = false;
  const result = waitForChildExit(child, () => kills++, 50).then((ok: boolean) => {
    finished = true;
    return ok;
  });
  t.mock.timers.tick(50);
  await Promise.resolve();
  assert.equal(kills, 1);
  assert.equal(finished, false);
  child.emit("exit");
  assert.equal(await result, true);
  assert.equal(child.listenerCount("exit"), 0);
  const stalled = waitForChildExit(child, () => kills++, 50);
  t.mock.timers.tick(50);
  t.mock.timers.tick(50);
  assert.equal(await stalled, false);
  assert.equal(child.listenerCount("exit"), 0);
});

test("manual update eligibility follows the local main frame, independent of a running child", () => {
  const { matchesDashboard } = require("../../electron/lib/idleProbes.js");
  const url = "http://localhost:20128";
  const frame = { url: url + "/dashboard" };
  const sender = { mainFrame: frame };
  assert.equal(matchesDashboard({ sender, senderFrame: frame }, sender, url), true);
  assert.equal(matchesDashboard({ sender, senderFrame: { ...frame } }, sender, url), false);
  assert.equal(matchesDashboard({ sender: {}, senderFrame: frame }, sender, url), false);
  assert.equal(
    matchesDashboard({ sender, senderFrame: frame }, sender, "http://localhost:2012"),
    false
  );
});

test("unsupported formats and remote dashboards retain the legacy manual and quit-install paths", async (t) => {
  const { controller } = fixture(t);
  let legacy = 0;
  let guarded = 0;
  const install = (supported: boolean) =>
    installWithUpdatePolicy(
      { ...controller.snapshot(), supported },
      () => legacy++,
      () => guarded++
    );

  assert.equal(usesIdleUpdatePolicy(controller.snapshot()), false);
  install(true);
  controller.configure(enabled);
  assert.equal(usesIdleUpdatePolicy(controller.snapshot()), true);
  install(true);
  for (const options of [
    { platform: "linux", env: {} },
    { platform: "win32", env: { PORTABLE_EXECUTABLE_FILE: "portable.exe" } },
    { platform: "darwin", remoteServerUrl: "https://router.example" },
  ]) {
    const supported = supportsIdleInstall(options);
    assert.equal(supported, false);
    assert.equal(usesIdleUpdatePolicy({ ...controller.snapshot(), supported }), false);
    install(supported);
  }
  assert.equal(legacy, 4);
  assert.equal(guarded, 1);
  controller.later();
  controller.configure({ ...enabled, enabled: false });
  assert.equal(usesIdleUpdatePolicy(controller.snapshot()), true);
  controller.downloaded("3.8.58");
  assert.equal(usesIdleUpdatePolicy(controller.snapshot()), false);
  const { matchesDashboard } = require("../../electron/lib/idleProbes.js");
  const url = "https://router.example";
  const frame = { url: url + "/dashboard" };
  const sender = { mainFrame: frame };
  assert.equal(matchesDashboard({ sender, senderFrame: frame }, sender, url), true);
  assert.equal(matchesDashboard({ sender, senderFrame: frame }, sender, url + ".evil"), false);
});
test("verification requires a dashboard reply but a busy dashboard is still loaded", async () => {
  const { checkDashboard } = require("../../electron/lib/idleProbes.js");
  const ipc = new EventEmitter();
  const contents = {
    send: (_channel: string, { seq }: { seq: number }) => {
      ipc.emit("idle-report", true, { seq, busy: true });
    },
  };
  assert.equal(await checkDashboard(ipc, contents, () => true, true), true);
  assert.equal(await checkDashboard(ipc, contents, () => true), false);
  assert.equal(
    await checkDashboard(
      ipc,
      {
        send: () => {
          throw new Error("load failed");
        },
      },
      () => true,
      true
    ),
    false
  );
});

test("postponing through quit and switching from idle to normal quit-install remain distinct", async (t) => {
  const { controller, clock, create } = fixture(t);
  assert.equal(controller.shouldInstallOnQuit(), true);
  controller.configure(enabled);
  assert.equal(controller.shouldInstallOnQuit(), false);
  controller.configure({ ...enabled, enabled: false });
  assert.equal(controller.shouldInstallOnQuit(), true);
  controller.later();
  assert.equal(controller.shouldInstallOnQuit(), false);
  controller.downloaded("3.8.58");
  assert.equal(controller.shouldInstallOnQuit(), true);
  await controller.manual(true);
  assert.equal(clock.installs, 1);
  assert.equal(controller.shouldInstallOnQuit(), false);
  const failed = create();
  failed.downloaded("3.8.58");
  assert.equal(failed.shouldInstallOnQuit(), false);
  const main = readFileSync(new URL("../../electron/main.js", import.meta.url), "utf8");
  assert.match(main, /autoUpdater\.autoInstallOnAppQuit = !usesIdleUpdatePolicy\(status\)/);
  assert.match(main, /function localDashboard\(event\) \{\n  return idleSupported\(\) && updateDashboard\(event\);/);
  for (const channel of ["check-for-updates", "download-update", "install-update"]) {
    assert.match(main, new RegExp('ipcMain.handle\\("' + channel + '"[\\s\\S]{0,100}updateDashboard\\(event\\)'));
  }
});

test("only confirmed dead delegated owners stop blocking unattended installation", (t) => {
  const { dir } = fixture(t);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  const marker = path.join(folder, "delegation-123-96dd8f41-cd31-45c4-bdd4-20eeca4ce079");
  writeFileSync(marker, "", "utf8");
  const gone = () => {
    throw Object.assign(new Error("gone"), { code: "ESRCH" });
  };
  assert.equal(
    hasLocalActivity(dir, () => true),
    true
  );
  assert.equal(
    hasLocalActivity(dir, () => {
      throw Object.assign(new Error("unknown"), { code: "EPERM" });
    }),
    true
  );
  assert.equal(hasLocalActivity(dir, gone), false);
  assert.equal(readFileSync(marker, "utf8"), "");
  writeFileSync(path.join(folder, "delegation-123-malformed"), "", "utf8");
  assert.equal(hasLocalActivity(dir, gone), true);
});

test("a failed recovery write prevents installation and repeated attempts on quit", async (t) => {
  const { controller, clock, statePath } = fixture(t);
  mkdirSync(statePath);
  await controller.manual(true);
  assert.equal(clock.installs, 0);
  assert.equal(controller.shouldInstallOnQuit(), false);
  assert.equal(controller.snapshot().recovery?.version, "3.8.57");
});

const uuid = "96dd8f41-cd31-45c4-bdd4-20eeca4ce079";

test("owner records release only conclusively abandoned worktree, media and admission holds", (t) => {
  const { dir } = fixture(t);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  const gone = () => {
    throw Object.assign(new Error("gone"), { code: "ESRCH" });
  };
  for (const prefix of ["media", "admission"]) {
    const file = path.join(folder, prefix + "-123-" + uuid);
    writeFileSync(file, prefix === "admission" ? "1" : "");
    assert.equal(
      hasLocalActivity(dir, () => true),
      true
    );
    assert.equal(hasLocalActivity(dir, gone), false);
    rmSync(file);
  }
  const operation = "a".repeat(64);
  const claim = path.join(folder, "worktree-" + operation);
  mkdirSync(claim);
  const file = path.join(claim, uuid);
  const host = createHash("sha256")
    .update(JSON.stringify([process.platform, hostname()]))
    .digest("hex");
  const record = {
    version: 1,
    generation: uuid,
    operation,
    pid: 123,
    host,
    start: null,
    phase: "transfer",
  };
  writeFileSync(file, JSON.stringify(record));
  assert.equal(
    hasLocalActivity(dir, () => true),
    true
  );
  assert.equal(hasLocalActivity(dir, gone), false);
  for (const change of [
    { generation: "wrong" },
    { operation: "wrong" },
    { version: 2 },
    { pid: -1 },
  ]) {
    writeFileSync(file, JSON.stringify({ ...record, ...change }));
    assert.equal(hasLocalActivity(dir, gone), true);
  }
  rmSync(claim, { recursive: true });
  writeFileSync(path.join(folder, uuid + ".worktree"), "");
  assert.equal(hasLocalActivity(dir, gone), true);
});

test("an unseen scheduled approval survives navigation until resolution and a fresh idle interval", async (t) => {
  const { dir, controller, clock, advance, create } = fixture(t);
  controller.configure(enabled);
  await advance(70);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  const marker = path.join(folder, "schedule-" + "a".repeat(32) + "-" + "b".repeat(32));
  writeFileSync(marker, "1");
  assert.equal((await advance(100)).seconds, null);
  assert.equal(clock.installs, 0);
  const restarted = create();
  restarted.downloaded("3.8.57");
  for (let i = 0; i < 120; ++i) {
    clock.ms += 1000;
    await restarted.tick();
  }
  assert.equal(clock.installs, 0);
  rmSync(marker);
  await advance(1);
  assert.equal((await advance(59)).seconds, null);
  assert.equal((await advance(1)).seconds, 30);
  assert.equal(clock.installs, 0);
  await advance(30);
  assert.equal(clock.installs, 1);
});

test("a short media stage between idle polls resets the countdown", async (t) => {
  const { dir, controller, clock, advance } = fixture(t);
  controller.configure(enabled);
  await advance(89);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  const marker = path.join(folder, "media-" + process.pid + "-" + uuid);
  writeFileSync(marker, "");
  rmSync(marker);
  assert.equal((await advance(1)).seconds, null);
  assert.equal(clock.installs, 0);
});

test("a restart holds admission before the last probe, then frees it on Later and failed installation", async (t) => {
  const { dir, controller, clock, advance, setSample } = fixture(t);
  controller.configure(enabled);
  await advance(89);
  const gate = path.join(dir, "desktop-restart");
  let reads = 0;
  let denied = false;
  setSample(async () => {
    if (++reads === 2) {
      denied =
        existsSync(gate) && readdirSync(gate).some((entry) => entry.startsWith(process.pid + "-"));
      controller.later();
    }
    return true;
  });
  await advance(1);
  assert.equal(denied, true);
  assert.deepEqual(readdirSync(gate), []);
  assert.equal(clock.installs, 0);
  controller.downloaded("3.8.58");
  clock.fail = true;
  await advance(91);
  assert.equal(clock.installs, 1);
  assert.deepEqual(readdirSync(gate), []);
});

test("a scheduled claim published during final validation wins before any restart or server shutdown", async (t) => {
  const { dir, controller, clock, advance, setSample } = fixture(t);
  controller.configure(enabled);
  await advance(89);
  const folder = path.join(dir, "desktop-activity");
  let reads = 0;
  setSample(async () => {
    if (++reads === 2) {
      mkdirSync(folder);
      writeFileSync(path.join(folder, "admission-" + process.pid + "-" + uuid), "");
    }
    return true;
  });
  await advance(1);
  assert.equal(clock.installs, 0);
  assert.equal(controller.snapshot().recovery, null);
  assert.deepEqual(readdirSync(path.join(dir, "desktop-restart")), []);
  await controller.manual(true);
  assert.equal(clock.installs, 0);
  assert.equal(controller.shouldInstallOnQuit(), false);
});

test("an opaque marker asks for review, and the packaged Electron entry includes the reader", async (t) => {
  const { dir, advance, controller } = fixture(t);
  controller.configure(enabled);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  const marker = path.join(folder, uuid + ".worktree");
  writeFileSync(marker, "");
  assert.equal((await advance(91)).activityReview, true);
  assert.equal(readFileSync(marker, "utf8"), "");
  rmSync(marker);
  assert.equal((await advance(1)).activityReview, false);
  const pkg = require("../../electron/package.json");
  assert.ok(pkg.build.files.includes("lib/idleActivity.js"));
  assert.equal(supportsIdleInstall({ platform: "win32", env: {}, storeEdition: false }), true);
  assert.equal(supportsIdleInstall({ platform: "darwin", env: {}, storeEdition: true }), false);
});

test("a worker disappearing without unlink restarts a full idle period from observed death", async (t) => {
  const { dir, clock, controller, advance } = fixture(t);
  const folder = path.join(dir, "desktop-activity");
  mkdirSync(folder);
  writeFileSync(path.join(folder, "admission-123-" + uuid), "1");
  let alive = true;
  const kill = process.kill.bind(process);
  t.mock.method(process, "kill", (pid: number, signal: NodeJS.Signals | number) => {
    if (pid !== 123 || signal !== 0) return kill(pid, signal);
    if (alive) return true;
    throw Object.assign(new Error("gone"), { code: "ESRCH" });
  });
  controller.configure(enabled);
  await advance(100);
  alive = false;
  assert.equal((await advance(60)).seconds, null);
  assert.equal((await advance(1)).seconds, 30);
  assert.equal(clock.installs, 0);
  await advance(30);
  assert.equal(clock.installs, 1);
});
