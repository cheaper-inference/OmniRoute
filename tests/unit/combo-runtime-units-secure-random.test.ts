/**
 * Combo runtime-unit selection (the "weighted" pick and the "random" shuffle) draws from the
 * crypto-backed helpers in src/shared/utils/secureRandom.ts, like the target sorters do, never
 * from Math.random(). CodeQL's js/insecure-randomness follows a Math.random() pick into the
 * account-semaphore keys and reports it as randomness in a security context (#1504-#1510).
 *
 * The helpers expose a test-only deterministic source, so a fixed draw must decide the pick.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { executeRuntimeUnitCombo } from "../../open-sse/services/combo/runtimeUnits.ts";
import type { ResolvedComboUnit } from "../../open-sse/services/combo/types.ts";
import { _setSecureRandomFloatSource } from "../../src/shared/utils/secureRandom.ts";

const noopLog = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };

function unit(key: string, weight: number): ResolvedComboUnit {
  return {
    kind: "model",
    stepId: `step-${key}`,
    executionKey: key,
    modelStr: `openai/${key}`,
    provider: "openai",
    providerId: null,
    connectionId: null,
    weight,
    label: null,
  };
}

/** The unit each request tries first, over `draws` requests with the given strategy. */
async function firstPicks(strategy: string, weights: number[], draws: number): Promise<string[]> {
  const units = weights.map((weight, index) => unit(`u${index}`, weight));
  const picks: string[] = [];
  for (let i = 0; i < draws; i += 1) {
    let first: string | null = null;
    await executeRuntimeUnitCombo({
      body: { messages: [{ role: "user", content: "hi" }] },
      combo: { name: "secure-random-pick", strategy },
      strategy,
      units,
      handleSingleModel: async (_body, modelStr) => {
        first ??= modelStr;
        return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
      },
      log: noopLog as never,
      config: { maxRetries: 0 },
      allCombos: [],
      nesting: {
        depth: 0,
        maxDepth: 5,
        visitedComboNames: [],
        rootComboName: "secure-random-pick",
        attemptBudget: { count: 0, limit: 4 },
      },
      baseOptions: {} as never,
      runCombo: async () => new Response("{}", { status: 200 }),
    });
    picks.push(first!);
  }
  return picks;
}

function withSource(value: number, t: { after: (fn: () => void) => void }) {
  _setSecureRandomFloatSource(() => value);
  t.after(() => _setSecureRandomFloatSource(null));
}

test("an all-zero weighted pool picks with the secure source", async (t) => {
  withSource(0.99, t);
  assert.deepEqual(new Set(await firstPicks("weighted", [0, 0, 0], 30)), new Set(["openai/u2"]));
});

test("a weighted pool draws its point with the secure source", async (t) => {
  withSource(0.5, t);
  // 0.5 * 10 = 5 falls inside u1's weight of 9.
  assert.deepEqual(new Set(await firstPicks("weighted", [0, 9, 1], 30)), new Set(["openai/u1"]));
  _setSecureRandomFloatSource(() => 0.99);
  // 0.99 * 10 = 9.9 passes u1 and lands on u2.
  assert.deepEqual(new Set(await firstPicks("weighted", [0, 9, 1], 30)), new Set(["openai/u2"]));
});

test("the random strategy shuffles with the secure source", async (t) => {
  withSource(0, t);
  // Every swap index is 0: [u0, u1, u2] -> [u2, u1, u0] -> [u1, u2, u0].
  assert.deepEqual(new Set(await firstPicks("random", [1, 1, 1], 30)), new Set(["openai/u1"]));
});
