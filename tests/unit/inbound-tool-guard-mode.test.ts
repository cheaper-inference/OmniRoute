import assert from "node:assert/strict";
import test from "node:test";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";
import { resolveFeatureFlag } from "../../src/shared/utils/featureFlags.ts";
import {
  removeFeatureFlagOverride,
  setFeatureFlagOverride,
} from "../../src/lib/db/featureFlags.ts";

import { closeDbInstance } from "../../src/lib/db/core.ts";

const key = "INBOUND_TOOL_GUARD_MODE";

test("inbound tool policy is a separate default-off runtime security setting", () => {
  const entries = FEATURE_FLAG_DEFINITIONS.filter((entry) => entry.key === key);
  assert.equal(entries.length, 1);
  const [flag] = entries;
  assert.equal(flag.category, "security");
  assert.equal(flag.type, "enum");
  assert.deepEqual(flag.enumValues, ["off", "monitor", "block", "neutralize"]);
  assert.equal(flag.defaultValue, "off");
  assert.equal(flag.requiresRestart, false);
  const agent = FEATURE_FLAG_DEFINITIONS.find((entry) => entry.key === "AGENT_GUARD_MODE");
  assert.deepEqual(agent?.enumValues, ["off", "monitor", "block"]);
  assert.equal(agent?.defaultValue, "off");
});

test("inbound mode honors database overrides before environment and default", () => {
  const previous = process.env[key];
  try {
    delete process.env[key];
    assert.equal(resolveFeatureFlag(key), "off");
    process.env[key] = "monitor";
    assert.equal(resolveFeatureFlag(key), "monitor");
    for (const mode of ["block", "neutralize", "off"]) {
      setFeatureFlagOverride(key, mode);
      assert.equal(resolveFeatureFlag(key), mode);
    }
    assert.throws(() => setFeatureFlagOverride(key, "enforce"), /Invalid value/);
    assert.equal(resolveFeatureFlag(key), "off");
    removeFeatureFlagOverride(key);
    assert.equal(resolveFeatureFlag(key), "monitor");
  } finally {
    try {
      removeFeatureFlagOverride(key);
    } finally {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
      closeDbInstance();
    }
  }
});
