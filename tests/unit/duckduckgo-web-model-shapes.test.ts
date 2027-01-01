import assert from "node:assert/strict";
import test from "node:test";

import { extractFreeDuckDuckGoModelIds } from "../../open-sse/executors/duckduckgo-web/models";

test("free catalog IDs retain order and deduplicate after string conversion", () => {
  const models = [
    { id: "beta", accessTier: [null, "paid", "free"] },
    { id: 0, accessTier: ["free"] },
    { id: "0", accessTier: ["free"] },
    { id: "alpha", accessTier: ["free"] },
  ];
  assert.deepEqual([...extractFreeDuckDuckGoModelIds({ models })], ["beta", "0", "alpha"]);
});

test("malformed catalogs, missing IDs and non-free tiers contribute no IDs", () => {
  const models = [
    null,
    2,
    {},
    { accessTier: ["free"] },
    { id: "", accessTier: ["free"] },
    { id: "a", accessTier: "free" },
    { id: "b", accessTier: ["Free", "paid"] },
  ];
  for (const value of [null, {}, { models: {} }, { models }]) {
    assert.equal(extractFreeDuckDuckGoModelIds(value).size, 0);
  }
});
