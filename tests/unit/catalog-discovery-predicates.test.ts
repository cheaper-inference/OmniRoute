import assert from "node:assert/strict";
import test from "node:test";
import {
  filterCatalogModels,
  type CatalogDiscoveryFilters,
} from "../../src/app/api/v1/models/catalogFilters.ts";

const filters: CatalogDiscoveryFilters = {
  capabilities: ["vision", "reasoning"],
  minContext: 128,
  maxOutput: 32,
  kind: "chat",
  q: "LuNa",
  ownedBy: "demo",
  exclude: ["luna-excluded"],
};

const row = {
  id: "luna-1",
  capabilities: { vision: true, reasoning: true },
  context_length: 128,
  max_output_tokens: 32,
  owned_by: "demo",
};

test("combined discovery predicates preserve matching row order and identity", () => {
  const named = { ...row, id: "second", name: "LUNA", type: "" };
  const result = filterCatalogModels(
    [
      named,
      { ...row, id: "luna-excluded" },
      { ...row, owned_by: "Demo" },
      { ...row, type: "image" },
      { ...row, name: null, id: 12 },
      row,
    ],
    filters
  );
  assert.equal(result.length, 2);
  assert.equal(result[0], named);
  assert.equal(result[1], row);
});

test("discovery requires literal true capabilities and finite numeric floors", () => {
  assert.deepEqual(
    filterCatalogModels(
      [
        { ...row, capabilities: null },
        { ...row, capabilities: { vision: true, reasoning: 1 } },
        { ...row, context_length: 127 },
        { ...row, max_output_tokens: 31 },
        { ...row, max_output_tokens: Infinity },
        { ...row, context_length: "128" },
      ],
      filters
    ),
    []
  );
});

test("a failed capability check stops before context and name lookup", () => {
  const rejected = {
    capabilities: { vision: false },
    get context_length() {
      throw new Error("unexpected context lookup");
    },
    get name() {
      throw new Error("unexpected name lookup");
    },
  };
  assert.deepEqual(filterCatalogModels([rejected], filters), []);
});
