import assert from "node:assert/strict";
import test from "node:test";

import { boundedMap } from "@/lib/quota/boundedMap";

test("boundedMap iteration skips expired values and honors the latest write at the TTL boundary", (t) => {
  t.mock.method(Date, "now", () => 1100);
  const cache = boundedMap<number>("windows", 3, "ttl", 100);
  cache.set("renewed", 1, 900);
  cache.set("old", 2, 999);
  cache.set("boundary", 3, 1000);
  cache.set("renewed", 4, 1050);

  assert.deepEqual(
    [...cache],
    [
      ["boundary", 3],
      ["renewed", 4],
    ]
  );
  assert.equal(cache.get("boundary", 1101), undefined);
  assert.equal(cache.get("renewed", 1101), 4);
  assert.deepEqual(cache.stats(), { evictions: 0, overflowInserts: 0 });
});

test("boundedMap clearing a protected overflow retains lifetime counters and accepts fresh entries", () => {
  const warnings: Array<{ meta: Record<string, unknown>; message: string }> = [];
  const cache = boundedMap<string>("pinned", 1, "lru", 0, {
    shouldEvict: () => false,
    log: {
      warn(meta, message) {
        warnings.push({ meta, message });
      },
    },
  });
  cache.set("a", "first", 1);
  cache.set("b", "second", 2);
  assert.equal(warnings.length, 1);
  assert.equal(warnings[0].meta.overflowInserts, 1);
  assert.equal(warnings[0].meta.evicted, 0);
  assert.match(warnings[0].message, /all entries protected/);
  cache.clear();
  assert.equal(cache.size, 0);
  assert.deepEqual([...cache], []);
  cache.set("a", "replacement", 3);
  assert.deepEqual([...cache], [["a", "replacement"]]);
  assert.deepEqual(cache.stats(), { evictions: 0, overflowInserts: 1 });
  assert.equal(warnings.length, 1);
});
