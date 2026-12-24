import assert from "node:assert/strict";
import test from "node:test";
import { createComboSchema, updateComboSchema } from "../../src/shared/validation/schemas/combo.ts";
import {
  comboWithCapabilityRouteSteps,
  normalizeComboCapabilityRoutes,
  summarizeCapabilityRoutes,
} from "../../src/lib/combos/capabilityRoutes.ts";

test("combo schemas accept independent capability plans", () => {
  const input = {
    name: "multi-surface",
    models: ["openai/gpt-4o"],
    strategy: "priority",
    routes: {
      chat: { models: ["openai/gpt-4o"], strategy: "priority" },
      music: {
        models: ["elevenlabs/music_v1", "vertex/lyria-002"],
        strategy: "round-robin",
        config: { maxRetries: 0 },
      },
    },
  };
  assert.equal(createComboSchema.safeParse(input).success, true);
  assert.equal(updateComboSchema.safeParse({ routes: input.routes }).success, true);
});

test("combo schemas reject unknown capabilities and empty plans", () => {
  assert.equal(
    updateComboSchema.safeParse({ routes: { unknown: { models: ["openai/gpt-4o"] } } }).success,
    false
  );
  assert.equal(
    updateComboSchema.safeParse({ routes: { music: { models: [], strategy: "priority" } } })
      .success,
    false
  );
  assert.equal(
    updateComboSchema.safeParse({
      routes: { music: { models: ["elevenlabs/music_v1"], strategy: "fusion" } },
    }).success,
    false
  );
});

test("normalization preserves account pins and exposes route refs to DAG validation", () => {
  const routes = normalizeComboCapabilityRoutes(
    {
      search: {
        strategy: "fill-first",
        models: [
          { kind: "combo-ref", comboName: "search-child" },
          { providerId: "tavily-search", model: "web", connectionId: "account-a" },
        ],
      },
    },
    { comboName: "root", allCombos: [{ name: "search-child" }] as never }
  );
  assert.equal(routes?.search?.models[1].kind, "model");
  assert.equal(
    routes?.search?.models[1].kind === "model" && routes.search.models[1].connectionId,
    "account-a"
  );
  const combined = comboWithCapabilityRouteSteps({
    name: "root",
    models: ["openai/gpt-4o"],
    routes,
  });
  assert.equal(combined.models.length, 3);
});

test("the card summary lists routes that hold targets, skipping chat and empty routes (#23977)", () => {
  assert.deepEqual(
    summarizeCapabilityRoutes({
      chat: { models: ["openai/gpt-4o"], strategy: "priority" },
      search: { models: ["tavily-search", "brave-search"], strategy: "priority" },
      "web-fetch": { models: [], strategy: "priority" },
    }),
    [
      { endpoint: "search", targetCount: 2 },
      // An empty route is not a target; nothing about it belongs on the card.
    ]
  );
  // A routes-only combo (empty Chat plan) is exactly what the card must describe.
  assert.deepEqual(
    summarizeCapabilityRoutes({
      search: { models: [{ providerId: "tavily-search", model: "web" }] },
    }),
    [{ endpoint: "search", targetCount: 1 }]
  );
  assert.deepEqual(summarizeCapabilityRoutes(undefined), []);
  assert.deepEqual(summarizeCapabilityRoutes({ search: { models: [] } }), []);
});
