import assert from "node:assert/strict";
import test from "node:test";

import {
  getConnectionRoutingTags,
  matchesRoutingTags,
  resolveRequestRoutingTags,
} from "../../src/domain/tagRouter.ts";

test("comma-separated request tags match mixed connection tags in first-seen order", () => {
  const request = resolveRequestRoutingTags({
    metadata: { tags: " FAST, ,eu,fast,EU, ", tagMatchMode: " ALL " },
  });
  const connection = getConnectionRoutingTags({
    tags: [null, " Eu ", 42, "FAST", false, " ", "eu", ["extra"]],
  });
  assert.deepEqual(request, { tags: ["fast", "eu"], matchMode: "all" });
  assert.deepEqual(connection, ["eu", "fast"]);
  assert.equal(matchesRoutingTags(connection, request.tags, request.matchMode), true);
});

test("snake-case match mode takes precedence unless it is null or absent", () => {
  const resolve = (tag_match_mode: unknown) =>
    resolveRequestRoutingTags({ metadata: { tag_match_mode, tagMatchMode: "all" } }).matchMode;
  assert.equal(resolve("any"), "any");
  assert.equal(resolve(1), "any");
  assert.equal(resolve(null), "all");
});

test("empty request tags allow untagged connections while a requested tag requires a match", () => {
  const connection = getConnectionRoutingTags([]);
  assert.deepEqual(connection, []);
  for (const body of [null, { metadata: [] }, { metadata: { tags: { fast: true } } }]) {
    const request = resolveRequestRoutingTags(body);
    assert.deepEqual(request, { tags: [], matchMode: "any" });
    assert.equal(matchesRoutingTags(connection, request.tags), true);
  }
  assert.equal(matchesRoutingTags(connection, ["fast"]), false);
});
