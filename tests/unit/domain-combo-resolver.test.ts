import assert from "node:assert/strict";
import test from "node:test";
import { getComboFallbacks, resolveComboModel } from "@/domain/comboResolver";

test("least-used and fallback order share normalized combo targets", () => {
  const combo = {
    strategy: "least-used",
    models: [
      "   ",
      "  first  ",
      { kind: "combo-ref", comboName: "nested" },
      { kind: "provider-wildcard", providerId: "local" },
    ],
  } as const;
  const selected = resolveComboModel(combo, {
    modelUsageCounts: { first: 3, nested: 1, "local/*": 2 },
  });
  assert.deepEqual(selected, { model: "nested", index: 1 });
  assert.deepEqual(getComboFallbacks(combo, selected.index), ["local/*", "first"]);
});

test("round-robin counters stay independent for combos with the same name", () => {
  const first = { name: "shared", id: "a", strategy: "round-robin", models: ["x", "y"] };
  const second = { ...first, id: "b" };
  assert.equal(resolveComboModel(first).model, "x");
  assert.equal(resolveComboModel(first).model, "y");
  assert.equal(resolveComboModel(second).model, "x");
});
