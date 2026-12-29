import assert from "node:assert/strict";
import test from "node:test";

import { pruneDeletedComboConnectionRefs } from "../../src/lib/db/comboConnectionRefs.ts";

test("pruning a mixed batch preserves a depleted scope while filtering its neighbor", () => {
  const invalid = {
    toString() {
      throw new Error("IDs must not be coerced");
    },
  };
  const depleted = Object.freeze({ allowedConnectionIds: Object.freeze([invalid, "gone", null]) });
  const partial = Object.freeze({
    allowedConnectionIds: Object.freeze(["b", invalid, "gone", "a", "b"]),
  });
  const result = pruneDeletedComboConnectionRefs(Object.freeze([depleted, partial]), ["gone"]);
  assert.equal(result.changed, true);
  assert.equal(result.steps[0], depleted);
  assert.deepEqual(result.steps[1].allowedConnectionIds, ["b", "a", "b"]);
  const repeated = pruneDeletedComboConnectionRefs(result.steps, ["gone"]);
  assert.equal(repeated.changed, false);
  assert.equal(repeated.steps[0], depleted);
  assert.equal(repeated.steps[1], result.steps[1]);
});
