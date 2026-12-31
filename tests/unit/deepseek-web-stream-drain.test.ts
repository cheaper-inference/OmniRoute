import assert from "node:assert/strict";
import test from "node:test";

import {
  createFinishedDrainScheduler,
  createFinishOnceGuard,
  DEEPSEEK_FINISHED_DRAIN_MS,
} from "../../open-sse/executors/deepseek-web-done-terminator.ts";

test("a closed DeepSeek stream stays finished even if its controller throws", () => {
  let attempts = 0;
  const guard = createFinishOnceGuard(() => {
    attempts++;
    throw new TypeError("Controller is already closed");
  });
  assert.equal(guard.hasFinished(), false);
  assert.doesNotThrow(guard.finishOnce);
  assert.equal(guard.hasFinished(), true);
  guard.finishOnce();
  assert.equal(attempts, 1);
});

test("repeated DeepSeek completion events replace the pending drain deadline", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pendingAtFinish: boolean[] = [];
  const scheduler = createFinishedDrainScheduler(() => {
    pendingAtFinish.push(scheduler.isDrainPending());
  }, 20);
  scheduler.scheduleFinishAfterDrain();
  t.mock.timers.tick(15);
  scheduler.scheduleFinishAfterDrain();
  t.mock.timers.tick(19);
  assert.equal(scheduler.isDrainPending(), true);
  assert.deepEqual(pendingAtFinish, []);
  t.mock.timers.tick(1);
  assert.deepEqual(pendingAtFinish, [false]);
  assert.equal(scheduler.isDrainPending(), false);
});

test("clearing a DeepSeek drain cancels its callback and permits a fresh schedule", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const finish = t.mock.fn();
  const scheduler = createFinishedDrainScheduler(finish);
  scheduler.scheduleFinishAfterDrain();
  scheduler.clearFinishedDrain();
  scheduler.clearFinishedDrain();
  assert.equal(scheduler.isDrainPending(), false);
  t.mock.timers.tick(DEEPSEEK_FINISHED_DRAIN_MS);
  assert.equal(finish.mock.callCount(), 0);
  scheduler.scheduleFinishAfterDrain();
  t.mock.timers.tick(DEEPSEEK_FINISHED_DRAIN_MS - 1);
  assert.equal(finish.mock.callCount(), 0);
  t.mock.timers.tick(1);
  assert.equal(finish.mock.callCount(), 1);
});
