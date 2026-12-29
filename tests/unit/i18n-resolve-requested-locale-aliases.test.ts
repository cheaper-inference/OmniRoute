import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveRequestedLocale } from "../../src/i18n/resolveRequestedLocale.ts";

test("a saved alias for an unavailable locale uses the configured fallback", () => {
  const aliases = { "fr-CA": ["fr"] };
  assert.equal(resolveRequestedLocale("FR", ["en", "de"], aliases, "de"), "de");
});

test("an unavailable regional alias does not hide a later supported target", () => {
  const aliases = { "fr-CA": ["fr"], "fr-FR": ["fr"] };
  assert.equal(resolveRequestedLocale("FR", ["en", "fr-FR"], aliases, "en"), "fr-FR");
  assert.equal(resolveRequestedLocale("FR", ["en", "fr-FR", "fr"], aliases, "en"), "fr");
});
