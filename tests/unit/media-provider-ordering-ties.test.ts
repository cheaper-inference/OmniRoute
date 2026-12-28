import assert from "node:assert/strict";
import test from "node:test";

import { toProviderModels } from "../../src/app/(dashboard)/dashboard/cache/media/mediaProviderModels.ts";

test("media providers break equivalent display names by ID without changing routing order", () => {
  const registry = {
    "fixture-z": { id: "Studio 2", models: [{ id: "render", name: "Render" }] },
    "fixture-b": { id: "Studio 10", models: [] },
    "fixture-a": { id: "studio 2", models: [{ id: "render", name: "Render" }] },
  };

  const groups = toProviderModels(registry);
  assert.deepEqual(
    groups.map((group) => group.id),
    ["fixture-a", "fixture-z", "fixture-b"]
  );
  assert.deepEqual(
    groups.flatMap((group) => group.models.map((model) => model.id)),
    ["fixture-a/render", "fixture-z/render"]
  );
  assert.deepEqual(Object.keys(registry), ["fixture-z", "fixture-b", "fixture-a"]);
  assert.equal(registry["fixture-z"].models[0].id, "render");
});

test("a media provider without metadata or a display name uses its registry key", () => {
  assert.deepEqual(toProviderModels({ "fixture-unnamed": { id: "", models: [] } }), [
    { id: "fixture-unnamed", name: "fixture-unnamed", models: [] },
  ]);
});
