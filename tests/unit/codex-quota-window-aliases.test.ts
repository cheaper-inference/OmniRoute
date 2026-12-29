import assert from "node:assert/strict";
import test from "node:test";

import {
  applyCodexWindowPolicy,
  filterCodexQuotaWindows,
} from "../../open-sse/services/codexQuotaWindowPolicy.ts";

test("configured Codex aliases collapse in first-seen order and omit blank entries", () => {
  const names = [" Weekly (7d) ", "Monthly", "7D", " ", "seven_day", "Five_Hour", "5h", "monthly"];
  assert.deepEqual(applyCodexWindowPolicy(names, undefined), ["weekly", "monthly", "session"]);
  assert.deepEqual(applyCodexWindowPolicy(names, { codexLimitPolicy: { useWeekly: false } }), [
    "monthly",
    "session",
  ]);
  assert.deepEqual(applyCodexWindowPolicy(["monthly"], { codexLimitPolicy: { use5h: false } }), [
    "monthly",
    "weekly",
  ]);
});

test("measured Codex windows retain their original keys and references unless filtered", () => {
  const session = { remaining: 20 };
  const weekly = { remaining: 0 };
  const custom = { remaining: 5 };
  const windows = Object.freeze({
    "codex-spark": session,
    " Seven_Day ": weekly,
    "custom-7d": custom,
  });
  assert.equal(filterCodexQuotaWindows(windows, null), windows);
  assert.equal(
    filterCodexQuotaWindows(windows, { codexLimitPolicy: { useWeekly: "false" } }),
    windows
  );
  const selected = filterCodexQuotaWindows(windows, { codexLimitPolicy: { useWeekly: false } });
  assert.deepEqual(Object.keys(selected), ["codex-spark", "custom-7d"]);
  assert.equal(selected["codex-spark"], session);
  assert.equal(selected["custom-7d"], custom);
  assert.equal(windows[" Seven_Day "], weekly);
});
