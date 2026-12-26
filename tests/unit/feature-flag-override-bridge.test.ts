import test from "node:test";
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

test("feature-flag fallback caches reads per DB handle", async () => {
  const globalRecord = globalThis as unknown as { __omnirouteDb?: unknown };
  const previousDb = globalRecord.__omnirouteDb;
  try {
    let prepares = 0;
    const db = {
      prepare: () => {
        prepares++;
        return { get: () => ({ value: "true" }) };
      },
    };
    globalRecord.__omnirouteDb = db;
    const bridge = await import(
      `${pathToFileURL(join(ROOT, "src/shared/utils/featureFlagOverrideBridge.ts")).href}?isolated=${Date.now()}-${Math.random()}`
    );

    assert.equal(bridge.getFeatureFlagOverrideValue("REQUIRE_API_KEY"), "true");
    assert.equal(bridge.getFeatureFlagOverrideValue("REQUIRE_API_KEY"), "true");
    assert.equal(prepares, 1, "repeated reads of one flag use the fallback cache");
    assert.equal(bridge.getFeatureFlagOverrideValue("MODEL_CATALOG_INCLUDE_NAMES"), "true");
    assert.equal(prepares, 2, "each flag key is fetched once, not per read");

    globalRecord.__omnirouteDb = {
      prepare: () => ({
        get: () => ({ value: "changed" }),
      }),
    };
    assert.equal(bridge.getFeatureFlagOverrideValue("REQUIRE_API_KEY"), "changed");
  } finally {
    if (previousDb === undefined) delete globalRecord.__omnirouteDb;
    else globalRecord.__omnirouteDb = previousDb;
  }
});

test("feature-flag fallback propagates storage errors instead of returning no override", async () => {
  const globalRecord = globalThis as unknown as { __omnirouteDb?: unknown };
  const previousDb = globalRecord.__omnirouteDb;
  try {
    delete globalRecord.__omnirouteDb;
    const bridge = await import(
      `${pathToFileURL(join(ROOT, "src/shared/utils/featureFlagOverrideBridge.ts")).href}?isolated=${Date.now()}-${Math.random()}`
    );

    // No DB handle during cold boot: absence is an absent override, not an error.
    assert.equal(bridge.getFeatureFlagOverrideValue("REQUIRE_API_KEY"), undefined);

    globalRecord.__omnirouteDb = {
      prepare: () => ({
        get: () => ({ value: "true" }),
      }),
    };
    assert.equal(bridge.getFeatureFlagOverrideValue("REQUIRE_API_KEY"), "true");

    globalRecord.__omnirouteDb = {
      prepare: () => ({
        get: () => {
          throw new Error("storage offline");
        },
      }),
    };
    assert.throws(
      () => bridge.getFeatureFlagOverrideValue("REQUIRE_API_KEY"),
      /storage offline/,
      "storage failures must reach fail-closed callers, not read as no override"
    );
  } finally {
    if (previousDb === undefined) delete globalRecord.__omnirouteDb;
    else globalRecord.__omnirouteDb = previousDb;
  }
});
