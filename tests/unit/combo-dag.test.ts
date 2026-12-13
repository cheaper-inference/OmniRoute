import assert from "node:assert/strict";
import test from "node:test";

import { validateComboDAG } from "../../open-sse/services/combo/comboStructure.ts";
import { prepareComboImport } from "../../src/lib/combos/portable.ts";

function countedLeaf() {
  let reads = 0;
  return {
    name: "leaf",
    models: [
      {
        kind: "model",
        get model() {
          assert.equal(++reads, 1, "a shared leaf should be checked once");
          return "openai/gpt-4o";
        },
      },
    ],
    reads: () => reads,
  };
}

test("parallel edges and diamonds visit each combo once", () => {
  const leaf = countedLeaf();
  const graph = [
    { name: "root", models: ["left", "right"] },
    { name: "left", models: ["leaf", "leaf"] },
    { name: "right", models: ["leaf"] },
    leaf,
  ];
  validateComboDAG("root", graph);
  assert.equal(leaf.reads(), 1);
});

test("a shared subtree reached at a greater depth still counts its longest chain", () => {
  const graph = [
    { name: "root", models: ["shared", "via"] },
    { name: "via", models: ["shared"] },
    { name: "shared", models: ["leaf"] },
    { name: "leaf", models: ["openai/gpt-4o"] },
  ];
  validateComboDAG("root", graph, new Set(), 0, 3);
  assert.throws(
    () => validateComboDAG("root", graph, new Set(), 0, 2),
    /Max combo nesting depth \(2\) exceeded at "leaf"/
  );
  graph[3].models = ["root"];
  assert.throws(() => validateComboDAG("root", graph), /Circular combo reference detected: root/);
  assert.throws(
    () => validateComboDAG("via", graph, new Set(["shared"])),
    /Circular combo reference detected: shared/
  );
});

test("an import reuses validation of route steps across distinct roots and enforces each limit", () => {
  const leaf = countedLeaf();
  const context = {
    mode: "merge" as const,
    knownProviders: new Set(["openai"]),
    existing: [
      leaf,
      ...Array.from({ length: 7 }, (_, index) => {
        const target = index === 6 ? "leaf" : "saved-" + (index + 1);
        return {
          name: "saved-" + index,
          models: [target],
          routes: { chat: { models: Array(14).fill(target) } },
        };
      }),
    ],
  };
  const root = (name: string, maxComboDepth: number) => ({
    name,
    strategy: "priority",
    models: ["saved-0"],
    config: { maxComboDepth },
  });
  const result = prepareComboImport(
    [root("first", 10), root("second", 8), root("third", 7)],
    context
  );
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "COMBO_005");
  assert.match(
    result.message,
    /Invalid combo "third": Max combo nesting depth \(7\) exceeded at "leaf"/
  );
  assert.equal(leaf.reads(), 1);
});
