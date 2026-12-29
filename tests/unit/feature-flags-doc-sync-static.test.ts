import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";
import {
  catalogRowMismatches,
  duplicates,
  handWrittenFlagTotals,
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
  const perCategory = (categories: string[]) => {
    const counts: Record<string, number> = {};
    for (const category of categories) counts[category] = (counts[category] ?? 0) + 1;
    return counts;
  };
  const codeCategories = FEATURE_FLAG_DEFINITIONS.map((d) => d.category as string);
  const categoriesInUse = [...new Set(codeCategories)].sort();

  assert.ok(catalog.rows.length > 0, "the catalog rows were not parsed");
  assert.equal(
    catalog.rows.length,
    FEATURE_FLAG_DEFINITIONS.length,
    "the catalog must have one row per defined flag"
  );
  assert.deepEqual(
    duplicates(catalog.rows.map((row) => row.key)),
    [],
    "flags with more than one catalog row"
  );
  assert.deepEqual(
    perCategory(catalog.rows.map((row) => row.category)),
    perCategory(codeCategories),
    "catalog rows under each category heading vs flags the code puts in that category"
  );
  assert.deepEqual(
    [...catalog.headings].sort(),
    categoriesInUse,
    "the catalog must have exactly one heading per category the code uses"
  );
  assert.equal(
    catalog.statedCategoryCount,
    categoriesInUse.length,
    "the '<N> categories' claim of the catalog intro vs the categories the code uses"
  );
  assert.deepEqual(
    handWrittenFlagTotals(doc),
    [],
    "the document must not state a flag total: it is derived from the definitions"
  );
});
