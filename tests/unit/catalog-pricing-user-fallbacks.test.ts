import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("catalog-pricing-");
test.after(cleanup);
const {
  lookupUserCatalogPricing,
  readUserPricingSync,
  readUserPricingMemoized,
  invalidateUserPricingMemo,
} = await import("../../src/lib/catalogUserPricing.ts");
const { getDbInstance } = await import("../../src/lib/db/core.ts");

function find<T>(entries: Record<string, T> | null | undefined, key: string) {
  return entries?.[key];
}

test("regional prices win and base providers support dashed and nested model names", () => {
  const prices = {
    "demo-cn": { "model.1": { input: 0 }, "model-1": { input: 3 } },
    demo: {
      "model-1": { input: 2 },
      "group/model-1": { output: 4 },
      small: { cached: 0, cache_creation: 5, input: "6", extra: 7 },
    },
  };
  assert.deepEqual(lookupUserCatalogPricing(prices, "demo-cn", "model.1", find), { input: 0 });
  assert.deepEqual(lookupUserCatalogPricing(prices, "demo", "group/model.1", find), { output: 4 });
  assert.deepEqual(lookupUserCatalogPricing({ demo: prices.demo }, "demo-cn", "model.1", find), {
    input: 2,
  });
  assert.deepEqual(lookupUserCatalogPricing(prices, "demo", "group/small", find), {
    cached: 0,
    cache_creation: 5,
  });
});

test("missing or nonnumeric overrides leave lower pricing layers in effect", () => {
  const prices = { demo: { small: { output: "3", extra: 1 } } };
  assert.equal(lookupUserCatalogPricing(null, "demo", "small", find), null);
  assert.equal(lookupUserCatalogPricing(prices, "other", "small", find), null);
  assert.equal(lookupUserCatalogPricing(prices, "demo", "missing", find), null);
  assert.equal(lookupUserCatalogPricing(prices, "demo", "small", find), null);
});

test("corrupt rows do not hide valid prices and invalidation refreshes the snapshot", () => {
  const db = getDbInstance();
  db.exec("CREATE TEMP TABLE key_value(namespace, key, value)");
  try {
    const insert = db.prepare("INSERT INTO temp.key_value VALUES ('pricing', ?, ?)");
    insert.run("broken", "{");
    insert.run("scalar", "false");
    insert.run("empty", null);
    insert.run("demo", '{"small":{"input":2}}');
    const snapshot = readUserPricingMemoized();
    assert.deepEqual(snapshot, { demo: { small: { input: 2 } } });
    assert.equal(readUserPricingMemoized(), snapshot);
    db.exec("DELETE FROM temp.key_value");
    invalidateUserPricingMemo();
    assert.deepEqual(readUserPricingMemoized(), {});
  } finally {
    invalidateUserPricingMemo();
    db.exec("DROP TABLE temp.key_value");
  }
});

test("an unreadable pricing table yields an empty snapshot", () => {
  const db = getDbInstance();
  db.exec("CREATE TEMP TABLE key_value(namespace)");
  try {
    assert.deepEqual(readUserPricingSync(), {});
  } finally {
    db.exec("DROP TABLE temp.key_value");
  }
});
