import assert from "node:assert/strict";
import test from "node:test";

import {
  commandNumbersLines,
  startsLikeSearchMatches,
} from "../../../open-sse/services/compression/engines/rtk/renderers/searchMatches.ts";

test("search numbering ignores flags in operands and later pipeline stages", () => {
  assert.equal(commandNumbersLines("grep -- -n src"), false);
  assert.equal(commandNumbersLines("rg needle | grep -n needle"), false);
  assert.equal(commandNumbersLines("rg -n needle && rg -N other"), true);
});

test("attached patterns and replacements keep their n and N characters as data", () => {
  assert.equal(commandNumbersLines("grep -iename src"), false);
  assert.equal(commandNumbersLines("rg -neName src"), true);
  assert.equal(commandNumbersLines("rg -rname needle src"), false);
  assert.equal(commandNumbersLines("/usr/bin/grep -rn --color=never needle src"), true);
});

test("a single match after an envelope header needs no final newline", () => {
  assert.equal(startsLikeSearchMatches("Found 1 match\r\nsrc/a.ts:42:needle"), true);
  assert.equal(startsLikeSearchMatches("Found 1 match\r\nsrc/a.ts:needle"), false);
});
