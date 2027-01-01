import assert from "node:assert/strict";
import { test } from "node:test";

import {
  firstAccountPreferenceTier,
  readAccountPreferences,
} from "../../open-sse/services/combo/accountPreferences";

test("account preferences ignore malformed containers, empty IDs and unknown tiers", () => {
  for (const value of [null, "preferred", ["reserve"]]) {
    assert.deepEqual(readAccountPreferences(value), {});
  }
  assert.deepEqual(
    readAccountPreferences({ "": "preferred", a: "normal", b: "unknown", c: "reserve" }),
    { c: "reserve" }
  );
});

test("without preferences the first tier preserves the strategy's entire candidate list", () => {
  const candidates = [{ connectionId: null }, { connectionId: "a" }];
  assert.strictEqual(firstAccountPreferenceTier(candidates, {}), candidates);
});

test("an empty first tier never restores excluded or unbound candidates", () => {
  const candidates = [{ connectionId: "a" }, { connectionId: null }];
  assert.deepEqual(firstAccountPreferenceTier(candidates, { a: "excluded" }), []);
  assert.deepEqual(candidates, [{ connectionId: "a" }, { connectionId: null }]);
});
