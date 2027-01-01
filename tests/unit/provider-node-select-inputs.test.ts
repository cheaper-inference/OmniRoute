import assert from "node:assert/strict";
import test from "node:test";

import {
  nodeTypeFromId,
  selectProviderNodeForConnection,
} from "../../src/lib/db/providerNodeSelect.ts";

test("a missing node id cannot select a row with an empty id", () => {
  for (const id of [null, undefined, ""]) {
    const type = nodeTypeFromId(id);
    assert.equal(type, "");
    assert.equal(selectProviderNodeForConnection(type, [{ id: "" }]), null);
  }
});

test("only string ids participate in type fallback and an exact id wins over ambiguity", () => {
  const type = "custom";
  const first = { id: "custom-AAAAAAAA-AAAA-AAAA-AAAA-AAAAAAAAAAAA" };
  const second = { id: "custom-bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb" };
  const exact = { id: type };
  const nodes = [{ id: [first.id] }, { id: null }, first];

  assert.equal(selectProviderNodeForConnection(type, nodes), first);
  assert.equal(selectProviderNodeForConnection(type, [...nodes, second]), null);
  assert.equal(selectProviderNodeForConnection(type, [...nodes, second, exact]), exact);
});
