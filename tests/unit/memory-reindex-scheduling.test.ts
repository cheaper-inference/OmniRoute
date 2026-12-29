import assert from "node:assert/strict";
import test from "node:test";

import { createReindexDrainController } from "../../src/lib/memory/reindexDrain.ts";

test("a scheduler failure reaches the reindex caller and reporter before a fresh start", async () => {
  const failure = { reason: "scheduler unavailable" };
  const reports: unknown[] = [];
  let attempts = 0;
  let pending = 1;
  const controller = createReindexDrainController({
    getPending: () => pending,
    runBatch: async () => {
      pending--;
      return { processed: 1, errors: 0 };
    },
    schedule(callback) {
      if (++attempts === 1) throw failure;
      callback();
    },
    onError: (reason) => reports.push(reason),
  });

  assert.equal(controller.start(), true);
  await assert.rejects(controller.waitForIdle(), (reason: unknown) => reason === failure);
  assert.equal(reports.length, 1);
  assert.equal(reports[0], failure);
  assert.equal(pending, 1);
  assert.equal(controller.isRunning(), false);

  assert.equal(controller.start(), true);
  assert.equal((await controller.waitForIdle())?.reason, "drained");
  assert.equal(pending, 0);
});
