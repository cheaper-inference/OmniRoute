import assert from "node:assert/strict";
import test from "node:test";

import { createHealthSnapshotCache } from "../../src/lib/monitoring/healthSnapshotCache.ts";
import {
  clearAnalyticsResponseCache,
  serveAnalyticsCached,
} from "../../src/lib/usage/analyticsResponseCache.ts";

test("the fifth health range evicts the oldest snapshot even with an empty key", async () => {
  const cache = createHealthSnapshotCache<number>({ now: () => 0 });
  let loads = 0;
  const read = (key: string) => cache.get(key, () => ++loads);
  for (const key of ["", "a", "b", "c"]) await read(key);
  assert.equal(await read(""), 1);
  assert.equal(await read("d"), 5);
  assert.equal(await read("a"), 2);
  assert.equal(await read(""), 6);
});

test("the 33rd analytics query evicts the oldest response in insertion order", async (t) => {
  clearAnalyticsResponseCache();
  t.after(clearAnalyticsResponseCache);
  let loads = 0;
  const read = async (key: string) => {
    const response = await serveAnalyticsCached(key, async () => Response.json(++loads), {
      ttlMs: 60000,
      minComputeMs: 0,
    });
    return response.text();
  };
  await read("");
  for (let i = 1; i < 32; i++) await read(String(i));
  assert.equal(await read(""), "1");
  assert.equal(await read("32"), "33");
  assert.equal(await read("1"), "2");
  assert.equal(await read(""), "34");
});
