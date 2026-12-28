import assert from "node:assert/strict";
import test from "node:test";

import { sortCatalogModelsProviderGrouped } from "../../src/app/api/v1/models/catalogOrder.ts";

test("empty and single-row catalogs pass through without copying", () => {
  const empty: Record<string, unknown>[] = [];
  const single = [{ id: "local/model", owned_by: "local" }];
  assert.equal(sortCatalogModelsProviderGrouped(empty), empty);
  assert.equal(sortCatalogModelsProviderGrouped(single), single);
});

test("rows without usable IDs stay together in input order after known providers", () => {
  const missing = { label: "missing" };
  const numeric = { id: 42, owned_by: null };
  const custom = { id: "custom-pool/model" };
  const combo = { id: "auto/smart", owned_by: "combo" };
  const input = [custom, missing, combo, numeric];
  assert.deepEqual(sortCatalogModelsProviderGrouped(input), [combo, missing, numeric, custom]);
  assert.deepEqual(input, [custom, missing, combo, numeric]);
});
