import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeRoutingTags,
  resolveRequestRoutingTags,
  getConnectionRoutingTags,
  matchesRoutingTags,
} from "../../src/domain/tagRouter";

test("CSV tags preserve first occurrence after case folding and trimming", () => {
  assert.deepEqual(normalizeRoutingTags(" West, EAST, , west "), ["west", "east"]);
});
test("array entries stay atomic and non-string values are ignored", () => {
  assert.deepEqual(
    getConnectionRoutingTags({ tags: [null, 1, false, {}, ["x"], " A,B ", "a,b", " C "] }),
    ["a,b", "c"]
  );
});
test("non-record metadata yields default routing even for arrays with tags", () => {
  for (const metadata of [null, 42, "west", Object.assign([], { tags: "west" })]) {
    assert.deepEqual(resolveRequestRoutingTags({ metadata }), { tags: [], matchMode: "any" });
  }
});
test("snake-case mode takes precedence unless nullish", () => {
  const metadata = { tags: "a,b", tagMatchMode: "all" };
  for (const [tag_match_mode, expected] of [
    ["any", true],
    [null, false],
  ] as const) {
    const { tags, matchMode } = resolveRequestRoutingTags({
      metadata: { ...metadata, tag_match_mode },
    });
    assert.equal(matchesRoutingTags(["a"], tags, matchMode), expected);
  }
});
