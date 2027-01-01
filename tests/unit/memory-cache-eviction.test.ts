import assert from "node:assert/strict";
import test from "node:test";

import { memoryCache } from "../../src/lib/memory/cache";
import * as embeddings from "../../src/lib/memory/embedding/cache";

test("reading a memory entry protects it from the next eviction", async (t) => {
  await memoryCache.clear();
  t.after(() => memoryCache.clear());
  const { maxSize } = memoryCache.stats();
  for (let i = 0; i < maxSize; i++) {
    await memoryCache.set(String(i), i);
  }

  assert.equal(await memoryCache.get("0"), 0);
  await memoryCache.set("new", maxSize);
  assert.equal(memoryCache.stats().size, maxSize);
  assert.equal(await memoryCache.get("1"), null);
  assert.equal(await memoryCache.get("0"), 0);
  assert.equal(await memoryCache.get("new"), maxSize);
});

test("embedding eviction accepts an empty string as the oldest key", (t) => {
  const previous = process.env.MEMORY_EMBEDDING_CACHE_MAX;
  embeddings.invalidate();
  t.after(() => {
    embeddings.invalidate();
    if (previous === undefined) delete process.env.MEMORY_EMBEDDING_CACHE_MAX;
    else process.env.MEMORY_EMBEDDING_CACHE_MAX = previous;
  });
  process.env.MEMORY_EMBEDDING_CACHE_MAX = "1";
  embeddings.set("", Float32Array.of(1));
  embeddings.set("new", Float32Array.of(2));
  assert.equal(embeddings.stats().size, 1);
  assert.equal(embeddings.get(""), undefined);
});
