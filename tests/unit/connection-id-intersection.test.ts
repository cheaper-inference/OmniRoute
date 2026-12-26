import assert from "node:assert/strict";
import test from "node:test";
import { intersectAllowedConnectionIds as intersect } from "../../src/sse/handlers/chat/connectionConstraints.ts";

test("disjoint connection scopes retain an empty intersection", () => {
  assert.deepEqual(intersect(["first"], ["second"]), []);
  assert.deepEqual(intersect([" first "], ["first"]), []);
});

test("connection intersections keep primary order and duplicates while ignoring invalid entries", () => {
  const primary = [null, 42, "b", " ", "a", "b", {}, ["c"]];
  assert.deepEqual(intersect(primary, ["a", "b", "c", 42]), ["b", "a", "b"]);
});

test("a missing or invalid scope leaves the other valid scope intact", () => {
  assert.equal(intersect(["", false, " "], "a"), null);
  assert.deepEqual(intersect(null, [null, "a"]), ["a"]);
  assert.deepEqual(intersect(["b", 7], []), ["b"]);
});
