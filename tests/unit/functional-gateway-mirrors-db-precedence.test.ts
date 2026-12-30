import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("gateway-mirror-settings-");
test.after(cleanup);
const { setFeatureFlagOverride, removeFeatureFlagOverride } =
  await import("../../src/lib/db/featureFlags.ts");
const {
  getFunctionalGatewayGlobalState,
  isFunctionalGatewayGlobalEnabled,
  getFunctionalGatewayModelSetting,
  getFunctionalGatewayProviderSetting,
  setFunctionalGatewayModelSetting,
  setFunctionalGatewayProviderSetting,
} = await import("../../src/lib/db/functionalGatewayMirrors.ts");

test("forcing mirrors on leaves the stored preference intact when the environment changes", (t) => {
  const key = "EXPOSE_FUNCTIONAL_GATEWAY_MIRRORS";
  const original = process.env[key];
  t.after(() => {
    if (original === undefined) delete process.env[key];
    else process.env[key] = original;
  });

  setFeatureFlagOverride(key, "false");
  for (const value of ["1", "true"]) {
    process.env[key] = value;
    assert.deepEqual(getFunctionalGatewayGlobalState(), { enabled: true, source: "env" });
    assert.equal(isFunctionalGatewayGlobalEnabled(), true);
  }
  delete process.env[key];
  assert.deepEqual(getFunctionalGatewayGlobalState(), { enabled: false, source: "db" });
  assert.equal(isFunctionalGatewayGlobalEnabled(), false);

  process.env[key] = "0";
  setFeatureFlagOverride(key, "true");
  assert.deepEqual(getFunctionalGatewayGlobalState(), { enabled: true, source: "db" });
  removeFeatureFlagOverride(key);
  assert.deepEqual(getFunctionalGatewayGlobalState(), { enabled: false, source: "default" });
});

test("clearing a nested model override preserves its provider setting", () => {
  const model = "example/group/model";
  setFunctionalGatewayProviderSetting("example", "on");
  setFunctionalGatewayModelSetting(model, "off");
  assert.equal(getFunctionalGatewayModelSetting(model), "off");
  setFunctionalGatewayModelSetting(model, null);
  assert.equal(getFunctionalGatewayModelSetting(model), null);
  assert.equal(getFunctionalGatewayProviderSetting("example"), "on");
});
