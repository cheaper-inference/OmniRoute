import assert from "node:assert/strict";
import test from "node:test";

import { createModelSyncTimings } from "../../src/lib/providerModels/modelSyncTimings.ts";

test("a failing timing sink cannot replace an asynchronous non-Error rejection", async (t) => {
  const previous = process.env.OMNIROUTE_MODEL_SYNC_TIMINGS;
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_MODEL_SYNC_TIMINGS;
    else process.env.OMNIROUTE_MODEL_SYNC_TIMINGS = previous;
  });
  process.env.OMNIROUTE_MODEL_SYNC_TIMINGS = "1";
  const events: string[] = [];
  t.mock.method(console, "info", (prefix: string, payload: string) => {
    if (prefix === "[ModelSyncTiming]") events.push(payload);
    throw new Error("sink failed");
  });
  const timing = createModelSyncTimings();
  const reason = { detail: "unpublished diagnostic" };
  await assert.rejects(
    timing.measure("discovery", () => Promise.reject(reason)),
    (error: unknown) => error === reason
  );
  timing.finish();
  assert.equal(events.length, 4);
  assert.match(events[2], /"outcome":"error"/);
  assert.doesNotMatch(events.join(" "), /unpublished diagnostic/);
});
