import assert from "node:assert/strict";
import test from "node:test";

import { formatComboOptionLabel } from "../../src/app/(dashboard)/dashboard/combos/playground/comboOptionLabel.ts";

const combo = { name: "Example combo", strategy: "priority" };
const labels = { active: "active", inactive: "inactive" };

test("a combo with no saved activity flag is labelled active", () => {
  assert.equal(formatComboOptionLabel(combo, labels), "Example combo (priority, active)");
});

test("an explicitly disabled combo is labelled inactive", () => {
  assert.equal(
    formatComboOptionLabel({ ...combo, isActive: false }, labels),
    "Example combo (priority, inactive)"
  );
});

test("an explicitly enabled combo is labelled active", () => {
  assert.equal(
    formatComboOptionLabel({ ...combo, isActive: true }, labels),
    "Example combo (priority, active)"
  );
});
