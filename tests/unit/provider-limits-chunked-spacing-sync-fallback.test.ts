import assert from "node:assert/strict";
import test from "node:test";

import { syncInChunksWithSpacing } from "../../src/lib/usage/providerLimits/chunkedSpacingSync";

for (const size of [0, -2, NaN]) {
  test(`chunk size ${size} falls back to one item at a time and continues after rejection`, async () => {
    const failure = new Error("limit unavailable");
    const events: string[] = [];
    const results: PromiseSettledResult<number>[] = [];
    await syncInChunksWithSpacing(
      [1, 2, 3],
      size,
      0,
      async (item) => {
        events.push(`start ${item}`);
        if (item === 2) throw failure;
        return item * 10;
      },
      (chunk, settled) => {
        assert.deepEqual(chunk, [results.length + 1]);
        assert.equal(settled.length, 1);
        events.push(`report ${chunk[0]}`);
        results.push(...settled);
      }
    );
    assert.deepEqual(events, ["start 1", "report 1", "start 2", "report 2", "start 3", "report 3"]);
    assert.deepEqual(results, [
      { status: "fulfilled", value: 10 },
      { status: "rejected", reason: failure },
      { status: "fulfilled", value: 30 },
    ]);
  });
}
