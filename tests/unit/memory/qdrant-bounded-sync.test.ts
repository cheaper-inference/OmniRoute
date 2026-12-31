/**
 * Bounded Qdrant sync lifecycle, caller abort propagation, timeout warning logs,
 * slow local embedding timeout configuration, and sqlite-vec TOCTOU reload guards.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  createIsolatedDataDir,
  drainSetImmediate,
  makeJsonRequest,
  makeParams,
  resetIsolatedStorage,
  waitForCondition,
  withTimeout,
} from "./qdrant-sync-test-helpers.ts";

const TEST_DATA_DIR = createIsolatedDataDir("omniroute-qdrant-bounded-sync-");
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.VECTOR_STORE_DISABLE_VEC = "true";
process.env.API_KEY_SECRET = "test-secret-qdrant-bounded-sync";

const core = await import("../../../src/lib/db/core.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { createApiKey } = await import("../../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../../src/lib/db/providers.ts");
const memoryIdRoute = await import("../../../src/app/api/memory/[id]/route.ts");
const store = await import("../../../src/lib/memory/store.ts");
const {
  syncSemanticMemoryPoint,
  upsertSemanticMemoryPoint,
  deleteSemanticMemoryPoint,
  getQdrantSyncTimeouts,
  _setQdrantTimeoutsForTest,
} = await import("../../../src/lib/memory/qdrant.ts");
const { invalidateMemorySettingsCache } = await import("../../../src/lib/memory/settings.ts");
const { retrieveMemories, retrievePreview } = await import("../../../src/lib/memory/retrieval.ts");
const { getVectorStore, _resetVectorStoreSingleton } =
  await import("../../../src/lib/memory/vectorStore.ts");
const { MemoryType } = await import("../../../src/lib/memory/types.ts");

const ORIGINAL_FETCH = globalThis.fetch;

async function resetStorage(): Promise<void> {
  await resetIsolatedStorage(TEST_DATA_DIR, {
    resetDbInstance: core.resetDbInstance,
    updateSettings,
    invalidateMemorySettingsCache,
  });
}

test.beforeEach(async () => {
  _setQdrantTimeoutsForTest(null);
  globalThis.fetch = ORIGINAL_FETCH;
  await resetStorage();
});

test.afterEach(async () => {
  _setQdrantTimeoutsForTest(null);
  globalThis.fetch = ORIGINAL_FETCH;
  await drainSetImmediate();
});

test.after(async () => {
  _setQdrantTimeoutsForTest(null);
  globalThis.fetch = ORIGINAL_FETCH;
  await drainSetImmediate();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("PUT /api/memory/[id] does not block on unresponsive Qdrant and deleteMemory cancels stalled Qdrant sync", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "qdrant.hang",
    content: "Should commit without waiting for Qdrant",
    metadata: {},
    expiresAt: null,
  });

  _setQdrantTimeoutsForTest({ waitMs: 50 });
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_hang",
  });

  let stalledGetSignal: AbortSignal | undefined;
  let stalledGetEntered: (() => void) | null = null;
  const stalledGetStarted = new Promise<void>((resolve) => {
    stalledGetEntered = resolve;
  });
  let deleteCallCount = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${orphan.id}`)) {
      stalledGetSignal = init?.signal ?? undefined;
      stalledGetEntered?.();
      return await new Promise<Response>((_, reject) => {
        if (stalledGetSignal?.aborted) {
          reject(stalledGetSignal.reason ?? new Error("Aborted"));
          return;
        }
        stalledGetSignal?.addEventListener(
          "abort",
          () => reject(stalledGetSignal?.reason ?? new Error("Aborted")),
          { once: true }
        );
      });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCallCount += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  // 1) PUT must return immediately after SQLite commit even while Qdrant GET is hung
  const putRes = await withTimeout(
    memoryIdRoute.PUT(
      makeJsonRequest(`http://localhost/api/memory/${orphan.id}`, "PUT", { apiKeyId: keyA.id }),
      makeParams(orphan.id)
    ),
    1500,
    "PUT blocked on hung Qdrant sync"
  );
  assert.equal(putRes.status, 200);
  assert.equal((await store.getMemory(orphan.id))?.apiKeyId, keyA.id);

  // Wait for the detached sync to enter Qdrant GET
  await withTimeout(stalledGetStarted, 1500, "Timed out waiting for background Qdrant GET");

  // 2) deleteMemory must cancel the stalled update sync immediately and delete from Qdrant + SQLite
  const deleted = await withTimeout(
    store.deleteMemory(orphan.id),
    1500,
    "deleteMemory blocked behind hung Qdrant sync"
  );
  assert.equal(deleted, true);
  assert.equal(
    stalledGetSignal?.aborted,
    true,
    "deleteMemory should abort in-flight Qdrant update"
  );
  assert.equal(deleteCallCount, 1);
  assert.equal(await store.getMemory(orphan.id), null);
});

test("deleteMemory cancels stalled embedding re-embed work without cooling down provider connection", async () => {
  const conn = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-embed-cancel-23114",
    name: "test-openai-embed-cancel",
    isActive: true,
  });
  const item = await store.createMemory({
    apiKeyId: "key-embed-cancel",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "embed.hang",
    content: "Initial content",
    metadata: {},
    expiresAt: null,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_embed_cancel",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });

  let embedSignal: AbortSignal | undefined;
  let embedEntered: (() => void) | null = null;
  const embedStarted = new Promise<void>((resolve) => {
    embedEntered = resolve;
  });
  let deleteCallCount = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      embedSignal = init?.signal ?? undefined;
      embedEntered?.();
      return await new Promise<Response>((_, reject) => {
        if (embedSignal?.aborted) {
          reject(embedSignal.reason ?? new Error("Aborted"));
          return;
        }
        embedSignal?.addEventListener(
          "abort",
          () => reject(embedSignal?.reason ?? new Error("Aborted")),
          { once: true }
        );
      });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCallCount += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  // Content edit triggers Qdrant re-embed, but updateMemory must return immediately
  const ok = await withTimeout(
    store.updateMemory(item.id, { content: "Updated content triggering re-embed" }),
    1500,
    "updateMemory blocked on hung embedding"
  );
  assert.equal(ok, true);

  await withTimeout(embedStarted, 1500, "Timed out waiting for embedding request");

  const deleted = await withTimeout(
    store.deleteMemory(item.id),
    1500,
    "deleteMemory blocked behind hung embedding"
  );
  assert.equal(deleted, true);
  assert.equal(embedSignal?.aborted, true, "deleteMemory should abort in-flight embedding request");
  assert.equal(deleteCallCount, 1);
  assert.equal(await store.getMemory(item.id), null);

  // Aborting on behalf of delete must not cool down or deactivate the provider connection
  await drainSetImmediate();
  const connRow = core
    .getDbInstance()
    .prepare(
      "SELECT is_active, test_status, rate_limited_until FROM provider_connections WHERE id = ?"
    )
    .get(conn.id) as
    | { is_active: number; test_status: string | null; rate_limited_until: string | null }
    | undefined;
  assert.equal(connRow?.is_active, 1);
  assert.equal(connRow?.rate_limited_until ?? null, null);
});

test("Qdrant sync, upsert, and delete bound hung network and embedding calls via timeout", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-timeout-23114",
    name: "test-openai-timeout",
    isActive: true,
  });
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_timeout",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });

  const observedSignals: Array<AbortSignal | undefined> = [];
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    const sig = init?.signal ?? undefined;
    observedSignals.push(sig);
    return await new Promise<Response>((_, reject) => {
      if (sig?.aborted) {
        reject(sig.reason ?? new Error("Aborted"));
        return;
      }
      sig?.addEventListener("abort", () => reject(sig.reason ?? new Error("Aborted")), {
        once: true,
      });
    });
  }) as typeof fetch;

  const sample = {
    id: "mem-timeout-1",
    apiKeyId: "key-1",
    sessionId: "",
    key: "timeout.test",
    content: "Timeout test",
    metadata: {},
    createdAt: "2026-01-01T00:00:00.000Z",
    expiresAt: null,
  };

  const syncRes = await withTimeout(
    syncSemanticMemoryPoint(sample, { reembed: false, timeoutMs: 40 }),
    1500,
    "sync hung"
  );
  assert.equal(syncRes.ok, false);
  assert.match(syncRes.error ?? "", /timed out|abort/i);

  const upsertRes = await withTimeout(
    upsertSemanticMemoryPoint(sample, { timeoutMs: 40 }),
    1500,
    "upsert hung"
  );
  assert.equal(upsertRes.ok, false);
  assert.match(upsertRes.error ?? "", /timed out|abort/i);

  const deleteRes = await withTimeout(
    deleteSemanticMemoryPoint(sample.id, { timeoutMs: 40 }),
    1500,
    "delete hung"
  );
  assert.equal(deleteRes.ok, false);
  assert.match(deleteRes.error ?? "", /timed out|abort/i);

  assert.equal(observedSignals.length, 3);
  assert.ok(
    observedSignals.every((s) => s?.aborted === true),
    "every timed-out fetch must receive an aborted AbortSignal"
  );
});

test("deleteMemory advances immediately even when hung Qdrant GET ignores AbortSignal", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "noncooperative.get",
    content: "Non-cooperative fetch must not freeze chain",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  _setQdrantTimeoutsForTest({ waitMs: 50 });
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_noncoop",
  });

  let getEntered: (() => void) | null = null;
  const getStarted = new Promise<void>((resolve) => {
    getEntered = resolve;
  });
  let deleteCalls = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      getEntered?.();
      // Deliberately ignore init.signal and never resolve or reject
      return await new Promise<Response>(() => {});
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  assert.equal(await store.updateMemory(item.id, { apiKeyId: keyA.id }), true);
  await withTimeout(getStarted, 1500, "Timed out waiting for non-cooperative GET");

  const deleted = await withTimeout(
    store.deleteMemory(item.id),
    1500,
    "deleteMemory must advance past a non-cooperative hung GET"
  );
  assert.equal(deleted, true);
  assert.equal(deleteCalls, 1);
  assert.equal(await store.getMemory(item.id), null);
});

test("deleteMemory serializes after an outbound PUT and reconciles a late-landed timed-out PUT", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-b1-23114",
    name: "test-openai-b1",
    isActive: true,
  });
  // Part A: outbound PUT /points?wait=true is NOT aborted early by deleteMemory; delete runs after
  const itemA = await store.createMemory({
    apiKeyId: "key-b1-a",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b1.serial",
    content: "Initial A",
    metadata: {},
    expiresAt: null,
  });
  const itemB = await store.createMemory({
    apiKeyId: "key-b1-b",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b1.late",
    content: "Initial B",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_b1",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });

  const remotePoints = new Map<string, Record<string, unknown>>();
  const opsA: string[] = [];
  let putEnteredA: (() => void) | null = null;
  const putStartedA = new Promise<void>((resolve) => {
    putEnteredA = resolve;
  });
  let releasePutA: (() => void) | null = null;
  let putSignalA: AbortSignal | undefined;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.2, 0.3, 0.4, 0.5] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_b1")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putSignalA = init?.signal ?? undefined;
      opsA.push("put:start");
      putEnteredA?.();
      await new Promise<void>((resolve) => {
        releasePutA = resolve;
      });
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
      opsA.push("put:end");
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      opsA.push("delete");
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    assert.equal(await store.updateMemory(itemA.id, { content: "Edited A" }), true);
    await withTimeout(putStartedA, 1500, "Timed out waiting for outbound PUT (Part A)");

    const deletePromiseA = store.deleteMemory(itemA.id);
    await new Promise((resolve) => setTimeout(resolve, 40));
    assert.equal(
      putSignalA?.aborted,
      false,
      "deleteMemory must not abort an already-sent mutating PUT prematurely"
    );
    assert.deepEqual(opsA, ["put:start"]);

    releasePutA?.();
    assert.equal(
      await withTimeout(deletePromiseA, 1500, "deleteMemory should finish right after PUT"),
      true
    );
  } finally {
    releasePutA?.();
  }
  assert.deepEqual(opsA, ["put:start", "put:end", "delete"]);
  assert.equal(remotePoints.has(itemA.id), false);
  assert.equal(await store.getMemory(itemA.id), null);

  // Part B: if an outbound PUT times out and lands remotely AFTER deleteMemory finished,
  // late settlement triggers reconciliation that removes the resurrected point.
  _setQdrantTimeoutsForTest({ fetchMs: 60, syncMs: 80, deleteMs: 1000 });

  let putEnteredB: (() => void) | null = null;
  const putStartedB = new Promise<void>((resolve) => {
    putEnteredB = resolve;
  });
  let releaseLatePutB: (() => void) | null = null;
  let deleteCountB = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.2, 0.3, 0.4, 0.5] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_b1")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putEnteredB?.();
      // Ignore abort signal to simulate a write already accepted by Qdrant that lands late
      await new Promise<void>((resolve) => {
        releaseLatePutB = resolve;
      });
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCountB += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    assert.equal(await store.updateMemory(itemB.id, { content: "Edited B" }), true);
    await withTimeout(putStartedB, 1500, "Timed out waiting for outbound PUT (Part B)");

    // Wait for bounded timeout to release the chain so deleteMemory completes
    assert.equal(
      await withTimeout(
        store.deleteMemory(itemB.id),
        1500,
        "deleteMemory should advance after bounded write timeout"
      ),
      true
    );
    assert.equal(deleteCountB, 1);
    assert.equal(await store.getMemory(itemB.id), null);

    // Now the timed-out PUT finally commits remotely, resurrecting itemB in remotePoints
    releaseLatePutB?.();

    // Reconciliation must detect the deleted SQLite row and delete the resurrected point
    await waitForCondition(
      () => deleteCountB >= 2 && !remotePoints.has(itemB.id),
      2000,
      "compensating Qdrant delete after late-landed PUT"
    );
  } finally {
    releaseLatePutB?.();
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(remotePoints.has(itemB.id), false);
});

test("timed-out in-flight re-embed keeps pendingReembed so a subsequent apiKeyId-only update still re-embeds", async () => {
  const keyB = await createApiKey("Team B", "machine-1");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-s1-23114",
    name: "test-openai-s1",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "s1.reembed",
    content: "Old text A",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_s1",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  // Bound job #1 so the first embedding attempt times out quickly while job #2 succeeds cleanly
  _setQdrantTimeoutsForTest({ fetchMs: 120, syncMs: 120, deleteMs: 1000 });

  let embedAttempts = 0;
  let firstEmbedEntered: (() => void) | null = null;
  const firstEmbedStarted = new Promise<void>((resolve) => {
    firstEmbedEntered = resolve;
  });
  let payloadCalls = 0;
  const upsertPayloads: Array<Record<string, unknown>> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      embedAttempts += 1;
      if (embedAttempts === 1) {
        firstEmbedEntered?.();
        const sig = init?.signal ?? undefined;
        return await new Promise<Response>((_, reject) => {
          if (sig?.aborted) {
            reject(sig.reason ?? new Error("Aborted"));
            return;
          }
          sig?.addEventListener("abort", () => reject(sig.reason ?? new Error("Aborted")), {
            once: true,
          });
        });
      }
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.9, 0.1, 0.0, 0.0] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_s1")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadCalls += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ payload?: Record<string, unknown> }>;
      };
      if (body.points?.[0]?.payload) upsertPayloads.push(body.points[0].payload);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Content edit starts re-embed job #1 (which will time out at 120ms)
    assert.equal(await store.updateMemory(item.id, { content: "New text B" }), true);
    await withTimeout(firstEmbedStarted, 1500, "Timed out waiting for first embedding attempt");

    // 2) While job #1 is in flight, enqueue an apiKeyId-only update (reembed=false)
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyB.id }), true);

    // 3) Once job #1 times out, job #2 must inherit pendingReembed and perform a full upsert
    await waitForCondition(
      () => upsertPayloads.length >= 1,
      2000,
      "inherited full re-embed upsert"
    );
    await drainSetImmediate();
  } finally {
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(embedAttempts, 2);
  assert.equal(
    payloadCalls,
    0,
    "must not downgrade to payload-only while re-embed is still pending"
  );
  assert.equal(upsertPayloads.length, 1);
  assert.equal(upsertPayloads[0].apiKeyId, keyB.id);
  assert.equal(upsertPayloads[0].content, "New text B");
});

test("queued Qdrant updates coalesce superseded pending jobs while preserving reembed=true", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-coalesce-23114",
    name: "test-openai-coalesce",
    isActive: true,
  });

  const orphan = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "coalesce.test",
    content: "Original text",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  _setQdrantTimeoutsForTest({ waitMs: 50 });
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_coalesce",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });

  let releaseFirstGet: (() => void) | null = null;
  let firstGetEntered: (() => void) | null = null;
  const firstGetStarted = new Promise<void>((resolve) => {
    firstGetEntered = resolve;
  });
  let pointGetCount = 0;
  let payloadPostCount = 0;
  let embedCalls = 0;
  const upsertPayloads: Array<Record<string, unknown>> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${orphan.id}`)) {
      pointGetCount += 1;
      if (pointGetCount === 1) {
        firstGetEntered?.();
        await new Promise<void>((resolve) => {
          releaseFirstGet = resolve;
        });
      }
      return new Response(
        JSON.stringify({
          result: {
            id: orphan.id,
            payload: { key: "coalesce.test", content: "Original text", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadPostCount += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (url.includes("/embeddings")) {
      embedCalls += 1;
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.5, 0.5, 0.5, 0.5] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_coalesce")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ payload?: Record<string, unknown> }>;
      };
      if (body.points?.[0]?.payload) upsertPayloads.push(body.points[0].payload);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Start first update (payload-only) and pause it on Qdrant GET
    assert.equal(await store.updateMemory(orphan.id, { apiKeyId: keyA.id }), true);
    await withTimeout(firstGetStarted, 1500, "Timed out waiting for first Qdrant GET");

    // 2) While job #1 is in flight, enqueue a content change (reembed=true),
    //    followed by an apiKeyId-only change (reembed=false).
    //    Job #3 must coalesce job #2 and inherit reembed=true so the text edit is still re-embedded.
    assert.equal(
      await store.updateMemory(orphan.id, { content: "Edited text while queued" }),
      true
    );
    assert.equal(await store.updateMemory(orphan.id, { apiKeyId: keyB.id }), true);

    releaseFirstGet?.();
    await waitForCondition(() => upsertPayloads.length >= 1, 2000, "coalesced re-embed upsert");
    await drainSetImmediate();
  } finally {
    releaseFirstGet?.();
  }

  // Without coalescing, job #3 would perform a second point GET + second payload POST after job #2
  assert.equal(pointGetCount, 1, "only job #1 should issue a point GET");
  assert.equal(payloadPostCount, 1, "only job #1 should issue a payload POST");
  assert.equal(embedCalls, 1, "coalesced queued updates should re-embed exactly once");
  assert.equal(upsertPayloads.length, 1);
  assert.equal(upsertPayloads[0].apiKeyId, keyB.id);
  assert.equal(upsertPayloads[0].content, "Edited text while queued");
});

test("sqlite-vec retrieval and preview re-verify SQLite api_key_id ownership on TOCTOU ownership change", async (t) => {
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
    await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      apiKey: "sk-test-toctou-23114",
      name: "test-openai-toctou",
      isActive: true,
    });

    const target = await store.createMemory({
      apiKeyId: keyA.id,
      sessionId: "",
      type: MemoryType.SEMANTIC,
      key: "toctou.secret",
      content: "Owned by A then reassigned to B mid-retrieval",
      metadata: {},
      expiresAt: null,
    });

    await updateSettings({
      qdrantEnabled: false,
      memoryVectorStore: "sqlite-vec",
      memoryEmbeddingSource: "remote",
      memoryEmbeddingProviderModel: "openai/text-embedding-3-small",
    });
    invalidateMemorySettingsCache();

    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url.includes("/embeddings")) {
        return new Response(
          JSON.stringify({
            object: "list",
            data: [{ object: "embedding", index: 0, embedding: [1, 0, 0, 0] }],
            model: "text-embedding-3-small",
            usage: { prompt_tokens: 4, total_tokens: 4 },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      }
      return new Response(`unexpected ${url}`, { status: 500 });
    }) as typeof fetch;

    const origSearchVector = vec.searchVector.bind(vec);
    const origSearchHybrid = vec.searchHybrid.bind(vec);
    const origEnsureReady = vec.ensureReady.bind(vec);

    const vectorCalls: Array<string | undefined> = [];
    const hybridCalls: Array<string | undefined> = [];

    // Simulate TOCTOU: vector search returns target.id while ownership flips to keyB before reload
    vec.ensureReady = async () => ({ ready: true, reason: "test-mock" });
    vec.searchVector = async (_vector, _topK, apiKeyId) => {
      vectorCalls.push(apiKeyId);
      assert.equal(await store.updateMemory(target.id, { apiKeyId: keyB.id }), true);
      return [{ memoryId: target.id, distance: 0.1, score: 0.91 }];
    };
    vec.searchHybrid = async (_vector, _query, _topK, apiKeyId) => {
      hybridCalls.push(apiKeyId);
      assert.equal(await store.updateMemory(target.id, { apiKeyId: keyB.id }), true);
      return [
        {
          memoryId: target.id,
          vecRank: 1,
          ftsRank: 1,
          rrfScore: 0.032,
          vecDistance: 0.1,
          ftsScore: -1.0,
        },
      ];
    };

    try {
      // 1) retrieveMemories (semantic) must NOT leak keyB's row to keyA
      assert.equal(await store.updateMemory(target.id, { apiKeyId: keyA.id }), true);
      const semHits = await retrieveMemories(keyA.id, {
        query: "reassigned mid-retrieval",
        retrievalStrategy: "semantic",
      });
      assert.deepEqual(
        semHits,
        [],
        "semantic vector reload must enforce SQLite apiKeyId ownership"
      );
      assert.deepEqual(vectorCalls, [keyA.id]);

      // 2) retrieveMemories (hybrid) must NOT leak keyB's row to keyA
      assert.equal(await store.updateMemory(target.id, { apiKeyId: keyA.id }), true);
      const hybHits = await retrieveMemories(keyA.id, {
        query: "reassigned mid-retrieval",
        retrievalStrategy: "hybrid",
      });
      assert.deepEqual(hybHits, [], "hybrid vector reload must enforce SQLite apiKeyId ownership");
      assert.deepEqual(hybridCalls, [keyA.id]);

      // 3) retrievePreview (semantic, scoped to keyA) must NOT leak keyB's row
      assert.equal(await store.updateMemory(target.id, { apiKeyId: keyA.id }), true);
      const prevSem = await retrievePreview(keyA.id, "reassigned mid-retrieval", {
        strategy: "semantic",
        maxTokens: 2000,
        limit: 10,
      });
      assert.deepEqual(
        prevSem.items,
        [],
        "semantic preview vector reload must enforce SQLite apiKeyId ownership"
      );
      assert.deepEqual(vectorCalls, [keyA.id, keyA.id]);

      // 4) retrievePreview (hybrid, scoped to keyA) must NOT leak keyB's row
      assert.equal(await store.updateMemory(target.id, { apiKeyId: keyA.id }), true);
      const prevHyb = await retrievePreview(keyA.id, "reassigned mid-retrieval", {
        strategy: "hybrid",
        maxTokens: 2000,
        limit: 10,
      });
      assert.deepEqual(
        prevHyb.items,
        [],
        "hybrid preview vector reload must enforce SQLite apiKeyId ownership"
      );
      assert.deepEqual(hybridCalls, [keyA.id, keyA.id]);

      // 5) retrievePreview (global apiKeyId=null) preserves unscoped behavior
      const prevGlobalSem = await retrievePreview(null, "reassigned mid-retrieval", {
        strategy: "semantic",
        maxTokens: 2000,
        limit: 10,
      });
      assert.deepEqual(
        prevGlobalSem.items.map((i) => i.memory.id),
        [target.id]
      );
      assert.deepEqual(vectorCalls, [keyA.id, keyA.id, undefined]);

      const prevGlobalHyb = await retrievePreview(null, "reassigned mid-retrieval", {
        strategy: "hybrid",
        maxTokens: 2000,
        limit: 10,
      });
      assert.deepEqual(
        prevGlobalHyb.items.map((i) => i.memory.id),
        [target.id]
      );
      assert.deepEqual(hybridCalls, [keyA.id, keyA.id, undefined]);
    } finally {
      vec.searchVector = origSearchVector;
      vec.searchHybrid = origSearchHybrid;
      vec.ensureReady = origEnsureReady;
    }
  } finally {
    if (savedDisable === undefined) delete process.env.VECTOR_STORE_DISABLE_VEC;
    else process.env.VECTOR_STORE_DISABLE_VEC = savedDisable;
    _resetVectorStoreSingleton();
  }
});

test("getQdrantSyncTimeouts defaults to 60s for slow local embeddings and honors QDRANT_SYNC_TIMEOUT_MS", () => {
  const prev = process.env.QDRANT_SYNC_TIMEOUT_MS;
  try {
    delete process.env.QDRANT_SYNC_TIMEOUT_MS;
    assert.equal(getQdrantSyncTimeouts().syncMs, 60_000);

    process.env.QDRANT_SYNC_TIMEOUT_MS = "120000";
    assert.equal(getQdrantSyncTimeouts().syncMs, 120_000);

    // Out-of-range values are clamped to [1000, 600000]
    process.env.QDRANT_SYNC_TIMEOUT_MS = "250";
    assert.equal(getQdrantSyncTimeouts().syncMs, 1_000);

    process.env.QDRANT_SYNC_TIMEOUT_MS = "9999999";
    assert.equal(getQdrantSyncTimeouts().syncMs, 600_000);

    // Invalid values fall back to default 60s
    process.env.QDRANT_SYNC_TIMEOUT_MS = "not-a-number";
    assert.equal(getQdrantSyncTimeouts().syncMs, 60_000);
  } finally {
    if (prev === undefined) delete process.env.QDRANT_SYNC_TIMEOUT_MS;
    else process.env.QDRANT_SYNC_TIMEOUT_MS = prev;
  }
});

test("Qdrant sync timeout logs a warning while deletion cancellation stays at debug level", async () => {
  const item = await store.createMemory({
    apiKeyId: "key-warn-timeout",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "qdrant.timeout.warn",
    content: "Original text",
    metadata: {},
    expiresAt: null,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_warn_timeout",
  });

  const warnMessages: string[] = [];
  const origWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    warnMessages.push(
      args.map((arg) => (typeof arg === "string" ? arg : JSON.stringify(arg))).join(" ")
    );
  };

  let releaseStall: (() => void) | null = null;
  const stalled = new Promise<void>((resolve) => {
    releaseStall = resolve;
  });

  try {
    // 1) Transport fetchMs timeout (50ms < 500ms syncMs) must emit exactly ONE warning with timeoutMs=50
    _setQdrantTimeoutsForTest({ syncMs: 500, fetchMs: 50, waitMs: 50, deleteMs: 50 });
    globalThis.fetch = (async () => {
      await stalled;
      return new Response("late", { status: 500 });
    }) as typeof fetch;

    await store.updateMemory(item.id, { metadata: { v: 1 } });
    await waitForCondition(
      () => warnMessages.some((m) => m.includes("qdrant.sync.timeout") && m.includes(item.id)),
      1500,
      "warning log on Qdrant transport timeout"
    );
    await new Promise((resolve) => setTimeout(resolve, 60));
    await drainSetImmediate(5);
    const transportWarns = warnMessages.filter((m) => m.includes("qdrant.sync.timeout"));
    assert.equal(
      transportWarns.length,
      1,
      `expected exactly one warning per timeout, got: ${warnMessages.join(" | ")}`
    );
    assert.match(transportWarns[0], /"timeoutMs":50\b/);

    // 2) Upstream 500 whose body mentions "timed out" must log qdrant.sync.fail, not qdrant.sync.timeout
    warnMessages.length = 0;
    _setQdrantTimeoutsForTest({ syncMs: 500, fetchMs: 500, waitMs: 50, deleteMs: 50 });
    globalThis.fetch = (async () => {
      return new Response("upstream proxy timed out", { status: 500 });
    }) as typeof fetch;

    await store.updateMemory(item.id, { metadata: { v: 11 } });
    await waitForCondition(
      () => warnMessages.some((m) => m.includes("qdrant.sync.fail") && m.includes(item.id)),
      1500,
      "qdrant.sync.fail warning on HTTP 500 body mentioning timed out"
    );
    assert.equal(
      warnMessages.some((m) => m.includes("qdrant.sync.timeout")),
      false,
      "upstream 500 body text must not be misclassified as local timeout"
    );

    // 3) Outer queue syncMs timeout on non-cooperative hang must also emit exactly ONE warning
    warnMessages.length = 0;
    _setQdrantTimeoutsForTest({ syncMs: 50, fetchMs: 500, waitMs: 50, deleteMs: 50 });
    globalThis.fetch = (async () => {
      return await new Promise<Response>(() => {});
    }) as typeof fetch;

    await store.updateMemory(item.id, { metadata: { v: 12 } });
    await waitForCondition(
      () => warnMessages.some((m) => m.includes("qdrant.sync.timeout") && m.includes(item.id)),
      1500,
      "warning log on outer queue timeout"
    );
    await new Promise((resolve) => setTimeout(resolve, 60));
    await drainSetImmediate(5);
    assert.equal(
      warnMessages.filter((m) => m.includes("qdrant.sync.timeout")).length,
      1,
      `outer queue timeout must log exactly once, got: ${warnMessages.join(" | ")}`
    );

    // 4) Cancellation by deleteMemory must not log a timeout warning
    warnMessages.length = 0;
    _setQdrantTimeoutsForTest({ syncMs: 5_000, fetchMs: 5_000, waitMs: 200, deleteMs: 500 });
    let getEntered = false;
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      if (url.includes("/points/delete")) {
        return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
      }
      getEntered = true;
      return await new Promise<Response>((_, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new Error("Aborted")), { once: true });
      });
    }) as typeof fetch;

    await store.updateMemory(item.id, { metadata: { v: 2 } });
    await waitForCondition(() => getEntered, 1000, "background GET started");
    assert.equal(await store.deleteMemory(item.id), true);
    await drainSetImmediate(5);

    assert.equal(
      warnMessages.some((m) => m.includes("timeout")),
      false,
      `deletion abort should not emit timeout warnings: ${warnMessages.join(" | ")}`
    );
  } finally {
    console.warn = origWarn;
    releaseStall?.();
    await drainSetImmediate();
  }
});

test("coalesced apiKeyId assignment keeps waiting for its replacement job up to the wait budget", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  const item = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "qdrant.coalesce.waiter",
    content: "Coalesced waiter test",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_coalesce_waiter",
  });
  _setQdrantTimeoutsForTest({ fetchMs: 2_000, syncMs: 2_000, waitMs: 5_000, deleteMs: 1_000 });

  let getCount = 0;
  let releaseJobA: (() => void) | null = null;
  let releaseJobC: (() => void) | null = null;
  let jobAEntered: (() => void) | null = null;
  let jobCEntered: (() => void) | null = null;
  const jobAStarted = new Promise<void>((resolve) => {
    jobAEntered = resolve;
  });
  const jobCStarted = new Promise<void>((resolve) => {
    jobCEntered = resolve;
  });
  const writtenKeys: string[] = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      getCount += 1;
      if (getCount === 1) {
        jobAEntered?.();
        await new Promise<void>((resolve) => {
          releaseJobA = resolve;
        });
      }
      return new Response(
        JSON.stringify({
          result: {
            id: item.id,
            payload: {
              key: "qdrant.coalesce.waiter",
              content: "Coalesced waiter test",
              apiKeyId: keyA.id,
            },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as { payload?: { apiKeyId?: string } };
      if (getCount >= 2) {
        jobCEntered?.();
        await new Promise<void>((resolve) => {
          releaseJobC = resolve;
        });
      }
      writtenKeys.push(String(body.payload?.apiKeyId ?? ""));
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Job A (metadata edit) starts and blocks on Qdrant GET
    assert.equal(await store.updateMemory(item.id, { metadata: { step: "A" } }), true);
    await withTimeout(jobAStarted, 1500, "job A GET started");

    // 2) Job B assigns keyB (caller waits up to waitMs=5s), then Job C edits metadata and coalesces B
    let assignSettled = false;
    const assignPromise = store.updateMemory(item.id, { apiKeyId: keyB.id }).then((ok) => {
      assignSettled = true;
      return ok;
    });
    assert.equal(await store.updateMemory(item.id, { metadata: { step: "C" } }), true);

    // 3) Release Job A; Job B was coalesced into Job C, which now blocks on payload POST
    releaseJobA?.();
    await withTimeout(jobCStarted, 1500, "replacement job C payload POST started");
    await drainSetImmediate(5);
    assert.equal(
      assignSettled,
      false,
      "apiKeyId assignment must stay pending until the coalescing replacement job completes"
    );

    // 4) Release Job C; assignment now resolves with keyB synced to Qdrant
    releaseJobC?.();
    assert.equal(
      await withTimeout(assignPromise, 1500, "assignment resolves after C finishes"),
      true
    );
    assert.equal(writtenKeys[writtenKeys.length - 1], keyB.id);
  } finally {
    releaseJobA?.();
    releaseJobC?.();
    await drainSetImmediate();
  }
});

test("slow embedding exceeding fetchMs but within syncMs still completes and writes to Qdrant", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-slow-embed-23114",
    name: "test-openai-slow-embed",
    isActive: true,
  });
  const item = await store.createMemory({
    apiKeyId: "key-slow-embed",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "slow.local.embed",
    content: "Initial content",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_slow_embed",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  // fetchMs=60ms for Qdrant HTTP calls, syncMs=400ms for embedding + write
  _setQdrantTimeoutsForTest({ fetchMs: 60, syncMs: 400, waitMs: 50, deleteMs: 500 });

  let putCompleted = false;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      // Slower than fetchMs (60ms), well within syncMs (400ms)
      await new Promise((resolve) => setTimeout(resolve, 120));
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.2, 0.4, 0.6, 0.8] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_slow_embed")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putCompleted = true;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  assert.equal(
    await store.updateMemory(item.id, { content: "Updated for slow local model" }),
    true
  );
  await waitForCondition(() => putCompleted, 2000, "Qdrant PUT after slow embedding");
});
