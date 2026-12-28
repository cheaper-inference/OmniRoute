import assert from "node:assert/strict";
import test from "node:test";

import { getCacheStats, getOrCoalesce } from "../../open-sse/services/searchCache.ts";

test("search cache reclaims expired entries before evicting the oldest live key", async (t) => {
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  const load = (key: string, ttl = 1000) => getOrCoalesce(key, ttl, async () => key);

  await load("");
  await load("short-lived", 10);
  for (let i = 2; i < 500; i++) await load(String(i));
  assert.equal(getCacheStats().size, 500);

  now += 10;
  await load("replacement");
  assert.equal(getCacheStats().size, 500);
  assert.equal((await load("")).cached, true);

  await load("overflow");
  assert.equal(getCacheStats().size, 500);
  assert.equal((await load("2")).cached, true);
  assert.equal((await load("overflow")).cached, true);
  assert.equal((await load("")).cached, false);
});
