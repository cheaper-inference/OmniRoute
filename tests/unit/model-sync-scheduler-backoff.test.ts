import assert from "node:assert/strict";
import test from "node:test";

import { CloudSyncScheduler } from "../../src/shared/services/cloudSyncScheduler.ts";

test("cloud scheduler backs off to ten seconds and stops retrying after recovery", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const scheduler = new CloudSyncScheduler("fixture");
  let attempts = 0;
  const result = { synced: true };
  scheduler.sync = async () => {
    attempts++;
    if (attempts < 6) throw new Error("temporarily unavailable");
    return result;
  };

  const pending = scheduler.syncWithRetry(7);
  for (const [index, delay] of [2000, 4000, 8000, 10000, 10000].entries()) {
    await Promise.resolve();
    t.mock.timers.tick(delay - 1);
    await Promise.resolve();
    assert.equal(attempts, index + 1);
    t.mock.timers.tick(1);
    await Promise.resolve();
    assert.equal(attempts, index + 2);
  }
  assert.equal(await pending, result);
  assert.equal(attempts, 6);
});

test("cloud scheduler returns null on the last failure without a further delay", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const scheduler = new CloudSyncScheduler("fixture");
  let attempts = 0;
  scheduler.sync = async () => {
    attempts++;
    throw new Error("unavailable");
  };
  const pending = scheduler.syncWithRetry(2);
  await Promise.resolve();
  t.mock.timers.tick(2000);
  assert.equal(await pending, null);
  assert.equal(attempts, 2);
});

test("cloud scheduler starts once and keeps periodic ticks after the initial sync", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const scheduler = new CloudSyncScheduler("fixture", 1);
  t.after(() => scheduler.stop());
  const sync = t.mock.method(scheduler, "sync", async () => null);
  await scheduler.start();
  await scheduler.start();
  t.mock.timers.tick(29999);
  assert.equal(sync.mock.callCount(), 0);
  t.mock.timers.tick(1);
  assert.equal(sync.mock.callCount(), 1);
  assert.equal(scheduler.startupTimer, null);
  assert.equal(scheduler.isRunning(), true);
  t.mock.timers.tick(30000);
  assert.equal(sync.mock.callCount(), 2);
  scheduler.stop();
  t.mock.timers.tick(60000);
  assert.equal(sync.mock.callCount(), 2);
});
