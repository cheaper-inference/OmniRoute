import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("virtual-lanes-boot-");
test.after(cleanup);
const {
  ADAPTIVE_VIRTUAL_LANES_FLAG_KEY: key,
  resolveAdaptiveVirtualLanesFlag,
  warmAdaptiveVirtualLanesIntoRuntime,
} = await import("../../src/lib/admissionVirtualLanes.ts");
const { setFeatureFlagOverride, removeFeatureFlagOverride } =
  await import("../../src/lib/db/featureFlags.ts");
const { getAdaptiveAdmissionRuntime, resetAdaptiveAdmissionRuntimeForTests } =
  await import("../../open-sse/services/admission/runtime.ts");

test("boot replaces the runtime only for a persisted virtual lane override", async (t) => {
  const previous = process.env[key];
  t.after(() => {
    resetAdaptiveAdmissionRuntimeForTests();
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  });

  process.env[key] = "";
  const initial = getAdaptiveAdmissionRuntime();
  setFeatureFlagOverride(key, "yes");
  assert.deepEqual(resolveAdaptiveVirtualLanesFlag(), { enabled: true, source: "db" });
  assert.equal(await warmAdaptiveVirtualLanesIntoRuntime(), true);
  const warmed = getAdaptiveAdmissionRuntime();
  assert.notEqual(warmed, initial);
  assert.equal(process.env[key], "");

  process.env[key] = "0";
  assert.deepEqual(resolveAdaptiveVirtualLanesFlag(), { enabled: false, source: "env" });
  assert.equal(await warmAdaptiveVirtualLanesIntoRuntime(), false);
  assert.equal(getAdaptiveAdmissionRuntime(), warmed);

  delete process.env[key];
  removeFeatureFlagOverride(key);
  assert.deepEqual(resolveAdaptiveVirtualLanesFlag(), { enabled: false, source: "default" });
  assert.equal(await warmAdaptiveVirtualLanesIntoRuntime(), false);
  assert.equal(getAdaptiveAdmissionRuntime(), warmed);
});
