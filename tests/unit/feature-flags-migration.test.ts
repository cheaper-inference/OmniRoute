import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/**
 * scripts/dev/migrate-feature-flags-to-files.mjs moves every feature-flag definition out of the
 * registry modules into src/shared/constants/featureFlags/<KEY>.ts and writes the index. It has
 * to be safe to run again: flag pull requests that land before the migration does are migrated
 * by running it once more over the merged tree.
 */

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const script = path.join(repoRoot, "scripts/dev/migrate-feature-flags-to-files.mjs");
const realTypesFile = path.join(repoRoot, "src/shared/constants/featureFlagTypes.ts");

function flag(key: string, category: string, extra = ""): string {
  return `{
    key: "${key}",
    label: "${key} label",
    description: "Says \\"${key}\\" — off by default.",
    descriptionI18nKey: "featureFlags.definitions.${key}.description",
    category: "${category}",
    defaultValue: "false",
    type: "boolean",
    requiresRestart: false,${extra}
  }`;
}

const OLD_REGISTRY = `import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { EXTRA_FEATURE_FLAG_DEFINITIONS } from "./featureFlagDefinitionsExtras";

export type { FeatureFlagDefinition };

export const FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = [
  // ──── Security ────
  ${flag("ZETA_GUARD", "security", '\n    warningLevel: "caution",')},
  {
    key: "MODE_FLAG",
    label: "Mode",
    description: "An enum flag.",
    descriptionI18nKey: "featureFlagModeDescription",
    category: "network",
    defaultValue: "off",
    type: "enum",
    enumValues: ["off", "on"],
    requiresRestart: true,
  },
  ...EXTRA_FEATURE_FLAG_DEFINITIONS,
];
`;

const HELPER_MODULE = `import type { FeatureFlagDefinition } from "./featureFlagTypes";

function cliFlag(key: string): FeatureFlagDefinition {
  return {
    key,
    label: key,
    description: key + " helper-built",
    descriptionI18nKey: "featureFlag" + key,
    category: "cli",
    defaultValue: "false",
    type: "boolean",
    requiresRestart: false,
  };
}

export const HELPER_FLAGS: FeatureFlagDefinition[] = [cliFlag("HELPER_ONE"), cliFlag("HELPER_TWO")];
`;

function extrasModule(withNewFlag: boolean): string {
  const newFlag = withNewFlag ? `\n  ${flag("ALPHA_NEW", "runtime")},` : "";
  return `import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { HELPER_FLAGS } from "./featureFlagDefinitionsHelper";

export const EXTRA_FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = [
  ...HELPER_FLAGS,
  ${flag("BETA_RUNTIME", "runtime")},${newFlag}
];
`;
}

function constantsDir(root: string): string {
  return path.join(root, "src/shared/constants");
}

function writeOldFormat(root: string, withNewFlag = false) {
  const dir = constantsDir(root);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(realTypesFile, path.join(dir, "featureFlagTypes.ts"));
  fs.writeFileSync(path.join(dir, "featureFlagDefinitions.ts"), OLD_REGISTRY);
  fs.writeFileSync(path.join(dir, "featureFlagDefinitionsHelper.ts"), HELPER_MODULE);
  fs.writeFileSync(path.join(dir, "featureFlagDefinitionsExtras.ts"), extrasModule(withNewFlag));
}

function makeRoot(): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ff-migrate-"));
  // ES modules, as in the repository: a default import must not see a CommonJS wrapper.
  fs.writeFileSync(path.join(root, "package.json"), '{ "type": "module" }\n');
  writeOldFormat(root);
  return root;
}

function runMigration(root: string) {
  return spawnSync(process.execPath, ["--import", "tsx/esm", script, "--root", root], {
    cwd: repoRoot,
    encoding: "utf8",
  });
}

/** FEATURE_FLAG_DEFINITIONS of a tree, loaded in a fresh process. */
function loadRegistry(root: string): Array<Record<string, unknown>> {
  const url = pathToFileURL(path.join(constantsDir(root), "featureFlagDefinitions.ts")).href;
  const code = `const m = await import(${JSON.stringify(url)});
process.stdout.write(JSON.stringify(m.FEATURE_FLAG_DEFINITIONS));`;
  const run = spawnSync(
    process.execPath,
    ["--import", "tsx/esm", "--input-type=module", "-e", code],
    { cwd: repoRoot, encoding: "utf8" }
  );
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout);
}

function byKey(defs: Array<Record<string, unknown>>) {
  return Object.fromEntries(defs.map((d) => [d.key as string, d]));
}

function snapshot(root: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else out[path.relative(root, abs)] = fs.readFileSync(abs, "utf8");
    }
  };
  walk(root);
  return out;
}

test("moves every definition to its own file and leaves the registry deep-equal", () => {
  const root = makeRoot();
  try {
    const before = loadRegistry(root);
    const run = runMigration(root);
    assert.equal(run.status, 0, run.stderr + run.stdout);

    const dir = constantsDir(root);
    assert.deepEqual(fs.readdirSync(dir).sort(), [
      "featureFlagDefinitions.ts",
      "featureFlagTypes.ts",
      "featureFlags",
    ]);
    assert.deepEqual(fs.readdirSync(path.join(dir, "featureFlags")).sort(), [
      "BETA_RUNTIME.ts",
      "HELPER_ONE.ts",
      "HELPER_TWO.ts",
      "MODE_FLAG.ts",
      "ZETA_GUARD.ts",
      "index.ts",
    ]);
    const registry = fs.readFileSync(path.join(dir, "featureFlagDefinitions.ts"), "utf8");
    assert.match(registry, /FEATURE_FLAG_INDEX/);

    const after = loadRegistry(root);
    assert.deepEqual(byKey(after), byKey(before));
    assert.deepEqual(
      after.map((d) => d.key),
      ["ZETA_GUARD", "MODE_FLAG", "BETA_RUNTIME", "HELPER_ONE", "HELPER_TWO"],
      "category order of the union, then key"
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("a second run changes nothing", () => {
  const root = makeRoot();
  try {
    assert.equal(runMigration(root).status, 0);
    const first = snapshot(root);
    const run = runMigration(root);
    assert.equal(run.status, 0, run.stderr + run.stdout);
    assert.deepEqual(snapshot(root), first);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("a run over a merged tree migrates only the flags that landed meanwhile", () => {
  const root = makeRoot();
  try {
    assert.equal(runMigration(root).status, 0);
    const flagsDir = path.join(constantsDir(root), "featureFlags");
    const kept = path.join(flagsDir, "ZETA_GUARD.ts");
    const withNote = fs
      .readFileSync(kept, "utf8")
      .replace("export default {", "// A note written after the migration.\nexport default {");
    fs.writeFileSync(kept, withNote);

    // The merge brings the old registry modules back with one more flag.
    writeOldFormat(root, true);
    const before = loadRegistry(root);
    const run = runMigration(root);
    assert.equal(run.status, 0, run.stderr + run.stdout);

    assert.ok(fs.existsSync(path.join(flagsDir, "ALPHA_NEW.ts")));
    assert.equal(fs.readFileSync(kept, "utf8"), withNote, "an unchanged flag file is kept");
    assert.ok(!fs.existsSync(path.join(constantsDir(root), "featureFlagDefinitionsExtras.ts")));
    assert.ok(!fs.existsSync(path.join(constantsDir(root), "featureFlagDefinitionsHelper.ts")));
    assert.deepEqual(byKey(loadRegistry(root)), byKey(before));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("refuses to delete a registry module that other code imports", () => {
  const root = makeRoot();
  try {
    fs.writeFileSync(
      path.join(root, "src/consumer.ts"),
      'import { HELPER_FLAGS } from "./shared/constants/featureFlagDefinitionsHelper";\nexport default HELPER_FLAGS;\n'
    );
    const before = snapshot(root);
    const run = runMigration(root);
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /featureFlagDefinitionsHelper\.ts is imported by src\/consumer\.ts/);
    assert.deepEqual(snapshot(root), before, "nothing is written");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
