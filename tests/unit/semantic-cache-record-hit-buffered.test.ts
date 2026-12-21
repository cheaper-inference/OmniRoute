/**
 * recordSemanticCacheHit (the chatCore hit path) landed on the release branch after the batched
 * cache telemetry was written, and still ran one "UPDATE semantic_cache SET hit_count" per hit on
 * the request path. It now buffers the per-entry hit_count like getCachedResponse does: SQLite is
 * untouched until the metrics buffer is flushed, then the count is exact.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-semantic-record-hit-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_SEMANTIC_CACHE_PRUNE_INTERVAL_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const cache = await import("../../src/lib/semanticCache.ts");
const { flushSemanticCacheMetrics } = await import("../../src/lib/semanticCacheMetrics.ts");

const response = { choices: [{ message: { content: "cached answer" } }] };

type SpyDb = { prepare: (sql: string) => { run: (...args: unknown[]) => unknown } };

/** Runs fn and returns every hit_count UPDATE it executed. */
function hitCountWrites(fn: () => void): string[] {
  const db = core.getDbInstance() as unknown as SpyDb;
  const prepare = db.prepare.bind(db);
  const writes: string[] = [];
  db.prepare = (sql: string) => {
    const statement = prepare(sql);
    if (!/^\s*UPDATE semantic_cache SET hit_count/i.test(sql)) return statement;
    const run = statement.run.bind(statement);
    statement.run = (...args: unknown[]) => {
      writes.push(sql);
      return run(...args);
    };
    return statement;
  };
  try {
    fn();
  } finally {
    db.prepare = prepare;
  }
  return writes;
}

function storedHitCount(signature: string): number {
  const row = core
    .getDbInstance()
    .prepare("SELECT hit_count FROM semantic_cache WHERE signature = ?")
    .get(signature) as { hit_count: number } | undefined;
  return row?.hit_count ?? -1;
}

test.beforeEach(() => {
  cache.clearCache();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("recordSemanticCacheHit leaves hit_count in SQLite unchanged until the buffer is flushed", () => {
  cache.setCachedResponse("sig-record-hit", "gpt-4.1", response, 3);
  assert.equal(storedHitCount("sig-record-hit"), 0);

  const writes = hitCountWrites(() => {
    for (let i = 0; i < 3; i++) cache.recordSemanticCacheHit("sig-record-hit", 3);
  });

  assert.deepEqual(
    writes,
    [],
    "a recorded hit must not run a hit_count UPDATE on the request path"
  );
  assert.equal(storedHitCount("sig-record-hit"), 0, "hit_count is buffered, not written per hit");

  flushSemanticCacheMetrics();

  assert.equal(storedHitCount("sig-record-hit"), 3, "the flush persists every buffered hit");
});

test("a stats read flushes the recorded hits together with the global counters", () => {
  cache.setCachedResponse("sig-record-stats", "gpt-4.1", response, 5);

  cache.recordSemanticCacheHit("sig-record-stats", 5);
  assert.equal(storedHitCount("sig-record-stats"), 0);

  const stats = cache.getCacheStats();
  assert.equal(stats.hits, 1);
  assert.equal(stats.tokensSaved, 5);
  assert.equal(storedHitCount("sig-record-stats"), 1);
});

test("the per-hit hit_count UPDATE helper is gone: only the buffered flush writes hit_count", async () => {
  const dbModule = await import("../../src/lib/db/semanticCache.ts");
  assert.equal("incrementSemanticCacheEntryHitCount" in dbModule, false);
});
