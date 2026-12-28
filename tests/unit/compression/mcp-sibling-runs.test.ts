import assert from "node:assert/strict";
import test from "node:test";

import {
  collapseRepeated,
  extractRefs,
} from "../../../open-sse/services/compression/engines/mcpAccessibility/collapseRepeated.ts";

test("blank lines and nested children stay in the sibling run until the next role", () => {
  const input = [
    "- button first [ref=e1]",
    "- button middle [ref=e2]",
    "  - text label [ref=e3]",
    "",
    "\tmore [ref=e2]",
    "- button last [ref=e4]",
    "- link next [ref=e5]",
  ].join("\n");
  const output = collapseRepeated(input, 6, 1, 1);
  assert.deepEqual(extractRefs(output), extractRefs(input));
  assert.equal(
    output,
    [
      "- button first [ref=e1]",
      '... [4 similar "button" items omitted by OmniRoute MCP filter]',
      '  [refs of omitted "button" items (clickable): [ref=e2] [ref=e3]]',
      "- button last [ref=e4]",
      "- link next [ref=e5]",
    ].join("\n")
  );
  assert.equal(collapseRepeated(input, 7, 1, 1), input);
});
