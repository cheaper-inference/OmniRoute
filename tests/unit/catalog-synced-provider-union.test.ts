import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildSyncedModelIdsByCanonicalProvider,
  shouldSuppressStaticModelBySyncedCoverage,
} from "../../src/app/api/v1/models/catalogSyncedCoverage.ts";

test("a configured prefix takes precedence over an alias and shared catalogs merge without duplicates", () => {
  const catalogs = buildSyncedModelIdsByCanonicalProvider(
    {
      first: [{ id: "shared" }, { id: "first-only" }],
      second: [{ id: "shared" }, { id: "second-only" }],
      separate: [{ id: "shared" }],
    },
    (key) => (key === "public" || key === "alternate" ? "provider" : key),
    { first: "public" },
    { first: "unused", second: "alternate" }
  );
  assert.deepEqual(
    catalogs,
    new Map([
      ["provider", new Set(["shared", "first-only", "second-only"])],
      ["separate", new Set(["shared"])],
    ])
  );
});

test("a malformed catalog is skipped without losing valid sibling models", () => {
  const catalogs = buildSyncedModelIdsByCanonicalProvider(
    JSON.parse('{"broken":null,"valid":[{},{"id":42},{"id":"kept"}]}'),
    (key) => key,
    {},
    {}
  );
  assert.deepEqual(catalogs, new Map([["valid", new Set(["kept"])]]));
});

test("a sync flag alone cannot suppress a static model when no IDs are available", () => {
  assert.equal(
    shouldSuppressStaticModelBySyncedCoverage({
      providerHasSynced: true,
      staticModelId: "static-only",
      syncedModelIds: [],
    }),
    false
  );
});
