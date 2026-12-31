import assert from "node:assert/strict";
import test from "node:test";

import { generateUniqueModelAlias } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/passthroughAlias.ts";

test("empty model IDs use the first free fallback suffix without changing existing aliases", () => {
  const aliases = Object.freeze({ model: "primary", "model-2": "", "model-4": "other" });
  assert.equal(generateUniqueModelAlias(""), "model");
  assert.equal(generateUniqueModelAlias("", aliases), "model-3");
});

test("separator-only IDs keep their own fallback namespace", () => {
  assert.equal(generateUniqueModelAlias("///"), "///");
  assert.equal(generateUniqueModelAlias("///", { "///": "first", "///-2": "second" }), "///-3");
});

test("empty path segments do not displace a free qualified alias", () => {
  const aliases = { model: null, "family-model": "first" };
  assert.equal(generateUniqueModelAlias("/vendor//family/model/", aliases), "vendor-family-model");
});
