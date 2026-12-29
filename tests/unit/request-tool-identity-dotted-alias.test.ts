import test from "node:test";
import assert from "node:assert/strict";

import { resolveRequestToolIdentity } from "../../open-sse/translator/response/openai-responses/requestToolIdentity.ts";

test("restores a dotted namespace alias from the request identity ledger", () => {
  const identity = { namespace: "exec", name: "exec_command" };
  const identityMap = new Map([["exec__exec_command", identity]]);

  assert.deepEqual(resolveRequestToolIdentity(identityMap, "exec__exec_command"), identity);
  assert.deepEqual(resolveRequestToolIdentity(identityMap, "exec.exec_command"), identity);
  assert.equal(resolveRequestToolIdentity(identityMap, "other.exec_command"), null);
});

test("prefers an exact map entry over dotted-alias fallback", () => {
  const exact = { namespace: "literal", name: "tool" };
  const identityMap = new Map([
    ["exec__exec_command", { namespace: "exec", name: "exec_command" }],
    ["exec.exec_command", exact],
  ]);

  assert.deepEqual(resolveRequestToolIdentity(identityMap, "exec.exec_command"), exact);
});

test("object and Map ledgers resolve only unambiguous bare names", () => {
  const identity = { namespace: "docs", name: "read" };
  const entries = { docs__read: identity, incomplete: null };
  for (const ledger of [entries, new Map(Object.entries(entries))]) {
    assert.deepEqual(resolveRequestToolIdentity(ledger, "read"), identity);
    assert.deepEqual(resolveRequestToolIdentity(ledger, "docs.read"), identity);
    assert.equal(resolveRequestToolIdentity(ledger, "read", { explicitNames: ["read"] }), null);
  }
  assert.equal(
    resolveRequestToolIdentity({ ...entries, other: { namespace: "files", name: "read" } }, "read"),
    null
  );
});

test("even an invalid ledger entry blocks the empty-ledger namespace fallback", () => {
  const name = "mcp__docs__read";
  assert.equal(resolveRequestToolIdentity({ invalid: null }, name), null);
  assert.deepEqual(resolveRequestToolIdentity({}, name), { namespace: "mcp__docs", name: "read" });
});
