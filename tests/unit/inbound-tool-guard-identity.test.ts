import assert from "node:assert/strict";
import test from "node:test";
import * as owner from "../../open-sse/utils/noReplayResponse.ts";

const other: typeof owner = await import("../../open-sse/utils/noReplayResponse.ts?bundle=" + 2);
const refusal: owner.LocalToolRefusalReason = {
  code: "inbound_tool_call_blocked",
  rule: "OUTSIDE_WORKSPACE",
};

test("an already refused response keeps its reason across wrappers and cannot be rebound", () => {
  const original = new Response("local");
  assert.equal(typeof owner.markLocalToolRefusal, "function");
  assert.equal(owner.markLocalToolRefusal(original, refusal), original);
  const wrapped = other.inheritNoReplayResponse(original, new Response());
  const unrelated: owner.LocalToolRefusalState = { reason: null };
  owner.bindLocalToolRefusal(wrapped, unrelated);
  assert.deepEqual(other.getLocalToolRefusalReason(wrapped), refusal);
  assert.equal(other.getLocalToolRefusalReason(wrapped), owner.getLocalToolRefusalReason(original));
  assert.equal(unrelated.reason, null);
  assert.equal(owner.isNoReplayResponse(original), true);
  assert.equal(original.bodyUsed, false);
});

test("provider no-replay identity survives module copies without becoming a local refusal", () => {
  assert.notEqual(other.isNoReplayResponse, owner.isNoReplayResponse);
  const source = new Response("original");
  assert.equal(owner.markNoReplayResponse(source), source);
  assert.equal(other.isNoReplayResponse(source), true);
  const wrapper = other.inheritNoReplayResponse(source, new Response());
  assert.equal(owner.isNoReplayResponse(wrapper), true);
  assert.equal(other.getLocalToolRefusalReason(wrapper), undefined);
  assert.equal(source.bodyUsed, false);
});

test("a wrapper published before refusal sees the first reason but unrelated responses do not", () => {
  const source = new Response("source");
  const wrapped = new Response("wrapped");
  const state: owner.LocalToolRefusalState = { reason: null };
  const sibling = Response.json({ code: refusal.code }, { status: 403 });
  assert.equal(typeof owner.bindLocalToolRefusal, "function");
  assert.equal(owner.bindLocalToolRefusal(source, state), source);
  assert.equal(other.inheritNoReplayResponse(source, wrapped), wrapped);
  assert.equal(other.isNoReplayResponse(wrapped), false);
  assert.equal(owner.getLocalToolRefusalReason(wrapped), undefined);
  assert.equal(other.markLocalToolRefusal(source, refusal), source);
  owner.markLocalToolRefusal(wrapped, { code: "inbound_tool_guard_error", rule: "INSPECTION_FAILURE" });
  assert.deepEqual(state, { reason: refusal });
  assert.deepEqual(owner.getLocalToolRefusalReason(wrapped), refusal);
  assert.equal(other.isNoReplayResponse(wrapped), true);
  assert.equal(owner.isNoReplayResponse(sibling), false);
  assert.equal(other.getLocalToolRefusalReason(sibling), undefined);
  assert.equal(source.bodyUsed || wrapped.bodyUsed || sibling.bodyUsed, false);
});
