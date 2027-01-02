/**
 * Qdrant transport edge cases: gateway timeouts (504), stalled bodies, A->B->A payload drift,
 * reconciliation depth bounds, and transient SQLite lookup errors.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  createIsolatedDataDir,
  drainSetImmediate,
  installManualClock,
  resetIsolatedStorage,
  waitForCondition,
  withTimeout,
} from "./qdrant-sync-test-helpers.ts";

const TEST_DATA_DIR = createIsolatedDataDir("omniroute-qdrant-transport-edge-");
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.VECTOR_STORE_DISABLE_VEC = "true";
process.env.API_KEY_SECRET = "test-secret-qdrant-transport-edge";

const core = await import("../../../src/lib/db/core.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { createApiKey } = await import("../../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../../src/lib/db/providers.ts");
const { createEmbeddingResponse } = await import("../../../src/lib/embeddings/service.ts");
const store = await import("../../../src/lib/memory/store.ts");
const {
  syncSemanticMemoryPoint,
  searchSemanticMemory,
  checkQdrantHealth,
  getQdrantCollectionMetadata,
  cleanupSemanticMemoryPoints,
  _setQdrantTimeoutsForTest,
} = await import("../../../src/lib/memory/qdrant.ts");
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

test("HTTP 504 gateway timeout (both pre-timeout and late) triggers delayed reconciliation delete", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test",
    name: "test-openai-504",
    isActive: true,
  });

  // Case A: HTTP 504 arrives BEFORE local timeout, while backend Qdrant commits 50ms later
  const itemA = await store.createMemory({
    apiKeyId: "key-504-a",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b1.gateway.504.immediate",
    content: "Initial A",
    metadata: {},
    expiresAt: null,
  });
  const itemB = await store.createMemory({
    apiKeyId: "key-504-b",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "b1.gateway.504.late",
    content: "Initial B",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_504",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  _setQdrantTimeoutsForTest({
    fetchMs: 5000,
    syncMs: 5000,
    deleteMs: 1000,
    reconcileDelayMs: 120,
  });

  const remotePoints = new Map<string, Record<string, unknown>>();
  let putDispatchedA = false;
  let lateCommittedA = false;
  let deleteCallsA = 0;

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
    if (method === "GET" && url.endsWith("/collections/test_mem_504")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      putDispatchedA = true;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      setTimeout(() => {
        for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
        lateCommittedA = true;
      }, 50);
      return new Response("Gateway Timeout", { status: 504 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCallsA += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const clockA = installManualClock();
  try {
    assert.equal(await store.updateMemory(itemA.id, { content: "Edited A" }), true);
    await clockA.until(() => putDispatchedA, "504 PUT A dispatch");
    assert.equal(await store.deleteMemory(itemA.id), true);
    assert.equal(deleteCallsA, 1);

    await clockA.advance(50);
    assert.equal(lateCommittedA, true);
    assert.equal(remotePoints.has(itemA.id), true, "the backend commits after the first delete");
    assert.equal(deleteCallsA, 1, "the cleanup waits for reconcileDelayMs");

    await clockA.advance(70);
    await clockA.until(() => deleteCallsA === 2, "delayed cleanup after pre-timeout HTTP 504");
  } finally {
    clockA.restore();
  }
  assert.equal(remotePoints.has(itemA.id), false);

  // Case B: HTTP 504 arrives AFTER local wait timeout, and backend commits 40ms after the 504
  _setQdrantTimeoutsForTest({
    fetchMs: 60,
    syncMs: 60,
    deleteMs: 1000,
    reconcileDelayMs: 120,
  });

  let transportSignalB: AbortSignal | undefined;
  let releaseLate504B: (() => void) | null = null;
  let lateCommittedB = false;
  let deleteCallsB = 0;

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
    if (method === "GET" && url.endsWith("/collections/test_mem_504")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      transportSignalB = init?.signal ?? undefined;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      await new Promise<void>((resolve) => {
        releaseLate504B = resolve;
      });
      // Backend commits 40ms AFTER the late 504 response reaches the client; delayed reconcile
      // (120ms) must fire after that commit rather than prematurely via immediate settled reconcile
      setTimeout(() => {
        for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
        lateCommittedB = true;
      }, 40);
      return new Response("Gateway Timeout", { status: 504 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCallsB += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const clockB = installManualClock();
  try {
    assert.equal(await store.updateMemory(itemB.id, { content: "Edited B" }), true);
    await clockB.until(() => releaseLate504B !== null, "PUT B dispatch");

    // Local wait timeout (60ms) releases queue so deleteMemory completes
    const deletionB = store.deleteMemory(itemB.id);
    await clockB.advance(60);
    assert.equal(await deletionB, true);
    assert.equal(deleteCallsB, 1);
    assert.equal(transportSignalB?.aborted, false, "the 504 must arrive before the transport ends");

    // Late 504 arrives after deleteMemory, scheduling delayed reconciliation (120ms), while backend
    // commits at +40ms
    releaseLate504B?.();
    await clockB.until(() => transportSignalB?.aborted === true, "late HTTP 504 handling");
    await clockB.advance(40);
    assert.equal(lateCommittedB, true);
    assert.equal(remotePoints.has(itemB.id), true, "the backend commits after the late 504");
    assert.equal(deleteCallsB, 1, "the cleanup waits for reconcileDelayMs");

    await clockB.advance(80);
    await clockB.until(() => deleteCallsB === 2, "delayed cleanup after late HTTP 504");
  } finally {
    clockB.restore();
    releaseLate504B?.();
    _setQdrantTimeoutsForTest(null);
  }
  assert.equal(remotePoints.has(itemB.id), false);
});

test("stalled response bodies abort underlying transport (400/504/200) without misclassifying deterministic 4xx", async () => {
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_stalled_body",
  });

  const sampleInput = {
    id: "mem-stalled-body",
    apiKeyId: "key-1",
    sessionId: "",
    key: "body.stall",
    content: "Body stall test",
    metadata: {},
    createdAt: "2026-01-01T00:00:00.000Z",
    expiresAt: null,
  };

  // Case 1: HTTP 400 with stalled error body -> aborts transport & stream, ZERO late-write compensation
  let transportSignal400: AbortSignal | undefined;
  let streamCancelled400 = false;
  const events400: Array<{ mode: string; outcome: string }> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith("/points/mem-stalled-body")) {
      return new Response(
        JSON.stringify({
          result: {
            id: "mem-stalled-body",
            payload: { key: "body.stall", content: "Body stall test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      transportSignal400 = init?.signal ?? undefined;
      const neverEndingBody = new ReadableStream<Uint8Array>({
        cancel() {
          streamCancelled400 = true;
        },
      });
      return new Response(neverEndingBody, { status: 400 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const res400 = await withTimeout(
    syncSemanticMemoryPoint(sampleInput, {
      reembed: false,
      timeoutMs: 60,
      onLateWriteSettled: (mode, outcome) => events400.push({ mode, outcome }),
    }),
    1500,
    "syncSemanticMemoryPoint hung on stalled 400 response body"
  );
  assert.equal(res400.ok, false);
  assert.equal(res400.error, "HTTP 400");
  assert.equal(transportSignal400?.aborted, true);
  await waitForCondition(() => streamCancelled400, 500, "stalled 400 stream cancellation");
  assert.deepEqual(events400, [], "deterministic 400 must never trigger unknown compensation");

  // Case 2: HTTP 504 with stalled error body -> aborts transport & stream, EXACTLY ONE unknown compensation
  let transportSignal504: AbortSignal | undefined;
  let streamCancelled504 = false;
  const events504: Array<{ mode: string; outcome: string }> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith("/points/mem-stalled-body")) {
      return new Response(
        JSON.stringify({
          result: {
            id: "mem-stalled-body",
            payload: { key: "body.stall", content: "Body stall test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      transportSignal504 = init?.signal ?? undefined;
      const neverEndingBody = new ReadableStream<Uint8Array>({
        cancel() {
          streamCancelled504 = true;
        },
      });
      return new Response(neverEndingBody, { status: 504 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const res504 = await withTimeout(
    syncSemanticMemoryPoint(sampleInput, {
      reembed: false,
      timeoutMs: 60,
      onLateWriteSettled: (mode, outcome) => events504.push({ mode, outcome }),
    }),
    1500,
    "syncSemanticMemoryPoint hung on stalled 504 response body"
  );
  assert.equal(res504.ok, false);
  assert.equal(res504.error, "HTTP 504");
  assert.equal(transportSignal504?.aborted, true);
  await waitForCondition(() => streamCancelled504, 500, "stalled 504 stream cancellation");
  assert.deepEqual(events504, [{ mode: "payload", outcome: "unknown" }]);

  // Case 3: HTTP 200 whose body.cancel() never resolves -> aborts transport on timeout without compensation
  let transportSignal200: AbortSignal | undefined;
  const events200: Array<{ mode: string; outcome: string }> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith("/points/mem-stalled-body")) {
      return new Response(
        JSON.stringify({
          result: {
            id: "mem-stalled-body",
            payload: { key: "body.stall", content: "Body stall test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      transportSignal200 = init?.signal ?? undefined;
      const hungCancelBody = new ReadableStream<Uint8Array>({
        cancel() {
          return new Promise<void>(() => {});
        },
      });
      return new Response(hungCancelBody, { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const res200 = await withTimeout(
    syncSemanticMemoryPoint(sampleInput, {
      reembed: false,
      timeoutMs: 60,
      onLateWriteSettled: (mode, outcome) => events200.push({ mode, outcome }),
    }),
    1500,
    "syncSemanticMemoryPoint hung on 200 body cancel"
  );
  assert.equal(res200.ok, true);
  assert.equal(
    transportSignal200?.aborted,
    true,
    "200 response whose body.cancel() stalls must abort underlying transport"
  );
  assert.deepEqual(events200, [], "confirmed 200 must not trigger unknown compensation");

  // Case 4: late deterministic HTTP 400 after local timeout aborts transport & does NOT reconcile
  let releaseLate400: (() => void) | null = null;
  let transportSignalLate400: AbortSignal | undefined;
  const eventsLate400: Array<{ mode: string; outcome: string }> = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith("/points/mem-stalled-body")) {
      return new Response(
        JSON.stringify({
          result: {
            id: "mem-stalled-body",
            payload: { key: "body.stall", content: "Body stall test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      transportSignalLate400 = init?.signal ?? undefined;
      await new Promise<void>((resolve) => {
        releaseLate400 = resolve;
      });
      const hungCancelBody = new ReadableStream<Uint8Array>({
        cancel() {
          return new Promise<void>(() => {});
        },
      });
      return new Response(hungCancelBody, { status: 400 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    const resLate400 = await withTimeout(
      syncSemanticMemoryPoint(sampleInput, {
        reembed: false,
        timeoutMs: 60,
        onLateWriteSettled: (mode, outcome) => eventsLate400.push({ mode, outcome }),
      }),
      1500,
      "syncSemanticMemoryPoint should time out locally"
    );
    assert.equal(resLate400.ok, false);
    releaseLate400?.();
    await waitForCondition(
      () => transportSignalLate400?.aborted === true,
      1000,
      "late 400 transport abort cleanup"
    );
    await drainSetImmediate();
  } finally {
    releaseLate400?.();
  }
  assert.deepEqual(
    eventsLate400,
    [],
    "late deterministic 400 must not schedule any reconciliation"
  );

  // Case 5: oversized error response stops reading at 4096-byte budget and aborts transport
  let pulls = 0;
  let transportSignalOversize: AbortSignal | undefined;
  let oversizeCancelled = false;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith("/points/mem-stalled-body")) {
      return new Response(
        JSON.stringify({
          result: {
            id: "mem-stalled-body",
            payload: { key: "body.stall", content: "Body stall test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      transportSignalOversize = init?.signal ?? undefined;
      const oversizedBody = new ReadableStream<Uint8Array>({
        pull(controller) {
          pulls += 1;
          controller.enqueue(new Uint8Array(2048).fill(0x61)); // 'a' x 2048
        },
        cancel() {
          oversizeCancelled = true;
        },
      });
      return new Response(oversizedBody, { status: 400 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const resOversize = await withTimeout(
    syncSemanticMemoryPoint(sampleInput, { reembed: false, timeoutMs: 500 }),
    1500,
    "oversized error body should stop at 4KB budget"
  );
  assert.equal(resOversize.ok, false);
  assert.equal(resOversize.error?.length, 300);
  assert.ok(pulls <= 3, `expected stream reading to stop at 4KB budget, got ${pulls} pulls`);
  assert.equal(transportSignalOversize?.aborted, true);
  await waitForCondition(() => oversizeCancelled, 500, "oversized body stream cancellation");
});

test("late payload-only write during A->B->A edit never masks vector drift and reconcile restores vector A", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const keyB = await createApiKey("Team B", "machine-1");
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test",
    name: "test-openai-aba-drift",
    isActive: true,
  });

  const item = await store.createMemory({
    apiKeyId: keyA.id,
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "aba.drift",
    content: "Content A",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_aba",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  // Use a large reconcileDelayMs (5000ms) so unknown-outcome timers cannot fire prematurely;
  // recovery must be triggered strictly by late payload #1 settling after step 3.
  _setQdrantTimeoutsForTest({
    fetchMs: 150,
    syncMs: 150,
    waitMs: 50,
    deleteMs: 1000,
    reconcileDelayMs: 5000,
  });

  // Remote initially has Content A + Vector A ([1,0,0,0])
  const remotePoint = {
    vector: [1, 0, 0, 0],
    payload: {
      apiKeyId: keyA.id,
      sessionId: "",
      key: "aba.drift",
      content: "Content A",
      metadata: {},
      expiresAtUnix: null,
    } as Record<string, unknown>,
  };

  let releaseLatePayload1: (() => void) | null = null;
  let payload1Entered: (() => void) | null = null;
  const payload1Started = new Promise<void>((resolve) => {
    payload1Entered = resolve;
  });
  let payloadCount = 0;
  let failNextEmbed = false;
  let failedEmbedAbortedResolve: (() => void) | null = null;
  const failedEmbedAborted = new Promise<void>((resolve) => {
    failedEmbedAbortedResolve = resolve;
  });
  let embedCallCount = 0;
  let putCount = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      return new Response(
        JSON.stringify({ result: { id: item.id, payload: { ...remotePoint.payload } } }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadCount += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        payload?: Record<string, unknown>;
      };
      // Assert payload-only writes never include key/content
      assert.equal(body.payload?.key, undefined);
      assert.equal(body.payload?.content, undefined);
      if (payloadCount === 1) {
        payload1Entered?.();
        await new Promise<void>((resolve) => {
          releaseLatePayload1 = resolve;
        });
      }
      // Merge payload fields just like Qdrant's POST /points/payload does
      Object.assign(remotePoint.payload, body.payload ?? {});
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    if (url.includes("/embeddings")) {
      embedCallCount += 1;
      if (failNextEmbed) {
        failNextEmbed = false;
        const sig = init?.signal ?? undefined;
        return await new Promise<Response>((_, reject) => {
          sig?.addEventListener(
            "abort",
            () => {
              failedEmbedAbortedResolve?.();
              reject(sig.reason ?? new Error("Aborted"));
            },
            { once: true }
          );
        });
      }
      const reqBody = JSON.parse(String(init?.body ?? "{}")) as { input?: string };
      const vec = String(reqBody.input ?? "").includes("Content B") ? [0, 1, 0, 0] : [1, 0, 0, 0];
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
    if (method === "GET" && url.endsWith("/collections/test_mem_aba")) {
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
        points: Array<{ vector: number[]; payload: Record<string, unknown> }>;
      };
      remotePoint.vector = body.points[0].vector;
      remotePoint.payload = { ...body.points[0].payload };
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    // 1) Ownership update (keyB) starts payload-only POST #1 and times out locally at 150ms
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyB.id }), true);
    await withTimeout(payload1Started, 1500, "Timed out waiting for payload #1");

    // 2) User updates content to B -> once payload #1 times out (150ms), full upsert runs and
    //    sets remote to (Content B, Vector B)
    assert.equal(await store.updateMemory(item.id, { content: "Content B" }), true);
    await waitForCondition(
      () => putCount === 1 && remotePoint.payload.content === "Content B",
      2000,
      "PUT Content B"
    );
    assert.deepEqual(remotePoint.vector, [0, 1, 0, 0]);

    // 3) User changes content back to A, but re-embed fails via timeout (150ms) and queue drains
    failNextEmbed = true;
    assert.equal(await store.updateMemory(item.id, { content: "Content A" }), true);
    await waitForCondition(() => embedCallCount >= 2, 1500, "failed re-embed back to A");
    await withTimeout(failedEmbedAborted, 1500, "step 3 re-embed timeout abort");
    await drainSetImmediate(5);

    // 4) Before releasing late payload #1, assert remote is still stale (Content B, Vector B, putCount=1)
    assert.equal(putCount, 1);
    assert.equal(remotePoint.payload.content, "Content B");
    assert.deepEqual(remotePoint.vector, [0, 1, 0, 0]);

    // Release step 1's late payload-only POST #1. Because it omits `key`/`content`,
    // remote still shows `content: "Content B"` alongside Vector B (drift NOT masked!).
    _setQdrantTimeoutsForTest(null);
    releaseLatePayload1?.();

    // 5) Reconcile runs with mode="payload", sees remote content "Content B" !== SQLite "Content A",
    //    and automatically upgrades to full upsert (PUT #2) restoring Vector A + Content A + keyB!
    await waitForCondition(
      () =>
        putCount >= 2 &&
        remotePoint.payload.content === "Content A" &&
        remotePoint.vector[0] === 1 &&
        remotePoint.payload.apiKeyId === keyB.id,
      2500,
      "A->B->A reconcile upgrading to full upsert restoring vector A"
    );
  } finally {
    releaseLatePayload1?.();
    _setQdrantTimeoutsForTest(null);
  }

  assert.deepEqual(remotePoint.vector, [1, 0, 0, 0]);
  assert.equal(remotePoint.payload.content, "Content A");
  assert.equal(remotePoint.payload.apiKeyId, keyB.id);
});

test("reconciliation depth is strictly bounded under persistent ECONNRESET failures", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "s3.depth.cap",
    content: "Depth cap test",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_depth_cap",
  });
  _setQdrantTimeoutsForTest({
    fetchMs: 1000,
    syncMs: 1000,
    deleteMs: 1000,
    reconcileDelayMs: 30,
  });

  let payloadAttempts = 0;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      return new Response(
        JSON.stringify({
          result: {
            id: item.id,
            payload: { key: "s3.depth.cap", content: "Depth cap test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadAttempts += 1;
      throw new Error("persistent ECONNRESET");
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  try {
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyA.id }), true);
    // 1 initial write + depth 0, 1, 2 reconciliations = 4 total attempts, then stop
    await waitForCondition(() => payloadAttempts >= 4, 2000, "4 bounded write attempts");
    await new Promise((resolve) => setTimeout(resolve, 150));
    assert.equal(
      payloadAttempts,
      4,
      "reconciliation must stop at MAX_QDRANT_RECONCILE_DEPTH=2 (4 total attempts)"
    );
  } finally {
    _setQdrantTimeoutsForTest(null);
  }
});

test("reconciliation does not delete a remote Qdrant point when SQLite lookup throws a read error", async () => {
  const keyA = await createApiKey("Team A", "machine-1");
  const item = await store.createMemory({
    apiKeyId: "",
    sessionId: "",
    type: MemoryType.FACTUAL,
    key: "s2.db.error",
    content: "DB error must not trigger remote delete",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_db_err",
  });
  _setQdrantTimeoutsForTest({
    fetchMs: 1000,
    syncMs: 1000,
    deleteMs: 1000,
    reconcileDelayMs: 60,
  });

  let payloadAttempts = 0;
  let deleteCalls = 0;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith(`/points/${item.id}`)) {
      return new Response(
        JSON.stringify({
          result: {
            id: item.id,
            payload: {
              key: "s2.db.error",
              content: "DB error must not trigger remote delete",
              apiKeyId: "",
            },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      payloadAttempts += 1;
      throw new Error("ECONNRESET");
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const db = core.getDbInstance();
  const origPrepare = db.prepare.bind(db);
  let injectedErrors = 0;

  try {
    assert.equal(await store.updateMemory(item.id, { apiKeyId: keyA.id }), true);
    await waitForCondition(() => payloadAttempts === 1, 1500, "initial ECONNRESET");

    // Simulate transient SQLite failure when delayed reconciliation checks the row
    (db as { prepare: typeof db.prepare }).prepare = ((sql: string) => {
      if (sql.includes("SELECT * FROM memories WHERE id = ?")) {
        injectedErrors += 1;
        throw new Error("SQLITE_BUSY: database is locked");
      }
      return origPrepare(sql);
    }) as typeof db.prepare;

    await waitForCondition(() => injectedErrors >= 1, 1500, "reconcile SQLite lookup error");
    await new Promise((resolve) => setTimeout(resolve, 60));
  } finally {
    (db as { prepare: typeof db.prepare }).prepare = origPrepare;
    _setQdrantTimeoutsForTest(null);
  }

  assert.equal(
    deleteCalls,
    0,
    "reconciliation must never delete a remote point on transient SQLite read error"
  );
});

test("GET /points/{id} with stalled 200 JSON body times out at fetchMs instead of exhausting syncMs", async () => {
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_stalled_get_body",
  });
  _setQdrantTimeoutsForTest({ fetchMs: 60, syncMs: 2_000, waitMs: 50, deleteMs: 500 });

  let fetchSignal: AbortSignal | undefined;
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    fetchSignal = init?.signal ?? undefined;
    const stalledStream = new ReadableStream<Uint8Array>({
      start() {
        // Send HTTP 200 headers immediately, then stall body forever
      },
    });
    return new Response(stalledStream, {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  const start = Date.now();
  const res = await withTimeout(
    syncSemanticMemoryPoint(
      {
        id: "mem-stalled-get-body",
        apiKeyId: "key-1",
        sessionId: "",
        key: "stalled.get.body",
        content: "body never arrives",
        metadata: {},
        createdAt: new Date().toISOString(),
        expiresAt: null,
      },
      { reembed: false }
    ),
    1000,
    "stalled GET JSON body should time out at fetchMs rather than syncMs"
  );
  const elapsed = Date.now() - start;

  assert.equal(res.ok, false);
  assert.equal(res.timedOut, true);
  assert.equal(res.timeoutMs, 60);
  assert.equal(fetchSignal?.aborted, true);
  assert.ok(elapsed < 800, `expected timeout near fetchMs (60ms), took ${elapsed}ms`);
});

test("HTTP 500 mutating writes report unknown outcome and trigger bounded reconciliation while 401/403 remain deterministic", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test",
    name: "test-openai-indeterminate-http",
    isActive: true,
  });

  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_http_status",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });

  const sampleInput = {
    id: "mem-http-status",
    apiKeyId: "key-1",
    sessionId: "",
    key: "status.check",
    content: "Status classification test",
    metadata: {},
    createdAt: "2026-01-01T00:00:00.000Z",
    expiresAt: null,
  };

  // Case A: immediate HTTP 500 reports indeterminate outcome ("unknown")
  const immediate500Events: Array<{ mode: string; outcome: string }> = [];
  let immediate500PostCalls = 0;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = init?.method ?? "GET";
    if (method === "GET" && url.endsWith("/points/mem-http-status")) {
      return new Response(
        JSON.stringify({
          result: {
            id: "mem-http-status",
            payload: { key: "status.check", content: "Status classification test", apiKeyId: "" },
          },
        }),
        { status: 200 }
      );
    }
    if (method === "POST" && url.includes("/points/payload")) {
      immediate500PostCalls += 1;
      return new Response("Internal Server Error", { status: 500 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 400 });
  }) as typeof fetch;

  const res500 = await syncSemanticMemoryPoint(sampleInput, {
    reembed: false,
    timeoutMs: 500,
    onLateWriteSettled: (mode, outcome) => immediate500Events.push({ mode, outcome }),
  });
  assert.equal(immediate500PostCalls, 1);
  assert.equal(res500.ok, false);
  assert.notEqual(res500.timedOut, true);
  assert.equal(res500.error, "Internal Server Error");
  assert.deepEqual(immediate500Events, [{ mode: "payload", outcome: "unknown" }]);

  // Case B: deterministic 401 (immediate) and 403 (late after local timeout) never schedule reconciliation
  for (const status of [401, 403]) {
    const events: Array<{ mode: string; outcome: string }> = [];
    let payloadPostCalls = 0;
    let transportSignal: AbortSignal | undefined;
    let releaseLate: (() => void) | null = null;
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      const method = init?.method ?? "GET";
      if (method === "GET" && url.endsWith("/points/mem-http-status")) {
        return new Response(
          JSON.stringify({
            result: {
              id: "mem-http-status",
              payload: { key: "status.check", content: "Status classification test", apiKeyId: "" },
            },
          }),
          { status: 200 }
        );
      }
      if (method === "POST" && url.includes("/points/payload")) {
        payloadPostCalls += 1;
        transportSignal = init?.signal ?? undefined;
        if (status === 403) {
          await new Promise<void>((resolve) => {
            releaseLate = resolve;
          });
        }
        return new Response("Denied", { status });
      }
      return new Response(`unexpected ${method} ${url}`, { status: 400 });
    }) as typeof fetch;

    try {
      const res = await withTimeout(
        syncSemanticMemoryPoint(sampleInput, {
          reembed: false,
          timeoutMs: 60,
          onLateWriteSettled: (mode, outcome) => events.push({ mode, outcome }),
        }),
        1500,
        `syncSemanticMemoryPoint should settle or time out locally for HTTP ${status}`
      );
      assert.equal(payloadPostCalls, 1, `HTTP ${status} must dispatch POST /points/payload once`);
      assert.equal(res.ok, false);
      if (status === 403) {
        assert.ok(releaseLate !== null, "late HTTP 403 test must have entered the paused POST");
        assert.equal(res.timedOut, true, "late HTTP 403 must time out locally before arriving");
        assert.equal(
          transportSignal?.aborted,
          false,
          "local wait timeout must not prematurely abort the underlying write transport"
        );
        releaseLate();
        await waitForCondition(
          () => transportSignal?.aborted === true,
          1000,
          "late 403 handleLateMutatingResponse transport abort cleanup"
        );
      } else {
        assert.notEqual(res.timedOut, true, "immediate HTTP 401 must not time out locally");
        assert.equal(res.error, "Denied");
      }
      await drainSetImmediate(5);
    } finally {
      releaseLate?.();
    }
    assert.deepEqual(events, [], `HTTP ${status} must stay deterministic with zero reconciliation`);
  }

  // Case C: end-to-end late HTTP 500 after partial/full Qdrant apply triggers delayed reconcile delete
  const item = await store.createMemory({
    apiKeyId: "key-late-err",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "late.server.err",
    content: "Initial content",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();

  _setQdrantTimeoutsForTest({
    fetchMs: 60,
    syncMs: 60,
    deleteMs: 1000,
    reconcileDelayMs: 80,
  });

  const remotePoints = new Map<string, Record<string, unknown>>();
  let transportSignal500: AbortSignal | undefined;
  let releaseLate500: (() => void) | null = null;
  let lateWritten = false;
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
    if (method === "GET" && url.endsWith("/collections/test_mem_http_status")) {
      return new Response(
        JSON.stringify({
          result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }
    if (method === "PUT" && url.includes("/points?wait=true")) {
      transportSignal500 = init?.signal ?? undefined;
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      await new Promise<void>((resolve) => {
        releaseLate500 = resolve;
      });
      // Simulate Qdrant applying the write before returning HTTP 500
      for (const p of body.points ?? []) remotePoints.set(p.id, p.payload);
      lateWritten = remotePoints.has(item.id);
      return new Response("Internal Server Error", { status: 500 });
    }
    if (method === "POST" && url.includes("/points/delete")) {
      deleteCalls += 1;
      const body = JSON.parse(String(init?.body ?? "{}")) as { points?: string[] };
      for (const pid of body.points ?? []) remotePoints.delete(pid);
      return new Response(JSON.stringify({ result: { status: "completed" } }), { status: 200 });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 400 });
  }) as typeof fetch;

  const clock = installManualClock();
  try {
    assert.equal(await store.updateMemory(item.id, { content: "Updated content" }), true);
    await clock.until(() => releaseLate500 !== null, "PUT dispatch");
    const deletion = store.deleteMemory(item.id);
    await clock.advance(60);
    assert.equal(await deletion, true);
    assert.equal(deleteCalls, 1);
    assert.equal(
      transportSignal500?.aborted,
      false,
      "the 500 must arrive before the transport ends"
    );

    releaseLate500?.();
    await clock.until(() => transportSignal500?.aborted === true, "late HTTP 500 handling");
    await clock.advance(79);
    assert.equal(deleteCalls, 1, "the cleanup waits for reconcileDelayMs");
    await clock.advance(1);
    await clock.until(() => deleteCalls === 2, "delayed cleanup after late HTTP 500");
  } finally {
    clock.restore();
    releaseLate500?.();
    _setQdrantTimeoutsForTest(null);
  }
  assert.equal(lateWritten, true, "late HTTP 500 write must have applied to mock remote first");
  assert.equal(remotePoints.has(item.id), false);
});

test("searchSemanticMemory, checkQdrantHealth, getQdrantCollectionMetadata, and cleanupSemanticMemoryPoints bound stalled response bodies by fetchMs", async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test",
    name: "test-openai-bounded-reads",
    isActive: true,
  });
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: "test_mem_bounded_reads",
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  _setQdrantTimeoutsForTest({ fetchMs: 60 });

  const makeStalledResponse = (status: number, contentType = "application/json") =>
    new Response(
      new ReadableStream<Uint8Array>({
        start() {
          // Send headers immediately and stall response body forever
        },
      }),
      { status, headers: { "content-type": contentType } }
    );

  const makeSearchFetch = (
    onSearch: (init?: RequestInit) => Response | Promise<Response>
  ): typeof fetch =>
    (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      const method = init?.method ?? "GET";
      if (url.includes("/embeddings")) {
        return new Response(
          JSON.stringify({
            object: "list",
            data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2, 0.3, 0.4] }],
            model: "text-embedding-3-small",
            usage: { prompt_tokens: 2, total_tokens: 2 },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      }
      if (method === "GET" && url.endsWith("/collections/test_mem_bounded_reads")) {
        return new Response(
          JSON.stringify({
            result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      }
      if (method === "POST" && url.includes("/points/search")) {
        return await onSearch(init);
      }
      return new Response(`unexpected ${method} ${url}`, { status: 400 });
    }) as typeof fetch;

  // 1) searchSemanticMemory stalled 200 JSON body returns ok:false within fetchMs (never ok:true empty)
  let searchSignal: AbortSignal | undefined;
  globalThis.fetch = makeSearchFetch((init) => {
    searchSignal = init?.signal ?? undefined;
    return makeStalledResponse(200);
  });

  const searchStart = Date.now();
  const stalledSearch = await withTimeout(
    searchSemanticMemory("stalled search body", 5),
    1000,
    "searchSemanticMemory hung on stalled 200 JSON body"
  );
  const searchElapsed = Date.now() - searchStart;
  assert.equal(stalledSearch.ok, false);
  assert.match(stalledSearch.error ?? "", /timed out after 60ms/i);
  assert.equal(searchSignal?.aborted, true);
  assert.ok(searchElapsed < 800, `expected timeout near fetchMs (60ms), took ${searchElapsed}ms`);

  // 2) searchSemanticMemory preserves large (>4KB) valid JSON responses without truncation
  const largeResults = Array.from({ length: 20 }, (_, idx) => ({
    id: `mem-large-${idx}`,
    score: 0.9 - idx * 0.01,
    payload: {
      key: `large.item.${idx}`,
      content: "x".repeat(400),
      apiKeyId: "key-1",
    },
  }));
  const largeJson = JSON.stringify({ result: largeResults });
  assert.ok(largeJson.length > 8192, "fixture payload must exceed the 4KB error body limit");

  globalThis.fetch = makeSearchFetch(
    () =>
      new Response(largeJson, {
        status: 200,
        headers: { "content-type": "application/json" },
      })
  );

  const largeSearch = await searchSemanticMemory("large payload search", 20);
  assert.equal(largeSearch.ok, true);
  assert.equal(largeSearch.results?.length, 20);
  assert.equal(largeSearch.results?.[19]?.id, "mem-large-19");

  // 2b) Non-abort body stream transport error (TypeError) fails closed with ok:false instead of empty results
  globalThis.fetch = makeSearchFetch(
    () =>
      new Response(
        new ReadableStream<Uint8Array>(
          {
            pull(controller) {
              controller.error(new TypeError("terminated"));
            },
          },
          { highWaterMark: 0 }
        ),
        { status: 200, headers: { "content-type": "application/json" } }
      )
  );
  const streamErrSearch = await searchSemanticMemory("mid-body reset", 5);
  assert.equal(streamErrSearch.ok, false);
  assert.match(streamErrSearch.error ?? "", /terminated/i);

  // 2c) Unaborted malformed JSON (SyntaxError) preserves legacy empty-results fallback
  globalThis.fetch = makeSearchFetch(
    () =>
      new Response("not-valid-json", {
        status: 200,
        headers: { "content-type": "application/json" },
      })
  );
  const malformedSearch = await searchSemanticMemory("malformed json body", 5);
  assert.equal(malformedSearch.ok, true);
  assert.deepEqual(malformedSearch.results, []);

  // 3) checkQdrantHealth stalled 503 error body & stalled collection metadata body both fail within fetchMs
  let readySignal: AbortSignal | undefined;
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    readySignal = init?.signal ?? undefined;
    return makeStalledResponse(503, "text/plain");
  }) as typeof fetch;

  const stalledHealthErr = await withTimeout(
    checkQdrantHealth(),
    1000,
    "checkQdrantHealth hung on stalled 503 error body"
  );
  assert.equal(stalledHealthErr.ok, false);
  assert.equal(stalledHealthErr.error, "HTTP 503");
  assert.equal(readySignal?.aborted, true);

  let metaSignal: AbortSignal | undefined;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    if (url.endsWith("/readyz")) {
      return new Response("all shards are ready", { status: 200 });
    }
    metaSignal = init?.signal ?? undefined;
    return makeStalledResponse(200);
  }) as typeof fetch;

  const stalledHealthMeta = await withTimeout(
    checkQdrantHealth(),
    1000,
    "checkQdrantHealth hung on stalled collection metadata body"
  );
  assert.equal(stalledHealthMeta.ok, false);
  assert.match(stalledHealthMeta.error ?? "", /timed out after 60ms/i);
  assert.equal(metaSignal?.aborted, true);

  await assert.rejects(
    withTimeout(
      getQdrantCollectionMetadata(),
      1000,
      "getQdrantCollectionMetadata hung on stalled 200 JSON body"
    ),
    /timed out after 60ms/i
  );

  // 4) cleanupSemanticMemoryPoints stalled count JSON body and stalled delete error body both fail within fetchMs
  let countSignal: AbortSignal | undefined;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    if (url.includes("/points/count")) {
      countSignal = init?.signal ?? undefined;
      return makeStalledResponse(200);
    }
    return new Response(`unexpected ${url}`, { status: 400 });
  }) as typeof fetch;

  const stalledCount = await withTimeout(
    cleanupSemanticMemoryPoints({ retentionDays: 30 }),
    1000,
    "cleanupSemanticMemoryPoints hung on stalled count body"
  );
  assert.equal(stalledCount.ok, false);
  assert.equal(stalledCount.deletedCount, 0);
  assert.equal(countSignal?.aborted, true);

  let delSignal: AbortSignal | undefined;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    if (url.includes("/points/count")) {
      return new Response(JSON.stringify({ result: { count: 2 } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    if (url.includes("/points/delete")) {
      delSignal = init?.signal ?? undefined;
      return makeStalledResponse(500, "text/plain");
    }
    return new Response(`unexpected ${url}`, { status: 400 });
  }) as typeof fetch;

  const stalledDel = await withTimeout(
    cleanupSemanticMemoryPoints({ retentionDays: 30 }),
    1000,
    "cleanupSemanticMemoryPoints hung on stalled delete error body"
  );
  assert.equal(stalledDel.ok, false);
  assert.equal(stalledDel.deletedCount, 0);
  assert.equal(stalledDel.error, "HTTP 500");
  assert.equal(delSignal?.aborted, true);
});

test("createEmbeddingResponse returns HTTP 499 without cooling down connection when caller aborts during non-2xx error body read", async () => {
  const conn = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test",
    name: "test-openai-abort-500-body",
    isActive: true,
  });

  const callerController = new AbortController();
  let bodyReadStartedResolve: (() => void) | null = null;
  const bodyReadStarted = new Promise<void>((resolve) => {
    bodyReadStartedResolve = resolve;
  });

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    if (url.includes("/embeddings")) {
      const fetchSignal = init?.signal ?? undefined;
      let wired = false;
      const abortingErrorBody = new ReadableStream<Uint8Array>(
        {
          pull(controller) {
            if (wired) return;
            wired = true;
            bodyReadStartedResolve?.();
            if (fetchSignal?.aborted) {
              controller.error(fetchSignal.reason ?? new DOMException("Aborted", "AbortError"));
              return;
            }
            fetchSignal?.addEventListener(
              "abort",
              () => {
                controller.error(fetchSignal.reason ?? new DOMException("Aborted", "AbortError"));
              },
              { once: true }
            );
          },
        },
        { highWaterMark: 0 }
      );
      return new Response(abortingErrorBody, {
        status: 500,
        headers: { "content-type": "text/plain" },
      });
    }
    return new Response(`unexpected ${url}`, { status: 400 });
  }) as typeof fetch;

  const responsePromise = createEmbeddingResponse(
    { model: "openai/text-embedding-3-small", input: "abort while reading error body" },
    { signal: callerController.signal }
  );

  await withTimeout(bodyReadStarted, 1500, "Timed out waiting for non-2xx body read to start");
  callerController.abort(new DOMException("Caller cancelled", "AbortError"));

  const res = await withTimeout(
    responsePromise,
    1500,
    "createEmbeddingResponse hung instead of returning 499"
  );
  assert.equal(res.status, 499);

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
