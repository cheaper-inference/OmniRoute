import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "truthful-cache-"));
process.env.DATA_DIR = dir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getCacheMetrics, getCacheTrend } =
  await import("../../src/lib/db/settings/cacheMetrics.ts");
test.after(() => {
  resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true });
});
test("cache metrics and trend retain unknown, zero, and mixed completeness", async () => {
  const db = getDbInstance();
  const insert = db.prepare(
    "INSERT INTO usage_history(provider, model, combo_strategy, tokens_input, tokens_output, tokens_cache_read, tokens_cache_creation, timestamp) VALUES (?, 'fixture', ?, 100, 2, ?, ?, ?)"
  );
  const now = Date.now();
  const stamp = (h: number) => new Date(now - h * 3600000).toISOString();
  insert.run("unknown", "unknown", null, null, stamp(0));
  insert.run("zero", "zero", 0, 0, stamp(1));
  insert.run("mixed", "mixed", null, null, stamp(2));
  insert.run("mixed", "mixed", 10, 0, stamp(2));
  db.prepare(
    "UPDATE usage_history SET usage_provenance = 'estimated' WHERE provider = 'mixed'"
  ).run();
  const metrics = await getCacheMetrics();
  assert.equal(metrics.estimated, true);
  assert.equal(metrics.totalCachedTokens, 10);
  assert.equal(metrics.totalCachedTokensComplete, false);
  assert.equal(metrics.totalCacheCreationTokens, 0);
  assert.equal(metrics.totalCacheCreationTokensComplete, false);
  for (const groups of [metrics.byProvider, metrics.byStrategy]) {
    assert.equal(groups.unknown.cachedTokens, null);
    assert.equal(groups.unknown.cacheCreationTokens, null);
    assert.equal(groups.unknown.cachedTokensComplete, false);
    assert.equal(groups.zero.cachedTokens, 0);
    assert.equal(groups.zero.cacheCreationTokensComplete, true);
    assert.equal(groups.mixed.estimated, true);
    assert.equal(groups.mixed.cachedTokens, 10);
    assert.equal(groups.mixed.cacheCreationTokens, 0);
    assert.equal(groups.mixed.cachedTokensComplete, false);
    assert.equal(groups.mixed.cacheCreationTokensComplete, false);
  }
  const trend = await getCacheTrend(4);
  assert.equal(trend.length, 3);
  assert.equal(trend[0].estimated, true);
  assert.equal(trend[0].cachedTokens, 10);
  assert.equal(trend[0].cacheCreationTokensComplete, false);
  assert.equal(trend[1].cacheCreationTokens, 0);
  assert.equal(trend[1].cachedTokensComplete, true);
  assert.equal(trend[2].cachedTokens, null);
  assert.equal(trend[2].cacheCreationTokens, null);
  db.prepare("DELETE FROM usage_history WHERE provider != 'unknown'").run();
  const unknown = await getCacheMetrics();
  assert.equal(unknown.totalCachedTokens, null);
  assert.equal(unknown.totalCacheCreationTokens, null);
  assert.equal(unknown.tokensSaved, null);
  assert.equal(unknown.estimatedCostSaved, null);
});

test("the trend excludes earlier ISO receipts on the cutoff date", async () => {
  const db = getDbInstance();
  db.prepare("DELETE FROM usage_history").run();
  const insert = db.prepare(
    "INSERT INTO usage_history(provider, model, tokens_input, tokens_cache_read, timestamp) VALUES ('fixture', 'fixture', 100, ?, ?)"
  );
  // Keep the cutoff between 12:00 and 13:00 UTC yesterday, even near midnight.
  const now = new Date();
  const hours = now.getUTCHours() + 12;
  const day = new Date(now.getTime() - 86_400_000).toISOString().slice(0, 10);
  insert.run(95, `${day}T11:00:00.000Z`);
  insert.run(0, `${day}T14:00:00.000Z`);
  insert.run(25, `${day} 14:01:00`);
  insert.run(80, new Date(now.getTime() + 3_600_000).toISOString());
  const trend = await getCacheTrend(hours);
  assert.equal(trend.length, 1);
  assert.equal(trend[0].timestamp, `${day}T14:00:00Z`);
  assert.equal(trend[0].requests, 2);
  assert.equal(trend[0].inputTokens, 200);
  assert.equal(trend[0].cachedTokens, 25);
});

test("null and explicit direct strategies aggregate under one output key", async () => {
  const db = getDbInstance();
  db.prepare("DELETE FROM usage_history").run();
  const insert = db.prepare(
    "INSERT INTO usage_history(provider,model,combo_strategy,tokens_input,tokens_cache_read,tokens_cache_creation,timestamp) VALUES ('synthetic','fixture',?,100,?,?,?)"
  );
  const now = new Date().toISOString();
  insert.run(null, 95, 0, now);
  insert.run("direct", 0, null, now);
  assert.equal((await getCacheMetrics()).reuseRatioValid, false);
  db.prepare("UPDATE usage_history SET usage_provenance = 'estimated'").run();
  assert.equal((await getCacheMetrics()).reuseRatioValid, false);
  const reported = JSON.stringify({
    input: { source: "reported" },
    output: { source: "estimated" },
    cacheRead: { source: "reported" },
    cacheCreation: { source: "unknown" },
  });
  db.prepare("UPDATE usage_history SET usage_evidence = ?").run(reported);
  const metrics = await getCacheMetrics();
  assert.equal(metrics.reuseRatioValid, true);
  const { byProvider, byStrategy } = metrics;
  assert.equal(metrics.totalInputTokens, 200);
  assert.equal(metrics.totalCachedTokens, 95);
  assert.equal(byProvider.synthetic.totalRequests, 2);
  assert.equal(byProvider.synthetic.cachedRequests, 1);
  assert.equal(byStrategy.direct.requests, 2);
  assert.equal(byStrategy.direct.cacheCreationTokensComplete, false);
  const { cacheRatio } =
    await import("../../src/app/(dashboard)/dashboard/cache/cacheUsageDisplay.ts");
  const trend = await getCacheTrend(2);
  for (const group of [byProvider.synthetic, byStrategy.direct, trend[0]]) {
    assert.equal(group.inputTokens, 200);
    assert.equal(group.cachedTokens, 95);
    assert.equal(group.cachedTokensComplete, true);
    assert.equal(group.reuseRatioValid, true);
    assert.equal(cacheRatio(group.cachedTokens, group.inputTokens, group.reuseRatioValid), 47.5);
  }
  assert.equal(cacheRatio(0, 100, true), 0);
  assert.equal(cacheRatio(0, 0, true), null);
  assert.equal(cacheRatio(80, 20, true), null);
  assert.equal(cacheRatio(1, NaN, true), null);

  // A separate miss can hide an impossible historical receipt in the summed counters.
  insert.run(null, 110, 0, now);
  db.prepare("UPDATE usage_history SET usage_evidence = ? WHERE tokens_cache_read = 110").run(
    reported
  );
  const mixed = await getCacheMetrics();
  assert.equal(mixed.totalCachedTokens, 205);
  assert.equal(mixed.totalCachedTokensComplete, true);
  assert.equal(mixed.reuseRatioValid, false);
  assert.equal(mixed.byProvider.synthetic.reuseRatioValid, false);
  assert.equal(mixed.byStrategy.direct.reuseRatioValid, false);
});

test("ACP counts alone do not establish the fraction of prompt tokens reused", async () => {
  const db = getDbInstance();
  db.prepare("DELETE FROM usage_history").run();
  db.prepare(
    "INSERT INTO usage_history(provider,model,tokens_input,tokens_cache_read,tokens_cache_creation,timestamp) VALUES ('agy-acp','fixture',100,30,0,?)"
  ).run(new Date().toISOString());
  db.prepare("UPDATE usage_history SET usage_evidence = ?").run(
    JSON.stringify({
      input: { source: "reported" },
      output: { source: "reported" },
      cacheRead: { source: "reported" },
      cacheCreation: { source: "reported" },
    })
  );
  const result = await getCacheMetrics();
  assert.equal(result.totalCachedTokens, 30);
  assert.equal(result.byProvider["agy-acp"].cachedTokensComplete, true);
  assert.equal(result.byProvider["agy-acp"].reuseRatioValid, false);
  assert.equal(result.reuseRatioValid, false);
});
