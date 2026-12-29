import assert from "node:assert/strict";
import { test } from "node:test";

import { buildFunctionalGatewayPredicate } from "../../src/app/api/v1/models/functionalGatewayPredicate.ts";

test("only an exact nested model override restores a mirror under a disabled provider", () => {
  const eligible = buildFunctionalGatewayPredicate({
    global: true,
    providers: new Map([["gateway", "off"]]),
    models: new Map([["gateway/vendor/model", "on"]]),
  });
  assert.equal(eligible({ id: "gateway/vendor/model" }), true);
  assert.equal(eligible({ id: "gateway/vendor/model-mini" }), false);
  assert.equal(eligible({ id: "gateway/other/model" }), false);
  assert.equal(eligible({ id: "other/vendor/model" }), true);
});

test("bare model IDs follow the global setting even when the owner has an override", () => {
  for (const global of [true, false]) {
    const eligible = buildFunctionalGatewayPredicate({
      global,
      providers: new Map([["gateway", global ? "off" : "on"]]),
      models: new Map(),
    });
    assert.equal(eligible({ id: "bare", owned_by: "gateway" }), global);
  }
});

test("global mirror discovery skips rows without a usable ID", () => {
  const eligible = buildFunctionalGatewayPredicate({
    global: true,
    providers: new Map(),
    models: new Map(),
  });
  for (const entry of [{}, { id: null }, { id: 42 }, { id: "" }]) {
    assert.equal(eligible(entry), false);
  }
});
