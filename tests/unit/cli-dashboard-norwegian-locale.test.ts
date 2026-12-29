import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

import { resetForTests, setLocale, t } from "../../bin/cli/i18n.mjs";
import { LOCALES, LOCALE_ALIASES } from "../../src/i18n/config.ts";
import { detectBrowserLocale } from "../../src/i18n/detectBrowserLocale.ts";

const require = createRequire(import.meta.url);
const no = require("../../bin/cli/locales/no.json");

// Systems and browsers name Norwegian by its written form, Bokmål (`nb`) or Nynorsk (`nn`), while
// the catalog is `no`.

test("the CLI speaks Norwegian on a Bokmål or Nynorsk system", () => {
  try {
    for (const tag of ["nb_NO.UTF-8", "nn_NO.UTF-8", "nb", "nn"]) {
      setLocale(tag);
      assert.equal(t("common.cancelled"), no.common.cancelled, tag);
    }
  } finally {
    resetForTests();
  }
});

test("a browser set to Bokmål or Nynorsk gets the Norwegian dashboard", () => {
  for (const tag of ["nb-NO", "nn-NO", "nb", "nn"]) {
    assert.equal(detectBrowserLocale([tag, "en-US"], LOCALES, LOCALE_ALIASES), "no", tag);
  }
});
