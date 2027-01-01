import assert from "node:assert/strict";
import test from "node:test";

import { hasPriorInputForTrailingUsage } from "../../open-sse/utils/passthroughTrailingUsage.ts";

import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const previous = { prompt_tokens: 12 };
const trailing = { choices: [], usage: { completion_tokens: 3 } };

test("only missing or null input counters permit carrying prior input forward", () => {
  assert.equal(hasPriorInputForTrailingUsage(trailing, previous), true);
  for (const key of ["prompt_tokens", "input_tokens"]) {
    for (const value of [null, undefined, 0, 1, "0"]) {
      const usage = { ...trailing.usage, [key]: value };
      assert.equal(hasPriorInputForTrailingUsage({ choices: [], usage }, previous), value == null);
    }
  }
});

test("incomplete events and unusable prior counters cannot supply earlier input", () => {
  for (const payload of [
    null,
    {},
    { choices: [] },
    { choices: [{}], usage: {} },
    { choices: { length: 0 }, usage: {} },
  ]) {
    assert.equal(hasPriorInputForTrailingUsage(payload, previous), false);
  }
  for (const prompt_tokens of [undefined, -1, Infinity, NaN, "12"]) {
    assert.equal(hasPriorInputForTrailingUsage(trailing, { prompt_tokens }), false);
  }
});
