import assert from "node:assert/strict";
import { test } from "node:test";

import {
  acquireQoderCliSlot,
  getQoderCliConcurrencyStats,
  withQoderCliSlot,
} from "../../open-sse/services/qoderCliConcurrency.ts";

test("withQoderCliSlot rejects a pre-aborted request before running or queuing it", async () => {
  const before = getQoderCliConcurrencyStats();
  let called = false;
  await assert.rejects(
    withQoderCliSlot(
      async () => {
        called = true;
      },
      { signal: AbortSignal.abort() }
    ),
    { name: "AbortError" }
  );
  assert.equal(called, false);
  assert.deepEqual(getQoderCliConcurrencyStats(), before);
});

test("qodercli slot gate honors a reduced limit and ignores duplicate releases", async (t) => {
  const previous = process.env.QODER_CLI_MAX_CONCURRENCY;
  t.after(() => {
    if (previous === undefined) delete process.env.QODER_CLI_MAX_CONCURRENCY;
    else process.env.QODER_CLI_MAX_CONCURRENCY = previous;
  });
  process.env.QODER_CLI_MAX_CONCURRENCY = "2";
  const first = await acquireQoderCliSlot();
  const second = await acquireQoderCliSlot();
  const waiting = acquireQoderCliSlot();
  try {
    assert.deepEqual(getQoderCliConcurrencyStats(), { active: 2, queued: 1, limit: 2 });
    process.env.QODER_CLI_MAX_CONCURRENCY = "1";
    first();
    first();
    assert.deepEqual(getQoderCliConcurrencyStats(), { active: 1, queued: 1, limit: 1 });
    second();
    assert.deepEqual(getQoderCliConcurrencyStats(), { active: 1, queued: 0, limit: 1 });
  } finally {
    first();
    second();
    const release = await waiting;
    release();
  }
  assert.deepEqual(getQoderCliConcurrencyStats(), { active: 0, queued: 0, limit: 1 });
});
