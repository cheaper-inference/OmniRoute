import assert from "node:assert/strict";
import test from "node:test";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const { rotateCallLogs } = await import("../../src/lib/usage/callLogs.ts");
const { getCallLogMaxTotalBytes } = await import("../../src/lib/logEnv.ts");

const { buildRelativePaths } = fixture;
const DISABLED_BUDGET_BYTES = 0;
const MEBIBYTE = 1024 * 1024;
const SEEDED_ARTIFACT_COUNT = 5;
const REJECTED_VALUES = [
  "0.5",
  "-0.5",
  "-5",
  "0oops",
  "1.9",
  "2GiB",
  "1e3",
  "abc",
  "",
  "   ",
  "999999999999999",
  "NaN",
  "Infinity",
];

function seedOneMebibyteArtifacts(): void {
  fixture.seedCallLogArtifacts({
    relativePaths: buildRelativePaths(SEEDED_ARTIFACT_COUNT),
    sizeBytes: MEBIBYTE,
    shouldWriteFiles: true,
  });
}

test.beforeEach(fixture.resetByteBudgetTestEnvironment);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("rotation keeps every artifact when CALL_LOG_MAX_TOTAL_MB is unset", () => {
  seedOneMebibyteArtifacts();
  assert.equal(getCallLogMaxTotalBytes(), DISABLED_BUDGET_BYTES);
  rotateCallLogs();
  assert.equal(fixture.countReferencedCallLogs(), SEEDED_ARTIFACT_COUNT);
});

test("rotation leaves artifacts alone when CALL_LOG_MAX_TOTAL_MB is 0", () => {
  seedOneMebibyteArtifacts();
  process.env.CALL_LOG_MAX_TOTAL_MB = "0";
  rotateCallLogs();
  assert.equal(fixture.countReferencedCallLogs(), SEEDED_ARTIFACT_COUNT);
});

test("rotation enforces the configured CALL_LOG_MAX_TOTAL_MB", () => {
  seedOneMebibyteArtifacts();
  process.env.CALL_LOG_MAX_TOTAL_MB = "2";
  rotateCallLogs();
  assert.equal(fixture.countReferencedCallLogs(), 2);
});

test("CALL_LOG_MAX_TOTAL_MB stays off (0) unless it is whole digits", () => {
  assert.equal(getCallLogMaxTotalBytes(), DISABLED_BUDGET_BYTES);
  for (const rejectedValue of REJECTED_VALUES) {
    process.env.CALL_LOG_MAX_TOTAL_MB = rejectedValue;
    assert.equal(getCallLogMaxTotalBytes(), DISABLED_BUDGET_BYTES, JSON.stringify(rejectedValue));
  }
  process.env.CALL_LOG_MAX_TOTAL_MB = "0";
  assert.equal(getCallLogMaxTotalBytes(), DISABLED_BUDGET_BYTES);
  process.env.CALL_LOG_MAX_TOTAL_MB = " 1 ";
  assert.equal(getCallLogMaxTotalBytes(), MEBIBYTE);
});
