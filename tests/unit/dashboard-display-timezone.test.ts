import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import {
  dateKeyInTimeZone,
  fromDisplayDateTime,
  toDisplayDateTime,
} from "../../src/shared/utils/displayTimeZone";
import { formatLogTimestamp, formatLogTimestampTitle } from "../../src/shared/utils/formatting";

const dataDir = process.env.DATA_DIR;
if (!dataDir) throw new Error("Run with an isolated DATA_DIR");
const testDataDir = mkdtempSync(join(dataDir, "display-time-zone-"));
process.env.DATA_DIR = testDataDir;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core");
const analytics = await import("../../src/app/api/usage/analytics/route");
const providerDate = await import("../../src/app/api/usage/requests-by-provider-date/route");

test.after(() => {
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true });
});

test("analytics buckets the same events in the viewer's zone across DST and preserves UTC rollups", async () => {
  const db = getDbInstance();
  test.mock.timers.enable({ apis: ["Date"], now: new Date("2025-03-11T12:00:00Z") });
  try {
    const insert = db.prepare(
      `INSERT INTO usage_history (timestamp, provider, model, tokens_input, tokens_output, provider_cost_usd)
       VALUES (?, 'openai', 'gpt-4o', 10, 5, 0.01)`
    );
    for (const timestamp of [
      "2025-03-09T04:30:00.000Z", // March 8, 23:30 EST
      "2025-03-09T07:30:00.000Z", // March 9, 03:30 EDT
      "2025-03-10T04:30:00.000Z", // March 10, 00:30 EDT
    ]) {
      insert.run(timestamp);
    }
    db.prepare(
      `INSERT INTO daily_usage_summary (date, provider, model, total_requests, total_input_tokens, total_output_tokens, total_cost)
       VALUES ('2020-01-10', 'openai', 'gpt-4o', 2, 20, 10, 0.02)`
    ).run();

    async function getAnalytics(timeZone: string) {
      const response = await analytics.GET(
        new Request(`http://localhost/api/usage/analytics?range=all&timeZone=${timeZone}`)
      );
      assert.equal(response.status, 200);
      return response.json();
    }

    const utc = await getAnalytics("UTC");
    const eastern = await getAnalytics("America/New_York");
    const pacific = await getAnalytics("Pacific/Kiritimati");
    assert.deepEqual(utc.dailyTrend, [
      {
        date: "2020-01-10",
        requests: 2,
        promptTokens: 20,
        completionTokens: 10,
        totalTokens: 30,
        cost: 0.02,
      },
      {
        date: "2025-03-09",
        requests: 2,
        promptTokens: 20,
        completionTokens: 10,
        totalTokens: 30,
        cost: 0.02,
      },
      {
        date: "2025-03-10",
        requests: 1,
        promptTokens: 10,
        completionTokens: 5,
        totalTokens: 15,
        cost: 0.01,
      },
    ]);
    assert.deepEqual(eastern.dailyTrend, [
      utc.dailyTrend[0],
      { ...utc.dailyTrend[2], date: "2025-03-08" },
      { ...utc.dailyTrend[2], date: "2025-03-09" },
      utc.dailyTrend[2],
    ]);
    assert.deepEqual(pacific.dailyTrend, utc.dailyTrend);
    assert.equal(utc.hasUtcRollups, false);
    assert.equal(pacific.hasUtcRollups, true);
    assert.deepEqual(eastern.activityMap, { "2025-03-08": 15, "2025-03-09": 15, "2025-03-10": 15 });
    assert.deepEqual(
      eastern.dailyByModel.map(({ date }: { date: string }) => date),
      eastern.dailyTrend.map(({ date }: { date: string }) => date)
    );
    assert.equal(eastern.weeklyPattern[6].totalTokens, 15);
    assert.equal(utc.weeklyPattern[6].totalTokens, 0);
    assert.equal(eastern.summary.totalRequests, utc.summary.totalRequests);

    const response = await providerDate.GET(
      new Request(
        "http://localhost/api/usage/requests-by-provider-date?date=2025-03-08&timeZone=America/New_York"
      )
    );
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).rows, [
      {
        date: "2025-03-08",
        provider: "openai",
        requests: 1,
        promptTokens: 10,
        completionTokens: 5,
        totalTokens: 15,
      },
    ]);
  } finally {
    test.mock.timers.reset();
  }
});

test("analytics endpoints reject invalid time zones", async () => {
  for (const [endpoint, handler] of [
    ["analytics", analytics.GET],
    ["requests-by-provider-date", providerDate.GET],
  ] as const) {
    const response = await handler(
      new Request(`http://localhost/api/usage/${endpoint}?timeZone=Mars/Olympus`)
    );
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error.message, "Unknown IANA time zone");
  }
});

test("custom range wall times handle a DST gap, overlap and fractional-hour offset", () => {
  const zone = "America/New_York";
  assert.equal(
    fromDisplayDateTime("2025-03-09T02:30", zone).toISOString(),
    "2025-03-09T07:30:00.000Z"
  );
  assert.equal(
    fromDisplayDateTime("2025-11-02T01:30", zone).toISOString(),
    "2025-11-02T05:30:00.000Z"
  );
  const instant = new Date("2025-03-10T03:30:00.000Z");
  assert.equal(toDisplayDateTime(instant, "Asia/Kathmandu"), "2025-03-10T09:15:00.000");
});

test("a manual display zone controls the day comparison and time in log cells and tooltips", () => {
  const timestamp = "2025-03-10T03:30:00.000Z";
  const now = new Date("2025-03-10T04:15:00.000Z");
  assert.equal(formatLogTimestamp(timestamp, now, "en-US", "America/New_York"), "Mar 9, 23:30:00");
  assert.equal(formatLogTimestamp(timestamp, now, "en-US", "Asia/Kathmandu"), "09:15:00");
  assert.match(
    formatLogTimestampTitle(timestamp, "en-US", "America/New_York") ?? "",
    /Mar 9, 2025, 23:30:00 EDT/
  );
});

test("calendar formatter fast path matches parts across zones and unusual years", () => {
  for (const zone of [
    "UTC",
    "Europe/Berlin",
    "America/New_York",
    "Asia/Kathmandu",
    "Pacific/Kiritimati",
    "Pacific/Apia",
  ]) {
    const formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      calendar: "gregory",
      numberingSystem: "latn",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    for (const instant of [
      "2025-03-09T04:30:00Z",
      "2025-03-09T07:30:00Z",
      "2025-11-02T06:30:00Z",
      "2011-12-30T10:00:00Z",
      "2025-12-31T23:59:59Z",
      "0005-01-02T00:00:00Z",
      "+010001-01-01T00:00:00Z",
    ]) {
      const date = new Date(instant);
      const parts = formatter.formatToParts(date);
      const part = (kind: string) => parts.find((entry) => entry.type === kind)!.value;
      assert.equal(
        dateKeyInTimeZone(date, zone),
        `${part("year").padStart(4, "0")}-${part("month")}-${part("day")}`
      );
    }
  }
});
