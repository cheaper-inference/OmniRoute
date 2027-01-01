import assert from "node:assert/strict";
import test from "node:test";

import {
  collectHealthRows,
  type HealthContext,
} from "../../src/app/api/v1/models/health/healthUniverse.ts";

function context(): HealthContext {
  const connections = [{ id: "fixture", provider: "example" }];
  return {
    aliasToProviderId: { ex: "example" },
    providerIdToAlias: { example: "ex" },
    activeAliases: new Set(["ex"]),
    blockedProviders: new Set(),
    connections,
    includeAlias: true,
    providerModels: {},
    synced: { example: [{ id: "first" }, { id: "shared" }] },
    customMap: {
      example: [{ id: "shared" }, null, { id: 42 }, { id: "last" }],
      invalid: "not a list",
    },
    aliasBacked: [],
    modalities: [],
    emitsCanonicalFor: (id) => id === "example",
    connsFor: (id) => (id === "example" ? connections : []),
  };
}

test("health rows keep synced models before custom models and emit each alias pair once", () => {
  const ctx = context();
  assert.deepEqual(
    collectHealthRows(ctx).map((row) => row.id),
    ["ex/first", "example/first", "ex/shared", "example/shared", "ex/last", "example/last"]
  );
  ctx.includeAlias = false;
  assert.deepEqual(
    collectHealthRows(ctx).map((row) => row.id),
    ["example/first", "example/shared", "example/last"]
  );
});

test("both health registries skip inactive and blocked providers", () => {
  const ctx = context();
  ctx.activeAliases.clear();
  assert.deepEqual(collectHealthRows(ctx), []);
  ctx.activeAliases.add("example");
  ctx.blockedProviders.add("example");
  assert.deepEqual(collectHealthRows(ctx), []);
});

test("an empty synced list does not suppress custom models", () => {
  const ctx = context();
  ctx.synced.example = [];
  ctx.customMap.example = [{ id: "nested/model" }];
  assert.deepEqual(
    collectHealthRows(ctx).map(({ id, root }) => [id, root]),
    [
      ["ex/nested/model", "nested/model"],
      ["example/nested/model", "nested/model"],
    ]
  );
});
