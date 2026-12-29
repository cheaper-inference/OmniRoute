import assert from "node:assert/strict";
import test from "node:test";

import { blockResetSuffix, resolveBlockReset, retryAfterSecondsFor } from "@/lib/quota/blockReset";
import {
  __setGenericUsageFetcherForTests,
  _clearSaturationCache,
} from "@/lib/quota/saturationSignals";

const blocked = { unit: "percent", window: "5h", consumed: 80, ceiling: 75 } as const;
const input = { blocked, connectionId: "reset-demo", provider: "demo", nowMs: 10000 };

test("a generic usage report without a plan window cannot supply a reset hint", async (t) => {
  const calls: string[][] = [];
  t.after(() => {
    __setGenericUsageFetcherForTests(null);
    _clearSaturationCache();
  });
  __setGenericUsageFetcherForTests(async (id, provider) => {
    calls.push([id, provider]);
    return { percentUsed: 80 };
  });
  const reset = await resolveBlockReset(input);
  assert.deepEqual(calls, [["reset-demo", "demo"]]);
  assert.equal(reset, null);
  assert.equal(blockResetSuffix(blocked, reset), "");
  assert.equal(retryAfterSecondsFor(reset, input.nowMs), undefined);
});

test("nonfinite reset times cannot leak into a refusal message or retry delay", async () => {
  for (const resetAt of [NaN, Infinity, -Infinity]) {
    const reset = await resolveBlockReset(input, {
      readPlanWindow: async () => ({ used: 0.8, fetchedAt: input.nowMs, resetAt }),
    });
    assert.equal(reset, null);
    assert.equal(blockResetSuffix(blocked, resetAt), "");
    assert.equal(retryAfterSecondsFor(resetAt, input.nowMs), undefined);
  }
});

test("an invalid countable ceiling leaves the retry time unknown", async () => {
  assert.equal(
    await resolveBlockReset({
      ...input,
      blocked: { unit: "tokens", window: "hourly", consumed: 10, ceiling: NaN },
    }),
    null
  );
});
