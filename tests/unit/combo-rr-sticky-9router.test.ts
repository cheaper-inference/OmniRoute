import test from "node:test";
import assert from "node:assert/strict";
import { resolveComboStickyRoundRobinLimit } from "../../open-sse/services/combo/rrState.ts";

test("resolveComboStickyRoundRobinLimit prefers per-combo, then comboSticky, then account sticky", () => {
  const settings = { stickyRoundRobinLimit: 3, comboStickyRoundRobinLimit: 2 };
  assert.equal(resolveComboStickyRoundRobinLimit(5, settings), 5);
  assert.equal(resolveComboStickyRoundRobinLimit(null, settings), 2);
  assert.equal(resolveComboStickyRoundRobinLimit(0, settings), 1);
  assert.equal(
    resolveComboStickyRoundRobinLimit(null, { ...settings, comboStickyRoundRobinLimit: null }),
    3
  );
  assert.equal(resolveComboStickyRoundRobinLimit(4.9, settings), 4);
  assert.equal(resolveComboStickyRoundRobinLimit(1001, settings), 1000);
  assert.equal(resolveComboStickyRoundRobinLimit(undefined, settings), 2);
  assert.equal(resolveComboStickyRoundRobinLimit(undefined, { stickyRoundRobinLimit: 7 }), 7);
});
