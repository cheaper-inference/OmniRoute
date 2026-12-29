import assert from "node:assert/strict";
import test from "node:test";

import { collectHiddenComboMemberRefs } from "../../src/lib/combos/hiddenComboMembers.ts";

test("mixed frozen model lists preserve valid steps per endpoint", () => {
  const models = Object.freeze([
    null,
    false,
    42,
    {},
    { kind: "combo", model: "demo/nested" },
    { id: "x", model: "demo/valid" },
  ]);
  const refs = collectHiddenComboMemberRefs(
    [{ id: "a", models, routes: { images: { models } } }],
    () => true
  );
  assert.deepEqual(
    refs,
    ["chat", "images"].map((endpoint) => ({
      comboId: "a",
      comboName: "a",
      stepId: "x",
      model: "demo/valid",
      endpoint,
    }))
  );
});

test("array-shaped routes cannot supply model lists", () => {
  const images = Object.assign([], { models: ["demo/invalid"] });
  const calls: string[] = [];
  collectHiddenComboMemberRefs(
    [{ id: "b", models: "demo/invalid", routes: { images } }],
    (_, model) => {
      calls.push(model);
      return true;
    }
  );
  assert.deepEqual(calls, []);
});
