import assert from "node:assert/strict";
import test from "node:test";

import { LRUCache } from "../../src/lib/cacheLayer.ts";

test("LRUCache: byte pressure evicts the least recently read entries without promoting has checks", () => {
  // Each one-character string costs six bytes including the JSON quotes.
  const cache = new LRUCache({ maxBytes: 18 });
  cache.set("a", "a");
  cache.set("b", "b");
  cache.set("c", "c");
  assert.equal(cache.get("a"), "a");
  assert.equal(cache.has("b"), true);
  cache.set("large", "1234");
  assert.equal(cache.has("b"), false);
  assert.equal(cache.has("c"), false);
  assert.equal(cache.get("a"), "a");
  assert.equal(cache.get("large"), "1234");
  assert.equal(cache.getStats().evictions, 2);
  assert.equal(cache.getStats().bytes, 18);
});

test("LRUCache: replacing an unserializable value releases its fallback allocation", () => {
  const cache = new LRUCache({ maxBytes: 1024 });
  const circular: { self?: unknown } = {};
  circular.self = circular;
  cache.set("item", circular);
  assert.equal(cache.get("item"), circular);
  assert.equal(cache.getStats().bytes, 1024);
  cache.set("item", "x");
  cache.set("other", "y");
  assert.equal(cache.get("item"), "x");
  assert.equal(cache.getStats().size, 2);
  assert.equal(cache.getStats().bytes, 12);
  assert.equal(cache.getStats().evictions, 0);
});

test("LRUCache: has releases expired bytes without recording a lookup or eviction", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1000 });
  const cache = new LRUCache({ defaultTTL: 100 });
  cache.set("short", "x", 10);
  cache.set("long", "y");
  t.mock.timers.tick(10);
  assert.equal(cache.has("short"), true);
  t.mock.timers.tick(1);
  assert.equal(cache.has("short"), false);
  assert.equal(cache.delete("short"), false);
  assert.equal(cache.has("long"), true);
  const { size, bytes, hits, misses, evictions, hitRate } = cache.getStats();
  assert.deepEqual(
    { size, bytes, hits, misses, evictions, hitRate },
    { size: 1, bytes: 6, hits: 0, misses: 0, evictions: 0, hitRate: 0 }
  );
});

test("LRUCache: prompt cache honors initial overrides and retains them on later calls", async (t) => {
  const previous = process.env;
  t.after(() => {
    process.env = previous;
  });
  process.env = {
    ...previous,
    PROMPT_CACHE_MAX_SIZE: "7",
    PROMPT_CACHE_MAX_BYTES: "100",
    PROMPT_CACHE_TTL_MS: "50",
  };
  // Give this test its own singleton without altering other consumers.
  const path = "../../src/lib/cacheLayer.ts?prompt-cache-options";
  const { getPromptCache }: typeof import("../../src/lib/cacheLayer.ts") = await import(path);
  t.mock.timers.enable({ apis: ["Date"], now: 1000 });
  const first = getPromptCache({ maxBytes: 12 });
  first.set("a", "x");
  const second = getPromptCache({ maxSize: 1, maxBytes: 6, defaultTTL: 1 });
  assert.equal(second, first);
  assert.equal(second.getStats().maxSize, 7);
  assert.equal(second.getStats().maxBytes, 12);
  t.mock.timers.tick(2);
  assert.equal(second.get("a"), "x");
  t.mock.timers.tick(49);
  assert.equal(second.has("a"), false);
});

test("LRUCache: empty prompt cache settings use the standard limits and five-minute lifetime", async (t) => {
  const previous = process.env;
  t.after(() => {
    process.env = previous;
  });
  process.env = {
    ...previous,
    PROMPT_CACHE_MAX_SIZE: "",
    PROMPT_CACHE_MAX_BYTES: "",
    PROMPT_CACHE_TTL_MS: "",
  };
  const path = "../../src/lib/cacheLayer.ts?prompt-cache-defaults";
  const { getPromptCache }: typeof import("../../src/lib/cacheLayer.ts") = await import(path);
  t.mock.timers.enable({ apis: ["Date"], now: 1000 });
  const cache = getPromptCache();
  assert.equal(cache.getStats().maxSize, 50);
  assert.equal(cache.getStats().maxBytes, 2 * 1024 * 1024);
  cache.set("a", "x");
  t.mock.timers.tick(300_000);
  assert.equal(cache.has("a"), true);
  t.mock.timers.tick(1);
  assert.equal(cache.has("a"), false);
});
