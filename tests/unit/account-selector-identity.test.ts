import test from "node:test";
import assert from "node:assert/strict";
import { selectAccount, selectAccountP2C } from "../../open-sse/services/accountSelector.ts";

test("both health selectors return the original healthier account with its metadata", () => {
  const healthy = { id: "ready", backoffLevel: 0, metadata: { region: "west" } };
  const delayed = { id: "delayed", backoffLevel: 3, metadata: { region: "east" } };
  const accounts = Object.freeze([delayed, healthy]);
  const state = { lastIndex: 1 };
  const direct = selectAccountP2C(accounts, "test-model");
  const selected = selectAccount(accounts, "p2c", state, "test-model");
  assert.equal(direct, healthy);
  assert.equal(selected.account, healthy);
  assert.equal(selected.state, state);
  assert.equal(selected.account.metadata.region, "west");
});

test("missing accounts leave the round-robin cursor untouched", () => {
  const state = { lastIndex: 2 };
  for (const accounts of [null, undefined]) {
    const selected = selectAccount(accounts, "round-robin", state);
    assert.equal(selected.account, null);
    assert.equal(selected.state, state);
    assert.equal(selectAccountP2C(accounts), null);
  }
});
