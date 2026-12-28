import assert from "node:assert/strict";
import test from "node:test";

import {
  buildFusionHandleSingleModel,
  extractFusionPanelSpec,
} from "../../open-sse/services/combo/fusionPanel.ts";
import type { HandleSingleModel } from "../../open-sse/services/combo/types.ts";

test("fusion keeps repeated panel positions but dispatches with the first reference metadata", () => {
  const { panel, comboRefUnits } = extractFusionPanelSpec(
    [
      null,
      "p/plain",
      { kind: "combo-ref", comboName: "child", id: "first", weight: 30, label: "primary" },
      { kind: "combo-ref", comboName: " " },
      { kind: "provider-wildcard", providerId: "p", modelPattern: "*" },
      { model: "q/plain" },
      { kind: "combo-ref", comboName: "child", id: "second", weight: 70 },
    ],
    "root",
    null
  );
  assert.deepEqual(panel, ["p/plain", "child", "q/plain", "child"]);
  assert.deepEqual(
    [...comboRefUnits.values()],
    [
      {
        kind: "combo-ref",
        comboName: "child",
        stepId: "first",
        executionKey: "first",
        weight: 30,
        label: "primary",
      },
    ]
  );
});

test("fusion dispatches a nested panel member once and keeps literal models on the direct path", async () => {
  const child = { name: "child", models: ["p/a", "p/b"] };
  const root = {
    name: "root",
    models: [
      "p/plain",
      { kind: "combo-ref", comboName: "child" },
      { kind: "combo-ref", comboName: "root" },
    ],
  };
  const allCombos = [root, child];
  const { comboRefUnits } = extractFusionPanelSpec(root.models, root.name, allCombos);
  assert.equal(comboRefUnits.get("child")?.label, null);
  const calls: string[] = [];
  const body = { messages: [{ role: "user", content: "question" }] };
  const handleSingleModel: HandleSingleModel = async (request, model) => {
    assert.equal(request, body);
    calls.push(model);
    return new Response("direct");
  };
  const nesting = {
    depth: 0,
    maxDepth: 3,
    visitedComboNames: ["root"],
    rootComboName: "root",
    attemptBudget: { count: 0, limit: 8 },
  };
  const log = { info: () => {}, warn: () => {}, debug: () => {} };
  const dispatch = buildFusionHandleSingleModel({
    handleSingleModel,
    comboRefUnits,
    allCombos,
    nesting,
    baseOptions: { body: {}, combo: root, handleSingleModel, log },
    runCombo: async (options) => {
      calls.push(options.combo.name);
      assert.equal(options.body, body);
      assert.deepEqual(options.combo.models, child.models);
      assert.equal(options.nesting?.depth, 1);
      assert.deepEqual(options.nesting?.visitedComboNames, ["root", "child"]);
      assert.equal(options.nesting?.attemptBudget, nesting.attemptBudget);
      return new Response("nested");
    },
  });
  assert.equal(await (await dispatch(body, "p/plain")).text(), "direct");
  assert.equal(await (await dispatch(body, "child")).text(), "nested");
  assert.equal((await dispatch(body, "root")).status, 503);
  assert.deepEqual(calls, ["p/plain", "child"]);
  assert.deepEqual(nesting.visitedComboNames, ["root"]);
});
