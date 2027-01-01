/**
 * #23114 — Assigning an API key to unassigned/stale memories:
 *   - MemoryUpdatePutSchema accepts non-empty trimmed apiKeyId and rejects blank/padded values
 *   - POST /api/memory + retrieveMemories isolates retrieval per API key
 *   - PUT /api/memory/[id] assigns an API key to an unassigned/stale memory so retrieval returns it
 *   - PUT /api/memory/[id] validates that the target API key exists (or is env-key)
 *   - Duplicate (apiKeyId, key) clashes fail closed with 409 Conflict instead of overwriting
 *   - Qdrant payload re-sync updates apiKeyId in place when the point exists, falls back to
 *     upsert on 404, and stays best-effort when Qdrant fails
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-memory-assign-23114-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.VECTOR_STORE_DISABLE_VEC = "true";
process.env.API_KEY_SECRET = "test-secret-memory-assign-23114";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const memoryRoute = await import("../../src/app/api/memory/route.ts");
const memoryIdRoute = await import("../../src/app/api/memory/[id]/route.ts");
const store = await import("../../src/lib/memory/store.ts");
const { syncSemanticMemoryPoint } = await import("../../src/lib/memory/qdrant.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { retrieveMemories, retrievePreview } = await import("../../src/lib/memory/retrieval.ts");
const { memoryManager } = await import("../../src/lib/memory/index.ts");
const { ObsidianBackend } = await import("../../src/lib/memory/obsidianBackend.ts");
const { getVectorStore, _resetVectorStoreSingleton } =
  await import("../../src/lib/memory/vectorStore.ts");
const { MemoryType } = await import("../../src/lib/memory/types.ts");
const { MemoryUpdatePutSchema } = await import("../../src/shared/schemas/memory.ts");
const memoryVec = await import("../../src/lib/db/memoryVec.ts");
const { SYNTHETIC_ENV_API_KEY_ID, SYNTHETIC_SELF_LOOP_API_KEY_ID } =
  await import("../../src/shared/constants/apiKeyIdentities.ts");

const ORIGINAL_FETCH = globalThis.fetch;

async function drainSetImmediate(rounds = 3): Promise<void> {
  for (let i = 0; i < rounds; i++) {
    await new Promise((resolve) => setImmediate(resolve));
  }
}

async function resetStorage(): Promise<void> {
  await drainSetImmediate();
  core.resetDbInstance();
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      if (fs.existsSync(TEST_DATA_DIR)) {
        fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      }
      break;
    } catch (error: unknown) {
      const code = (error as { code?: string } | null)?.code;
      if ((code === "EBUSY" || code === "EPERM") && attempt < 9) {
        await new Promise((resolve) => setTimeout(resolve, 50 * (attempt + 1)));
      } else {
        throw error;
      }
    }
  }
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await updateSettings({ requireLogin: false, qdrantEnabled: false, qdrantHost: "" });
  invalidateMemorySettingsCache();
}

function makeParams(id: string) {
  return { params: Promise.resolve({ id }) };
}

function makeJsonRequest(url: string, method: "POST" | "PUT", body: unknown): Request {
  return new Request(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

test.beforeEach(async () => {
  globalThis.fetch = ORIGINAL_FETCH;
  await resetStorage();
});

test.afterEach(async () => {
  globalThis.fetch = ORIGINAL_FETCH;
  await drainSetImmediate();
});

test.after(async () => {
  globalThis.fetch = ORIGINAL_FETCH;
  await drainSetImmediate();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("MemoryUpdatePutSchema accepts valid apiKeyId and rejects blank or padded values", () => {
  assert.equal(MemoryUpdatePutSchema.safeParse({ apiKeyId: "key-1" }).success, true);
  assert.equal(MemoryUpdatePutSchema.safeParse({ apiKeyId: "" }).success, false);
  assert.equal(MemoryUpdatePutSchema.safeParse({ apiKeyId: "   " }).success, false);
  assert.equal(MemoryUpdatePutSchema.safeParse({ apiKeyId: " key-1 " }).success, false);
  assert.equal(MemoryUpdatePutSchema.safeParse({ apiKeyId: 123 }).success, false);
});

test("POST /api/memory with an API key is returned by retrieval for that key only", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");

  const res = await memoryRoute.POST(
    makeJsonRequest("http://localhost/api/memory", "POST", {
      type: MemoryType.FACTUAL,
      key: "deploy.region",
      content: "Primary production cluster runs in eu-west-1",
      apiKeyId: keyA.id,
    })
  );
  assert.equal(res.status, 200);

  const hitsA = await retrieveMemories(keyA.id, {
    query: "production cluster",
    retrievalStrategy: "hybrid",
  });
  const hitsB = await retrieveMemories(keyB.id, {
    query: "production cluster",
    retrievalStrategy: "hybrid",
  });

  assert.equal(hitsA.length, 1);
  assert.equal(hitsA[0].key, "deploy.region");
  assert.equal(hitsA[0].apiKeyId, keyA.id);
  assert.deepEqual(hitsB, []);
});

test("PUT /api/memory/[id] assigns an API key to an unassigned memory and makes it retrievable", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");

  // Unassigned legacy memory created with empty apiKeyId
  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "user.timezone",
    content: "Operator works in Lisbon UTC+0 timezone",
    metadata: { source: "legacy" },
    expiresAt: null,
  });

  // Before assign: neither key retrieves it
  assert.deepEqual(
    await retrieveMemories(keyA.id, { query: "Lisbon timezone", retrievalStrategy: "hybrid" }),
    []
  );
  assert.deepEqual(await retrieveMemories(keyA.id, { retrievalStrategy: "exact" }), []);

  // Assign via PUT /api/memory/[id]
  const res = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      apiKeyId: keyA.id,
    }),
    makeParams(orphan.id)
  );
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { success: true });

  // Cache invalidated and persisted
  const updated = await store.getMemory(orphan.id);
  assert.equal(updated?.apiKeyId, keyA.id);
  assert.equal(updated?.content, "Operator works in Lisbon UTC+0 timezone");

  // Retrieval now returns it for keyA (exact + hybrid) and never for keyB
  const exactHitsA = await retrieveMemories(keyA.id, { retrievalStrategy: "exact" });
  assert.deepEqual(
    exactHitsA.map((m) => m.id),
    [orphan.id]
  );

  const hybridHitsA = await retrieveMemories(keyA.id, {
    query: "Lisbon timezone",
    retrievalStrategy: "hybrid",
  });
  assert.deepEqual(
    hybridHitsA.map((m) => m.id),
    [orphan.id]
  );

  assert.deepEqual(
    await retrieveMemories(keyB.id, { query: "Lisbon timezone", retrievalStrategy: "hybrid" }),
    []
  );

  // Assigning apiKeyId without changing content/key must not needlessly queue vector reindex
  await drainSetImmediate();
  memoryVec.markMemoryNeedsReindex(orphan.id, false);
  const resReassign = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      apiKeyId: keyB.id,
    }),
    makeParams(orphan.id)
  );
  assert.equal(resReassign.status, 200);
  await drainSetImmediate();
  const pending = memoryVec.getMemoryReindexQueue(100);
  assert.equal(
    pending.some((item) => item.id === orphan.id),
    false
  );
});

test("PUT /api/memory/[id] can reassign a memory whose previous API key was deleted", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const stale = await store.createMemory({
    apiKeyId: "deleted-key-id",
    sessionId: "",
    type: MemoryType.PROCEDURAL,
    key: "release.steps",
    content: "Run focused tests before opening a pull request",
    metadata: {},
    expiresAt: null,
  });

  const res = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${stale.id}`, "PUT", { apiKeyId: keyA.id }),
    makeParams(stale.id)
  );
  assert.equal(res.status, 200);

  const hitsA = await retrieveMemories(keyA.id, { retrievalStrategy: "exact" });
  assert.deepEqual(
    hitsA.map((m) => m.id),
    [stale.id]
  );
  assert.deepEqual(await retrieveMemories("deleted-key-id", { retrievalStrategy: "exact" }), []);
});

test("PUT /api/memory/[id] validates target apiKeyId existence while allowing env-key", async () => {
  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "env.preference",
    content: "Prefer concise diffs",
    metadata: {},
    expiresAt: null,
  });

  // Unknown key is rejected with 400 and does not mutate the memory
  const unknownRes = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      apiKeyId: "key-does-not-exist",
    }),
    makeParams(orphan.id)
  );
  assert.equal(unknownRes.status, 400);
  assert.equal((await store.getMemory(orphan.id))?.apiKeyId, "");

  // Also ensure an explicit synthetic self-loop id cannot pass even if a DB row shares its id
  core
    .getDbInstance()
    .prepare(
      "INSERT OR IGNORE INTO api_keys (id, name, key, machine_id, created_at) VALUES (?, ?, ?, ?, ?)"
    )
    .run(
      SYNTHETIC_SELF_LOOP_API_KEY_ID,
      "shadow-self-loop",
      "sk-shadow",
      "machine-1",
      new Date().toISOString()
    );
  const selfLoopRes = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      apiKeyId: SYNTHETIC_SELF_LOOP_API_KEY_ID,
    }),
    makeParams(orphan.id)
  );
  assert.equal(selfLoopRes.status, 400);
  assert.equal((await store.getMemory(orphan.id))?.apiKeyId, "");

  // Deployment environment key is allowed
  const envRes = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      apiKeyId: SYNTHETIC_ENV_API_KEY_ID,
    }),
    makeParams(orphan.id)
  );
  assert.equal(envRes.status, 200);
  const envHits = await retrieveMemories(SYNTHETIC_ENV_API_KEY_ID, { retrievalStrategy: "exact" });
  assert.deepEqual(
    envHits.map((m) => m.id),
    [orphan.id]
  );
});

test("PUT /api/memory/[id] rejects (apiKeyId, key) clash with 409 Conflict and preserves both rows", async () => {
  const keyA = await createApiKey("Team A", "machine-1");

  const existingOwned = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "user.city",
    content: "Porto",
    metadata: {},
    expiresAt: null,
  });

  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "user.city",
    content: "Lisbon",
    metadata: {},
    expiresAt: null,
  });

  const conflictRes = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      apiKeyId: keyA.id,
    }),
    makeParams(orphan.id)
  );
  assert.equal(conflictRes.status, 409);
  const conflictBody = (await conflictRes.json()) as {
    error?: { code?: string; message?: string; conflictingId?: string };
  };
  assert.equal(conflictBody.error?.code, "MEMORY_KEY_CONFLICT");
  assert.equal(conflictBody.error?.conflictingId, existingOwned.id);
  assert.ok(conflictBody.error?.message);

  // Neither row was mutated or overwritten (verified both via API cache and directly in SQLite)
  assert.equal((await store.getMemory(existingOwned.id))?.content, "Porto");
  assert.equal((await store.getMemory(existingOwned.id))?.apiKeyId, keyA.id);
  assert.equal((await store.getMemory(orphan.id))?.content, "Lisbon");
  assert.equal((await store.getMemory(orphan.id))?.apiKeyId, "");
  const dbRows = core
    .getDbInstance()
    .prepare("SELECT id, api_key_id, key, content FROM memories WHERE id IN (?, ?)")
    .all(existingOwned.id, orphan.id) as Array<{
    id: string;
    api_key_id: string;
    key: string;
    content: string;
  }>;
  const byId = new Map(dbRows.map((r) => [r.id, r]));
  assert.deepEqual(byId.get(existingOwned.id), {
    id: existingOwned.id,
    api_key_id: keyA.id,
    key: "user.city",
    content: "Porto",
  });
  assert.deepEqual(byId.get(orphan.id), {
    id: orphan.id,
    api_key_id: "",
    key: "user.city",
    content: "Lisbon",
  });

  // Renaming the key alongside assignment resolves the clash cleanly
  const renamedRes = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", {
      key: "user.city.legacy",
      apiKeyId: keyA.id,
    }),
    makeParams(orphan.id)
  );
  assert.equal(renamedRes.status, 200);
  const hitsA = await retrieveMemories(keyA.id, { retrievalStrategy: "exact" });
  assert.deepEqual(hitsA.map((m) => m.key).sort(), ["user.city", "user.city.legacy"]);
});

test("updateMemory re-syncs Qdrant payload apiKeyId in place when the point exists", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "sess-1",
    type: MemoryType.SEMANTIC,
    key: "arch.notes",
    content: "Use WAL journaling for SQLite",
    metadata: { tag: "db" },
    expiresAt: null,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_assign",
  });

  const calls: Array<{ url: string; method: string; body?: Record<string, unknown> }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    const body =
      typeof init?.body === "string"
        ? (JSON.parse(init.body) as Record<string, unknown>)
        : undefined;
    calls.push({ url, method, body });

    if (url.endsWith(`/collections/test_mem_assign/points/${orphan.id}`) && method === "GET") {
      return new Response(
        JSON.stringify({
          result: {
            id: orphan.id,
            payload: { key: "arch.notes", content: "Use WAL journaling for SQLite", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (url.includes("/points/payload") && method === "POST") {
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response("unexpected call", { status: 500 });
  }) as typeof fetch;

  const res = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyA.id }),
    makeParams(orphan.id)
  );
  assert.equal(res.status, 200);

  const payloadCall = calls.find((c) => c.url.includes("/points/payload") && c.method === "POST");
  assert.ok(payloadCall, "expected Qdrant set-payload call when updating apiKeyId");
  assert.deepEqual(payloadCall.body?.points, [orphan.id]);
  const sentPayload = payloadCall.body?.payload as Record<string, unknown>;
  assert.equal(sentPayload?.apiKeyId, keyA.id);
  // Payload-only updates must never overwrite embedded text fields (`key`/`content`)
  assert.equal(sentPayload?.key, undefined);
  assert.equal(sentPayload?.content, undefined);
  // In-place payload update must not call any embeddings endpoint
  assert.equal(
    calls.some((c) => c.url.includes("/embeddings")),
    false,
    "in-place apiKeyId sync should not re-embed"
  );
});

test("updateMemory stays best-effort when Qdrant sync fails during apiKeyId assignment", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "qdrant.down",
    content: "Should still save to SQLite if Qdrant is unreachable",
    metadata: {},
    expiresAt: null,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_assign",
  });

  globalThis.fetch = (async () => {
    throw new Error("ECONNREFUSED");
  }) as typeof fetch;

  const res = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyA.id }),
    makeParams(orphan.id)
  );
  assert.equal(res.status, 200);
  assert.equal((await store.getMemory(orphan.id))?.apiKeyId, keyA.id);
});

test("PUT /api/memory/[id] keeps content edits and unchanged stale apiKeyId working, while rejecting key rename clashes", async () => {
  const keyA = await createApiKey("Team A", "machine-1");

  const stale = await store.createMemory({
    apiKeyId: "deleted-key-legacy",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "legacy.note",
    content: "Before edit",
    metadata: {},
    expiresAt: null,
  });

  // Editing content or sending the same stale apiKeyId should remain idempotent (200)
  const sameKeyRes = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${stale.id}`, "PUT", {
      apiKeyId: "deleted-key-legacy",
      content: "After edit",
    }),
    makeParams(stale.id)
  );
  assert.equal(sameKeyRes.status, 200);
  assert.equal((await store.getMemory(stale.id))?.content, "After edit");

  // Concurrent guard: if memoryManager.get sees the old stale apiKeyId and another writer assigns
  // a valid keyA before memoryManager.update runs, the stale content edit must NOT revert ownership.
  const originalGet = memoryManager.get.bind(memoryManager);
  let intercepted = false;
  (memoryManager as { get: typeof memoryManager.get }).get = async (lookupId: string) => {
    const found = await originalGet(lookupId);
    if (!intercepted && lookupId === stale.id && found) {
      intercepted = true;
      await store.updateMemory(stale.id, { apiKeyId: keyA.id });
    }
    return found;
  };
  try {
    const concurrentEditRes = await memoryIdRoute.PUT(
      makeJsonRequest(`http://localhost/api/memory/${stale.id}`, "PUT", {
        apiKeyId: "deleted-key-legacy",
        content: "After concurrent edit",
      }),
      makeParams(stale.id)
    );
    assert.equal(concurrentEditRes.status, 200);
    assert.equal(intercepted, true);
    const afterConcurrent = await store.getMemory(stale.id);
    assert.equal(afterConcurrent?.content, "After concurrent edit");
    assert.equal(
      afterConcurrent?.apiKeyId,
      keyA.id,
      "unchanged stale apiKeyId must be stripped and never overwrite concurrent valid assignment"
    );
  } finally {
    (memoryManager as { get: typeof memoryManager.get }).get = originalGet;
  }

  // Two memories under the same keyA cannot be renamed onto each other's key
  const m1 = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "pref.a",
    content: "A",
    metadata: {},
    expiresAt: null,
  });
  const m2 = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "pref.b",
    content: "B",
    metadata: {},
    expiresAt: null,
  });

  const renameClash = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${m2.id}`, "PUT", { key: "pref.a" }),
    makeParams(m2.id)
  );
  assert.equal(renameClash.status, 409);
  assert.equal((await store.getMemory(m1.id))?.content, "A");
  assert.equal((await store.getMemory(m2.id))?.key, "pref.b");
});

test("syncSemanticMemoryPoint falls back to upsert on 404 and does not call payload on 500", async () => {
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_sync",
    qdrantEmbeddingModel: "invalid-model-without-slash",
  });

  const pointInput = {
    id: "mem-404-test",
    apiKeyId: "key-1",
    sessionId: "",
    key: "sync.test",
    content: "Fallback test",
    metadata: {},
    createdAt: "2026-01-01T00:00:00.000Z",
    expiresAt: null,
  };

  // Case 1: GET point returns 404 -> falls back to upsertSemanticMemoryPoint (which invokes embedText)
  const calls404: Array<{ url: string; method: string }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    calls404.push({ url, method: init?.method ?? "GET" });
    return new Response("Not found", { status: 404 });
  }) as typeof fetch;

  const res404 = await syncSemanticMemoryPoint(pointInput, { reembed: false });
  assert.equal(res404.ok, false);
  // Confirms execution entered upsertSemanticMemoryPoint -> embedText validation
  assert.match(res404.error ?? "", /Invalid embedding model/);
  assert.equal(calls404.length, 1);
  assert.equal(calls404[0].method, "GET");

  // Case 2: GET point returns 500 -> fails cleanly without posting payload or calling embedText
  const calls500: Array<{ url: string; method: string }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    calls500.push({ url, method: init?.method ?? "GET" });
    return new Response("internal error", { status: 500 });
  }) as typeof fetch;

  const res500 = await syncSemanticMemoryPoint(pointInput, { reembed: false });
  assert.equal(res500.ok, false);
  assert.equal(res500.error, "internal error");
  assert.equal(calls500.length, 1);

  // Case 3: GET point returns 200 but POST /points/payload returns 500
  const callsPayloadFail: Array<{ url: string; method: string }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    callsPayloadFail.push({ url, method });
    if (method === "GET") {
      return new Response(
        JSON.stringify({
          result: {
            id: pointInput.id,
            payload: { key: pointInput.key, content: pointInput.content, apiKeyId: "key-1" },
          },
        }),
        { status: 200 }
      );
    }
    return new Response("payload failed", { status: 500 });
  }) as typeof fetch;

  const resPayloadFail = await syncSemanticMemoryPoint(pointInput, { reembed: false });
  assert.equal(resPayloadFail.ok, false);
  assert.equal(resPayloadFail.error, "payload failed");
  assert.equal(callsPayloadFail.length, 2);

  // Case 4: GET point returns 200 with malformed JSON -> fails closed without calling payload POST
  const callsBadJson: Array<{ url: string; method: string }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    callsBadJson.push({ url, method: init?.method ?? "GET" });
    return new Response("{malformed-json", { status: 200 });
  }) as typeof fetch;

  const resBadJson = await syncSemanticMemoryPoint(pointInput, { reembed: false });
  assert.equal(resBadJson.ok, false);
  assert.match(resBadJson.error ?? "", /Invalid JSON/i);
  assert.equal(callsBadJson.length, 1);
});

test("updateMemory serializes concurrent Qdrant syncs per memory id so latest apiKeyId wins", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "race.ownership",
    content: "Ownership race regression",
    metadata: {},
    expiresAt: null,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_race",
  });

  let releaseFirstGet: (() => void) | null = null;
  let firstGetEntered: (() => void) | null = null;
  const firstGetStarted = new Promise<void>((resolve) => {
    firstGetEntered = resolve;
  });
  let getCount = 0;
  const writtenApiKeyIds: string[] = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${orphan.id}`)) {
      getCount += 1;
      if (getCount === 1) {
        firstGetEntered?.();
        await new Promise<void>((resolve) => {
          releaseFirstGet = resolve;
        });
      }
      return new Response(
        JSON.stringify({
          result: {
            id: orphan.id,
            payload: {
              key: "race.ownership",
              content: "Ownership race regression",
              apiKeyId: "",
            },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        payload?: { apiKeyId?: string };
      };
      writtenApiKeyIds.push(String(body.payload?.apiKeyId ?? ""));
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response("unexpected", { status: 500 });
  }) as typeof fetch;

  // Start request A (assign -> keyA) and pause it mid-flight on Qdrant GET
  const reqA = memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyA.id }),
    makeParams(orphan.id)
  );
  let resA: Response;
  let resB: Response;
  try {
    await Promise.race([
      firstGetStarted,
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("Timed out waiting for request A Qdrant GET")), 2000);
      }),
    ]);

    // While request A is waiting on Qdrant, request B reassigns the same memory to keyB
    const reqB = memoryIdRoute.PUT(
      makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyB.id }),
      makeParams(orphan.id)
    );

    // Wait until request B has committed keyB into SQLite before releasing request A's delayed GET.
    // Without per-id FIFO serialization, B would race ahead into Qdrant and A would overwrite it.
    const deadline = Date.now() + 2000;
    while (Date.now() < deadline) {
      const row = core
        .getDbInstance()
        .prepare("SELECT api_key_id FROM memories WHERE id = ?")
        .get(orphan.id) as { api_key_id: string } | undefined;
      if (row?.api_key_id === keyB.id) break;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    const midRow = core
      .getDbInstance()
      .prepare("SELECT api_key_id FROM memories WHERE id = ?")
      .get(orphan.id) as { api_key_id: string } | undefined;
    assert.equal(midRow?.api_key_id, keyB.id, "request B should commit keyB to SQLite first");
    assert.equal(getCount, 1, "request B must stay queued behind request A before entering Qdrant");
    assert.equal(
      writtenApiKeyIds.length,
      0,
      "no payload write should occur before request A resumes"
    );

    // Release request A's delayed Qdrant GET and wait for both updates
    releaseFirstGet?.();
    [resA, resB] = await Promise.all([reqA, reqB]);
  } finally {
    releaseFirstGet?.();
  }
  assert.equal(resA.status, 200);
  assert.equal(resB.status, 200);

  // Authoritative SQLite row and final Qdrant payload must both hold keyB (never reverted to keyA)
  assert.equal((await store.getMemory(orphan.id))?.apiKeyId, keyB.id);
  assert.equal(getCount, 2);
  assert.equal(writtenApiKeyIds.length, 2);
  assert.equal(writtenApiKeyIds[writtenApiKeyIds.length - 1], keyB.id);
});

/** Qdrant that accepts every request and only answers once released. */
function holdQdrant() {
  const requests: string[] = [];
  let release: () => void = () => {};
  let markStarted: () => void = () => {};
  const started = new Promise<void>((resolve) => {
    markStarted = resolve;
  });
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    requests.push(typeof input === "string" ? input : input.toString());
    markStarted();
    await released;
    return new Response("unavailable", { status: 500 });
  }) as typeof fetch;
  return { requests, started, release };
}

async function createMemoryThenEnableQdrant(key: string) {
  const memory = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key,
    content: "Saved before Qdrant stalled",
    metadata: {},
    expiresAt: null,
  });
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_stalled",
  });
  return memory;
}

test("editing a memory does not wait for a stalled Qdrant", async () => {
  const memory = await createMemoryThenEnableQdrant("qdrant.stalled.edit");
  const qdrant = holdQdrant();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const outcome = await Promise.race([
      store.updateMemory(memory.id, { metadata: { edited: true } }),
      new Promise<string>((resolve) => {
        timer = setTimeout(() => resolve("still waiting for Qdrant"), 2000);
      }),
    ]);
    assert.equal(outcome, true);
    assert.deepEqual((await store.getMemory(memory.id))?.metadata, { edited: true });
    await qdrant.started;
    assert.equal(qdrant.requests.length, 1, "the edit is still sent to Qdrant in the background");
  } finally {
    clearTimeout(timer);
    qdrant.release();
    await drainSetImmediate();
  }
});

test("assigning a key and deleting stop waiting for a stalled Qdrant after five seconds", async (t) => {
  const keyA = await createApiKey("Team A", "machine-1");
  const memory = await createMemoryThenEnableQdrant("qdrant.stalled.assign");
  const qdrant = holdQdrant();
  t.mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const assign = store.updateMemory(memory.id, { apiKeyId: keyA.id });
    await qdrant.started;
    t.mock.timers.tick(5_000);
    assert.equal(await assign, true);
    assert.equal((await store.getMemory(memory.id))?.apiKeyId, keyA.id);

    const remove = store.deleteMemory(memory.id);
    await drainSetImmediate();
    t.mock.timers.tick(5_000);
    assert.equal(await remove, true);
    assert.equal(await store.getMemory(memory.id), null);
    assert.equal(
      qdrant.requests.length,
      2,
      "delete aborts the preparatory GET and dispatches a bounded delete request"
    );
    assert.match(qdrant.requests[1] ?? "", /\/points\/delete/);
  } finally {
    t.mock.timers.reset();
    qdrant.release();
    await drainSetImmediate();
  }
});

test("syncSemanticMemoryPoint 404 fallback completes full upsert with new apiKeyId and retrieval guards SQLite ownership", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-embed-23114",
    name: "test-openai-embed",
    isActive: true,
  });

  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "qdrant.fallback",
    content: "Memory created before Qdrant was enabled",
    metadata: { origin: "legacy" },
    expiresAt: new Date("2028-01-01T00:00:00.000Z"),
  });

  // Legitimate memory owned by keyA so we also verify fallback when stale Qdrant hits are filtered out
  const localForA = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "qdrant.local.a",
    content: "Qdrant enabled fallback record owned by keyA",
    metadata: {},
    expiresAt: null,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_fallback",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
    memoryVectorStore: "qdrant",
    memoryEmbeddingSource: "remote",
    memoryEmbeddingProviderModel: "openai/text-embedding-3-small",
  });
  invalidateMemorySettingsCache();

  const putBodies: Array<Record<string, unknown>> = [];
  const searchCalls: Array<{ filterApiKeyId?: string }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";

    if (url.includes("/embeddings")) {
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2, 0.3, 0.4] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith(`/points/${orphan.id}`)) {
      return new Response("Not found", { status: 404 });
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_fallback")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putBodies.push(JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "POST" && url.includes("/points/search")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        filter?: { must?: Array<{ key?: string; match?: { value?: string } }> };
      };
      const apiKeyFilter = body.filter?.must?.find((m) => m.key === "apiKeyId")?.match?.value;
      searchCalls.push({ filterApiKeyId: apiKeyFilter });
      // Always return orphan.id (now owned by keyB in SQLite) to simulate a stale Qdrant payload
      return new Response(
        JSON.stringify({
          result: [{ id: orphan.id, score: 0.99, payload: { apiKeyId: apiKeyFilter ?? "" } }],
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  // Assign orphan -> keyB; 404 triggers full upsert carrying keyB and expiresAtUnix
  const res = await memoryIdRoute.PUT(
    makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyB.id }),
    makeParams(orphan.id)
  );
  assert.equal(res.status, 200);
  assert.equal(putBodies.length, 1);
  const point = (putBodies[0].points as Array<{ id: string; payload: Record<string, unknown> }>)[0];
  assert.equal(point.id, orphan.id);
  assert.equal(point.payload.apiKeyId, keyB.id);
  assert.equal(
    point.payload.expiresAtUnix,
    Math.floor(new Date("2028-01-01T00:00:00.000Z").getTime() / 1000)
  );

  // Stale Qdrant hit for keyA must be filtered out across semantic, hybrid, and retrievePreview,
  // falling back to keyA's own SQLite memory without leaking orphan.id
  for (const strategy of ["semantic", "hybrid"] as const) {
    const hitsA = await retrieveMemories(keyA.id, {
      query: "Qdrant enabled",
      retrievalStrategy: strategy,
    });
    assert.deepEqual(
      hitsA.map((m) => m.id),
      [localForA.id],
      `strategy=${strategy} must drop stale Qdrant hit for keyB and fall back to keyA's local memory`
    );
  }

  const previewA = await retrievePreview(keyA.id, "Qdrant enabled", {
    strategy: "semantic",
    maxTokens: 2000,
    limit: 10,
  });
  assert.deepEqual(
    previewA.items.map((item) => item.memory.id),
    [localForA.id]
  );

  // Global preview (apiKeyId=null) remains unscoped and returns the Qdrant hit
  const previewGlobal = await retrievePreview(null, "Qdrant enabled", {
    strategy: "semantic",
    maxTokens: 2000,
    limit: 10,
  });
  assert.deepEqual(
    previewGlobal.items.map((item) => item.memory.id),
    [orphan.id]
  );

  // keyB legitimately retrieves orphan.id directly from Qdrant
  const ownedHits = await retrieveMemories(keyB.id, {
    query: "Qdrant enabled",
    retrievalStrategy: "semantic",
  });
  assert.deepEqual(
    ownedHits.map((m) => m.id),
    [orphan.id]
  );

  // Prove Qdrant /points/search was actually invoked for every retrieval above (no false pass)
  assert.deepEqual(
    searchCalls.map((c) => c.filterApiKeyId),
    [keyA.id, keyA.id, keyA.id, undefined, keyB.id]
  );
});

test("sqlite-vec searchVector and searchHybrid immediately isolate by reassigned apiKeyId without re-embedding", async (t) => {
  const savedDisable = process.env.VECTOR_STORE_DISABLE_VEC;
  delete process.env.VECTOR_STORE_DISABLE_VEC;
  _resetVectorStoreSingleton();

  try {
    const vec = getVectorStore();
    if (!vec) {
      t.skip("sqlite-vec native extension unavailable on this host");
      return;
    }

    const keyA = await createApiKey("Team A", "machine-1");
    const keyB = await createApiKey("Team B", "machine-1");
    const orphan = await store.createMemory({
      apiKeyId: "",
      sessionId: "",
      type: MemoryType.SEMANTIC,
      key: "vec.assign",
      content: "Vector isolation after ownership assignment",
      metadata: {},
      expiresAt: null,
    });

    const ready = await vec.ensureReady({
      source: "static",
      model: "test-vec-4d",
      dimensions: 4,
      signature: "test-vec-4d:4",
      reason: "test",
    });
    assert.equal(ready.ready, true);

    const embedding = new Float32Array([1, 0, 0, 0]);
    await vec.upsertVector(orphan.id, embedding);

    // Before assignment: neither key sees the vector hit
    assert.deepEqual(await vec.searchVector(embedding, 5, keyA.id), []);
    assert.deepEqual(await vec.searchHybrid(embedding, "isolation assignment", 5, keyA.id), []);

    // Assign to keyA via route (no vector re-embed needed)
    const res = await memoryIdRoute.PUT(
      makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyA.id }),
      makeParams(orphan.id)
    );
    assert.equal(res.status, 200);

    const hitsA = await vec.searchVector(embedding, 5, keyA.id);
    assert.deepEqual(
      hitsA.map((h) => h.memoryId),
      [orphan.id]
    );
    const hybridA = await vec.searchHybrid(embedding, "isolation assignment", 5, keyA.id);
    assert.deepEqual(
      hybridA.map((h) => h.memoryId),
      [orphan.id]
    );
    assert.deepEqual(await vec.searchVector(embedding, 5, keyB.id), []);
  } finally {
    if (savedDisable === undefined) delete process.env.VECTOR_STORE_DISABLE_VEC;
    else process.env.VECTOR_STORE_DISABLE_VEC = savedDisable;
    _resetVectorStoreSingleton();
  }
});

test("ObsidianBackend.update inserts apiKeyId into legacy frontmatter that lacked the field", async () => {
  const vaultDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-obsidian-23114-"));
  try {
    const legacyId = "legacy-note-1";
    const notePath = path.join(vaultDir, "legacy.md");
    fs.writeFileSync(
      notePath,
      [
        "---",
        `id: ${legacyId}`,
        "type: factual",
        "key: legacy.note",
        "createdAt: 2026-01-01T00:00:00.000Z",
        "updatedAt: 2026-01-01T00:00:00.000Z",
        "---",
        "",
        "Legacy note without apiKeyId",
      ].join("\n"),
      "utf-8"
    );

    const backend = new ObsidianBackend(vaultDir);
    await backend.initialize();
    assert.equal((await backend.get(legacyId))?.apiKeyId, "");

    assert.equal(await backend.update(legacyId, { apiKeyId: "key-assigned" }), true);
    const reloaded = await backend.get(legacyId);
    assert.equal(reloaded?.apiKeyId, "key-assigned");
    assert.equal(reloaded?.content.trim(), "Legacy note without apiKeyId");
  } finally {
    fs.rmSync(vaultDir, { recursive: true, force: true });
  }
});
