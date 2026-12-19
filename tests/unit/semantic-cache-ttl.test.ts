import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { MemoryVectorStore } from "../../open-sse/services/cache/memoryVectorStore.ts";
import { SemanticCacheManager } from "../../open-sse/services/cache/semanticCacheManager.ts";

test.after(() => resetDbInstance());

test("store resolves TTL header units and precedence before writing", async () => {
  const store = new MemoryVectorStore();
  const writes: number[] = [];
  store.set = async (entry, ttlMs) => {
    assert.equal(entry.expiresAt - entry.createdAt, ttlMs);
    writes.push(ttlMs);
  };
  const manager = new SemanticCacheManager({ enabled: true, ttlMs: 200000 }, store);
  for (const header of [undefined, "5", "100000", "100001", "invalid"]) {
    await manager.store({
      body: {
        temperature: 0,
        messages: [{ role: "user", content: "hello" }],
        response_format: { type: "json_object" },
      },
      headers: header ? { "x-omniroute-cache-ttl": header } : {},
      model: "test",
      provider: "sample",
      response: {},
      ttlMs: 2500,
    });
  }
  assert.deepEqual(writes, [2500, 5000, 200000, 100001, 200000]);
});
