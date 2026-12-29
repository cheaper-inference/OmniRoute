import assert from "node:assert/strict";
import test from "node:test";

import {
  describeStickyRoundRobinLimit,
  parseStickyLimitInput,
  persistStickyRoundRobinLimit,
  persistConnectionAwareExpansion,
  stickyLimitInputValue,
} from "../../src/app/(dashboard)/dashboard/combos/comboRrLegibility.ts";

test("reject malformed and overflowing input before applying finite limit bounds", () => {
  assert.equal(parseStickyLimitInput("12 requests"), undefined);
  assert.equal(parseStickyLimitInput("1e999"), undefined);
  assert.equal(parseStickyLimitInput("8.9"), 8);
  assert.equal(parseStickyLimitInput("1001"), 1000);
});

test("a malformed stored limit uses the fallback for its own settings level", () => {
  const settings = { comboStickyRoundRobinLimit: 7, stickyRoundRobinLimit: 9 };
  assert.deepEqual(describeStickyRoundRobinLimit("invalid", settings), {
    source: "combo",
    value: 1,
  });
  assert.equal(stickyLimitInputValue("invalid"), "1");
  assert.deepEqual(
    describeStickyRoundRobinLimit(undefined, {
      ...settings,
      comboStickyRoundRobinLimit: "invalid",
    }),
    { source: "combo-defaults", value: 1 }
  );
  assert.deepEqual(describeStickyRoundRobinLimit(undefined, { stickyRoundRobinLimit: "invalid" }), {
    source: "global",
    value: 3,
  });
});

test("clearing the sticky override restores inheritance while preserving explicit expansion opt-out", () => {
  const saved = { stickyRoundRobinLimit: 6, connectionAwareExpansion: true, timeoutMs: 5000 };
  const form = { stickyRoundRobinLimit: "", connectionAwareExpansion: false };
  persistStickyRoundRobinLimit("round-robin", saved, form);
  persistConnectionAwareExpansion("round-robin", saved, form);
  assert.deepEqual(saved, { connectionAwareExpansion: false, timeoutMs: 5000 });
  assert.deepEqual(
    describeStickyRoundRobinLimit(saved.stickyRoundRobinLimit, { comboStickyRoundRobinLimit: 4 }),
    { source: "combo-defaults", value: 4 }
  );
});
