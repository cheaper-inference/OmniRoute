/**
 * Closing the Funnel ends a tailscaled only when OmniRoute can prove that it started it. Every
 * other Tailscale on the machine keeps running.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  addEntry,
  assertNothingBlocked,
  fake,
  isPublic,
  ownDaemonArgs,
  ownSocket,
  pidFile,
  processLine,
  publicEntry,
  readState,
  realSpawnSync,
  removeDataDir,
  resetFake,
  startOwnDaemon,
  tailscaleDir,
  webEntry,
  writeState,
} from "../helpers/fakeTailscale.ts";

const core = await import("../../src/lib/db/core.ts");
const mitmManager = await import("../../src/mitm/manager.ts");
const tunnel = await import("../../src/lib/tailscaleTunnel.ts");
const { readProcess } = await import("../../src/lib/tailscale/ownership.ts");

/** Above the highest PID Linux gives, so it can never be a real process. */
const PID = 5_000_001;
const PASSWORD = "test-only-password";

test.beforeEach(() => {
  mitmManager.clearCachedPassword();
  resetFake();
});
test.afterEach(assertNothingBlocked);
test.after(() => {
  core.resetDbInstance();
  mitmManager.clearCachedPassword();
  removeDataDir();
});

function assertRecordKept() {
  assert.equal(readState().daemonPid, PID);
  assert.equal(fs.existsSync(pidFile), true);
}

test("a Tailscale that OmniRoute did not start keeps running", async () => {
  fake.config = publicEntry(20128);

  const result = await tunnel.disableTailscaleTunnel({ sudoPassword: PASSWORD });

  assert.equal(isPublic(), false);
  assert.equal(result.daemon, "not_ours");
  assert.deepEqual([fake.signals, fake.sudo], [[], []]);
});

test("ends the tailscaled OmniRoute started and then forgets it", async () => {
  startOwnDaemon(PID);
  fake.config = publicEntry(20128);

  const result = await tunnel.disableTailscaleTunnel();

  assert.equal(result.daemon, "stopped");
  assert.deepEqual(fake.signals, [`SIGTERM:${PID}`]);
  assert.equal(readState().daemonPid, null);
  assert.equal(fs.existsSync(pidFile), false);
  assert.equal(fs.existsSync(ownSocket), false);
});

test("forgets a recorded tailscaled that is no longer running", async () => {
  startOwnDaemon(PID);
  fake.processes.clear();
  fake.systemDaemon = true;

  const result = await tunnel.disableTailscaleTunnel();

  assert.equal(result.daemon, "not_ours");
  assert.equal(fs.existsSync(pidFile), false);
});

const [program, socketArg, stateArg] = ownDaemonArgs();
for (const [name, process, record] of [
  ["another program", { args: ["/usr/bin/sleep", "60"] }, {}],
  ["the paths inside a longer argument", { args: [program, `${socketArg} ${stateArg}`] }, {}],
  ["another program with the same options", { args: ["/usr/bin/other", socketArg, stateArg] }, {}],
  ["one more option", { args: [...ownDaemonArgs(), "--tun=userspace-networking"] }, {}],
  [
    "one more option and no recorded start time",
    {
      args: [...ownDaemonArgs(), "--tun=userspace-networking"],
    },
    { daemonStartTime: null },
  ],
  ["another start time", { startTime: "9999" }, {}],
  ["a process that cannot be read", { hidden: true }, {}],
  ["another recorded PID", {}, { daemonPid: PID + 1 }],
] as const) {
  test(`sends no signal when the recorded PID is ${name}`, async () => {
    startOwnDaemon(PID, process as never, record);

    const result = await tunnel.disableTailscaleTunnel({ sudoPassword: PASSWORD });

    assert.equal(result.daemon, "unverified");
    assert.deepEqual([fake.signals, fake.sudo], [[], []]);
    assert.equal(fs.existsSync(pidFile), true);
  });
}

test("ends a tailscaled started by a version that recorded no start time", async () => {
  startOwnDaemon(PID, {}, { daemonStartTime: undefined });

  const result = await tunnel.disableTailscaleTunnel();

  assert.equal(result.daemon, "stopped");
});

test("without a password the Funnel closes and the answer says what is missing", async () => {
  startOwnDaemon(PID, { root: true });
  fake.config = publicEntry(20128);

  const result = await tunnel.disableTailscaleTunnel();

  assert.equal(result.success, true);
  assert.equal(isPublic(), false);
  assert.equal(result.daemon, "needs_password");
  assertRecordKept();
});

test("with a password only the recorded PID gets the signal, and no shell runs", async () => {
  startOwnDaemon(PID, { root: true });

  const result = await tunnel.disableTailscaleTunnel({ sudoPassword: PASSWORD });

  assert.equal(result.daemon, "stopped");
  assert.deepEqual(fake.signals, [`root:-TERM:${PID}`]);
  assert.doesNotMatch(JSON.stringify(fake.sudo), /"sh"|test-only-password/);
  assert.doesNotMatch(JSON.stringify(result), /test-only-password/);
});

test("keeps the record when the process does not end", async () => {
  startOwnDaemon(PID, { ignoresTerm: true });

  const result = await tunnel.disableTailscaleTunnel();

  assert.equal(result.daemon, "unverified");
  assert.deepEqual(fake.signals, [`SIGTERM:${PID}`]);
  assertRecordKept();
});

for (const [name, config] of [
  ["another port", { TCP: { "8443": { HTTPS: true } } }],
  ["OmniRoute's own private entry", webEntry(20128)],
] as const) {
  test(`keeps the tailscaled running while it still serves ${name}`, async () => {
    startOwnDaemon(PID);
    fake.config = structuredClone(config);

    const result = await tunnel.disableTailscaleTunnel({ sudoPassword: PASSWORD });

    assert.equal(result.daemon, "kept_in_use");
    assert.deepEqual([fake.signals, fake.sudo], [[], []]);
    assertRecordKept();
  });
}

test("talks to the tailscaled OmniRoute started even if another socket exists", async () => {
  startOwnDaemon(PID);
  fake.systemDaemon = true;
  addEntry("/", { Proxy: "http://127.0.0.1:20128" });

  await tunnel.disableTailscaleTunnel();

  assert.deepEqual([...new Set(fake.sockets.slice(0, 1))], [ownSocket]);
});

test("the Windows service is never stopped", async () => {
  fake.platform = "win32";
  fake.config = publicEntry(20128);
  writeState({ daemonPid: PID });
  fs.writeFileSync(pidFile, String(PID));

  const result = await tunnel.disableTailscaleTunnel();

  assert.equal(result.daemon, "not_ours");
  assert.equal(isPublic(), false);
  assert.deepEqual([fake.signals, fake.sudo], [[], []]);
});

test("on macOS the whole ps line must match the one written at the start", async () => {
  fake.platform = "darwin";
  const started = { startTime: "Mon Dec 28 10:00:00 2026" };
  startOwnDaemon(PID, started, { daemonStartTime: undefined });
  assert.equal((await tunnel.disableTailscaleTunnel()).daemon, "unverified");
  assert.deepEqual(fake.signals, []);

  const line = (startOwnDaemon(PID, started), processLine(PID));
  startOwnDaemon(PID, started, { daemonStartTime: undefined, daemonCommandLine: line });
  assert.equal((await tunnel.disableTailscaleTunnel()).daemon, "stopped");
  assert.deepEqual(fake.signals, [`SIGTERM:${PID}`]);
});

test("on macOS a process that ps cannot read gets no signal", async () => {
  fake.platform = "darwin";
  startOwnDaemon(PID);
  startOwnDaemon(PID, { hidden: true }, { daemonCommandLine: processLine(PID) });

  const result = await tunnel.disableTailscaleTunnel({ sudoPassword: PASSWORD });

  assert.equal(result.daemon, "unverified");
  assert.deepEqual([fake.signals, fake.sudo], [[], []]);
  assert.equal(await readProcess(PID, undefined as never), null, "no reader, no proof");
});

for (const shell of ["bash", "dash"]) {
  const found = realSpawnSync(shell, ["-c", "exit 0"]).status === 0;
  test(
    `the PID written at the start is the one of tailscaled with ${shell}`,
    { skip: !found },
    async () => {
      fake.systemDaemon = false;
      fake.backend = null;
      const daemon = process.env.TAILSCALED_BIN as string;
      const itsPid = path.join(tailscaleDir, "its-own.pid");
      // Not Tailscale: a script that writes down its own PID and ends.
      fs.writeFileSync(daemon, `#!/bin/sh\necho $$ > '${itsPid}'\n`);
      fs.chmodSync(daemon, 0o755);
      fake.onRootShell = (command) => {
        realSpawnSync(shell, ["-c", command]);
        for (let i = 0; i < 100 && !fs.existsSync(itsPid); i += 1) realSpawnSync("sleep", ["0.05"]);
        fake.backend = "Running";
      };

      await tunnel.startTailscaleDaemon({ sudoPassword: PASSWORD });

      const written = fs.readFileSync(pidFile, "utf8").trim();
      assert.equal(written, fs.readFileSync(itsPid, "utf8").trim());
      assert.equal(readState().daemonPid, Number(written));
    }
  );
}

test("the start time is written down when OmniRoute starts tailscaled", async () => {
  fake.systemDaemon = false;
  fake.backend = null;
  fake.onRootShell = () => {
    startOwnDaemon(
      PID,
      { args: ownDaemonArgs(), startTime: "777" },
      { daemonStartTime: undefined }
    );
    fake.backend = "Running";
  };

  await tunnel.startTailscaleDaemon({ sudoPassword: PASSWORD });

  assert.equal(readState().daemonPid, PID);
  assert.equal(readState().daemonStartTime, "777");
});
