/**
 * The usage_history rollup prices its token-shape groups in bounded chunks, not with
 * one Promise.all over every group. These tests check that chunking changes no total
 * (through rollupUsageHistoryBeforeDate), and that the exported priceInChunks helper
 * the rollup calls keeps its concurrency cap, its order and its errors.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chunked-pricing-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "usage-rollup-chunked-pricing-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const aggregate = await import("../../src/lib/usage/aggregateHistory.ts");
const { calculateCost } = await import("../../src/lib/usage/costCalculator.ts");

const { rollupUsageHistoryBeforeDate } = aggregate;

type Db = ReturnType<typeof core.getDbInstance>;

/** A token-shape group as the rollup reads it; only the fields the helper may touch. */
type Group = {
  provider: string;
  model: string;
  date: string;
  serviceTier: string;
  totalRequests: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number | null;
  estimatedRequests: number;
  unknownEvidenceRequests: number;
  cachedInputUnknownRequests: number;
  hasStoredCost: number;
  storedCost: number;
};

const { priceInChunks } = aggregate;

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const CUTOFF = "2026-02-01";
const DAY_A = "2026-01-10";
const DAY_B = "2026-01-11";

type SummaryRow = {
  provider: string;
  model: string;
  date: string;
  total_requests: number;
  total_input_tokens: number;
  total_output_tokens: number;
  total_cache_read_tokens: number | null;
  total_cost: number;
};

function summaries(db: Db): SummaryRow[] {
  return db
    .prepare(
      `SELECT provider, model, date, total_requests, total_input_tokens, total_output_tokens,
         total_cache_read_tokens, total_cost
       FROM daily_usage_summary ORDER BY provider, model, date`
    )
    .all() as SummaryRow[];
}

function near(actual: number, expected: number, label: string) {
  assert.ok(Math.abs(actual - expected) <= 1e-9, `${label}: ${actual} vs ${expected}`);
}

async function pricedCost(input: number, output: number): Promise<number> {
  return calculateCost(
    "openai",
    "gpt-4o",
    { input, output, cacheRead: 0, cacheCreation: 0, reasoning: 0 },
    { provider: "openai", model: "gpt-4o", serviceTier: "standard", flatRateAsZero: false }
  );
}

test("more than one chunk of distinct shapes in one day keeps every total, priced and stored", async () => {
  const db = core.getDbInstance();
  const PRICED = 700;
  const STORED = 700;
  const PER_SHAPE = 2;
  const insertPriced = db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, timestamp)
     VALUES ('openai', 'gpt-4o', ?, 10, ?)`
  );
  const insertStored = db.prepare(
    `INSERT INTO usage_history (provider, model, tokens_input, tokens_output, provider_cost_usd, timestamp)
     VALUES ('openai', 'gpt-4o', ?, 10, ?, ?)`
  );
  let expectedCost = 0;
  let expectedInput = 0;
  const seeded: Array<() => void> = [];
  for (let i = 1; i <= PRICED; i++) {
    const input = 1000 + i;
    expectedCost += (await pricedCost(input, 10)) * PER_SHAPE;
    expectedInput += input * PER_SHAPE;
    seeded.push(() => {
      for (let n = 0; n < PER_SHAPE; n++) insertPriced.run(input, `${DAY_A}T12:00:00.000Z`);
    });
  }
  for (let i = 1; i <= STORED; i++) {
    const input = 5000 + i;
    const cost = 0.0005 * i;
    expectedCost += cost * PER_SHAPE;
    expectedInput += input * PER_SHAPE;
    seeded.push(() => {
      for (let n = 0; n < PER_SHAPE; n++) insertStored.run(input, cost, `${DAY_A}T12:00:00.000Z`);
    });
  }
  db.transaction(() => seeded.forEach((run) => run()))();
  assert.ok(expectedCost > 0, "the fixture prices to a positive cost");

  const result = await rollupUsageHistoryBeforeDate(CUTOFF);

  assert.equal(result.errors, 0);
  assert.equal(result.processed, PRICED + STORED, "one group per distinct shape and cost kind");
  const rows = summaries(db);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].provider, "openai");
  assert.equal(rows[0].model, "gpt-4o");
  assert.equal(rows[0].date, DAY_A);
  assert.equal(rows[0].total_requests, (PRICED + STORED) * PER_SHAPE);
  assert.equal(rows[0].total_input_tokens, expectedInput);
  assert.equal(rows[0].total_output_tokens, (PRICED + STORED) * PER_SHAPE * 10);
  near(rows[0].total_cost, expectedCost, "total_cost");
});

test("unnamed provider and model groups merge into one unknown row across chunk boundaries", async () => {
  const db = core.getDbInstance();
  const BLOCK = 600;
  const PER_SHAPE = 2;
  const insert = db.prepare(
    `INSERT INTO usage_history
       (provider, model, tokens_input, tokens_output, tokens_cache_read, provider_cost_usd, timestamp)
     VALUES (?, ?, ?, 1, ?, ?, ?)`
  );
  const expected = new Map<
    string,
    { requests: number; input: number; cacheRead: number; cost: number }
  >();
  const add = (date: string, input: number, cacheRead: number | null, cost: number | null) => {
    const entry = expected.get(date) ?? { requests: 0, input: 0, cacheRead: 0, cost: 0 };
    entry.requests += PER_SHAPE;
    entry.input += input * PER_SHAPE;
    entry.cacheRead += (cacheRead ?? 0) * PER_SHAPE;
    entry.cost += (cost ?? 0) * PER_SHAPE;
    expected.set(date, entry);
  };
  db.transaction(() => {
    // NULL and empty-string names sort apart in SQL, so the two blocks sit at the start of
    // the group list and each straddles a chunk boundary; all of it folds into one key.
    const blocks: Array<[string | null, string | null, number]> = [
      [null, null, 0],
      ["", "", 1000],
    ];
    for (const [provider, model, base] of blocks) {
      for (let i = 1; i <= BLOCK; i++) {
        const input = base + i;
        const cacheRead = i % 2 === 0 ? null : i;
        const cost = i % 2 === 0 ? 0.001 * i : null;
        for (let n = 0; n < PER_SHAPE; n++) {
          insert.run(provider, model, input, cacheRead, cost, `${DAY_A}T12:00:00.000Z`);
        }
        add(DAY_A, input, cacheRead, cost);
      }
    }
    // A few unnamed shapes on a second day, and named rows beside them.
    for (let i = 1; i <= 3; i++) {
      for (let n = 0; n < PER_SHAPE; n++) {
        insert.run(null, "", 7000 + i, null, null, `${DAY_B}T12:00:00.000Z`);
      }
      add(DAY_B, 7000 + i, null, null);
    }
    for (let i = 1; i <= 10; i++) {
      for (let n = 0; n < PER_SHAPE; n++) {
        insert.run("openai", "gpt-4o", 100 + i, null, 0.01, `${DAY_A}T12:00:00.000Z`);
      }
    }
  })();

  const result = await rollupUsageHistoryBeforeDate(CUTOFF);

  assert.equal(result.errors, 0);
  assert.equal(result.processed, BLOCK * 2 + 3 + 10);
  const rows = summaries(db);
  const unknown = rows.filter((row) => row.provider === "unknown" && row.model === "unknown");
  assert.deepEqual(
    unknown.map((row) => row.date),
    [DAY_A, DAY_B],
    "one unknown row per day, however many chunks held its groups"
  );
  for (const row of unknown) {
    const want = expected.get(row.date);
    assert.ok(want);
    assert.equal(row.total_requests, want.requests, `${row.date} requests`);
    assert.equal(row.total_input_tokens, want.input, `${row.date} input`);
    assert.equal(row.total_output_tokens, want.requests, `${row.date} output`);
    near(row.total_cost, want.cost, `${row.date} cost`);
  }
  assert.equal(unknown[0].total_cache_read_tokens, expected.get(DAY_A)?.cacheRead);
  assert.equal(
    unknown[1].total_cache_read_tokens,
    null,
    "a day whose groups all have an unknown cache read stays unknown"
  );
  const named = rows.filter((row) => row.provider === "openai");
  assert.equal(named.length, 1);
  assert.equal(named[0].total_requests, 10 * PER_SHAPE);
  assert.equal(rows.length, 3, "nothing else was split off");
});

function makeGroup(i: number): Group {
  return {
    provider: "p",
    model: `m${i}`,
    date: DAY_A,
    serviceTier: "standard",
    totalRequests: 1,
    inputTokens: i,
    outputTokens: 0,
    cacheReadTokens: 0,
    estimatedRequests: 0,
    unknownEvidenceRequests: 0,
    cachedInputUnknownRequests: 0,
    hasStoredCost: 0,
    storedCost: 0,
  };
}

test("priceInChunks caps in-flight pricing, keeps order and propagates a rejection", async () => {
  const run = priceInChunks;
  const SIZE = 7;
  const rows = Array.from({ length: 50 }, (_, i) => makeGroup(i + 1));

  let inFlight = 0;
  let maxInFlight = 0;
  let calls = 0;
  const price = async (row: Group) => {
    calls++;
    inFlight++;
    maxInFlight = Math.max(maxInFlight, inFlight);
    // Finish out of order: later rows resolve sooner within a chunk.
    await new Promise((resolve) => setTimeout(resolve, (rows.length - row.inputTokens) % 5));
    inFlight--;
    return row.inputTokens * 0.5;
  };

  const priced = await run(rows, price, SIZE);

  assert.equal(calls, rows.length, "every group is priced once");
  assert.ok(maxInFlight <= SIZE, `at most ${SIZE} in flight, saw ${maxInFlight}`);
  assert.ok(maxInFlight > 1, "a chunk is priced concurrently");
  assert.deepEqual(
    priced.map((row) => [row.model, row.totalCost]),
    rows.map((row) => [row.model, row.inputTokens * 0.5]),
    "results stay in input order"
  );

  const failure = new Error("pricing failed");
  await assert.rejects(
    run(
      rows,
      async (row) => {
        if (row.inputTokens === 23) throw failure;
        return 1;
      },
      SIZE
    ),
    failure
  );
});

test("priceInChunks with onChunk hands over each chunk in order, yields between chunks and keeps nothing", async () => {
  const SIZE = 7;
  const rows = Array.from({ length: 50 }, (_, i) => makeGroup(i + 1));

  let inFlight = 0;
  let maxInFlight = 0;
  const price = async (row: Group) => {
    inFlight++;
    maxInFlight = Math.max(maxInFlight, inFlight);
    await new Promise((resolve) => setTimeout(resolve, (rows.length - row.inputTokens) % 5));
    inFlight--;
    return row.inputTokens * 0.5;
  };

  const chunks: Array<Array<Group & { totalCost: number }>> = [];
  const returned = await priceInChunks(rows, price, SIZE, (chunk) => {
    assert.equal(inFlight, 0, "a chunk is handed over only after all of it is priced");
    chunks.push(chunk);
  });

  assert.deepEqual(
    chunks.map((chunk) => chunk.length),
    [7, 7, 7, 7, 7, 7, 7, 1],
    "chunks of the given size, the last one holding the remainder"
  );
  assert.deepEqual(
    chunks.flat().map((row) => [row.model, row.totalCost]),
    rows.map((row) => [row.model, row.inputTokens * 0.5]),
    "chunks arrive in input order, each row priced"
  );
  assert.ok(maxInFlight <= SIZE, `at most ${SIZE} in flight, saw ${maxInFlight}`);
  assert.ok(maxInFlight > 1, "a chunk is priced concurrently");
  assert.deepEqual(returned, [], "nothing is kept when the caller takes the chunks");

  // The yield between chunks: a setImmediate queued while a chunk is handed over must have
  // run before the next chunk arrives. Prices resolve at once, so only the helper's own
  // yield can let the event loop reach it.
  let immediates = 0;
  const seen: number[] = [];
  await priceInChunks(
    rows,
    async (row) => row.inputTokens,
    SIZE,
    () => {
      seen.push(immediates);
      setImmediate(() => immediates++);
    }
  );
  assert.deepEqual(
    seen,
    [0, 1, 2, 3, 4, 5, 6, 7],
    "the event loop turns once between every two chunks"
  );

  // The rollup's own size: one chunk when everything fits, none for no rows.
  const single: number[] = [];
  await priceInChunks(rows.slice(0, 3), price, 500, (chunk) => single.push(chunk.length));
  assert.deepEqual(single, [3]);
  const none: number[] = [];
  await priceInChunks([], price, SIZE, (chunk) => none.push(chunk.length));
  assert.deepEqual(none, []);
});
