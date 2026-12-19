import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { readCheaperInferenceUsage } from "../../src/lib/db/cheaperInferenceUsage.ts";
import { openMemorySqliteAdapter } from "./_helpers/memorySqliteAdapter.ts";

function fixture(t: TestContext) {
  const db = openMemorySqliteAdapter();
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE provider_connections(id TEXT PRIMARY KEY, auth_type TEXT);
    INSERT INTO provider_connections VALUES ('oauth-id', 'oauth');
    CREATE TABLE usage_history(
      provider TEXT DEFAULT 'openai', model TEXT DEFAULT 'A', connection_id TEXT,
      timestamp TEXT DEFAULT '2026-07-06T12:00:00.000Z',
      success INTEGER DEFAULT 1, endpoint TEXT DEFAULT '/v1/chat/completions',
      tokens_input INTEGER DEFAULT 100, tokens_output INTEGER DEFAULT 30,
      tokens_cache_read INTEGER, tokens_cache_creation INTEGER, tokens_reasoning INTEGER,
      service_tier TEXT, combo_strategy TEXT, billing_unit TEXT, usage_provenance TEXT,
      provider_cost_usd REAL, calculated_cost_usd REAL
    );
    CREATE TABLE daily_usage_summary(
      provider TEXT, model TEXT, date TEXT, total_requests INTEGER, total_cost REAL,
      total_input_tokens INTEGER, total_output_tokens INTEGER, total_cache_read_tokens INTEGER
    );`);
  const source: Parameters<typeof readCheaperInferenceUsage>[0] = {
    db,
    since: "2026-07-01T00:00:00.000Z",
    until: "2026-07-07T12:00:00.000Z",
    rawCutoff: "2026-07-04",
    isFlatRateProvider: (provider) => provider === "claude",
    calculateCostDetailed: async () => ({ priced: false, costUsd: 0 }),
  };
  return source;
}

test("replays exact billed, snapshot and locally priced token buckets without double billing", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO usage_history
    (provider_cost_usd, calculated_cost_usd, tokens_input, tokens_output, tokens_reasoning,
     tokens_cache_read, tokens_cache_creation) VALUES
    (2, 10, 100, 20, 10, 60, 25), (NULL, 3, 30, 10, 0, NULL, NULL),
    (NULL, NULL, 40, 20, 5, 10, 5), (NULL, NULL, 50, 30, 0, 0, NULL),
    (0, 20, 30, 10, 0, 5, 0)`
    )
    .run();
  const rows = await readCheaperInferenceUsage({
    ...source,
    calculateCostDetailed: async (provider, model, tokens, options) => {
      assert.equal(provider, "openai");
      assert.equal(model, "A");
      assert.deepEqual(
        tokens,
        tokens?.input === 40
          ? { input: 40, output: 20, cacheRead: 10, cacheCreation: 5, reasoning: 5 }
          : { input: 50, output: 30, cacheRead: 0, cacheCreation: 0, reasoning: 0 }
      );
      assert.ok(!options?.aggregatedTokens);
      return { priced: true, costUsd: 2 };
    },
  });
  assert.deepEqual(rows, [
    {
      provider: "openai",
      model: "A",
      requests: 5,
      inputTokens: 250,
      outputTokens: 90,
      cachedTokens: 75,
      cacheWriteTokens: 30,
      maxInputTokens: 100,
      maxOutputTokens: 30,
      maxTotalTokens: 120,
      currentCost: 9,
    },
  ]);
});

test("distinguishes exact identities, missing prices, explicit zero, and comparison-only traffic", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO usage_history
    (provider, model, provider_cost_usd, endpoint, combo_strategy, tokens_reasoning) VALUES
    ('openai','A',0,'/api/v1/chat/completions',NULL,40),
    ('openai','A',NULL,'/v1/chat/completions',NULL,0),
    ('openai','A',1,'/v1/messages',NULL,0),
    ('openai','A',1,'/v1/responses',NULL,0),
    ('openai','A',1,'/v1/chat/completions','fallback',0),
    ('openai','a',1,'/v1/chat/completions',NULL,0),
    ('other','A',2,'/v1/chat/completions',NULL,0),
    ('other','vendor/A',3,'/v1/chat/completions',NULL,0)`
    )
    .run();
  const rows = await readCheaperInferenceUsage(source);
  const direct = rows.filter((r) => !r.reason && !r.comparisonOnly);
  assert.equal(direct.length, 3);
  const free = direct.find((r) => r.provider === "openai" && r.model === "A");
  assert.equal(free?.currentCost, 0);
  assert.equal(free?.outputTokens, 70);
  assert.equal(free?.maxOutputTokens, 70);
  assert.equal(free?.maxTotalTokens, 170);
  assert.equal(rows.find((r) => !!r.reason)?.requests, 1);
  assert.equal(
    rows.filter((r) => r.comparisonOnly).reduce((n, r) => n + r.requests, 0),
    4
  );
});

test("does not suggest savings on failed, incomplete, non-token or subscription traffic", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO usage_history
    (provider, success, tokens_cache_read, tokens_cache_creation, connection_id, billing_unit,
     service_tier, usage_provenance, calculated_cost_usd) VALUES
    ('claude',1,NULL,NULL,NULL,NULL,NULL,NULL,2),
    ('openai',1,NULL,NULL,'oauth-id',NULL,NULL,NULL,1),
    ('openai',0,NULL,NULL,NULL,NULL,NULL,NULL,1),
    ('openai',1,90,20,NULL,NULL,NULL,NULL,1),
    ('openai',1,NULL,NULL,NULL,'image',NULL,NULL,1),
    ('openai',1,NULL,NULL,NULL,NULL,'flex',NULL,1),
    ('openai',1,NULL,NULL,NULL,NULL,NULL,'estimated',1)`
    )
    .run();
  const rows = await readCheaperInferenceUsage(source);
  assert.equal(
    rows.reduce((n, r) => n + r.requests, 0),
    7
  );
  assert.ok(rows.every((r) => r.reason));
  assert.equal(rows.find((r) => r.provider === "claude")?.currentCost, 0);
});

test("coverage counts rollups once and ignores future or out-of-window rows", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO daily_usage_summary VALUES
    ('openai','A','2026-06-30',8,5,100,10,1),
    ('openai','A','2026-07-02',2,7,100,10,2),
    ('openai','A','2026-07-04',5,2,100,10,3)`
    )
    .run();
  source.db
    .prepare(
      `INSERT INTO usage_history (timestamp, provider_cost_usd) VALUES
    ('2026-07-02T00:00:00.000Z',1),
    ('2026-07-04T00:00:00.000Z',2),
    ('2026-07-07T12:00:00.001Z',3)`
    )
    .run();
  const rows = await readCheaperInferenceUsage(source);
  assert.equal(rows.length, 2);
  assert.equal(rows.find((r) => r.reason)?.requests, 2);
  assert.equal(rows.find((r) => !r.reason)?.currentCost, 2);
  assert.deepEqual(
    await readCheaperInferenceUsage({ ...source, since: "2026-07-05T00:00:00.000Z" }),
    []
  );
});

test("malformed counts or invalid prices cannot inflate savings for valid traffic", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO usage_history(model,tokens_input,provider_cost_usd) VALUES
    ('A',10,1), ('A',10.5,3), ('A',5,-1), ('B',60,NULL), (NULL,-10,2)`
    )
    .run();
  const rows = await readCheaperInferenceUsage({
    ...source,
    calculateCostDetailed: async () => ({ priced: true, costUsd: Number.NaN }),
  });
  const priced = rows.filter((r) => !r.reason);
  assert.equal(priced.length, 1);
  assert.equal(priced[0].requests, 1);
  assert.equal(priced[0].currentCost, 1);
  assert.equal(priced[0].inputTokens, 10);
  assert.ok(
    rows.every((row) => row.model && Number.isSafeInteger(row.inputTokens) && row.inputTokens >= 0)
  );
  assert.ok(rows.find((row) => row.model === "unknown")?.reason);
  assert.ok(rows.every((row) => Number.isFinite(row.currentCost) && row.currentCost >= 0));
});

test("standard route spellings are actionable while legacy endpoint labels are comparison only", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO usage_history(endpoint,service_tier,billing_unit,provider_cost_usd) VALUES
    ('/v1/chat/completions/','standard',NULL,1),
    ('/api/v1/chat/completions','default','',1),
    ('/v1/chat/completions',NULL,NULL,1),
    ('chat/completions',NULL,NULL,1),
    ('/responses','standard',NULL,1),
    ('/v1/embeddings',NULL,NULL,1)`
    )
    .run();
  const rows = await readCheaperInferenceUsage(source);
  assert.equal(rows.find((r) => !r.reason && !r.comparisonOnly)?.requests, 3);
  assert.equal(rows.find((r) => r.comparisonOnly)?.requests, 2);
  assert.equal(rows.find((r) => r.reason)?.requests, 1);
});

test("local pricing runs once per distinct request shape and preserves context tiers and reasoning", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO usage_history
    (provider, model, tokens_input, tokens_output, tokens_reasoning, tokens_cache_read, tokens_cache_creation)
    VALUES ('xai','grok-4.6',250000,20,5,10,0), ('xai','grok-4.6',250000,20,5,10,0),
      ('xai','grok-4.6',110000,20,30,0,5), ('xai','grok-4.6',110000,20,0,0,5)`
    )
    .run();
  let calls = 0;
  const rows = await readCheaperInferenceUsage({
    ...source,
    calculateCostDetailed: async (provider, model, tokens, options) => {
      calls++;
      assert.equal(provider, "xai");
      assert.equal(model, "grok-4.6");
      assert.ok(!options?.aggregatedTokens);
      assert.equal(tokens?.output, 20);
      const costUsd = (tokens?.input === 250000 ? 10 : 2) + (tokens?.reasoning ?? 0);
      return { priced: true, costUsd };
    },
  });
  assert.equal(calls, 3);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].requests, 4);
  assert.equal(rows[0].currentCost, 2 * (10 + 5) + (2 + 30) + 2);
  assert.equal(rows[0].inputTokens, 720000);
  assert.equal(rows[0].outputTokens, 110);
  assert.equal(rows[0].maxInputTokens, 250000);
  assert.equal(rows[0].maxTotalTokens, 250020);
});

test("reduced retention keeps raw days and models until their actual rollup exists", async (t) => {
  const source = fixture(t);
  source.db
    .prepare(
      `INSERT INTO daily_usage_summary VALUES
    ('openai','a','2026-07-02',2,7,100,10,2)`
    )
    .run();
  source.db
    .prepare(
      `INSERT INTO usage_history (timestamp, model, provider_cost_usd) VALUES
    ('2026-06-30T23:59:59.999Z','A',10),
    ('2026-07-01T00:00:00.000Z','A',1),
    ('2026-07-02T00:00:00.000Z','A',3),
    ('2026-07-02T00:00:00.000Z','B',2),
    ('2026-07-03T23:59:59.999Z','A',4)`
    )
    .run();
  const rows = await readCheaperInferenceUsage(source);
  assert.equal(
    rows.reduce((n, r) => n + r.requests, 0),
    5
  );
  assert.equal(rows.find((r) => r.reason)?.requests, 2);
  assert.equal(rows.find((r) => r.model === "A")?.currentCost, 5);
  assert.equal(rows.find((r) => r.model === "B")?.currentCost, 2);
});
