// Characterization of writeCompressionAnalytics — the full compression analytics write extracted
// from handleChatCore's request-setup compression path (chatCore god-file decomposition, #3501).
// Returns the write promise; uses a real temp DB. Locks: the analytics row mapping (tokens, engine,
// validation_fallback, output_mode), the per-engine breakdown insert, and fail-open.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-comp-analytics-test-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { writeCompressionAnalytics, writeCompressionOutcome, writeCompressionSkip } =
  await import("../../open-sse/handlers/chatCore/compressionAnalyticsWrite.ts");

type Stats = Parameters<typeof writeCompressionAnalytics>[0]["stats"];

function makeStats(overrides: Record<string, unknown> = {}): Stats {
  return {
    originalTokens: 200,
    compressedTokens: 80,
    fallbackApplied: false,
    engine: "rtk",
    compressionComboId: null,
    durationMs: 12,
    rtkRawOutputPointers: [],
    engineBreakdown: [],
    ...overrides,
  } as unknown as Stats;
}

function analyticsRow(requestId: string): Record<string, unknown> | undefined {
  try {
    return coreDb
      .getDbInstance()
      .prepare(
        "SELECT mode, engine, original_tokens AS orig, compressed_tokens AS comp, tokens_saved AS saved, estimated_usd_saved AS usd, validation_fallback AS vf FROM compression_analytics WHERE request_id = ?"
      )
      .get(requestId) as Record<string, unknown> | undefined;
  } catch {
    return undefined;
  }
}

function breakdownCount(requestId: string): number {
  try {
    const row = coreDb
      .getDbInstance()
      .prepare("SELECT COUNT(*) AS n FROM compression_engine_breakdown WHERE request_id = ?")
      .get(requestId) as { n: number } | undefined;
    return row?.n ?? 0;
  } catch {
    return 0;
  }
}

async function waitFor(pred: () => boolean, timeoutMs = 3000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline && !pred()) {
    await new Promise((r) => setTimeout(r, 25));
  }
}

function baseOpts(requestId: string, statsOverrides = {}) {
  return {
    stats: makeStats(statsOverrides),
    provider: "openai",
    effectiveModel: "gpt-x",
    effectiveServiceTier: "standard",
    comboName: null,
    mode: "rtk",
    compressionComboId: null,
    skillRequestId: requestId,
    cavemanOutputModeApplied: false,
    cavemanOutputModeIntensity: null,
  } as Parameters<typeof writeCompressionAnalytics>[0];
}

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  try {
    fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {
    // best-effort cleanup
  }
});

test("writes the analytics row with mapped tokens/engine and resolves", async () => {
  await writeCompressionAnalytics(baseOpts("ca-req-1"));
  const row = analyticsRow("ca-req-1");
  assert.ok(row, "expected a compression_analytics row");
  assert.equal(row!.engine, "rtk");
  assert.equal(row!.orig, 200);
  assert.equal(row!.comp, 80);
  assert.equal(row!.saved, 120);
  assert.equal(row!.vf, 0);
});

test("a wrapped plan records the configured mode as mode and engine", async () => {
  // Lite dispatched as a one-step stacked pipeline (lossy-request policy) must still show up as
  // lite in analytics, not as the stacked wrapper.
  await writeCompressionAnalytics({
    ...baseOpts("ca-req-reported", { engine: "stacked" }),
    mode: "stacked",
    reportedMode: "lite",
  });
  const row = analyticsRow("ca-req-reported");
  assert.equal(row!.mode, "lite");
  assert.equal(row!.engine, "lite");
});

test("a multi-engine run keeps the dispatched engine even with a reportedMode", async () => {
  // A combo that took over the lite plan ran several engines: mode stays the configured lite,
  // but the engine must not claim that only lite ran.
  await writeCompressionAnalytics({
    ...baseOpts("ca-req-combo", {
      engine: "stacked",
      engineBreakdown: [
        { engine: "session-dedup", originalTokens: 200, compressedTokens: 150, durationMs: 2 },
        { engine: "lite", originalTokens: 150, compressedTokens: 80, durationMs: 3 },
      ],
    }),
    mode: "stacked",
    reportedMode: "lite",
  });
  const row = analyticsRow("ca-req-combo");
  assert.equal(row!.mode, "lite");
  assert.equal(row!.engine, "stacked");
});

test("a skip row keeps the dispatched engine and reports the configured mode", async () => {
  await writeCompressionSkip(
    {
      ...baseOpts("ca-req-skip", { engine: "stacked" }),
      mode: "stacked",
      reportedMode: "lite",
    },
    "no_savings"
  );
  const row = analyticsRow("ca-req-skip");
  assert.equal(row!.mode, "lite");
  assert.equal(row!.engine, "stacked");
});

test("without reportedMode the dispatched mode and engine are recorded as before", async () => {
  await writeCompressionAnalytics({
    ...baseOpts("ca-req-stacked", { engine: "stacked" }),
    mode: "stacked",
  });
  const row = analyticsRow("ca-req-stacked");
  assert.equal(row!.mode, "stacked");
  assert.equal(row!.engine, "stacked");
});

test("validation_fallback is 1 when the stats flagged a fallback", async () => {
  await writeCompressionAnalytics(baseOpts("ca-req-2", { fallbackApplied: true }));
  const row = analyticsRow("ca-req-2");
  assert.equal(row!.vf, 1);
});

test("inserts a per-engine breakdown when present", async () => {
  await writeCompressionAnalytics(
    baseOpts("ca-req-3", {
      engineBreakdown: [
        { engine: "rtk", originalTokens: 200, compressedTokens: 120, durationMs: 5 },
        { engine: "caveman", originalTokens: 120, compressedTokens: 80, durationMs: 4 },
      ],
    })
  );
  await waitFor(() => breakdownCount("ca-req-3") >= 2);
  assert.equal(breakdownCount("ca-req-3"), 2);
});

test("inserts the analytics row when calculateCost throws", async () => {
  await writeCompressionAnalytics(baseOpts("ca-req-cost-error"), {
    calculateCost: async () => {
      throw new Error("forced cost-estimate failure");
    },
  });

  const row = analyticsRow("ca-req-cost-error");
  assert.ok(row, "expected a compression_analytics row despite the cost-estimate failure");
  assert.equal(row!.saved, 120);
  assert.equal(row!.usd, null);
});

function skipReason(requestId: string): unknown {
  const row = coreDb
    .getDbInstance()
    .prepare("SELECT skip_reason AS reason FROM compression_analytics WHERE request_id = ?")
    .get(requestId) as { reason: unknown } | undefined;
  return row?.reason;
}

test("an outcome with a saving is recorded as a saving row", async () => {
  await writeCompressionOutcome(true, baseOpts("ca-req-outcome-saving"));
  assert.equal(analyticsRow("ca-req-outcome-saving")!.saved, 120);
  assert.equal(skipReason("ca-req-outcome-saving"), null);
});

test("an outcome without a saving is recorded as a no_savings skip (#4268)", async () => {
  await writeCompressionOutcome(false, baseOpts("ca-req-outcome-skip"));
  assert.equal(analyticsRow("ca-req-outcome-skip")!.saved, 0);
  assert.equal(skipReason("ca-req-outcome-skip"), "no_savings");
});

test("never rejects even on a bad write (fail-open)", async () => {
  coreDb.resetDbInstance();
  await assert.doesNotReject(writeCompressionAnalytics(baseOpts("ca-req-4")));
  await coreDb.ensureDbInitialized();
});

test("a non-Error cost rejection is logged without losing the saved tokens", async () => {
  const debug: unknown[][] = [];
  const requestId = "ca-req-numeric-rejection";
  await writeCompressionAnalytics(
    {
      ...baseOpts(requestId),
      log: {
        debug: (...args: unknown[]) => {
          debug.push(args);
        },
      },
    },
    { calculateCost: () => Promise.reject(503) }
  );
  assert.deepEqual(debug, [["COMPRESSION", "Compression cost estimate skipped: 503"]]);
  const row = analyticsRow(requestId);
  assert.ok(row);
  assert.equal(row.saved, 120);
  assert.equal(row.usd, null);
});
