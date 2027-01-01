import assert from "node:assert/strict";
import test from "node:test";

import { recordOrEmpty } from "../../src/shared/utils/recordOrEmpty.ts";

test("configuration records retain their identity and nested values", () => {
  const config = Object.freeze({ nested: { region: "sgp" } });
  assert.equal(recordOrEmpty(config), config);
  const dictionary = Object.create(null) as Record<string, unknown>;
  assert.equal(recordOrEmpty(dictionary), dictionary);
});

test("arrays and non-object values get independent empty records", () => {
  for (const value of [null, undefined, [], ["region"], 1, true, "{}", () => ({})]) {
    const result = recordOrEmpty(value);
    assert.deepEqual(result, {});
    assert.notEqual(result, recordOrEmpty(value));
  }
});
