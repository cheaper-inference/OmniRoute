import assert from "node:assert/strict";
import test from "node:test";

import {
  findDeclaredToolName,
  restoreDeclaredToolName,
} from "../../open-sse/services/declaredToolCasing.ts";

test("exact spelling beats an earlier case-insensitive match in mixed declarations", () => {
  const tools = [
    null,
    false,
    [],
    { name: 42 },
    { name: "  Read  " },
    { function: { name: "read" } },
  ];
  assert.equal(findDeclaredToolName(tools, "read"), "read");
  assert.equal(findDeclaredToolName(tools, "READ"), "Read");
});

test("a nonempty function name wins over the outer declaration", () => {
  const tools = [{ name: "outer", function: { name: " Inner " } }];
  assert.equal(findDeclaredToolName(tools, "inner"), "Inner");
  assert.equal(findDeclaredToolName(tools, "outer"), null);
});

test("unusable function names fall back to the outer name", () => {
  for (const fn of [null, [], 1, { name: false }, { name: "  " }]) {
    assert.equal(findDeclaredToolName([{ name: " Search ", function: fn }], "search"), "Search");
  }
  assert.equal(findDeclaredToolName({ name: "Search" }, "Search"), null);
});

test("client spelling wins over canonical casing only for a valid declaration", () => {
  const malformed = [null, { function: { name: 7 } }, { name: " " }];
  assert.equal(restoreDeclaredToolName("read", null, malformed), "Read");
  const tools = [...malformed, { function: { name: "read" } }];
  assert.equal(restoreDeclaredToolName("Read", null, tools), "read");
});
