import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

import { createPidTracker, pidAlive, waitFor } from "./_fixtures/gateway/harness.mjs";

const posix = process.platform !== "win32";

function spawnNode(source: string) {
  const child = spawn(process.execPath, ["-e", source], { stdio: ["ignore", "pipe", "ignore"] });
  const ready = new Promise<void>((resolve) => child.stdout!.once("data", () => resolve()));
  return { child, ready };
}

test("stopAll lets a process that exits by itself go without any signal", async () => {
  const { child, ready } = spawnNode(
    "process.stdout.write('r'); setTimeout(() => process.exit(0), 300);"
  );
  await ready;
  const tracker = createPidTracker();
  tracker.track(child.pid);
  const forced = await tracker.stopAll({ exitMs: 3000, termMs: 1000 });
  assert.deepEqual(forced, []);
  assert.equal(await waitFor(() => child.exitCode !== null || child.signalCode !== null), true);
  assert.equal(child.exitCode, 0, "exited on its own, not by a signal");
});

test("stopAll sends SIGTERM before any SIGKILL", { skip: !posix }, async () => {
  const { child, ready } = spawnNode(
    "process.on('SIGTERM', () => process.exit(7)); process.stdout.write('r'); setInterval(() => {}, 1000);"
  );
  await ready;
  const tracker = createPidTracker();
  tracker.track(child.pid);
  const forced = await tracker.stopAll({ exitMs: 100, termMs: 3000 });
  assert.deepEqual(forced, []);
  await waitFor(() => child.exitCode !== null);
  assert.equal(child.exitCode, 7, "the SIGTERM handler ran and exited cleanly");
});

test(
  "stopAll SIGKILLs a process that ignores SIGTERM and reports it",
  { skip: !posix },
  async () => {
    const { child, ready } = spawnNode(
      "process.on('SIGTERM', () => {}); process.stdout.write('r'); setInterval(() => {}, 1000);"
    );
    await ready;
    const tracker = createPidTracker();
    tracker.track(child.pid);
    const forced = await tracker.stopAll({ exitMs: 100, termMs: 300 });
    assert.deepEqual(forced, [child.pid]);
    assert.equal(await waitFor(() => !pidAlive(child.pid)), true);
    assert.equal(child.signalCode ?? (await waitFor(() => child.signalCode)), "SIGKILL");
  }
);

test(
  "stopAll resumes a SIGSTOPped process so its SIGTERM is delivered",
  { skip: !posix },
  async () => {
    const { child, ready } = spawnNode("process.stdout.write('r'); setInterval(() => {}, 1000);");
    await ready;
    child.kill("SIGSTOP");
    const tracker = createPidTracker();
    tracker.track(child.pid);
    const forced = await tracker.stopAll({ exitMs: 100, termMs: 3000 });
    assert.deepEqual(forced, []);
    assert.equal(child.signalCode ?? (await waitFor(() => child.signalCode)), "SIGTERM");
  }
);
