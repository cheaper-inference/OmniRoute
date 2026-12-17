// #12724 — agy and antigravity catalogs must be derived from the shared base
// and stay identical until a per-surface delta is introduced.

import test from "node:test";
import assert from "node:assert/strict";

import {
  ANTIGRAVITY_SHARED_MODELS,
  buildSurfaceCatalog,
} from "../../open-sse/config/antigravitySharedModels.ts";
import {
  AGY_PUBLIC_MODELS,
  AGY_REQUEST_MODELS,
  isUserCallableAgyModelId,
} from "../../open-sse/config/agyModels.ts";
import { ANTIGRAVITY_PUBLIC_MODELS } from "../../open-sse/config/antigravityModelAliases.ts";

const serial = { concurrency: false };

// The base changes with upstream launches and removals, so the invariant is "non-empty,
// unique ids, carries the tiers the deltas below remove" — never a hard-coded size.
const BASE_SIZE = ANTIGRAVITY_SHARED_MODELS.length;

test("#12724 — shared base is non-empty with unique ids", serial, () => {
  assert.ok(BASE_SIZE >= 9);
  assert.equal(new Set(ANTIGRAVITY_SHARED_MODELS.map((m) => m.id)).size, BASE_SIZE);
  for (const id of ["gemini-3.7-flash-high", "gemini-3.7-flash-medium", "gemini-3.8-flash-high"]) {
    assert.ok(!ANTIGRAVITY_SHARED_MODELS.some((m) => m.id === id), `${id} must stay retired`);
  }
});

test("#12724 — agy accepts the shared base plus bare-effort selectors", serial, () => {
  const base = new Set(ANTIGRAVITY_SHARED_MODELS.map((m) => m.id));
  assert.deepEqual(
    AGY_REQUEST_MODELS.filter((m) => !base.has(m.id)).map((m) => m.id),
    [
      "gemini-4-hydrogen",
      "gemini-4-carbon",
      "gemini-4-neon",
      "claude-opus-5-5",
      "claude-sonnet-5-5",
    ]
  );
  assert.deepEqual(
    AGY_REQUEST_MODELS.filter((m) => base.has(m.id)),
    [...ANTIGRAVITY_SHARED_MODELS]
  );
  assert.deepEqual(AGY_PUBLIC_MODELS, ANTIGRAVITY_SHARED_MODELS);
});

test("#12724 — antigravity catalog equals shared base (empty delta)", serial, () => {
  assert.deepEqual([...ANTIGRAVITY_PUBLIC_MODELS], [...ANTIGRAVITY_SHARED_MODELS]);
});

test("#12724 — agy adds bare-effort ids the IDE surface does not carry", serial, () => {
  assert.ok(AGY_REQUEST_MODELS.some((m) => m.id === "gemini-4-hydrogen"));
  assert.ok(isUserCallableAgyModelId("gemini-4-hydrogen"));
  assert.ok(!AGY_PUBLIC_MODELS.some((m) => m.id === "gemini-4-hydrogen"));
  assert.ok(!ANTIGRAVITY_PUBLIC_MODELS.some((m) => m.id === "gemini-4-hydrogen"));
});

test("#12724 — buildSurfaceCatalog remove delta works", serial, () => {
  const subset = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS, {
    remove: ["gemini-4-hydrogen-high"],
  });
  assert.equal(subset.length, BASE_SIZE - 1);
  assert.ok(!subset.some((m) => m.id === "gemini-4-hydrogen-high"));
});

test("#12724 — buildSurfaceCatalog add delta works", serial, () => {
  const extended = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS, {
    add: [{ ...ANTIGRAVITY_SHARED_MODELS[0], id: "custom-model-v1", name: "Custom Model" }],
  });
  assert.equal(extended.length, BASE_SIZE + 1);
  assert.ok(extended.some((m) => m.id === "custom-model-v1"));
});

test("#12724 — buildSurfaceCatalog with both add and remove", serial, () => {
  const mixed = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS, {
    add: [{ ...ANTIGRAVITY_SHARED_MODELS[0], id: "custom-model-v1", name: "Custom Model" }],
    remove: ["gemini-4-hydrogen-high", "gemini-4-hydrogen-medium"],
  });
  assert.equal(mixed.length, BASE_SIZE - 2 + 1);
  assert.ok(!mixed.some((m) => m.id === "gemini-4-hydrogen-high"));
  assert.ok(mixed.some((m) => m.id === "custom-model-v1"));
});

test("#12724 — buildSurfaceCatalog returns frozen array", serial, () => {
  const result = buildSurfaceCatalog(ANTIGRAVITY_SHARED_MODELS);
  assert.ok(Object.isFrozen(result));
});
