import assert from "node:assert/strict";
import test from "node:test";

import { load } from "js-yaml";

import { yaml } from "../../../../bin/cli/launch/contract.mjs";

test("yaml preserves scalar types even when a string resembles a boolean or number", () => {
  for (const value of ["TRUE", "Null", "0012", "", false, null, 12.5]) {
    assert.equal(load(yaml(value)), value);
  }
});

test("yaml omits undefined object fields but preserves array positions with null", () => {
  const value = {
    omitted: undefined,
    options: { unused: undefined },
    stages: [{ name: "first" }, undefined, { name: "last", optional: undefined }],
  };
  assert.deepEqual(load(yaml(value)), {
    options: {},
    stages: [{ name: "first" }, null, { name: "last" }],
  });
  assert.equal(yaml({ unused: undefined }), "{}\n");
});

test("yaml rejects a revived bigint in a nested table instead of losing precision", () => {
  const config = JSON.parse('{"options":{"limit":"9007199254740993"}}', (key, value) =>
    key === "limit" ? BigInt(value) : value
  );
  assert.throws(() => yaml(config), {
    code: "Internal",
    message: /Cannot serialize a bigint to YAML/,
  });
});
