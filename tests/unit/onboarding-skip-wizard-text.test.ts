import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// With no password set, "Skip wizard" also turns the login requirement off. The button says so.
test("the skip-wizard button says that login is turned off when there is no password", () => {
  const en = JSON.parse(
    readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
  );
  assert.match(en.onboarding.skipWizard, /no password/i);
  assert.match(en.onboarding.skipWizard, /login is turned off/i);
});
