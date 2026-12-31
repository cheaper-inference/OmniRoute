import assert from "node:assert/strict";
import test from "node:test";

import { getAccountDisplayName } from "../../src/lib/display/names.ts";

test("blank account labels fall through to the first usable field", () => {
  const account = {
    name: "  ",
    displayName: "\t",
    email: "  account@example.test  ",
    id: "abcdef123",
  };
  assert.equal(getAccountDisplayName(account), "account@example.test");
  assert.equal(getAccountDisplayName({ ...account, email: " " }), "Account #abcdef");
});

test("incomplete accounts without an identifier never render an empty account number", () => {
  assert.equal(getAccountDisplayName({}), "Unknown Account");
  assert.equal(
    getAccountDisplayName({ id: "", name: null, displayName: " ", email: null }),
    "Unknown Account"
  );
});
