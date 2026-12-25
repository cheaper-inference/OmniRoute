import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { FeatureFlagDefinition } from "../../src/shared/constants/featureFlagTypes.ts";

/**
 * Structural invariants of the feature-flag registry and of its catalog in
 * docs/reference/FEATURE_FLAGS.md.
 *
 * None of them knows how many flags exist. A pull request that adds a flag adds a
 * definition and a catalog row and edits no total, so two such pull requests can land
 * together without one making the other's numbers wrong. Every function returns the
 * problems it found; an empty list means the invariant holds.
 */

export interface FlagCatalogRow {
  key: string;
  type: string;
  defaultValue: string;
  restart: boolean;
  category: string;
}

export interface FlagCatalog {
  rows: FlagCatalogRow[];
  /** Category headings of the catalog, lower-cased, in document order. */
  headings: string[];
  /** The "<N> categories" claim of the catalog intro, or null when it has none. */
  statedCategoryCount: number | null;
}

export interface FlagModule {
  file: string;
  exports: Record<string, unknown>;
}

const CONSTANTS_DIR = fileURLToPath(new URL("../../src/shared/constants/", import.meta.url));
const CATALOG_START = "## Flag Catalog";
const CATALOG_END = "## Toggling Flags";
const REQUIRED_TEXT_FIELDS = ["label", "description", "descriptionI18nKey"] as const;

export function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) repeated.add(value);
    seen.add(value);
  }
  return [...repeated];
}

/** Duplicate keys and definitions that lack a required field. */
export function registryProblems(defs: FeatureFlagDefinition[]): string[] {
  const problems = duplicates(defs.map((d) => d.key)).map((key) => `${key}: defined twice`);
  for (const def of defs) {
    const fields = def as unknown as Record<string, unknown>;
    if (typeof def.key !== "string" || !/^[A-Z][A-Z0-9_]*$/.test(def.key)) {
      problems.push(`${String(def.key)}: key is not UPPER_SNAKE_CASE`);
    }
    for (const field of REQUIRED_TEXT_FIELDS) {
      const value = fields[field];
      if (typeof value !== "string" || !value.trim()) problems.push(`${def.key}: no ${field}`);
    }
    if (typeof def.defaultValue !== "string") problems.push(`${def.key}: no defaultValue`);
    if (typeof def.requiresRestart !== "boolean") problems.push(`${def.key}: no requiresRestart`);
  }
  return problems;
}

function isFlagDefinition(value: unknown): value is FeatureFlagDefinition {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const fields = value as Record<string, unknown>;
  return typeof fields.key === "string" && typeof fields.descriptionI18nKey === "string";
}

/** Every flag definition a module exports, alone or inside an exported list. */
export function exportedFlagDefinitions(exports: Record<string, unknown>): FeatureFlagDefinition[] {
  const found: FeatureFlagDefinition[] = [];
  for (const value of Object.values(exports)) {
    if (Array.isArray(value)) found.push(...value.filter(isFlagDefinition));
    else if (isFlagDefinition(value)) found.push(value);
  }
  return found;
}

/** The distinct flag keys the modules export between them: the total, as a sum of the parts. */
export function flagKeysAcrossModules(modules: FlagModule[]): Set<string> {
  const keys = new Set<string>();
  for (const mod of modules) {
    for (const def of exportedFlagDefinitions(mod.exports)) keys.add(def.key);
  }
  return keys;
}

/**
 * Definitions a flag module exports that never reach the registry: a module nobody
 * imports, or an import or a spread lost while resolving a merge conflict.
 */
export function unregisteredFlagProblems(
  defs: FeatureFlagDefinition[],
  modules: FlagModule[]
): string[] {
  const registered = new Set(defs.map((d) => d.key));
  const problems: string[] = [];
  for (const mod of modules) {
    for (const def of exportedFlagDefinitions(mod.exports)) {
      if (!registered.has(def.key)) {
        problems.push(`${def.key}: exported by ${mod.file} but absent from the registry`);
      }
    }
  }
  return problems;
}

/**
 * Imports every flag module of src/shared/constants (file name contains "featureFlag") and every
 * one-flag file of src/shared/constants/featureFlags/ (listed as "featureFlags/<KEY>.ts").
 */
export async function loadFlagModules(constantsDir = CONSTANTS_DIR): Promise<FlagModule[]> {
  const flagsDir = path.join(constantsDir, "featureFlags");
  const perFlagFiles = fs.existsSync(flagsDir)
    ? fs
        .readdirSync(flagsDir)
        .filter((file) => file.endsWith(".ts"))
        .map((file) => `featureFlags/${file}`)
    : [];
  const files = [
    ...fs
      .readdirSync(constantsDir)
      .filter((file) => /featureflag/i.test(file) && file.endsWith(".ts")),
    ...perFlagFiles,
  ].sort();
  const modules: FlagModule[] = [];
  for (const file of files) {
    const exports = await import(pathToFileURL(path.join(constantsDir, file)).href);
    modules.push({ file, exports });
  }
  return modules;
}

export function parseFlagCatalog(doc: string): FlagCatalog {
  const catalog = doc.slice(doc.indexOf(CATALOG_START), doc.indexOf(CATALOG_END));
  const rows: FlagCatalogRow[] = [];
  const headings: string[] = [];
  let category = "";
  for (const line of catalog.split("\n")) {
    const heading = line.match(/^### (\w+)/);
    if (heading) {
      category = heading[1].toLowerCase();
      headings.push(category);
      continue;
    }
    // `\r?` keeps this working on a Windows checkout (`core.autocrlf=true`):
    // `(.*)$` without the `m` flag cannot cross the CRLF's trailing `\r`, so
    // the row would silently fail to parse and every flag would look missing.
    const cells = line.match(/^\| `([A-Z0-9_]+)` +\| (\w+) +\| ([^|]+?) +\|(.*?)\r?$/);
    if (!cells) continue;
    rows.push({
      key: cells[1],
      type: cells[2],
      defaultValue: cells[3].replace(/`/g, ""),
      restart: /^ *✓ *\|/.test(cells[4]),
      category,
    });
  }
  const stated = catalog.match(/\b(\d+) categories\b/);
  return { rows, headings, statedCategoryCount: stated ? Number(stated[1]) : null };
}

/** Keys of defined flags that have no catalog row. */
export function missingCatalogRows(defs: FeatureFlagDefinition[], catalog: FlagCatalog): string[] {
  const documented = new Set(catalog.rows.map((row) => row.key));
  return defs.filter((d) => !documented.has(d.key)).map((d) => d.key);
}

/** Keys of catalog rows that are not defined flags. */
export function unknownCatalogRows(defs: FeatureFlagDefinition[], catalog: FlagCatalog): string[] {
  const known = new Set(defs.map((d) => d.key));
  return catalog.rows.filter((row) => !known.has(row.key)).map((row) => row.key);
}

/** Catalog rows whose category, type, default or restart hint differs from the code. */
export function catalogRowMismatches(
  defs: FeatureFlagDefinition[],
  catalog: FlagCatalog
): string[] {
  const rowByKey = new Map(catalog.rows.map((row) => [row.key, row]));
  const mismatches: string[] = [];
  for (const def of defs) {
    const row = rowByKey.get(def.key);
    if (!row) continue;
    if (row.category !== def.category)
      mismatches.push(`${def.key}: category doc=${row.category} code=${def.category}`);
    if (row.type !== def.type) mismatches.push(`${def.key}: type doc=${row.type} code=${def.type}`);
    if (row.defaultValue !== def.defaultValue)
      mismatches.push(`${def.key}: default doc=${row.defaultValue} code=${def.defaultValue}`);
    if (row.restart !== def.requiresRestart)
      mismatches.push(`${def.key}: requiresRestart doc=${row.restart} code=${def.requiresRestart}`);
  }
  return mismatches;
}

/**
 * Flag totals written by hand in the document. Each one is wrong as soon as two pull
 * requests that add a flag land together: both write the same "+1", git merges the two
 * identical edits without a conflict, and the total is one short. Table rows are not
 * scanned: a flag description may mention a number of flags.
 */
export function handWrittenFlagTotals(doc: string): string[] {
  const found: string[] = [];
  let inCatalog = false;
  doc.split("\n").forEach((raw, index) => {
    const line = raw.replace(/\r$/, "");
    if (line.startsWith(CATALOG_START)) inCatalog = true;
    else if (line.startsWith(CATALOG_END)) inCatalog = false;
    const countedHeading = inCatalog && /^### .*\(\d+\)\s*$/.test(line);
    const total = !line.startsWith("|") && /\b\d+ flags\b/i.test(line);
    if (countedHeading || total) {
      found.push(`line ${index + 1}: ${line.trim()}`);
    }
  });
  return found;
}

/**
 * The catalog has one row per defined flag and one heading per category in use, states
 * the right number of categories and carries no hand-written flag total.
 */
export function catalogStructureProblems(defs: FeatureFlagDefinition[], doc: string): string[] {
  const catalog = parseFlagCatalog(doc);
  const problems = duplicates(catalog.rows.map((row) => row.key)).map(
    (key) => `${key}: more than one catalog row`
  );
  if (catalog.rows.length !== defs.length) {
    problems.push(`${catalog.rows.length} catalog rows for ${defs.length} defined flags`);
  }
  const categories = [...new Set(defs.map((d) => d.category as string))].sort();
  const headings = [...catalog.headings].sort();
  if (headings.join(",") !== categories.join(",")) {
    problems.push(`category headings [${headings.join(", ")}] != [${categories.join(", ")}]`);
  }
  if (catalog.statedCategoryCount === null) {
    problems.push("the catalog intro does not say how many categories there are");
  } else if (catalog.statedCategoryCount !== categories.length) {
    problems.push(
      `the catalog intro says ${catalog.statedCategoryCount} categories, the code has ${categories.length}`
    );
  }
  for (const total of handWrittenFlagTotals(doc)) {
    problems.push(`hand-written flag total (${total})`);
  }
  return problems;
}

/** Every catalog invariant at once. */
export function catalogProblems(defs: FeatureFlagDefinition[], doc: string): string[] {
  const catalog = parseFlagCatalog(doc);
  return [
    ...missingCatalogRows(defs, catalog).map((key) => `${key}: defined but not in the catalog`),
    ...unknownCatalogRows(defs, catalog).map((key) => `${key}: catalog row for no defined flag`),
    ...catalogRowMismatches(defs, catalog),
    ...catalogStructureProblems(defs, doc),
  ];
}
