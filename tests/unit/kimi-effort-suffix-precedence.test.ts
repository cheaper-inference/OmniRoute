import assert from "node:assert/strict";
import test from "node:test";

import { applyKimiCodingEffortVariant } from "../../open-sse/handlers/chatCore/kimiCodingEffortVariant.ts";

function normalize(fields: Record<string, unknown>) {
  const model = "kimi-k3.1-pro-high";
  const body = { model, ...fields };
  const result = applyKimiCodingEffortVariant({
    provider: "kimi-coding",
    effectiveModel: model,
    body,
  });
  assert.equal(result.effectiveModel, "k3.1-pro");
  return body;
}

for (const field of ["reasoning", "output_config"]) {
  test(`K3.1 keeps explicit ${field}.effort ahead of the model suffix and legacy thinking flag`, () => {
    for (const effort of ["low", null, ""]) {
      const body = normalize({ [field]: { effort }, enable_thinking: false });
      assert.deepEqual(body, { model: "k3.1-pro", [field]: { effort } });
    }
  });

  test(`K3.1 applies the suffix when ${field} has no effort`, () => {
    assert.deepEqual(normalize({ [field]: {} }), {
      model: "k3.1-pro",
      [field]: {},
      reasoning_effort: "high",
    });
  });
}
