import assert from "node:assert/strict";
import { test } from "node:test";

import { detectBrowserLocale } from "../../src/i18n/detectBrowserLocale.ts";

test("empty browser preferences and aliases for unavailable locales yield to the next match", () => {
  const aliases = { phi: ["fil"], "uk-UA": ["uk"] };
  assert.equal(detectBrowserLocale(["", "fil-PH", "UK", "en"], ["en", "uk-UA"], aliases), "uk-UA");
  assert.equal(detectBrowserLocale(["", "fil-PH"], ["en"], aliases), null);
});

test("Hong Kong and Macau use regional preference order when Traditional Chinese is unavailable", () => {
  for (const tag of ["zh-HK", "zh-MO"]) {
    assert.equal(detectBrowserLocale([tag, "en"], ["en", "zh-SG", "zh-CN"]), "zh-SG");
    assert.equal(detectBrowserLocale([tag, "en"], ["en"]), "en");
  }
});
