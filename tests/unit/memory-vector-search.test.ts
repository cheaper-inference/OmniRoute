import assert from "node:assert/strict";
import test from "node:test";

import { MemoryVectorStore } from "../../open-sse/services/cache/memoryVectorStore.ts";
import type { CacheEntry } from "../../open-sse/services/cache/vectorStore.ts";

test("nearest search filters partitions before ranking and evicts expired entries across partitions", async () => {
  const store = new MemoryVectorStore();
  const add = (id: string, fields: Partial<CacheEntry>) =>
    store.set(
      {
        id,
        hash: id,
        promptText: "example",
        model: "m",
        provider: "p",
        response: {},
        tokensSaved: 0,
        createdAt: 1,
        expiresAt: 0,
        embedding: [1, 0],
        ...fields,
      },
      0
    );
  await add("expired", { apiKeyId: "other", expiresAt: 1 });
  await add("named", { apiKeyId: "a" });
  await add("scoped", { cacheKey: "scope" });
  await add("mismatch", { embedding: [1] });
  await add("public", { embedding: [4, 3] });

  const hits = await store.searchNearest([1, 0], { apiKeyId: null, cacheKey: null }, 0.7);
  assert.deepEqual(
    hits.map((hit) => hit.entry.id),
    ["public"]
  );
  assert.equal((await store.getStats()).entries, 4);
  const scoped = await store.searchNearest([1, 0], { cacheKey: "scope" }, 0.7);
  assert.deepEqual(
    scoped.map((hit) => hit.entry.id),
    ["scoped"]
  );
});
