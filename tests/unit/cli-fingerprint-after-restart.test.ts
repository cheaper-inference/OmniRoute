/**
 * The saved CLI fingerprint choice must reach requests after a restart.
 *
 * The standalone build bundles a module once per module graph: startup fills one copy and
 * `/v1/*` requests read another. With a module-level `let`, the saved value is missing from the
 * request copy until some setting is saved. Each test fills one copy through
 * `applyRuntimeSettings()`, as startup does, and reads a second copy of the same file.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { applyRuntimeSettings } from "../../src/lib/config/runtimeSettings.ts";
import * as startupCopy from "../../open-sse/config/cliFingerprints.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

// The query string gives this import its own module instance.
const secondCopy = "../../open-sse/config/cliFingerprints.ts?copy=request";
const requestCopy = (await import(secondCopy)) as typeof startupCopy;

const startup = (settings: Record<string, unknown>) =>
  applyRuntimeSettings(settings, { force: true, source: "startup" });

test.beforeEach(() => startup({}));

test.after(async () => {
  await startup({});
  resetDbInstance();
});

test("the two imports are separate copies", () => {
  assert.notEqual(requestCopy.isCliCompatEnabled, startupCopy.isCliCompatEnabled);
});

test("requests follow the saved choice after a restart", async () => {
  assert.equal(requestCopy.isCliCompatEnabled("codex"), false);

  await startup({ cliCompatProviders: ["codex", "copilot"] });
  assert.equal(requestCopy.isCliCompatEnabled("codex"), true);
  assert.equal(requestCopy.isCliCompatEnabled("github"), true);
  assert.equal(requestCopy.isCliCompatEnabled("claude"), false);
});

test("turning a provider off clears it for requests too", async () => {
  await startup({ cliCompatProviders: ["codex"] });
  await startup({ cliCompatProviders: [] });
  assert.equal(requestCopy.isCliCompatEnabled("codex"), false);
});

test("nothing saved leaves every toggle off", () => {
  assert.deepEqual(requestCopy.getCliCompatProviders(), []);
});
