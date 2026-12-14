import assert from "node:assert/strict";
import test from "node:test";

import { compareStringsByCodeUnit as compareLaunchStrings } from "../../bin/cli/launch/contract.mjs";
import { compareStringsByCodeUnit as compareScriptStrings } from "../../scripts/lib/compare-strings-by-code-unit.mjs";
import { compareStringsByCodeUnit as compareRadarStrings } from "../../scripts/ops/radar-monitor.mjs";
import {
  computeBudgetTotals,
  type BudgetEntry,
} from "../../src/app/api/free-tier/summary/toBudgetEntry.ts";
import { compareStringsByCodeUnit as compareAppStrings } from "../../src/shared/utils/compareStringsByCodeUnit.ts";

const examples = ["a_", "A", "á", "10", "", "a-", "2", "😀", "a", "_", "-", "a", "\uE000", "Á"];

for (const [area, compare] of Object.entries({
  launch: compareLaunchStrings,
  scripts: compareScriptStrings,
  "standalone Radar monitor": compareRadarStrings,
  app: compareAppStrings,
})) {
  test(`${area} comparator matches the default string sort`, () => {
    assert.deepEqual([...examples].sort(compare), [...examples].sort());
  });
}

test("free-tier totals list distinct gated providers in code-unit order", () => {
  const entries: BudgetEntry[] = ["alpha", "Zeta", "Álpha", "alpha"].map((provider, index) => ({
    provider,
    modelId: `model-${index}`,
    displayName: `Model ${index}`,
    monthlyTokens: 100,
    creditTokens: 0,
    freeType: "recurring-monthly",
    eligibilityGate: "other",
    poolKey: null,
    tos: "unknown",
  }));

  assert.deepEqual(computeBudgetTotals(entries, false).gatedProviders, ["Zeta", "alpha", "Álpha"]);
});
