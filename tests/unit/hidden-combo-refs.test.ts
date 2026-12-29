import assert from "node:assert/strict";
import test from "node:test";
import {
  buildHiddenModelSet,
  isHiddenComboStep,
} from "../../src/lib/combos/hiddenComboMemberMark.ts";

test("hidden models default to chat for missing, empty and malformed endpoints", () => {
  const refs = [
    { model: "a" },
    { model: "a", endpoint: "chat" },
    { model: "b", endpoint: "" },
    { model: "c", endpoint: 42 },
    { model: "d", endpoint: "image" },
  ];
  assert.deepEqual([...buildHiddenModelSet(refs)], ["a", "b", "c"]);
  assert.deepEqual([...buildHiddenModelSet(refs, "image")], ["d"]);
});

test("malformed references and missing lists leave no hidden models", () => {
  assert.equal(buildHiddenModelSet({ model: "a" }).size, 0);
  assert.equal(
    buildHiddenModelSet([null, false, "a", [], {}, { model: 3 }, { model: "" }]).size,
    0
  );
});

test("only model steps match a hidden model name", () => {
  const hidden = buildHiddenModelSet([{ model: "provider/a" }]);
  assert.equal(isHiddenComboStep({ kind: "model", model: "provider/a" }, hidden), true);
  assert.equal(isHiddenComboStep({ kind: "combo", model: "provider/a" }, hidden), false);
  assert.equal(isHiddenComboStep("provider/a", hidden), true);
  assert.equal(isHiddenComboStep(null, hidden), false);
});
