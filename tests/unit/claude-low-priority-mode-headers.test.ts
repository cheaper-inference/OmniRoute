import assert from "node:assert/strict";
import test from "node:test";

import {
  CLAUDE_UNIFIED_HEADERS as headers,
  _resetClaudeLowPriorityState,
  endClaudeLowPriority,
  getClaudeLowPrioritySnapshot,
  parseClaudeHeaderNumber,
  tryActivateClaudeLowPriority,
} from "../../open-sse/services/claudeLowPriority.ts";

test("numeric usage hints distinguish zero and fractional ratios from missing or malformed values", () => {
  const name = headers.slowBudgetUtilization;
  assert.equal(parseClaudeHeaderNumber(null, name), undefined);
  assert.equal(parseClaudeHeaderNumber(new Headers(), name), undefined);
  for (const raw of ["", "  ", "-0.1", "Infinity", "1e400", "20s"]) {
    assert.equal(parseClaudeHeaderNumber({ [name]: raw }, name), undefined, raw);
  }
  assert.equal(parseClaudeHeaderNumber({ [name]: "0" }, name), 0);
  assert.equal(parseClaudeHeaderNumber({ [name.toUpperCase()]: " 0.25 " }, name), 0.25);
});

test("an invalid unified reset falls back to a future five-hour reset and operator shutdown is idempotent", (t) => {
  t.after(_resetClaudeLowPriorityState);
  const key = "header-reset";
  const now = 1800000000000;
  const seconds = now / 1000;
  const offer = {
    [headers.slowOffer]: "treatment",
    [headers.reset]: "invalid",
    [headers.reset5h]: String(seconds),
  };
  assert.equal(tryActivateClaudeLowPriority(key, offer, now), false);
  offer[headers.reset5h] = String(seconds + 60);
  assert.equal(tryActivateClaudeLowPriority(key, offer, now), true);
  assert.equal(getClaudeLowPrioritySnapshot(key, now).resetsAtSeconds, seconds + 60);
  assert.equal(endClaudeLowPriority(key, "operator", now), true);
  assert.equal(getClaudeLowPrioritySnapshot(key, now).active, false);
  assert.equal(endClaudeLowPriority(key, "operator", now), false);
});
