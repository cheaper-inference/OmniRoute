import assert from "node:assert/strict";
import test from "node:test";

import {
  RedisVectorStore,
  type RedisLike,
} from "../../open-sse/services/cache/redisVectorStore.ts";

test("Redis search skips malformed rows and ranks only matching partitions", async () => {
  const rows = [
    null,
    "{",
    JSON.stringify({ id: "old", expiresAt: 1, embedding: [1, 0] }),
    JSON.stringify({ id: "private", apiKeyId: "other", embedding: [1, 0] }),
    JSON.stringify({ id: "wrong-size", embedding: [1] }),
    JSON.stringify({ id: "near", embedding: [3, 4] }),
    JSON.stringify({ id: "best", embedding: [4, 3] }),
  ];
  const client: RedisLike = {
    smembers: async () => rows.map((_, i) => String(i)),
    mget: async () => rows,
    get: async () => null,
    set: async () => "OK",
    del: async () => 0,
    sadd: async () => 0,
    srem: async () => 0,
    keys: async () => [],
  };
  const store = new RedisVectorStore({ client });
  const hits = await store.searchNearest([1, 0], { apiKeyId: null }, 0.5, 2);
  assert.deepEqual(
    hits.map((hit) => hit.entry.id),
    ["best", "near"]
  );
});
