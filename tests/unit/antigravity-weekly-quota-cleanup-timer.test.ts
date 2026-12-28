import assert from "node:assert/strict";
import test from "node:test";

// The weekly-quota module keeps two maps: the 60 s response cache and the last summary read for a
// dashboard view (24 h). Its cleanup timer must prune both, or a connection that is gone keeps its
// last summary in memory for as long as the process runs.

const HOUR = 60 * 60 * 1000;
const START = Date.parse("2026-12-08T00:00:00.000Z");

test("the cleanup timer drops a last-known summary that is older than its 24 h limit", async (context) => {
  // The timer starts when the module is first loaded, so the fake clock goes in before the import.
  context.mock.timers.enable({ apis: ["setInterval", "Date"], now: START });
  const weekly = await import("../../open-sse/services/usage/antigravityWeeklyQuota.ts");
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    Response.json({
      groups: [
        { displayName: "Gemini Models", buckets: [{ bucketId: "w", remainingFraction: 0.5 }] },
      ],
    })) as typeof fetch;
  try {
    await weekly.fetchAntigravityUserQuotaSummaryCached("timer-token-0001", "proj-1", "cli");
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.ok(
    weekly.getLastKnownAntigravityQuotaSummary("timer-token-0001", "proj-1", "cli"),
    "the summary is known right after the read"
  );

  // 25 h pass and the timer runs; then the clock goes back inside the 24 h window, so an entry
  // that is still in the map would read as fresh again.
  context.mock.timers.tick(25 * HOUR);
  context.mock.timers.setTime(START + HOUR);
  assert.equal(
    weekly.getLastKnownAntigravityQuotaSummary("timer-token-0001", "proj-1", "cli"),
    null,
    "the last-known summary was pruned by the cleanup timer"
  );
});
