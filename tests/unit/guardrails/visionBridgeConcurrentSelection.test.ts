import test from "node:test";
import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";
import {
  clearSelectionCache,
  getBestVisionModel,
  type VisionBridgeRouterDeps,
} from "../../../src/lib/guardrails/visionBridgeRouter.ts";

function blockedCatalog() {
  const started = Promise.withResolvers<void>();
  const gate = Promise.withResolvers<void>();
  const visits = new Map<string, number>();
  const deps: VisionBridgeRouterDeps = {
    async isBlockedNoAuthProvider(provider) {
      visits.set(provider, (visits.get(provider) ?? 0) + 1);
      started.resolve();
      await gate.promise;
      return true;
    },
  };
  return { deps, started: started.promise, release: gate.resolve, visits };
}

test("ten overlapping cold selections for the same scope walk the catalog once", async () => {
  const config = { cacheScope: "fixture" };
  clearSelectionCache();
  const baseline = blockedCatalog();
  baseline.release();
  assert.equal(await getBestVisionModel(config, baseline.deps), null);
  assert.ok(baseline.visits.size > 0);

  clearSelectionCache();
  const batch = blockedCatalog();
  const results = Promise.all(
    Array.from({ length: 10 }, () => getBestVisionModel(config, batch.deps))
  );
  try {
    await batch.started;
    await setImmediate();
  } finally {
    batch.release();
  }
  assert.deepEqual(await results, Array(10).fill(null));
  assert.deepEqual(batch.visits, baseline.visits);
  assert.equal(await getBestVisionModel(config, batch.deps), null);
  assert.deepEqual(batch.visits, baseline.visits);
  clearSelectionCache();
});

test("independent access checks with the same scope string each walk their own catalog", async () => {
  clearSelectionCache();
  const config = { cacheScope: "fixture" };
  const first = blockedCatalog();
  const second = blockedCatalog();
  const results = Promise.all([
    getBestVisionModel(config, first.deps),
    getBestVisionModel(config, second.deps),
  ]);
  try {
    await first.started;
    await setImmediate();
    assert.ok(second.visits.size > 0);
  } finally {
    first.release();
    second.release();
  }
  assert.deepEqual(await results, [null, null]);
  clearSelectionCache();
});
