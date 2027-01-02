import assert from "node:assert/strict";
import test from "node:test";

import { InvalidArgumentError } from "commander";

import { parsePositiveInt } from "../../bin/cli/utils/positiveInteger.mjs";

test("missing limit values raise a Commander argument error", () => {
  for (const value of [undefined, null]) {
    assert.throws(() => parsePositiveInt(value), InvalidArgumentError);
  }
});

test("limits allow surrounding whitespace and decimal padding but reject embedded spaces", () => {
  assert.equal(parsePositiveInt(" 00019\t"), 19);
  assert.throws(() => parsePositiveInt("1 9"), InvalidArgumentError);
});
