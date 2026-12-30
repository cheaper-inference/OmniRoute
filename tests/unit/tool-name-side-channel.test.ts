import assert from "node:assert/strict";
import test from "node:test";

import {
  collectDeclaredToolNames,
  mergeDeclaredToolNames,
  toolNameSideChannelNames,
} from "../../open-sse/translator/response/openai-responses/declaredToolName.ts";

test("declared names preserve order across nested, flat and namespace entries", () => {
  const tools = [
    null,
    [],
    3,
    { function: { name: " lookup " }, name: "flat" },
    {
      type: "namespace",
      name: "ns",
      tools: [null, { name: false }, { name: " child " }, { name: "lookup" }],
    },
    { type: "function", tools: [{ name: "ignored" }] },
  ];
  assert.deepEqual(Array.from(collectDeclaredToolNames({ tools }) ?? []), [
    "lookup",
    "flat",
    "ns",
    "child",
  ]);
  assert.equal(collectDeclaredToolNames({ tools: [{ name: " " }, { function: 42 }] }), null);
  assert.equal(collectDeclaredToolNames({ tools: { name: "ignored" } }), null);
});

test("ledger keys and string aliases are collected independently in entry order", () => {
  const ledger = new Map<unknown, unknown>([
    ["wire", { name: "hidden" }],
    [7, "alias"],
    ["same", "same"],
    [null, 42],
  ]);
  assert.deepEqual(toolNameSideChannelNames(ledger), ["wire", "alias", "same", "same"]);
  assert.deepEqual(toolNameSideChannelNames({ wire: "restored", other: null }), [
    "wire",
    "restored",
    "other",
  ]);
  for (const invalid of [null, ["name"], "name", true])
    assert.deepEqual(toolNameSideChannelNames(invalid), []);
});

test("merging accepts one-shot iterators and ignores their return value", () => {
  function* names() {
    yield " second ";
    yield false;
    return "ignored";
  }
  const merged = mergeDeclaredToolNames(null, new Set(["first"]), names(), ["second", "third"]);
  assert.deepEqual(Array.from(merged ?? []), ["first", "second", "third"]);
});
