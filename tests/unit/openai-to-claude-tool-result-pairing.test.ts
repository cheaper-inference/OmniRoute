import assert from "node:assert/strict";
import test from "node:test";

import { resolveToolResultId } from "../../open-sse/translator/request/openai-to-claude/sanitizeToolResultId.ts";

test("a numeric result ID answers its matching call without disturbing older pending calls", () => {
  const pending = ["first", "42", "last"];

  assert.equal(resolveToolResultId(42, pending), "42");
  assert.deepEqual(pending, ["first", "last"]);
  assert.equal(resolveToolResultId(undefined, pending), "first");
  assert.equal(resolveToolResultId(undefined, pending), "last");
  assert.equal(resolveToolResultId(undefined, pending), null);
});

test("unknown and repeated numeric result IDs leave unrelated calls available for pairing", () => {
  const pending = ["7", "other"];

  assert.equal(resolveToolResultId(99, pending), "99");
  assert.deepEqual(pending, ["7", "other"]);
  assert.equal(resolveToolResultId("7", pending), "7");
  assert.equal(resolveToolResultId(7, pending), "7");
  assert.deepEqual(pending, ["other"]);
  assert.equal(resolveToolResultId(null, pending), "other");
});
