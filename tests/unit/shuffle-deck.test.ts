import assert from "node:assert/strict";
import test from "node:test";
import {
  _resetAllDecks,
  getNextFromDeck,
  getNextFromDeckSync,
  planNextFromDeckSync,
} from "../../src/shared/utils/shuffleDeck.ts";

test.afterEach(_resetAllDecks);

test("concurrent draws consume each cycle once and avoid repeats across cycles", async () => {
  const ids = ["a", "b", "c"];
  const draws = await Promise.all(
    Array.from({ length: 12 }, () => getNextFromDeck("parallel", ids))
  );
  for (let i = 0; i < draws.length; i += ids.length) {
    assert.deepEqual(draws.slice(i, i + ids.length).sort(), ids);
    if (i > 0) assert.notEqual(draws[i - 1], draws[i]);
  }
});

test("planned draws advance only on commit and share a cycle with both immediate APIs", async () => {
  const ids = ["a", "b", "c"];
  const first = getNextFromDeckSync("mixed", ids);
  const planned = planNextFromDeckSync("mixed", [...ids].reverse());
  assert.equal(planNextFromDeckSync("mixed", ids).selectedId, planned.selectedId);
  planned.commit();
  const last = await getNextFromDeck("mixed", ids);
  assert.deepEqual([first, planned.selectedId, last].sort(), ids);
  assert.notEqual(getNextFromDeckSync("mixed", ids), last);
});

test("trivial draws leave the deck untouched and changing the item set resets it", async () => {
  const ids = ["a", "b"];
  const first = await getNextFromDeck("items", ids);
  assert.equal(getNextFromDeckSync("items", []), "");
  assert.equal(await getNextFromDeck("items", ["only"]), "only");
  assert.notEqual(getNextFromDeckSync("items", ids), first);
  assert.ok(["x", "y"].includes(await getNextFromDeck("items", ["x", "y"])));
});
