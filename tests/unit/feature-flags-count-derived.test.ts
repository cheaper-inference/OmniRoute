import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";
import type { FeatureFlagDefinition } from "../../src/shared/constants/featureFlagTypes.ts";
import {
  catalogProblems,
  flagKeysAcrossModules,
  loadFlagModules,
  registryProblems,
  unregisteredFlagProblems,
  type FlagModule,
} from "../helpers/featureFlagCatalogInvariants.ts";

/**
 * A pull request that adds a feature flag used to bump a hand-written total in two tests
 * and in docs/reference/FEATURE_FLAGS.md. Two such pull requests could not land in the same
 * merge-queue batch: each wrote the same "+1", so the merged total was one short.
 *
 * The total is now derived. These tests add two flags to a copy of the registry and of the
 * catalog and run the invariants the real tests run, with no number to edit; then they
 * show that each defect the literal total used to catch is still caught.
 */

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const doc = fs.readFileSync(path.join(root, "docs/reference/FEATURE_FLAGS.md"), "utf8");
const modules = await loadFlagModules();

const ALPHA: FeatureFlagDefinition = {
  key: "SYNTHETIC_ALPHA_ENABLED",
  label: "Synthetic Alpha",
  description: "Synthetic flag used by the derived-total test.",
  descriptionI18nKey: "featureFlags.definitions.SYNTHETIC_ALPHA_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
};

const BETA: FeatureFlagDefinition = {
  key: "SYNTHETIC_BETA_MODE",
  label: "Synthetic Beta",
  description: "Second synthetic flag used by the derived-total test.",
  descriptionI18nKey: "featureFlags.definitions.SYNTHETIC_BETA_MODE.description",
  category: "security",
  defaultValue: "off",
  type: "enum",
  enumValues: ["off", "on"],
  requiresRestart: false,
};

const SYNTHETIC_MODULE: FlagModule = {
  file: "featureFlagDefinitionsSynthetic.ts",
  exports: { SYNTHETIC_ALPHA_FLAG: ALPHA, SYNTHETIC_FLAG_DEFINITIONS: [BETA] },
};

/** The document with one more catalog row, appended to the table of the flag's category. */
function withCatalogRow(text: string, def: FeatureFlagDefinition): string {
  const lines = text.split("\n");
  const heading = lines.findIndex((line) => line.toLowerCase().startsWith(`### ${def.category}`));
  assert.ok(heading >= 0, `no catalog heading for ${def.category}`);
  let lastRow = -1;
  let hasRestartColumn = false;
  for (let i = heading + 1; i < lines.length && !lines[i].startsWith("#"); i++) {
    if (lines[i].startsWith("| Key")) hasRestartColumn = lines[i].includes("Restart");
    if (lines[i].startsWith("| `")) lastRow = i;
  }
  assert.ok(lastRow >= 0, `no catalog table for ${def.category}`);
  const restart = hasRestartColumn ? ` ${def.requiresRestart ? "✓" : " "} |` : "";
  const row = `| \`${def.key}\` | ${def.type} | \`${def.defaultValue}\` |${restart} ${def.description} |`;
  lines.splice(lastRow + 1, 0, row);
  return lines.join("\n");
}

test("two more flags pass every invariant with no total to edit", () => {
  const defs = [...FEATURE_FLAG_DEFINITIONS, ALPHA, BETA];
  const mods = [...modules, SYNTHETIC_MODULE];
  const text = withCatalogRow(withCatalogRow(doc, ALPHA), BETA);

  assert.deepEqual(registryProblems(defs), []);
  assert.deepEqual(unregisteredFlagProblems(defs, mods), []);
  assert.equal(defs.length, flagKeysAcrossModules(mods).size, "total = sum of the parts");
  assert.deepEqual(catalogProblems(defs, text), []);
});

test("a flag lost from the registry is reported by the catalog and by its module", () => {
  const lost = FEATURE_FLAG_DEFINITIONS[FEATURE_FLAG_DEFINITIONS.length - 1];
  const defs = FEATURE_FLAG_DEFINITIONS.slice(0, -1);

  const fromCatalog = catalogProblems(defs, doc);
  assert.ok(fromCatalog.includes(`${lost.key}: catalog row for no defined flag`), fromCatalog[0]);
  const fromModules = unregisteredFlagProblems(defs, modules);
  assert.ok(fromModules.some((problem) => problem.startsWith(`${lost.key}: exported by `)));
});

test("a flag module that was never wired into the registry is reported", () => {
  const problems = unregisteredFlagProblems(FEATURE_FLAG_DEFINITIONS, [
    ...modules,
    SYNTHETIC_MODULE,
  ]);
  assert.deepEqual(problems, [
    `${ALPHA.key}: exported by ${SYNTHETIC_MODULE.file} but absent from the registry`,
    `${BETA.key}: exported by ${SYNTHETIC_MODULE.file} but absent from the registry`,
  ]);
});

test("a flag with no catalog row is reported", () => {
  const problems = catalogProblems([...FEATURE_FLAG_DEFINITIONS, ALPHA], doc);
  assert.ok(problems.includes(`${ALPHA.key}: defined but not in the catalog`), problems[0]);
});

test("a duplicated definition and a duplicated catalog row are reported", () => {
  const first = FEATURE_FLAG_DEFINITIONS[0];
  assert.deepEqual(registryProblems([...FEATURE_FLAG_DEFINITIONS, first]), [
    `${first.key}: defined twice`,
  ]);
  const problems = catalogProblems(FEATURE_FLAG_DEFINITIONS, withCatalogRow(doc, first));
  assert.ok(problems.includes(`${first.key}: more than one catalog row`), problems[0]);
});

test("a definition without a required field is reported", () => {
  const broken = { ...ALPHA, label: " " };
  assert.deepEqual(registryProblems([...FEATURE_FLAG_DEFINITIONS, broken]), [
    `${ALPHA.key}: no label`,
  ]);
});

test("a hand-written flag total in the catalog is reported", () => {
  const withTotal = doc.replace("## Flag Catalog\n", "## Flag Catalog\n\n141 flags in total.\n");
  const withHeading = doc.replace(/^### Runtime.*$/m, "### Runtime (66)");
  assert.notEqual(withTotal, doc);
  assert.notEqual(withHeading, doc);

  assert.ok(
    catalogProblems(FEATURE_FLAG_DEFINITIONS, withTotal).some((problem) =>
      problem.startsWith("hand-written flag total (")
    )
  );
  assert.ok(
    catalogProblems(FEATURE_FLAG_DEFINITIONS, withHeading).some((problem) =>
      problem.endsWith("### Runtime (66))")
    )
  );
});

test("a flag description that mentions a number of flags is not taken for a total", () => {
  const described = { ...ALPHA, description: "Needs the 2 flags above to be on." };
  const defs = [...FEATURE_FLAG_DEFINITIONS, described];
  assert.deepEqual(catalogProblems(defs, withCatalogRow(doc, described)), []);
});

test("no flag test pins the registry size to a literal", () => {
  const pinned = [
    /FEATURE_FLAG_DEFINITIONS\.length\s*,\s*\d+/,
    /EXPECTED_FEATURE_FLAG_COUNT\s*=\s*\d+/,
  ];
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (/flag/i.test(entry.name) && /\.(?:[cm]?[jt]s|tsx)$/.test(entry.name)) {
        const source = fs.readFileSync(abs, "utf8");
        if (pinned.some((pattern) => pattern.test(source)))
          offenders.push(path.relative(root, abs));
      }
    }
  };
  walk(path.join(root, "tests", "unit"));
  assert.deepEqual(
    offenders,
    [],
    "assert the invariants of tests/helpers/featureFlagCatalogInvariants.ts instead of a total"
  );
});
