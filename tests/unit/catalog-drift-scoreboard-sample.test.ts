import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import config from "../../config/quality/catalog-scoreboard/config.json" with { type: "json" };

globalThis.fetch = () => {
  throw new Error("network access in tests");
};

const { freezeSample } = await import("../../scripts/quality/catalog-drift/scoreboard.mjs");
const { loadManifest } = await import("../../scripts/quality/catalog-drift/manifest.mjs");
const samplePath = new URL("../../config/quality/catalog-scoreboard/sample.json", import.meta.url);
const manifestPath = new URL("../../scripts/quality/catalog-drift/manifest.json", import.meta.url);

type FrozenSample = {
  universe: string[];
  poolValues: Record<string, number>;
  seed: number;
  providers: { large: string[]; random: string[] };
  strata: { large: number; random: number };
};

const byCodeUnit = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

test("the shipped sample is public and reproducible from its own universe", () => {
  const sample: FrozenSample = JSON.parse(readFileSync(samplePath, "utf8"));
  const { universe, poolValues, seed, providers, strata } = sample;
  const universeIds = new Set(universe);

  assert.equal(seed, 20261118);
  assert.equal(seed, config.seed);
  assert.deepEqual(universe, [...universe].sort(byCodeUnit));
  assert.equal(universeIds.size, universe.length);
  assert.ok(universe.length >= 40);
  assert.deepEqual(
    freezeSample({ universe, poolValues, seed, largeCount: 24, sampleSize: 40 }),
    providers
  );
  assert.equal(strata.large, providers.large.length);
  assert.equal(strata.random, providers.random.length);
  for (const id of [...providers.large, ...providers.random]) {
    assert.ok(universeIds.has(id), `Sampled provider outside the universe: ${id}`);
  }
  for (const id of providers.large) {
    assert.ok(poolValues[id] > 0, `Large provider without a positive pool: ${id}`);
  }
  assert.equal("catalogProviders" in sample, false);
});

test("every model-list provider of the scoreboard has a live stats probe", () => {
  const manifest = loadManifest(manifestPath);
  for (const provider of config.modelListProviders) {
    const probes = manifest.probes.filter(
      (probe) =>
        probe.provider === provider &&
        (probe.type === "model-list" ||
          (probe.type === "json-assert" &&
            probe.assertions?.some(({ op }) => op === "includesCatalogIds")))
    );
    assert.equal(probes.length, 1, `Expected exactly one stats probe for ${provider}`);
  }
  assert.equal(config.modelListProviders.includes("llm7"), false);
});
