import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("compression-stats-window-");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { getCacheStatsSummary } = await import("../../src/lib/db/compressionCacheStats.ts");

test.after(cleanup);

test("the same reporting window applies to global and per-provider cache statistics", () => {
  const insert = getDbInstance().prepare(`
    INSERT INTO compression_cache_stats
      (provider, compression_mode, estimated_cache_hit, net_savings, created_at)
    VALUES (?, 'lite', ?, ?, ?)
  `);
  insert.run("archived", 1, 900, "2026-01-01 09:00:00");
  insert.run("alpha", 1, 500, "2026-01-01 23:59:59");
  insert.run("alpha", 1, 80, "2026-01-03 00:00:00");
  insert.run("alpha", 0, 20, "2026-01-03 12:00:00");
  insert.run("beta", 1, 200, "2026-01-04 10:00:00");

  assert.deepEqual(getCacheStatsSummary(new Date("2026-01-02T12:00:00Z")), {
    totalRequests: 3,
    avgNetSavings: 100,
    cacheHitRate: 2 / 3,
    byProvider: {
      alpha: { count: 2, avgNetSavings: 50, cacheHitRate: 0.5 },
      beta: { count: 1, avgNetSavings: 200, cacheHitRate: 1 },
    },
  });
  assert.equal(getCacheStatsSummary().totalRequests, 5);
  assert.deepEqual(getCacheStatsSummary(new Date("2026-01-05T00:00:00Z")), {
    totalRequests: 0,
    avgNetSavings: 0,
    cacheHitRate: 0,
    byProvider: {},
  });
});
