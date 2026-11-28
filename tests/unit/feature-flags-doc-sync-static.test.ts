import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";
import {
  catalogRowMismatches,
  catalogStructureProblems,
  missingCatalogRows,
  parseFlagCatalog,
  unknownCatalogRows,
} from "../helpers/featureFlagCatalogInvariants.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..", "..");

/**
 * docs/reference/FEATURE_FLAGS.md promises that its catalog matches
 * FEATURE_FLAG_DEFINITIONS "1:1". Keep that promise checkable: every flag the
 * code defines must be a table row with the same type and default, every table
 * row must be a real flag, and the catalog has one row per flag and one heading
 * per category. The document states no flag total, so a pull request that adds
 * a flag adds a row and edits no number.
 */
const doc = readFileSync(join(root, "docs/reference/FEATURE_FLAGS.md"), "utf8");
const catalog = parseFlagCatalog(doc);

test("every defined feature flag has a catalog row in FEATURE_FLAGS.md", () => {
  const missing = missingCatalogRows(FEATURE_FLAG_DEFINITIONS, catalog);
  assert.deepEqual(
    missing,
    [],
    `flags defined in featureFlagDefinitions.ts but absent from the doc: ${missing.join(", ")}`
  );
});

test("every catalog row in FEATURE_FLAGS.md is a defined feature flag", () => {
  const extra = unknownCatalogRows(FEATURE_FLAG_DEFINITIONS, catalog);
  assert.deepEqual(
    extra,
    [],
    `doc rows that are not feature flags (env-only knobs belong in ENVIRONMENT.md): ${extra.join(", ")}`
  );
});

test("catalog rows carry the code's category, type, default and restart hint", () => {
  assert.deepEqual(catalogRowMismatches(FEATURE_FLAG_DEFINITIONS, catalog), []);
});

test("the catalog has one row per flag, one heading per category and no hand-written total", () => {
  assert.ok(catalog.rows.length > 0, "the catalog rows were not parsed");
  assert.deepEqual(catalogStructureProblems(FEATURE_FLAG_DEFINITIONS, doc), []);
});
