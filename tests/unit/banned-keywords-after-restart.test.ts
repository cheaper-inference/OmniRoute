/**
 * Saved banned keywords must reach requests after a restart.
 *
 * The standalone build bundles a module once per module graph: startup fills one copy and
 * `/v1/*` requests read another. With a module-level `let`, the saved value is missing from the
 * request copy until some setting is saved. Each test fills one copy through
 * `applyRuntimeSettings()`, as startup does, and reads a second copy of the same file.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { applyRuntimeSettings } from "../../src/lib/config/runtimeSettings.ts";
import * as startupCopy from "../../open-sse/services/accountFallback.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

// The query string gives this import its own module instance.
const secondCopy = "../../open-sse/services/accountFallback.ts?copy=request";
const requestCopy = (await import(secondCopy)) as typeof startupCopy;

const startup = (settings: Record<string, unknown>) =>
  applyRuntimeSettings(settings, { force: true, source: "startup" });

test.beforeEach(() => startup({}));

test.after(async () => {
  await startup({});
  resetDbInstance();
});

const KEYWORD = "this workspace was closed by the provider";

test("the two imports are separate copies", () => {
  assert.notEqual(requestCopy.isAccountDeactivated, startupCopy.isAccountDeactivated);
});

test("requests recognise a saved keyword after a restart", async () => {
  assert.equal(requestCopy.isAccountDeactivated(KEYWORD), false);

  await startup({ customBannedSignals: [KEYWORD] });
  assert.equal(requestCopy.isAccountDeactivated(`Error: ${KEYWORD}.`), true);
  assert.equal(requestCopy.isAccountDeactivated("rate limit reached"), false);
});

test("removing a keyword clears it for requests too", async () => {
  await startup({ customBannedSignals: [KEYWORD] });
  await startup({ customBannedSignals: [] });
  assert.equal(requestCopy.isAccountDeactivated(KEYWORD), false);
});

test("nothing saved keeps only the built-in signals", () => {
  assert.deepEqual(requestCopy.getMergedBannedSignals(), requestCopy.ACCOUNT_DEACTIVATED_SIGNALS);
});
