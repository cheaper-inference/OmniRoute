import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-range-end-day-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const analytics = await import("../../src/app/api/usage/analytics/route.ts");
const providerDate = await import("../../src/app/api/usage/requests-by-provider-date/route.ts");

const day = (ago: number) => new Date(Date.now() - ago * 86_400_000).toISOString().slice(0, 10);
const [first, last, next] = [day(4), day(3), day(2)];

test.before(() => {
  core.resetDbInstance();
  const insert = core.getDbInstance().prepare(
    `INSERT INTO usage_history (timestamp, provider, model, tokens_input, tokens_output, success)
     VALUES (?, 'openai', 'gpt-4.1', 10, 20, 1)`
  );
  insert.run(`${first}T12:00:00.000Z`);
  insert.run(`${last}T00:00:00.000Z`);
  insert.run(`${last}T12:00:00.000Z`);
  insert.run(`${last}T23:59:59.999Z`);
  insert.run(`${next}T00:00:00.000Z`);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Requests per day that each of the two routes counts for a custom range. */
async function countDays(startDate: string, endDate: string) {
  const query = new URLSearchParams({ startDate, endDate });
  const daily = await analytics.GET(new Request(`http://localhost/api/usage/analytics?${query}`));
  assert.equal(daily.status, 200);
  const { dailyTrend } = (await daily.json()) as {
    dailyTrend: Array<{ date: string; requests: number }>;
  };
  const byProvider = await providerDate.GET(
    new Request(`http://localhost/api/usage/requests-by-provider-date?${query}`)
  );
  assert.equal(byProvider.status, 200);
  const { rows } = (await byProvider.json()) as {
    rows: Array<{ date: string; requests: number }>;
  };
  const counts = (list: Array<{ date: string; requests: number }>) =>
    Object.fromEntries(list.map((row) => [row.date, row.requests]));
  return { analytics: counts(dailyTrend), providerDate: counts(rows) };
}

test("a range that ends on a date includes the requests of that day", async () => {
  const expected = { [first]: 1, [last]: 3 };
  assert.deepEqual(await countDays(first, last), { analytics: expected, providerDate: expected });
});

test("a range that starts in the archived days ends the same way", async () => {
  const expected = { [first]: 1, [last]: 3 };
  // Raw rows are kept for 365 days (migration 046), so this range reads the archive too.
  assert.deepEqual(await countDays(day(400), last), {
    analytics: expected,
    providerDate: expected,
  });
});

test("a range of one day counts that day", async () => {
  const expected = { [last]: 3 };
  assert.deepEqual(await countDays(last, last), { analytics: expected, providerDate: expected });
});

test("a range that ends at a time ends there", async () => {
  const expected = { [first]: 1, [last]: 2 };
  assert.deepEqual(await countDays(first, `${last}T12:00:00.000Z`), {
    analytics: expected,
    providerDate: expected,
  });
});
