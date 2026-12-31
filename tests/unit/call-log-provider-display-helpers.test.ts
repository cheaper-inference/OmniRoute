import assert from "node:assert/strict";
import test from "node:test";

import { applyNodePrefix, resolveProviderDisplay } from "../../src/lib/usage/callLogDisplay.ts";

test("call log display uses a trimmed node name before a trimmed prefix", () => {
  assert.equal(resolveProviderDisplay("provider", "  Main node  ", "alias"), "Main node");
  assert.equal(resolveProviderDisplay("provider", " \t ", "  alias "), "alias");
  assert.equal(resolveProviderDisplay("provider", null, "   "), null);
  assert.equal(resolveProviderDisplay("provider", null, null), null);
});

test("node metadata cannot supply a display label without a provider", () => {
  for (const provider of [null, "", "  "]) {
    assert.equal(resolveProviderDisplay(provider, "Main node", "alias"), null);
  }
});

test("node prefixes replace only an exact leading provider segment", () => {
  assert.equal(applyNodePrefix("api/team/model", "api", "alias"), "alias/team/model");
  for (const model of ["api-v2/model", "team/api/model", "api", "model"]) {
    assert.equal(applyNodePrefix(model, "api", "alias"), model);
  }
});

test("incomplete node mappings leave the requested model unchanged", () => {
  assert.equal(applyNodePrefix(null, "api", "alias"), null);
  assert.equal(applyNodePrefix("api/model", null, "alias"), "api/model");
  assert.equal(applyNodePrefix("api/model", "api", ""), "api/model");
});
