import assert from "node:assert/strict";
import test from "node:test";

import { collectHiddenComboMemberRefs } from "../../src/lib/combos/hiddenComboMembers.ts";

test("a failed visibility check leaves only the affected member unmarked", () => {
  const calls: unknown[][] = [];
  const refs = collectHiddenComboMemberRefs(
    [
      { id: 1, models: ["skip/model"] },
      {
        id: "plan",
        models: [
          { kind: "combo-ref", model: "skip/nested" },
          { model: "  " },
          "demo/broken",
          "demo/visible",
          "demo/hidden",
        ],
      },
    ],
    (endpoint, model, provider) => {
      calls.push([endpoint, model, provider]);
      if (model === "demo/broken") throw new Error("unavailable visibility");
      return model !== "demo/visible";
    }
  );
  assert.deepEqual(calls, [
    ["chat", "demo/broken", "demo"],
    ["chat", "demo/visible", "demo"],
    ["chat", "demo/hidden", "demo"],
  ]);
  assert.deepEqual(refs, [
    { comboId: "plan", comboName: "plan", endpoint: "chat", stepId: null, model: "demo/hidden" },
  ]);
});

test("hidden members deduplicate only within the same combo, endpoint, step and model", () => {
  const step = { id: "first", model: "demo/shared" };
  const refs = collectHiddenComboMemberRefs(
    [
      {
        id: "a",
        name: "A",
        models: [step, { ...step }, { ...step, id: "second" }, { ...step, model: "demo/other" }],
        routes: { images: { models: [step, step] } },
      },
      { id: "b", name: "B", models: [step] },
    ],
    () => true
  );
  const first = {
    comboId: "a",
    comboName: "A",
    stepId: "first",
    model: "demo/shared",
    endpoint: "chat",
  };
  assert.deepEqual(refs, [
    first,
    { ...first, stepId: "second" },
    { ...first, model: "demo/other" },
    { ...first, endpoint: "images" },
    { ...first, comboId: "b", comboName: "B" },
  ]);
});

test("only recognized endpoint plans with model arrays contribute steps", () => {
  const checked: string[] = [];
  const refs = collectHiddenComboMemberRefs(
    [
      {
        id: "legacy",
        models: null,
        routes: {
          unknown: { models: ["demo/unknown"] },
          images: { models: "demo/image" },
          chat: { models: ["demo/shadow"] },
        },
      },
      { id: "empty", routes: [] },
    ],
    (_, model) => {
      checked.push(model);
      return true;
    }
  );
  assert.deepEqual(checked, []);
  assert.deepEqual(refs, []);
});
