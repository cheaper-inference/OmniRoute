const fixture = await import("./callLogByteBudgetFixture.ts");
const rows = await import("./callLogByteBudgetRows.ts");
const { rotateCallLogs } = await import("../../../src/lib/usage/callLogs.ts");

const REVERTED_SCENARIO = "reverts";
const CLEARED_SIZES = ["bad"];
const REVERTED_SIZES = ["bad", Number.MAX_SAFE_INTEGER, 1];
const sizes = process.argv.includes(REVERTED_SCENARIO) ? REVERTED_SIZES : CLEARED_SIZES;

fixture.resetByteBudgetTestEnvironment();
rows.seedArtifactsWithRecordedSizes(sizes);
process.env.CALL_LOG_MAX_TOTAL_MB = "1";
rotateCallLogs();
const storedType = fixture.core
  .getDbInstance()
  .prepare("SELECT typeof(artifact_size_bytes) AS sizeType FROM call_logs WHERE id = ?")
  .get(fixture.buildCallLogId(0));
console.log(JSON.stringify(storedType));
fixture.cleanupByteBudgetTestEnvironment();
