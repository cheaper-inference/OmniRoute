import assert from "node:assert/strict";
import test from "node:test";

import {
  getForcedReasoningEffort,
  withReasoningRuleContext,
} from "../../open-sse/utils/reasoningRuleContext.ts";

const rule = { id: "r1", effortMode: "force", targetEffort: "none" };

test("only identified force rules with known effort levels decorate the context", () => {
  const base = Object.freeze({ model: "example" });
  for (const directive of [
    null,
    1,
    {},
    { ...rule, id: "" },
    { ...rule, effortMode: "auto" },
    { ...rule, targetEffort: ["high"] },
    { ...rule, targetEffort: "unknown" },
  ]) {
    assert.equal(withReasoningRuleContext(base, directive), base);
  }
});

test("forced effort survives a spread and stays out of JSON and the original object", () => {
  const base = Object.freeze({ model: "example" });
  for (const targetEffort of ["none", "low", "medium", "high", "xhigh", "max", "ultra"]) {
    const context = withReasoningRuleContext(base, { ...rule, targetEffort });
    assert.equal(getForcedReasoningEffort({ ...context }), targetEffort);
    assert.equal(getForcedReasoningEffort(base), undefined);
    assert.equal(JSON.stringify(context), JSON.stringify(base));
  }
});
