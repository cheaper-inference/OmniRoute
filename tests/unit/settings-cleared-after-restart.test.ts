/**
 * Clearing a setting must reach requests, even as the first change after a restart.
 *
 * The standalone build runs two copies of `runtimeSettings.ts`. Startup applies the saved
 * settings through one, and the dashboard saves through the other. The values are shared, but each
 * copy keeps its own "last applied" snapshot, so the dashboard copy starts from the defaults and
 * sees no difference when a setting is cleared.
 */
import test from "node:test";
import assert from "node:assert/strict";

import * as startupCopy from "../../src/lib/config/runtimeSettings.ts";
import { isCliCompatEnabled } from "../../open-sse/config/cliFingerprints.ts";
import { getProviderErrorRuleMatch } from "../../open-sse/config/providerErrorRules.ts";
import { isAccountDeactivated } from "../../open-sse/services/accountFallback.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

// The query string gives this import its own module instance.
const secondCopy = "../../src/lib/config/runtimeSettings.ts?copy=dashboard";
const dashboardCopy = (await import(secondCopy)) as typeof startupCopy;

/** Startup applies `saved`; then the dashboard, which has applied nothing yet, saves `next`. */
async function restartThenSave(saved: Record<string, unknown>, next: Record<string, unknown>) {
  dashboardCopy.resetRuntimeSettingsStateForTests();
  await startupCopy.applyRuntimeSettings(saved, { force: true, source: "startup" });
  await dashboardCopy.applyRuntimeSettings(next, { source: "settings:update" });
}

test.after(async () => {
  await startupCopy.applyRuntimeSettings({}, { force: true, source: "startup" });
  resetDbInstance();
});

test("the two imports are separate copies", () => {
  assert.notEqual(dashboardCopy.applyRuntimeSettings, startupCopy.applyRuntimeSettings);
});

test("turning the last CLI fingerprint off", async () => {
  await restartThenSave({ cliCompatProviders: ["codex"] }, { cliCompatProviders: ["codex"] });
  assert.equal(isCliCompatEnabled("codex"), true);

  await restartThenSave({ cliCompatProviders: ["codex"] }, { cliCompatProviders: [] });
  assert.equal(isCliCompatEnabled("codex"), false);
});

test("removing the last banned keyword", async () => {
  const keyword = "this workspace was closed by the provider";
  await restartThenSave({ customBannedSignals: [keyword] }, { customBannedSignals: [keyword] });
  assert.equal(isAccountDeactivated(keyword), true);

  await restartThenSave({ customBannedSignals: [keyword] }, { customBannedSignals: [] });
  assert.equal(isAccountDeactivated(keyword), false);
});

test("removing the last provider error rule", async () => {
  const providerErrorRules = {
    "test-provider": [{ status: 429, scope: "connection", cooldownMs: 60_000 }],
  };
  const cooldown = () => getProviderErrorRuleMatch("test-provider", 429, null, "slow down");

  await restartThenSave({ providerErrorRules }, { providerErrorRules });
  assert.equal(cooldown()?.cooldownMs, 60_000);

  await restartThenSave({ providerErrorRules }, { providerErrorRules: {} });
  assert.equal(cooldown(), null);
});

test("removing the last provider default cooldown", async () => {
  const providerErrorDefaults = { "test-provider": { cooldownMs: 60_000 } };
  const cooldown = () => getProviderErrorRuleMatch("test-provider", 429, null, "slow down");

  await restartThenSave({ providerErrorDefaults }, { providerErrorDefaults });
  assert.equal(cooldown()?.cooldownMs, 60_000);

  await restartThenSave({ providerErrorDefaults }, { providerErrorDefaults: {} });
  assert.equal(cooldown(), null);
});
