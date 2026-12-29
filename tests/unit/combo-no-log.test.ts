import test from "node:test";
import assert from "node:assert/strict";

// The combo-level payload opt-out is an additional rung in the existing
// no-log circuit breaker. Absent or false preserves current logging behaviour.
const { readComboNoLogFlag } = await import("../../open-sse/handlers/chatCore/comboNoLog.ts");

test("readComboNoLogFlag opts out only on a strict true", () => {
  assert.equal(readComboNoLogFlag({ config: { noLog: true } }), true);
  for (const noLog of [false, "true", 1, null, undefined]) {
    assert.equal(readComboNoLogFlag({ config: { noLog } }), false, String(noLog));
  }
});

test("readComboNoLogFlag keeps logging on for a missing or malformed record", () => {
  assert.equal(readComboNoLogFlag(null), false);
  assert.equal(readComboNoLogFlag(undefined), false);
  assert.equal(readComboNoLogFlag({}), false);
  assert.equal(readComboNoLogFlag({ config: null }), false);
  assert.equal(readComboNoLogFlag({ config: [] }), false);
  assert.equal(readComboNoLogFlag({ config: "noLog" }), false);
});
