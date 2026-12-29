import assert from "node:assert/strict";
import test from "node:test";

test("missing and non-array model lists contribute no account labels", async () => {
  const { buildComboConnectionLabels } =
    await import("../../src/lib/combos/controlCenterAccountLabels.ts");
  const step = {
    kind: "model",
    providerId: "openai",
    model: "openai/gpt-5",
    connectionId: "connection-one",
    label: "Step label",
  };

  assert.deepEqual(buildComboConnectionLabels({}), {});
  for (const models of [null, step, JSON.stringify([step]), { 0: step, length: 1 }]) {
    assert.deepEqual(buildComboConnectionLabels({ models }), {});
  }
});
