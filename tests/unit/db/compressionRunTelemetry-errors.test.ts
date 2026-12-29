import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("compression-telemetry-errors-");
test.after(cleanup);
const { getDbInstance } = await import("../../../src/lib/db/core.ts");
const {
  ensureCompressionRunTelemetryTable,
  getCompressionRunTelemetrySummary,
  insertCompressionRunTelemetryRow,
} = await import("../../../src/lib/db/compressionRunTelemetry.ts");

const run = {
  model: "model",
  provider: "provider",
  source: "default",
  tokensBefore: 100,
  tokensAfter: 80,
  ratio: 0.8,
};

test.beforeEach(() => {
  ensureCompressionRunTelemetryTable();
  getDbInstance().exec("DELETE FROM compression_run_telemetry");
});

test("corrupt style JSON leaves token totals and subsequent style counts intact", () => {
  insertCompressionRunTelemetryRow({
    ...run,
    requestId: "damaged",
    outputTokens: 7,
  });
  getDbInstance()
    .prepare("UPDATE compression_run_telemetry SET output_styles = ? WHERE request_id = ?")
    .run("[", "damaged");
  insertCompressionRunTelemetryRow({
    ...run,
    requestId: "expanded",
    tokensAfter: 120,
    ratio: 1.2,
    outputStyles: [{ id: "brief", level: "lite" }],
    outputTokens: 11,
  });
  insertCompressionRunTelemetryRow({
    ...run,
    requestId: "combined",
    outputStyles: [
      { id: "brief", level: "full" },
      { id: "outline", level: "lite" },
    ],
  });

  const summary = getCompressionRunTelemetrySummary();
  assert.equal(summary.totalRuns, 3);
  assert.equal(summary.totalTokensSaved, 40);
  assert.equal(summary.totalOutputTokens, 18);
  assert.deepEqual(summary.appliedStyleCounts, { brief: 2, outline: 1 });
});

test("a rejected telemetry write does not interrupt the request or later writes", () => {
  getDbInstance().exec(`
    CREATE TEMP TRIGGER reject_one_run BEFORE INSERT ON compression_run_telemetry
    WHEN NEW.request_id = 'rejected'
    BEGIN SELECT RAISE(ABORT, 'telemetry unavailable'); END;
  `);
  assert.doesNotThrow(() => insertCompressionRunTelemetryRow({ ...run, requestId: "rejected" }));
  assert.equal(getCompressionRunTelemetrySummary().totalRuns, 0);
  insertCompressionRunTelemetryRow({ ...run, requestId: "accepted", outputStyles: [] });
  assert.deepEqual(getCompressionRunTelemetrySummary(), {
    totalRuns: 1,
    totalTokensSaved: 20,
    runsWithStyles: 0,
    bypassCount: 0,
    totalOutputTokens: 0,
    appliedStyleCounts: {},
  });
});
