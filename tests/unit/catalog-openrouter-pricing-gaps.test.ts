import assert from "node:assert/strict";
import test from "node:test";

import {
  attachCatalogPricing,
  createPricingRowLookup,
  toCatalogPricing,
} from "../../src/app/api/v1/models/catalogPricing.ts";

const loadTable = async () => ({ example: { alpha: { input: 2, output: 4 } } });

test("incomplete pricing targets retain existing metadata without inventing a free price", async () => {
  const entries = [
    { id: "example/alpha", owned_by: " ", free: true },
    { id: "example/", owned_by: "example", free: true },
    { id: null, owned_by: "example", pricing: { per_image: 1 } },
    { id: "route", owned_by: "combo", free: true },
  ];
  const result = await attachCatalogPricing(entries, {}, loadTable);
  assert.deepEqual(result, entries);
  assert.deepEqual(
    result.map((entry) => entry.pricing),
    [undefined, undefined, { per_image: 1 }, undefined]
  );
});

test("pricing preserves order and repeated model rates across the 500-entry yield", async () => {
  const entries = Array.from({ length: 501 }, (_, index) => ({
    index,
    owned_by: "example",
    id: index === 499 ? "example/unknown" : "alpha",
  }));
  const result = await attachCatalogPricing(entries, {}, loadTable);
  assert.deepEqual(
    result.map((entry) => entry.index),
    entries.map((entry) => entry.index)
  );
  const price = { input: 2, output: 4, prompt: "0.000002", completion: "0.000004" };
  assert.deepEqual(result[0].pricing, price);
  assert.equal(result[499].pricing, undefined);
  assert.deepEqual(result[500].pricing, price);
  assert.ok(entries.every((entry) => !("pricing" in entry)));
});

test("an output-only rate survives invalid input and optional metadata", () => {
  assert.deepEqual(toCatalogPricing({ input: -1, output: 3, cached: Infinity, long_context: [] }), {
    input: 0,
    output: 3,
    prompt: "0",
    completion: "0.000003",
  });
});

test("an empty provider cannot match an unnamed pricing table", () => {
  const row = { input: 1, output: 2 };
  const lookup = createPricingRowLookup({ "": { alpha: row }, example: { alpha: row } });
  assert.equal(lookup("", "alpha"), null);
  assert.deepEqual(lookup("example", "alpha"), row);
});
