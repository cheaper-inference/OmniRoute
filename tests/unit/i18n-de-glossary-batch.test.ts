import test from "node:test";
import assert from "node:assert/strict";

import { normalizeLocaleText } from "../../scripts/i18n/glossary-normalize.mjs";
import { translateString } from "../../scripts/i18n/lib/translate-backend.mjs";

// KEA-9362 keeps one German word for "batch": "Batch" (tests/unit/de-locale-kea-9362.test.ts).
// The nightly derived refresh translates new English keys with Google, which rendered
// combos.builderBatchOnlyModel ("Batch only") as "Nur Charge" on 2026-12-11 and turned that test
// red on the refresh pull request. scripts/i18n/glossary/de.json maps "Charge" back to "Batch".

const GERMAN = { code: "de", name: "German", english: "German", native: "Deutsch" };

test("the German glossary turns a machine-translated 'Charge' into 'Batch'", () => {
  assert.equal(normalizeLocaleText("Nur Charge", "de"), "Nur Batch");
  assert.equal(normalizeLocaleText("Alle Chargen löschen", "de"), "Alle Batches löschen");
});

test("'Batch only' translated through the Google path never comes out as 'Charge'", async () => {
  const backend = {
    engine: "google",
    googleStrings: async (texts: string[]) => texts.map(() => "Nur Charge"),
  };
  const out = await translateString("Batch only", GERMAN, backend);
  assert.equal(out, "Nur Batch");
  assert.doesNotMatch(out, /Charge/);
});

// In #24167 logExport.fieldBatchSize ("Batch size") came out as "Chargengröße". The compound is one
// word, so the rule for "Charge" does not reach it.
test("compound words for batch keep 'Batch' too", async () => {
  assert.equal(normalizeLocaleText("Chargengröße", "de"), "Batchgröße");
  assert.equal(normalizeLocaleText("Chargengrößen", "de"), "Batchgrößen");
  assert.equal(normalizeLocaleText("Chargenverarbeitung", "de"), "Batch-Verarbeitung");
  const backend = {
    engine: "google",
    googleStrings: async (texts: string[]) => texts.map(() => "Chargengröße"),
  };
  assert.equal(await translateString("Batch size", GERMAN, backend), "Batchgröße");
});

test("whole words only: words that merely contain 'Charge' are left alone", () => {
  for (const text of ["may incur charges", "Chargeback-Gebühren"]) {
    assert.equal(normalizeLocaleText(text, "de"), text);
  }
});
