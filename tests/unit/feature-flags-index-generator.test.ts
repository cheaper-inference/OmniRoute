import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  featureFlagIndexProblems,
  generateFeatureFlagIndex,
  readCategoryOrder,
} from "../../scripts/dev/gen-feature-flags.mjs";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

/**
 * One file per feature flag (src/shared/constants/featureFlags/<KEY>.ts) and a generated index
 * ordered by category, then key. Two pull requests that each add a flag no longer append to the
 * same spot of a shared registry file, so they stop conflicting with each other.
 */

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const realFlagsDir = path.join(root, "src/shared/constants/featureFlags");
const realTypesFile = path.join(root, "src/shared/constants/featureFlagTypes.ts");
const categories = readCategoryOrder(fs.readFileSync(realTypesFile, "utf8"));

function flagSource(key: string, category: string): string {
  return [
    'import type { FeatureFlagDefinition } from "../featureFlagTypes";',
    "",
    "export default {",
    `  key: "${key}",`,
    `  label: "${key} label",`,
    `  description: "${key} description",`,
    `  descriptionI18nKey: "featureFlags.definitions.${key}.description",`,
    `  category: "${category}",`,
    '  defaultValue: "false",',
    '  type: "boolean",',
    "  requiresRestart: false,",
    "} satisfies FeatureFlagDefinition;",
    "",
  ].join("\n");
}

/** A flag folder with three flags and the index the generator writes for them. */
function fixture(): { dir: string; types: string } {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ff-index-"));
  const dir = path.join(base, "featureFlags");
  fs.mkdirSync(dir);
  const types = path.join(base, "featureFlagTypes.ts");
  fs.copyFileSync(realTypesFile, types);
  fs.writeFileSync(path.join(dir, "ZETA_ENABLED.ts"), flagSource("ZETA_ENABLED", "security"));
  fs.writeFileSync(path.join(dir, "ALPHA_ENABLED.ts"), flagSource("ALPHA_ENABLED", "runtime"));
  fs.writeFileSync(path.join(dir, "BETA_ENABLED.ts"), flagSource("BETA_ENABLED", "runtime"));
  const { source, problems } = generateFeatureFlagIndex(dir, types);
  assert.deepEqual(problems, []);
  fs.writeFileSync(path.join(dir, "index.ts"), source);
  return { dir, types };
}

function cleanup(dir: string) {
  fs.rmSync(path.dirname(dir), { recursive: true, force: true });
}

test("the committed index is what the generator writes", () => {
  assert.deepEqual(featureFlagIndexProblems(realFlagsDir, realTypesFile), []);
});

test("every registered flag has its own file named after its key", () => {
  for (const def of FEATURE_FLAG_DEFINITIONS) {
    const file = path.join(realFlagsDir, `${def.key}.ts`);
    assert.ok(fs.existsSync(file), `no src/shared/constants/featureFlags/${def.key}.ts`);
  }
  const files = fs.readdirSync(realFlagsDir).filter((name) => name !== "index.ts");
  assert.equal(files.length, FEATURE_FLAG_DEFINITIONS.length, "one file per registered flag");
});

test("the registry lists the flags by category, then key", () => {
  const sorted = [...FEATURE_FLAG_DEFINITIONS].sort(
    (a, b) =>
      categories.indexOf(a.category) - categories.indexOf(b.category) || (a.key < b.key ? -1 : 1)
  );
  assert.deepEqual(
    FEATURE_FLAG_DEFINITIONS.map((d) => d.key),
    sorted.map((d) => d.key)
  );
});

test("--check passes on a folder whose index is current", () => {
  const { dir, types } = fixture();
  try {
    assert.deepEqual(featureFlagIndexProblems(dir, types), []);
    const index = fs.readFileSync(path.join(dir, "index.ts"), "utf8");
    const listed = [...index.matchAll(/^ {2}([A-Z_]+),$/gm)].map((m) => m[1]);
    assert.deepEqual(listed, ["ZETA_ENABLED", "ALPHA_ENABLED", "BETA_ENABLED"]);
  } finally {
    cleanup(dir);
  }
});

test("--check fails on a flag file the index does not list", () => {
  const { dir, types } = fixture();
  try {
    fs.writeFileSync(path.join(dir, "GAMMA_MODE.ts"), flagSource("GAMMA_MODE", "network"));
    assert.deepEqual(featureFlagIndexProblems(dir, types), [
      "index.ts: GAMMA_MODE: flag file not in the index",
    ]);
  } finally {
    cleanup(dir);
  }
});

test("--check fails on an index entry whose flag file is gone", () => {
  const { dir, types } = fixture();
  try {
    fs.rmSync(path.join(dir, "BETA_ENABLED.ts"));
    assert.deepEqual(featureFlagIndexProblems(dir, types), [
      "index.ts: BETA_ENABLED: in the index, no flag file",
    ]);
  } finally {
    cleanup(dir);
  }
});

test("--check fails on an index out of order", () => {
  const { dir, types } = fixture();
  try {
    const indexPath = path.join(dir, "index.ts");
    const index = fs.readFileSync(indexPath, "utf8");
    fs.writeFileSync(
      indexPath,
      index.replace("  ALPHA_ENABLED,\n  BETA_ENABLED,", "  BETA_ENABLED,\n  ALPHA_ENABLED,")
    );
    assert.deepEqual(featureFlagIndexProblems(dir, types), [
      "index.ts: the index is not ordered by category, then key",
    ]);
  } finally {
    cleanup(dir);
  }
});

test("--check fails on a flag file whose key is not its file name", () => {
  const { dir, types } = fixture();
  try {
    fs.writeFileSync(path.join(dir, "BETA_ENABLED.ts"), flagSource("BETA_RENAMED", "runtime"));
    assert.deepEqual(featureFlagIndexProblems(dir, types), [
      'BETA_ENABLED.ts: key "BETA_RENAMED" differs from the file name',
    ]);
  } finally {
    cleanup(dir);
  }
});

test("--check fails on a file of the folder that is not a .ts flag file", () => {
  const { dir, types } = fixture();
  try {
    fs.writeFileSync(path.join(dir, "GAMMA_MODE.tsx"), flagSource("GAMMA_MODE", "network"));
    fs.writeFileSync(path.join(dir, "notes.md"), "# notes\n");
    assert.deepEqual(featureFlagIndexProblems(dir, types), [
      "GAMMA_MODE.tsx: not a .ts flag file",
      "notes.md: not a .ts flag file",
    ]);
  } finally {
    cleanup(dir);
  }
});

test("the generator reads the category order from the FeatureFlagDefinition union", () => {
  assert.deepEqual(categories, ["security", "network", "policies", "runtime", "cli", "health"]);
});
