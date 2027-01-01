import assert from "node:assert/strict";
import test from "node:test";

import { selectScopeAssignment } from "../../src/shared/components/proxyAssignment.ts";

test("a new account never inherits an unrelated first result or a global assignment", () => {
  const items = [
    { scope: "account", scopeId: "existing", proxyId: "other" },
    { scope: "global", scopeId: "__global__", proxyId: "shared" },
    { scope: "provider", scopeId: "new", proxyId: "provider-only" },
  ];
  assert.equal(selectScopeAssignment(items, "account", "new"), null);
  assert.equal(selectScopeAssignment([], "account", "new"), null);
});

test("both scope and ID must match even when the selected assignment has no proxy", () => {
  const selected = { scope: "combo", scopeId: "alpha", proxyId: null };
  const items = [
    { scope: "provider", scopeId: "alpha", proxyId: "different-scope" },
    { scope: "combo", scopeId: "beta", proxyId: "different-id" },
    selected,
  ];
  assert.equal(selectScopeAssignment(items, "combo", "alpha"), selected);
});

test("legacy global IDs and absent IDs match in either direction without crossing scopes", () => {
  const unrelated = { scope: "provider", proxyId: "unrelated" };
  const global = { scope: "global", proxyId: "shared" };
  for (const scopeId of [undefined, null, "", "__global__"]) {
    const stored = { ...global, scopeId };
    assert.equal(selectScopeAssignment([unrelated, stored], "global", null), stored);
    assert.equal(selectScopeAssignment([unrelated, global], "global", scopeId ?? null), global);
  }
  assert.equal(selectScopeAssignment([global], "global", "named"), null);
});
