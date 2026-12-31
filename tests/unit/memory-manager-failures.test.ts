import assert from "node:assert/strict";
import { test } from "node:test";

import type { MemoryBackend } from "../../src/lib/memory/backend.ts";
import { memoryManager } from "../../src/lib/memory/manager.ts";

function backend(id: string, overrides: Partial<MemoryBackend> = {}): MemoryBackend {
  return {
    id,
    displayName: id,
    create: async () => {
      throw new Error("unexpected create");
    },
    get: async () => null,
    update: async () => true,
    delete: async () => false,
    list: async () => ({ data: [], total: 0, byType: {} }),
    search: async () => [],
    health: async () => ({ ok: true, latencyMs: 0 }),
    ...overrides,
  };
}

test("search tries backends in order and stops at the first successful result", async (t) => {
  const calls: string[] = [];
  const sources = ["primary", "first", "second", "unused"].map((id) =>
    backend(id, {
      search: async () => {
        calls.push(id);
        if (id === "primary") return Promise.reject("offline");
        if (id === "first") return Promise.reject(null);
        return [];
      },
    })
  );
  t.mock.method(memoryManager, "getPrimaryBackend", () => sources[0]);
  t.mock.method(memoryManager, "getFallbackBackends", () => sources.slice(1));
  assert.deepEqual(await memoryManager.search({ query: "sample", apiKeyId: "fixture" }), []);
  assert.deepEqual(calls, ["primary", "first", "second"]);
});

test("rejected fallback writes preserve the primary update and delete results", async (t) => {
  const calls: string[] = [];
  const fallback = backend("fallback", {
    update: async () => {
      calls.push("update");
      return Promise.reject({ reason: "offline" });
    },
    delete: async () => {
      calls.push("delete");
      throw new Error("offline");
    },
  });
  t.mock.method(memoryManager, "getPrimaryBackend", () => backend("primary"));
  t.mock.method(memoryManager, "getFallbackBackends", () => [fallback]);
  assert.equal(await memoryManager.update("item", {}), true);
  assert.equal(await memoryManager.delete("item"), false);
  assert.deepEqual(calls, ["update", "delete"]);
});
