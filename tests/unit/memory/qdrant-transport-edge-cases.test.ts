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
const store = await import("../../../src/lib/memory/store.ts");
const { syncSemanticMemoryPoint, _setQdrantTimeoutsForTest } =
  await import("../../../src/lib/memory/qdrant.ts");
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
    apiKey: "sk-test-504-23114",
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
  let timerA: ReturnType<typeof setTimeout> | undefined;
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
      timerA = setTimeout(() => {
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

  try {
    assert.equal(await store.updateMemory(itemA.id, { content: "Edited A" }), true);
    await waitForCondition(() => putDispatchedA, 1500, "504 PUT A dispatch");
    assert.equal(await store.deleteMemory(itemA.id), true);
    assert.equal(deleteCallsA, 1);

    await waitForCondition(
      () => lateCommittedA && deleteCallsA >= 2 && !remotePoints.has(itemA.id),
      2500,
      "delayed reconcile delete after pre-timeout HTTP 504"
    );
  } finally {
    if (timerA !== undefined) clearTimeout(timerA);
  }
  assert.equal(remotePoints.has(itemA.id), false);

  // Case B: HTTP 504 arrives AFTER local wait timeout, and backend commits 40ms after the 504
  _setQdrantTimeoutsForTest({
    fetchMs: 60,
    syncMs: 60,
    deleteMs: 1000,
    reconcileDelayMs: 120,
  });

  let putEnteredB: (() => void) | null = null;
  const putStartedB = new Promise<void>((resolve) => {
    putEnteredB = resolve;
  });
  let releaseLate504B: (() => void) | null = null;
  let lateCommittedB = false;
  let timerB: ReturnType<typeof setTimeout> | undefined;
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
      putEnteredB?.();
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        points?: Array<{ id: string; payload: Record<string, unknown> }>;
      };
      await new Promise<void>((resolve) => {
        releaseLate504B = resolve;
      });
      // Backend commits 40ms AFTER the late 504 response reaches the client; delayed reconcile
      // (120ms) must fire after that commit rather than prematurely via immediate settled reconcile
      timerB = setTimeout(() => {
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

  try {
    assert.equal(await store.updateMemory(itemB.id, { content: "Edited B" }), true);
    await withTimeout(putStartedB, 1500, "Timed out waiting for PUT B");

    // Local wait timeout (60ms) releases queue so deleteMemory completes
    assert.equal(
      await withTimeout(store.deleteMemory(itemB.id), 1500, "deleteMemory B should advance"),
      true
    );
    assert.equal(deleteCallsB, 1);

    // Late 504 arrives after deleteMemory, scheduling delayed reconciliation (120ms), while backend
    // commits at +40ms
    releaseLate504B?.();
    await waitForCondition(
      () => lateCommittedB && deleteCallsB >= 2 && !remotePoints.has(itemB.id),
      2500,
      "delayed reconcile delete after late HTTP 504"
    );
  } finally {
    if (timerB !== undefined) clearTimeout(timerB);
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
    apiKey: "sk-test-aba-drift-23114",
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
