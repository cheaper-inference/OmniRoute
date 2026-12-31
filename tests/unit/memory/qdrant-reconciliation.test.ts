/**
 * Bounded Qdrant late-write reconciliation, drift upgrades, and per-write timer isolation.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  createIsolatedDataDir,
  drainSetImmediate,
  resetIsolatedStorage,
  waitForCondition,
  withTimeout,
} from "./qdrant-sync-test-helpers.ts";

const TEST_DATA_DIR = createIsolatedDataDir("omniroute-qdrant-reconcile-");
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.VECTOR_STORE_DISABLE_VEC = "true";
process.env.API_KEY_SECRET = "test-secret-qdrant-reconcile";

const core = await import("../../../src/lib/db/core.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { createApiKey } = await import("../../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../../src/lib/db/providers.ts");
const store = await import("../../../src/lib/memory/store.ts");
const { _setQdrantTimeoutsForTest } = await import("../../../src/lib/memory/qdrant.ts");
const { invalidateMemorySettingsCache } = await import("../../../src/lib/memory/settings.ts");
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

test("delayed reconciliation removes a point when client fetch rejects on abort but Qdrant still commits late", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-b1-abort-23114",
    name: "test-openai-b1-abort",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: "key-b1-abort",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b1.abort.commit",
    content: "Initial content",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_b1_abort",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  // Local wait = 150ms, transport abort = 300ms, delayed reconcile = 150ms after unknown outcome
  _setQdrantTimeoutsForTest({
    fetchMs: 150,
    syncMs: 150,
    deleteMs: 1000,
    reconcileDelayMs: 150,
  });

  const remotePoints = new Map<string, Record<string, unknown>>();
  let putEntered: (() => void) | null = null;
  const putStarted = new Promise<void>((resolve) => {
    putEntered = resolve;
  });
  let serverLateCommitTimer: ReturnType<typeof setTimeout> | undefined;
  let clientSawAbortReject = false;
  let serverCommittedLate = false;
  let deleteCalls = 0;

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
    if (method === "GET" && url.endsWith("/collections/test_mem_b1_abort")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putEntered?.();
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      const sig = init?.signal ?? undefined;
      return await new Promise<Response>((_, reject) => {
        const onAbort = () => {
          clientSawAbortReject = true;
          // Client fetch rejects immediately on abort, yet Qdrant finishes committing 30ms later
          serverLateCommitTimer = setTimeout(() => {
            for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
            serverCommittedLate = true;
          }, 30);
          reject(sig?.reason ?? new Error("Aborted"));
        };
        if (sig?.aborted) {
          onAbort();
          return;
        }
        sig?.addEventListener("abort", onAbort, { once: true });
      });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    assert.equal(await store.updateMemory(item.id, { content: "Edited content" }), true);
    await withTimeout(putStarted, 1500, "Timed out waiting for outbound PUT");

    // deleteMemory completes once bounded write timeout releases the chain
    assert.equal(
      await withTimeout(store.deleteMemory(item.id), 1500, "deleteMemory should advance"),
      true
    );
    assert.equal(await store.getMemory(item.id), null);

    // Wait for transport abort -> late server commit -> delayed reconciliation delete
    await waitForCondition(
      () =>
        clientSawAbortReject &&
        serverCommittedLate &&
        deleteCalls >= 2 &&
        !remotePoints.has(item.id),
      2500,
      "delayed reconciliation delete after abort-rejected PUT committed late on server"
    );
  } finally {
    if (serverLateCommitTimer !== undefined) clearTimeout(serverLateCommitTimer);
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(clientSawAbortReject, true);
  assert.equal(serverCommittedLate, true);
  assert.equal(remotePoints.has(item.id), false);
});

test("late full upsert overwriting newer vector reconciles with full re-embed of latest SQLite row", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-b2-vector-23114",
    name: "test-openai-b2-vector",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b2.vector",
    content: "Initial",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_b2_vec",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  _setQdrantTimeoutsForTest({
    fetchMs: 70,
    syncMs: 70,
    deleteMs: 1000,
    reconcileDelayMs: 100,
  });

  const remoteStore = new Map<string, { vector: number[]; payload: Record<string, unknown> }>();
  let putACaptured: (() => void) | null = null;
  const putAStarted = new Promise<void>((resolve) => {
    putACaptured = resolve;
  });
  let releaseLatePutA: (() => void) | null = null;
  let putCount = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      const reqBody = JSON.parse(String(init?.body ?? "{}")) as { input?: string };
      const text = String(reqBody.input ?? "");
      // Distinct embeddings for Content A vs Content B
      const vec = text.includes("Content B") ? [0, 1, 0, 0] : [1, 0, 0, 0];
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: vec }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_b2_vec")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putCount += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points: Array<{ id: string; vector: number[]; payload: Record<string, unknown> }>;
      };
      if (putCount === 1) {
        putACaptured?.();
        // Hold first PUT (Content A) until Content B has already written vector B
        await new Promise<void>((resolve) => {
          releaseLatePutA = resolve;
        });
      }
      for (const p of body.points) {
        remoteStore.set(p.id, { vector: p.vector, payload: p.payload });
      }
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Update to Content A starts full PUT #1 (vector [1,0,0,0]) and times out locally
    assert.equal(await store.updateMemory(item.id, { content: "Content A" }), true);
    await withTimeout(putAStarted, 1500, "Timed out waiting for PUT A");

    // 2) Update to Content B + keyB succeeds after PUT #1 releases the queue locally
    assert.equal(
      await store.updateMemory(item.id, { content: "Content B", apiKeyId: keyB.id }),
      true
    );
    await waitForCondition(
      () => remoteStore.get(item.id)?.payload.content === "Content B",
      2000,
      "PUT B landing in remote store"
    );
    assert.deepEqual(remoteStore.get(item.id)?.vector, [0, 1, 0, 0]);

    // 3) Now late PUT #1 finally lands, overwriting remote vector & payload with stale Content A
    releaseLatePutA?.();

    // 4) Late-write reconciliation must run with reembed=true (PUT #3) and restore vector B + Content B + keyB
    await waitForCondition(
      () =>
        putCount >= 3 &&
        remoteStore.get(item.id)?.payload.content === "Content B" &&
        remoteStore.get(item.id)?.vector[1] === 1,
      2500,
      "reconciling full upsert restoring vector B"
    );
  } finally {
    releaseLatePutA?.();
    _setQdrantTimeoutsForTest(null);
  }

  const finalPoint = remoteStore.get(item.id);
  assert.ok(finalPoint);
  assert.deepEqual(finalPoint.vector, [0, 1, 0, 0]);
  assert.equal(finalPoint.payload.content, "Content B");
  assert.equal(finalPoint.payload.apiKeyId, keyB.id);
});

test("after queue drains from a failed re-embed, a later apiKeyId-only update upgrades to full upsert when remote payload text drifted", async () => {
  const keyB = await createApiKey("Team B", "machine-1");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-s1-drift-23114",
    name: "test-openai-s1-drift",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "s1.drift",
    content: "Old text A",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_s1_drift",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  _setQdrantTimeoutsForTest({ fetchMs: 80, syncMs: 80, deleteMs: 1000 });

  let embedAttempts = 0;
  let firstEmbedAborted = false;
  let pointGetCount = 0;
  let payloadPosts = 0;
  const putPoints: Array<{ vector: number[]; payload: Record<string, unknown> }> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      embedAttempts += 1;
      if (embedAttempts === 1) {
        // First re-embed times out and queue drains completely
        const sig = init?.signal ?? undefined;
        return await new Promise<Response>((_, reject) => {
          sig?.addEventListener(
            "abort",
            () => {
              firstEmbedAborted = true;
              reject(sig.reason ?? new Error("Aborted"));
            },
            { once: true }
          );
        });
      }
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0, 0, 1, 0] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      pointGetCount += 1;
      // Remote Qdrant still holds stale "Old text A" from before the failed re-embed
      return new Response(
        JSON.stringify({
          result: {
            id: item.id,
            payload: { apiKeyId: "", key: "s1.drift", content: "Old text A" },
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_s1_drift")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadPosts += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points: Array<{ vector: number[]; payload: Record<string, unknown> }>;
      };
      putPoints.push(...body.points);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Content edit fails via timeout and queue completely drains (state deleted from map)
    assert.equal(await store.updateMemory(item.id, { content: "New text B" }), true);
    await waitForCondition(() => embedAttempts >= 1, 1500, "first timed-out embed");
    // Wait past the 80ms timeout so the in-memory chain completely drains
    await new Promise((resolve) => setTimeout(resolve, 140));
    _setQdrantTimeoutsForTest(null);

    // 2) Later, an apiKeyId-only update runs on a brand new chain; GET /points/{id} detects
    //    remote content ("Old text A") !== SQLite ("New text B") and upgrades to full upsert
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyB.id }), true);
    await waitForCondition(() => putPoints.length >= 1, 2000, "drift-triggered full upsert");
  } finally {
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(firstEmbedAborted, true, "first timed-out re-embed must receive abort signal");
  assert.equal(
    pointGetCount,
    1,
    "second update must run on a fresh chain and inspect GET /points/{id} for drift"
  );
  assert.equal(embedAttempts, 2);
  assert.equal(
    payloadPosts,
    0,
    "must upgrade to full upsert instead of payload-only when text drifted"
  );
  assert.equal(putPoints.length, 1);
  assert.deepEqual(putPoints[0].vector, [0, 0, 1, 0]);
  assert.equal(putPoints[0].payload.content, "New text B");
  assert.equal(putPoints[0].payload.apiKeyId, keyB.id);
});

test("deleteMemory aborts a preparatory-stage reconcile GET immediately instead of waiting for timeout", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "s2.reconcile.cancel",
    content: "Reconcile cancel test",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_s2_cancel",
  });
  _setQdrantTimeoutsForTest({ fetchMs: 60, syncMs: 60, deleteMs: 1000, reconcileDelayMs: 40 });

  let payloadCalls = 0;
  let releaseLatePayload: (() => void) | null = null;
  let reconcileGetSignal: AbortSignal | undefined;
  let reconcileGetEntered: (() => void) | null = null;
  const reconcileGetStarted = new Promise<void>((resolve) => {
    reconcileGetEntered = resolve;
  });
  let getCalls = 0;
  let deleteCalls = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      getCalls += 1;
      if (getCalls === 1) {
        return new Response(
          JSON.stringify({
            result: {
              id: item.id,
              payload: {
                key: "s2.reconcile.cancel",
                content: "Reconcile cancel test",
                apiKeyId: "",
              },
            },
          }),
          { status: 200 }
        );
      }
      // Second GET is from reconcileLateQdrantWrite -> hang in preparatory stage
      reconcileGetSignal = init?.signal ?? undefined;
      reconcileGetEntered?.();
      return await new Promise<Response>((_, reject) => {
        reconcileGetSignal?.addEventListener(
          "abort",
          () => reject(reconcileGetSignal?.reason ?? new Error("Aborted")),
          { once: true }
        );
      });
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadCalls += 1;
      await new Promise<void>((resolve) => {
        releaseLatePayload = resolve;
      });
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Payload write times out locally at 60ms, then settles late to enqueue reconcile
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyA.id }), true);
    await waitForCondition(() => payloadCalls === 1, 1500, "initial payload POST");
    await new Promise((resolve) => setTimeout(resolve, 90));
    // Restore long timeouts so if reconcile GET is NOT aborted by deleteMemory it would stall 15s
    _setQdrantTimeoutsForTest(null);
    releaseLatePayload?.();

    await withTimeout(reconcileGetStarted, 1500, "Timed out waiting for reconcile GET");

    // 2) deleteMemory must abort the preparatory reconcile GET immediately
    assert.equal(
      await withTimeout(
        store.deleteMemory(item.id),
        1500,
        "deleteMemory should abort preparatory reconcile GET immediately"
      ),
      true
    );
  } finally {
    releaseLatePayload?.();
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(reconcileGetSignal?.aborted, true);
  assert.equal(deleteCalls, 1);
  assert.equal(await store.getMemory(item.id), null);
});

test("network reset before local timeout still schedules delayed reconciliation when server commits late", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-b1-econnreset-23114",
    name: "test-openai-b1-econnreset",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: "key-b1-reset",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b1.econnreset",
    content: "Initial content",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_b1_reset",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  // Long local timeout (5s) proves ECONNRESET occurred well before local timeout
  _setQdrantTimeoutsForTest({
    fetchMs: 5000,
    syncMs: 5000,
    deleteMs: 1000,
    reconcileDelayMs: 120,
  });

  const remotePoints = new Map<string, Record<string, unknown>>();
  let putDispatched = false;
  let serverLateCommitted = false;
  let serverLateTimer: ReturnType<typeof setTimeout> | undefined;
  let deleteCalls = 0;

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
    if (method === "GET" && url.endsWith("/collections/test_mem_b1_reset")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putDispatched = true;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      // Server finishes committing 50ms later even though client socket reset immediately
      serverLateTimer = setTimeout(() => {
        for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
        serverLateCommitted = true;
      }, 50);
      throw new Error("ECONNRESET before local timeout");
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    assert.equal(await store.updateMemory(item.id, { content: "Edited content" }), true);
    await waitForCondition(() => putDispatched, 1500, "ECONNRESET PUT dispatch");

    // Delete runs after ECONNRESET released the chain, before server finishes late commit
    assert.equal(await store.deleteMemory(item.id), true);
    assert.equal(deleteCalls, 1);
    assert.equal(await store.getMemory(item.id), null);

    // Server commits late at 50ms, then delayed reconciliation deletes the resurrected point at 120ms
    await waitForCondition(
      () => serverLateCommitted && deleteCalls >= 2 && !remotePoints.has(item.id),
      2500,
      "delayed reconciliation delete after pre-timeout ECONNRESET"
    );
  } finally {
    if (serverLateTimer !== undefined) clearTimeout(serverLateTimer);
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(remotePoints.has(item.id), false);
});

test("reconcile PUT that itself times out and lands after deletion triggers bounded follow-up delete", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test-b2-reconcile-23114",
    name: "test-openai-b2-reconcile",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: "key-b2-rec",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b2.reconcile.put",
    content: "Initial",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_b2_rec",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  _setQdrantTimeoutsForTest({
    fetchMs: 60,
    syncMs: 60,
    deleteMs: 1000,
    reconcileDelayMs: 60,
  });

  const remotePoints = new Map<string, Record<string, unknown>>();
  let putCount = 0;
  let releaseOriginalPut: (() => void) | null = null;
  let releaseReconcilePut: (() => void) | null = null;
  let originalPutEntered: (() => void) | null = null;
  const originalPutStarted = new Promise<void>((resolve) => {
    originalPutEntered = resolve;
  });
  let reconcilePutEntered: (() => void) | null = null;
  const reconcilePutStarted = new Promise<void>((resolve) => {
    reconcilePutEntered = resolve;
  });
  let deleteCalls = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (url.includes("/embeddings")) {
      return new Response(
        JSON.stringify({
          object: "list",
          data: [{ object: "embedding", index: 0, embedding: [0.3, 0.3, 0.3, 0.3] }],
          model: "text-embedding-3-small",
          usage: { prompt_tokens: 4, total_tokens: 4 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "GET" && url.endsWith("/collections/test_mem_b2_rec")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putCount += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      if (putCount === 1) {
        originalPutEntered?.();
        await new Promise<void>((resolve) => {
          releaseOriginalPut = resolve;
        });
      } else if (putCount === 2) {
        reconcilePutEntered?.();
        await new Promise<void>((resolve) => {
          releaseReconcilePut = resolve;
        });
      }
      for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Original PUT #1 times out locally at 60ms, then settles late to enqueue reconcile PUT #2
    assert.equal(await store.updateMemory(item.id, { content: "Content A" }), true);
    await withTimeout(originalPutStarted, 1500, "Timed out waiting for original PUT #1");
    await new Promise((resolve) => setTimeout(resolve, 90));
    releaseOriginalPut?.();

    // 2) Reconcile PUT #2 starts and ALSO times out locally at 60ms
    await withTimeout(reconcilePutStarted, 1500, "Timed out waiting for reconcile PUT #2");

    // 3) User deletes the memory once reconcile PUT #2's local wait expires
    assert.equal(
      await withTimeout(store.deleteMemory(item.id), 1500, "deleteMemory should advance"),
      true
    );
    assert.equal(deleteCalls, 1);
    assert.equal(await store.getMemory(item.id), null);

    // 4) Reconcile PUT #2 finally lands remotely, resurrecting the deleted point
    releaseReconcilePut?.();

    // 5) Follow-up reconciliation must detect the deleted SQLite row and delete the point again
    await waitForCondition(
      () => deleteCalls >= 2 && !remotePoints.has(item.id),
      2500,
      "follow-up delete after late-landed reconcile PUT"
    );
  } finally {
    releaseOriginalPut?.();
    releaseReconcilePut?.();
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(putCount, 2);
  assert.equal(remotePoints.has(item.id), false);
});

test("settled late write B does not cancel pending unknown-outcome reconciliation timer for earlier write A", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "b3.isolation",
    content: "Timer isolation content",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_b3_iso",
  });
  // Write A rejects with ECONNRESET -> registers unknown timer for 260ms.
  // Write B settles late at ~100ms -> runs its own immediate reconcile without cancelling A's timer.
  // Write A's server-side commit lands at 170ms (after B's reconcile, before A's 260ms timer).
  _setQdrantTimeoutsForTest({
    fetchMs: 60,
    syncMs: 60,
    deleteMs: 1000,
    reconcileDelayMs: 260,
  });

  let remoteApiKeyId = "";
  let payloadPostCount = 0;
  let releaseWriteB: (() => void) | null = null;
  let writeBEntered: (() => void) | null = null;
  const writeBStarted = new Promise<void>((resolve) => {
    writeBEntered = resolve;
  });
  let writeAServerTimer: ReturnType<typeof setTimeout> | undefined;
  let writeALateCommitted = false;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      return new Response(
        JSON.stringify({
          result: {
            id: item.id,
            payload: {
              key: "b3.isolation",
              content: "Timer isolation content",
              apiKeyId: remoteApiKeyId,
            },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadPostCount += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        payload?: { apiKeyId?: string };
      };
      const targetKey = String(body.payload?.apiKeyId ?? "");
      if (payloadPostCount === 1) {
        // Write A: immediate ECONNRESET -> schedules A's 260ms timer, while server commits A at 170ms
        writeAServerTimer = setTimeout(() => {
          remoteApiKeyId = targetKey;
          writeALateCommitted = true;
        }, 170);
        throw new Error("ECONNRESET on write A");
      }
      if (payloadPostCount === 2) {
        // Write B: times out locally at 60ms, then settles late when released
        writeBEntered?.();
        await new Promise<void>((resolve) => {
          releaseWriteB = resolve;
        });
        remoteApiKeyId = targetKey;
        return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
      }
      // Subsequent reconcile writes apply immediately
      remoteApiKeyId = targetKey;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // T1: Write A fails with ECONNRESET (unknown) -> registers writeA's 260ms timer
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyA.id }), true);
    await waitForCondition(() => payloadPostCount >= 1, 1500, "write A dispatch");

    // T2: Write B starts, times out locally at 60ms, then settles late -> runs immediate reconcile #3
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyB.id }), true);
    await withTimeout(writeBStarted, 1500, "Timed out waiting for write B");
    await new Promise((resolve) => setTimeout(resolve, 80));
    releaseWriteB?.();

    // T3: Write B's immediate reconcile completes (payloadPostCount === 3, remote === keyB)
    await waitForCondition(
      () => payloadPostCount >= 3 && remoteApiKeyId === keyB.id,
      1500,
      "write B immediate reconcile"
    );

    // T4 -> T5: Write A commits stale keyA at 170ms; Write A's uncancelled 260ms timer must fire
    // afterwards (payloadPostCount >= 4) and restore remoteApiKeyId back to keyB.
    await waitForCondition(
      () => writeALateCommitted && payloadPostCount >= 4 && remoteApiKeyId === keyB.id,
      2500,
      "write A preserved delayed reconcile restoring keyB"
    );
  } finally {
    if (writeAServerTimer !== undefined) clearTimeout(writeAServerTimer);
    releaseWriteB?.();
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(writeALateCommitted, true);
  assert.equal(remoteApiKeyId, keyB.id);
});

test("standalone deleteMemory timeout schedules bounded delayed reconciliation delete when Qdrant recovers", async () => {
  const item = await store.createMemory({
    apiKeyId: "key-del-reconcile",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "del.reconcile.timeout",
    content: "Delete timeout should reconcile",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_del_reconcile",
  });
  _setQdrantTimeoutsForTest({
    fetchMs: 80,
    syncMs: 1_000,
    waitMs: 80,
    deleteMs: 80,
    reconcileDelayMs: 60,
  });

  const remotePoints = new Set<string>([item.id]);
  let deleteAttempts = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "POST" && url.includes("/points/delete")) {
      deleteAttempts += 1;
      if (deleteAttempts === 1) {
        // First delete hangs past both local wait (80ms) and transport abort (160ms)
        return await new Promise<Response>((_, reject) => {
          init?.signal?.addEventListener(
            "abort",
            () => reject(init.signal?.reason ?? new Error("Aborted")),
            { once: true }
          );
        });
      }
      // Subsequent reconciliation delete succeeds once Qdrant recovers
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  assert.equal(await withTimeout(store.deleteMemory(item.id), 1500, "deleteMemory bounded"), true);
  assert.equal(await store.getMemory(item.id), null);
  assert.equal(remotePoints.has(item.id), true, "remote point still exists right after timeout");

  await waitForCondition(
    () => deleteAttempts >= 2 && !remotePoints.has(item.id),
    2000,
    "delayed reconciliation delete after standalone delete timeout"
  );

  // Deterministic 400 on delete must NOT schedule extra reconciliation attempts
  const item2 = await store.createMemory({
    apiKeyId: "key-del-400",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "del.reconcile.400",
    content: "Deterministic 400 delete",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();
  let badReqDeleteCalls = 0;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "POST" && url.includes("/points/delete")) {
      badReqDeleteCalls += 1;
      return new Response("bad request", { status: 400 });
    }
    return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
  }) as typeof fetch;

  assert.equal(await store.deleteMemory(item2.id), true);
  await new Promise((resolve) => setTimeout(resolve, 180));
  assert.equal(badReqDeleteCalls, 1, "deterministic 400 delete must not trigger reconciliation");
});
