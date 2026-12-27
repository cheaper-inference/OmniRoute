/**
 * tests/unit/combo-sticky-release-guard-6692.test.ts
 *
 * #6692: a sticky pin must be released only when the target that failed is the one the pin
 * points at. Before this guard existed, a binding was written from the declared connection
 * and released from the served one, so the two never matched and the pin survived the failure
 * it was supposed to release. Nothing exercised the guard itself until now.
 */

import test from "node:test";
import assert from "node:assert/strict";

const { recordStickyBinding, peekStickyBinding, clearAllStickyBindings } =
  await import("../../open-sse/services/combo/sessionStickiness.ts");
const { releaseStickyPinOnFailure } = await import("../../open-sse/services/combo.ts");

const HASH = "0123456789abcdef";

test.beforeEach(() => {
  clearAllStickyBindings();
});

test("an unrelated target's failure keeps the pin", () => {
  recordStickyBinding(HASH, "conn-served");

  releaseStickyPinOnFailure(HASH, "conn-other");

  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, "conn-served");
});

test("the bound target's failure releases the pin", () => {
  recordStickyBinding(HASH, "conn-served");

  releaseStickyPinOnFailure(HASH, "conn-served");

  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, null);
});

test("a missing message hash or connection id is a no-op", () => {
  recordStickyBinding(HASH, "conn-served");

  releaseStickyPinOnFailure(null, "conn-served");
  releaseStickyPinOnFailure(undefined, "conn-served");
  releaseStickyPinOnFailure(HASH, null);
  releaseStickyPinOnFailure(HASH, "");

  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, "conn-served");
});

test("a failure on another step's model keeps the pin for this step", () => {
  recordStickyBinding(HASH, "conn-shared", undefined, "gpt-4/mini");

  // The same account serves several steps; failing one does not invalidate the other.
  releaseStickyPinOnFailure(HASH, "conn-shared", "gpt-4/full");
  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, "conn-shared");

  releaseStickyPinOnFailure(HASH, "conn-shared", "gpt-4/mini");
  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, null);
});

test("a failure on another step of the same account and model keeps the pin", () => {
  recordStickyBinding(HASH, "conn-shared", undefined, "gpt-4/shared", "step-one");

  releaseStickyPinOnFailure(HASH, "conn-shared", "gpt-4/shared", "step-two");
  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, "conn-shared");

  releaseStickyPinOnFailure(HASH, "conn-shared", "gpt-4/shared", "step-one");
  assert.equal(peekStickyBinding(HASH)?.connectionId ?? null, null);
});
