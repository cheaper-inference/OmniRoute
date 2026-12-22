import assert from "node:assert/strict";
import { test } from "node:test";

import {
  applyOwnedOrder,
  firstTierPerModel,
  rankOwnedOrder,
} from "../../open-sse/services/combo/ownedOrder.ts";
import type { ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";

/** `a/x@1`: model `a/x` on account `1`. The key doubles as the execution key. */
function target(key: string): ResolvedComboTarget {
  const [modelStr, connectionId = null] = key.split("@");
  return {
    kind: "model",
    stepId: modelStr,
    executionKey: key,
    modelStr,
    provider: modelStr.split("/")[0],
    providerId: null,
    connectionId,
    weight: 0,
    label: null,
  };
}

const targets = (...keys: string[]) => keys.map(target);
const keys = (list: ResolvedComboTarget[]) => list.map(({ executionKey }) => executionKey);
const none: ReadonlySet<string> = new Set();
const ownedOrder = [["a/x", "b/x"], ["a/y"]];

test("labels follow the owned order, order inside a label is kept", () => {
  const incoming = targets("a/y@1", "b/x@1", "a/x@1", "a/z@1");
  const rank = rankOwnedOrder({
    head: incoming,
    tail: [],
    penalised: none,
    unfit: none,
    ownedOrder,
  });
  assert.deepEqual(keys(applyOwnedOrder(incoming, rank)), ["b/x@1", "a/x@1", "a/y@1", "a/z@1"]);
  assert.deepEqual(keys(incoming), ["a/y@1", "b/x@1", "a/x@1", "a/z@1"], "the input is untouched");
});

test("tail and penalised targets stay last, expanded keys inherit", () => {
  const head = targets("a/y@1", "a/x@1", "b/x@1", "a/z@1");
  // a/x@2 is quota-blocked and only in the tail; a/x@1 is in both and keeps its head rank.
  const tail = targets("a/x@2", "a/x@1");
  const rank = rankOwnedOrder({
    head,
    tail,
    penalised: new Set(["b/x@1"]),
    unfit: none,
    ownedOrder,
  });
  const incoming = targets("b/x@1", "a/x@2", "a/z@1", "a/y@1", "a/x@1");
  assert.deepEqual(keys(applyOwnedOrder(incoming, rank)), [
    "a/x@1",
    "a/y@1",
    "a/z@1",
    "a/x@2",
    "b/x@1",
  ]);

  // A later stage bound an unpinned target to its accounts.
  const unpinned = rankOwnedOrder({
    head: targets("a/y", "a/x"),
    tail: [],
    penalised: none,
    unfit: none,
    ownedOrder,
  });
  const expanded = targets("a/y@7", "a/x@c9", "a/x@c8@fp:1", "a/new@1");
  assert.deepEqual(keys(applyOwnedOrder(expanded, unpinned)), [
    "a/x@c9",
    "a/x@c8@fp:1",
    "a/y@7",
    "a/new@1",
  ]);
});

test("a target that can't take the request is last, whatever else it is", () => {
  const head = targets("a/x@1", "b/x@1", "a/y@1");
  const rank = rankOwnedOrder({
    head,
    tail: targets("a/x"),
    penalised: new Set(["b/x@1", "a/y@1"]),
    unfit: new Set(["a/x@1", "a/x", "b/x@1"]),
    ownedOrder,
  });
  const incoming = targets("a/x@1", "b/x@1", "a/x@2", "a/y@1");
  assert.deepEqual(keys(applyOwnedOrder(incoming, rank)), ["a/y@1", "a/x@1", "b/x@1", "a/x@2"]);
});

test("an account that is listed twice is only tried again at the very end", () => {
  const head = targets("a/x@1", "a/y@1");
  const rank = rankOwnedOrder({
    head,
    tail: targets("a/x", "a/y"),
    penalised: none,
    unfit: none,
    ownedOrder,
  });
  // Binding the unpinned tail to its accounts repeats the head's own.
  const incoming = targets("a/x@1", "a/y@1", "a/x@1", "a/x@2", "a/y@1");
  assert.deepEqual(keys(applyOwnedOrder(incoming, rank)), [
    "a/x@1",
    "a/y@1",
    "a/x@2",
    "a/x@1",
    "a/y@1",
  ]);
});

test("undefined rank returns the same array", () => {
  const list = targets("a/y@1", "a/x@1");
  assert.equal(applyOwnedOrder(list, undefined), list);
});

test("every model keeps its own first account tier", () => {
  const pool = targets("a/x@r1", "a/x@r2", "a/y@r3", "a/y@p1", "a/y@n1");
  const prefs = { r1: "reserve", r2: "reserve", r3: "reserve", p1: "preferred" } as const;
  assert.deepEqual(keys(firstTierPerModel(pool, prefs)), ["a/x@r1", "a/x@r2", "a/y@p1"]);
  assert.deepEqual(keys(firstTierPerModel(pool, {})), keys(pool));
});
