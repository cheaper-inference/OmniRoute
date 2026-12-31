import assert from "node:assert/strict";
import { test } from "node:test";

import { compareDotted } from "../../../../../bin/cli/launch/adapters/_shared/semver.mjs";

test("compareDotted pads a shorter version with zeros on either side", () => {
  assert.equal(compareDotted("1.2.0.0", "1.2"), 0);
  assert.equal(compareDotted("1.2.1", "1.2"), 1);
  assert.equal(compareDotted("1.2", "1.2.1"), -1);
});

test("compareDotted respects the comparison width when the reference omits trailing parts", () => {
  assert.equal(compareDotted("1.2.0.7", "1.2", 3), 0);
  assert.equal(compareDotted("1.2.0.7", "1.2", 4), 1);
});
