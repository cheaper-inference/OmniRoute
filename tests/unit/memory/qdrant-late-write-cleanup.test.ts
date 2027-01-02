/**
 * A deleted memory must leave Qdrant even when Qdrant applies an earlier write long after the client
 * gave up on it.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  createIsolatedDataDir,
  drainSetImmediate,
  installManualClock,
  resetIsolatedStorage,
  type ManualClock,
} from "./qdrant-sync-test-helpers.ts";

const TEST_DATA_DIR = createIsolatedDataDir("omniroute-qdrant-late-cleanup-");
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.VECTOR_STORE_DISABLE_VEC = "true";
process.env.API_KEY_SECRET = "test-secret-qdrant-late-cleanup";

const core = await import("../../../src/lib/db/core.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { createProviderConnection } = await import("../../../src/lib/db/providers.ts");
const store = await import("../../../src/lib/memory/store.ts");
const { _setQdrantTimeoutsForTest } = await import("../../../src/lib/memory/qdrant.ts");
const { invalidateMemorySettingsCache } = await import("../../../src/lib/memory/settings.ts");
const { MemoryType } = await import("../../../src/lib/memory/types.ts");

const ORIGINAL_FETCH = globalThis.fetch;
const COLLECTION = "test_mem_late_cleanup";

// The client waits 60 ms, drops the connection at 120 ms and cleans up 120 ms after that. The late
// cleanup runs 1000 ms after the outcome became unknown.
const TIMEOUTS = {
  fetchMs: 60,
  syncMs: 60,
  deleteMs: 1000,
  reconcileDelayMs: 120,
  lateCleanupMs: 1000,
};

test.beforeEach(async () => {
  _setQdrantTimeoutsForTest(null);
  globalThis.fetch = ORIGINAL_FETCH;
  await resetIsolatedStorage(TEST_DATA_DIR, {
    resetDbInstance: core.resetDbInstance,
    updateSettings,
    invalidateMemorySettingsCache,
  });
});

test.after(async () => {
  _setQdrantTimeoutsForTest(null);
  globalThis.fetch = ORIGINAL_FETCH;
  await drainSetImmediate();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

interface FakeQdrant {
  memoryId: string;
  clock: ManualClock;
  points: Map<string, unknown>;
  deletes: () => number;
  puts: () => number;
  /** Applies the first write, as a slow server does after the client stopped waiting. */
  applyFirstWrite: () => void;
}

/** The first write never gets a useful answer: it hangs until the client aborts, or it returns 504. */
async function withSlowQdrant(
  firstWrite: "hangs" | "returns 504",
  run: (qdrant: FakeQdrant) => Promise<void>
): Promise<void> {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "sk-test",
    name: "test-openai-late-cleanup",
    isActive: true,
  });
  const memory = await store.createMemory({
    apiKeyId: "key-late-cleanup",
    sessionId: "",
    type: MemoryType.SEMANTIC,
    key: "late.cleanup",
    content: "Initial content",
    metadata: {},
    expiresAt: null,
  });
  await drainSetImmediate();
  await updateSettings({
    qdrantEnabled: true,
    qdrantHost: "http://127.0.0.1:6333",
    qdrantCollection: COLLECTION,
    qdrantEmbeddingModel: "openai/text-embedding-3-small",
  });
  _setQdrantTimeoutsForTest(TIMEOUTS);

  const points = new Map<string, unknown>();
  let firstPoint: { id: string; payload: unknown } | undefined;
  let puts = 0;
  let deletes = 0;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? "GET";
    const body = typeof init?.body === "string" ? JSON.parse(init.body) : {};
    if (url.includes("/embeddings")) {
      return json({
        object: "list",
        data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2, 0.3, 0.4] }],
        model: "text-embedding-3-small",
        usage: { prompt_tokens: 4, total_tokens: 4 },
      });
    }
    if (method === "GET" && url.endsWith(`/collections/${COLLECTION}`)) {
      return json({
        result: { config: { params: { vectors: { size: 4, distance: "Cosine" } } } },
      });
    }
    if (method === "GET") return json({ status: "not found" }, 404);
    if (method === "PUT") {
      puts += 1;
      if (puts > 1) {
        points.set(body.points[0].id, body.points[0].payload);
        return json({ result: { status: "completed" } });
      }
      firstPoint = body.points[0];
      if (firstWrite === "returns 504") return new Response("Gateway Timeout", { status: 504 });
      return await new Promise<Response>((_, reject) => {
        init?.signal?.addEventListener("abort", () => reject(init.signal?.reason), { once: true });
      });
    }
    if (url.includes("/points/delete")) {
      deletes += 1;
      for (const id of body.points) points.delete(id);
      return json({ result: { status: "completed" } });
    }
    return new Response(`unexpected ${method} ${url}`, { status: 500 });
  }) as typeof fetch;

  const clock = installManualClock();
  try {
    assert.equal(await store.updateMemory(memory.id, { content: "Edited content" }), true);
    await clock.until(() => puts === 1, "first write dispatch");
    await run({
      memoryId: memory.id,
      clock,
      points,
      deletes: () => deletes,
      puts: () => puts,
      applyFirstWrite: () => {
        assert.ok(firstPoint);
        points.set(firstPoint.id, firstPoint.payload);
      },
    });
  } finally {
    clock.restore();
  }
}

for (const firstWrite of ["hangs", "returns 504"] as const) {
  test(`a write that ${firstWrite} and lands after the first cleanup does not keep a deleted memory`, async () => {
    await withSlowQdrant(
      firstWrite,
      async ({ memoryId, clock, points, deletes, applyFirstWrite }) => {
        const deletion = store.deleteMemory(memoryId);
        await clock.advance(60);
        assert.equal(await deletion, true);

        await clock.advance(240);
        assert.equal(deletes(), 2, "the delete and the first cleanup already ran");

        applyFirstWrite();
        await clock.advance(600);
        assert.equal(
          points.has(memoryId),
          true,
          "nothing else runs before the late cleanup is due"
        );

        await clock.advance(400);
        await clock.until(() => deletes() === 3, "late cleanup");
        assert.equal(points.has(memoryId), false);

        await clock.advance(10_000);
        assert.equal(deletes(), 3, "the late cleanup runs once");
      }
    );
  });
}

test("a memory deleted after the first reconciliation is also cleaned up", async () => {
  await withSlowQdrant(
    "hangs",
    async ({ memoryId, clock, points, deletes, puts, applyFirstWrite }) => {
      await clock.advance(240);
      await clock.until(() => puts() === 2, "first reconciliation writes the current text");
      await drainSetImmediate();
      assert.equal(await store.deleteMemory(memoryId), true);
      assert.equal(points.has(memoryId), false);

      applyFirstWrite();
      await clock.advance(900);
      await clock.until(() => deletes() === 2, "late cleanup");
      assert.equal(points.has(memoryId), false);
    }
  );
});

test("the late cleanup looks the memory up again and keeps one stored under the same id", async () => {
  await withSlowQdrant("hangs", async ({ memoryId, clock, points, deletes, applyFirstWrite }) => {
    const db = core.getDbInstance();
    const row = db.prepare("SELECT * FROM memories WHERE id = ?").get(memoryId) as Record<
      string,
      unknown
    >;
    const deletion = store.deleteMemory(memoryId);
    await clock.advance(300);
    assert.equal(await deletion, true);
    assert.equal(deletes(), 2);

    const columns = Object.keys(row);
    db.prepare(
      `INSERT INTO memories (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`
    ).run(...Object.values(row));
    applyFirstWrite();

    await clock.advance(10_000);
    assert.equal(deletes(), 2);
    assert.equal(points.has(memoryId), true);
  });
});

test("the late cleanup deletes nothing when SQLite cannot be read", async () => {
  await withSlowQdrant("hangs", async ({ clock, deletes, puts }) => {
    await clock.advance(240);
    await clock.until(() => puts() === 2, "first reconciliation writes the current text");
    await drainSetImmediate();

    const db = core.getDbInstance() as { prepare: (sql: string) => unknown };
    const originalPrepare = db.prepare;
    let failedReads = 0;
    db.prepare = (sql: string) => {
      if (sql.includes("SELECT * FROM memories WHERE id = ?")) {
        failedReads += 1;
        throw new Error("SQLITE_BUSY: database is locked");
      }
      return originalPrepare.call(db, sql);
    };
    try {
      await clock.advance(10_000);
      assert.equal(failedReads, 1, "the late cleanup tried to read the row");
      assert.equal(deletes(), 0);
    } finally {
      db.prepare = originalPrepare;
    }
  });
});

test("the late cleanup leaves a memory that still exists alone", async () => {
  await withSlowQdrant("hangs", async ({ memoryId, clock, points, deletes, puts }) => {
    await clock.advance(240);
    await clock.until(() => puts() === 2, "first reconciliation writes the current text");

    await clock.advance(10_000);
    assert.equal(deletes(), 0);
    assert.equal(puts(), 2);
    assert.equal(points.has(memoryId), true);
  });
});
