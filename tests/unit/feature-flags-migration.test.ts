import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/**
 * scripts/ad-hoc/migrate-feature-flags-to-files.mjs converts the old feature-flag registry, once,
 * into src/shared/constants/featureFlags/<KEY>.ts files plus the generated index. It runs only
 * on a tree that still has the old registry and no flag files: a run over a migrated tree could
 * drop flags that landed in the new format and undo edits made to the flag files. To bring flags
 * from a release in before the migration lands, the release's old registry is kept, the
 * featureFlags/ folder is deleted and the migration runs again from scratch.
 */

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const script = path.join(repoRoot, "scripts/ad-hoc/migrate-feature-flags-to-files.mjs");
const realTypesFile = path.join(repoRoot, "src/shared/constants/featureFlagTypes.ts");

function flag(key: string, category: string, inner = ""): string {
  return `{
    key: "${key}",
    label: "${key} label",
    description: "Says \\"${key}\\" — off by default.",
    descriptionI18nKey: "featureFlags.definitions.${key}.description",
    category: "${category}",${inner}
    defaultValue: "false",
    type: "boolean",
    requiresRestart: false,
  }`;
}

const OLD_REGISTRY = `import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { EXTRA_FEATURE_FLAG_DEFINITIONS } from "./featureFlagDefinitionsExtras";

export type { FeatureFlagDefinition };

export const FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = [
  // ──────── Security (1) ────────
  ${flag("ZETA_GUARD", "security", "\n    // Ships off: an inner note on the default.")},
  /** The mode flag's own note. */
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
    warningLevel: "info",
  },
  ...EXTRA_FEATURE_FLAG_DEFINITIONS,
];
`;

function helperModule(label = "HELPER_ONE label"): string {
  return `import type { FeatureFlagDefinition } from "./featureFlagTypes";

/**
 * Helper-built cli flags: a note on the whole group.
 */
type Fields = Pick<FeatureFlagDefinition, "key" | "label" | "description" | "descriptionI18nKey" | "warningLevel">;

function cliFlag(fields: Fields): FeatureFlagDefinition {
  return { ...fields, category: "cli", defaultValue: "false", type: "boolean", requiresRestart: false };
}

export const HELPER_FLAGS: FeatureFlagDefinition[] = [
  cliFlag({
    key: "HELPER_ONE",
    label: "${label}",
    description: "One.",
    descriptionI18nKey: "featureFlagHelperOne",
    warningLevel: "caution",
  }),
  cliFlag({
    key: "HELPER_TWO",
    label: "HELPER_TWO label",
    description: "Two.",
    descriptionI18nKey: "featureFlagHelperTwo",
    warningLevel: "info",
  }),
];
`;
}

function extrasModule(withNewFlag: boolean): string {
  const newFlag = withNewFlag ? `\n  ${flag("ALPHA_NEW", "runtime")},` : "";
  return `import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { HELPER_FLAGS } from "./featureFlagDefinitionsHelper";

/**
 * Flags kept out of featureFlagDefinitions.ts because that file sits at its file-size cap.
 * New flag modules join this list.
 */
export const EXTRA_FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = [
  ...HELPER_FLAGS,
  ${flag("BETA_RUNTIME", "runtime")},${newFlag}
];
`;
}

function constantsDir(root: string): string {
  return path.join(root, "src/shared/constants");
}

function flagsDir(root: string): string {
  return path.join(constantsDir(root), "featureFlags");
}

/** The old registry modules, as a release that predates the migration has them. */
function writeOldFormat(root: string, opts: { newFlag?: boolean; helperLabel?: string } = {}) {
  const dir = constantsDir(root);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(realTypesFile, path.join(dir, "featureFlagTypes.ts"));
  fs.writeFileSync(path.join(dir, "featureFlagDefinitions.ts"), OLD_REGISTRY);
  fs.writeFileSync(
    path.join(dir, "featureFlagDefinitionsHelper.ts"),
    helperModule(opts.helperLabel)
  );
  fs.writeFileSync(
    path.join(dir, "featureFlagDefinitionsExtras.ts"),
    extrasModule(opts.newFlag === true)
  );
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

/** FEATURE_FLAG_DEFINITIONS of a tree, as JSON text per key, loaded in a fresh process. */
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

/** Each definition's JSON text (property order included), by key. */
function jsonByKey(defs: Array<Record<string, unknown>>): Record<string, string> {
  return Object.fromEntries(defs.map((d) => [d.key as string, JSON.stringify(d)]));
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

function readFlag(root: string, key: string): string {
  return fs.readFileSync(path.join(flagsDir(root), `${key}.ts`), "utf8");
}

test("moves every definition to its own file, JSON-identical, and deletes the old modules", () => {
  const root = makeRoot();
  try {
    const before = loadRegistry(root);
    const run = runMigration(root);
    assert.equal(run.status, 0, run.stderr + run.stdout);

    assert.deepEqual(fs.readdirSync(constantsDir(root)).sort(), [
      "featureFlagDefinitions.ts",
      "featureFlagTypes.ts",
      "featureFlags",
    ]);
    assert.deepEqual(fs.readdirSync(flagsDir(root)).sort(), [
      "BETA_RUNTIME.ts",
      "HELPER_ONE.ts",
      "HELPER_TWO.ts",
      "MODE_FLAG.ts",
      "ZETA_GUARD.ts",
      "index.ts",
    ]);
    const after = loadRegistry(root);
    assert.deepEqual(jsonByKey(after), jsonByKey(before), "same properties, in the same order");
    assert.deepEqual(
      after.map((d) => d.key),
      ["ZETA_GUARD", "MODE_FLAG", "BETA_RUNTIME", "HELPER_ONE", "HELPER_TWO"],
      "category order of the union, then key"
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("carries the comments of the old source into the flag files", () => {
  const root = makeRoot();
  try {
    assert.equal(runMigration(root).status, 0);
    const zeta = readFlag(root, "ZETA_GUARD");
    assert.match(
      zeta,
      /\n {2}\/\/ Ships off: an inner note on the default\.\n {2}defaultValue: "false",/
    );
    assert.match(
      readFlag(root, "MODE_FLAG"),
      /\/\*\* The mode flag's own note\. \*\/\nexport default \{/
    );
    for (const key of ["HELPER_ONE", "HELPER_TWO"]) {
      const source = readFlag(root, key);
      assert.match(
        source,
        /featureFlagDefinitionsHelper\.ts/,
        `${key} names the module it came from`
      );
      assert.match(source, /Helper-built cli flags: a note on the whole group\./, key);
    }
    const all = fs
      .readdirSync(flagsDir(root))
      .map((name) => fs.readFileSync(path.join(flagsDir(root), name), "utf8"))
      .join("\n");
    assert.doesNotMatch(all, /file-size cap/, "the 'kept under the size cap' notes are dropped");
    assert.doesNotMatch(all, /────/, "the category banners are dropped");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("refuses a run over a migrated tree and touches nothing", () => {
  const root = makeRoot();
  try {
    assert.equal(runMigration(root).status, 0);
    // A flag that landed in the new format, and an edit to a migrated flag file.
    fs.writeFileSync(
      path.join(flagsDir(root), "LANDED_AFTER_MIGRATION.ts"),
      readFlag(root, "BETA_RUNTIME").replace(/BETA_RUNTIME/g, "LANDED_AFTER_MIGRATION")
    );
    const zeta = path.join(flagsDir(root), "ZETA_GUARD.ts");
    fs.writeFileSync(zeta, readFlag(root, "ZETA_GUARD").replace('label: "', 'label: "EDITED '));
    // The old registry comes back, as a merge that kept the release side would bring it.
    writeOldFormat(root);
    const before = snapshot(root);

    const run = runMigration(root);
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /featureFlags\/ is not empty/);
    assert.match(run.stderr, /delete src\/shared\/constants\/featureFlags\//);
    assert.deepEqual(snapshot(root), before, "nothing is written or deleted");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("refuses a tree whose registry is already the generated re-export", () => {
  const root = makeRoot();
  try {
    assert.equal(runMigration(root).status, 0);
    fs.rmSync(flagsDir(root), { recursive: true });
    const before = snapshot(root);
    const run = runMigration(root);
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /already re-exports the generated index/);
    assert.deepEqual(snapshot(root), before);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("a rebase onto a release with new and edited flags regenerates everything", () => {
  const root = makeRoot();
  try {
    assert.equal(runMigration(root).status, 0);
    // The rebase recipe: keep the release's old registry modules (one flag added, one label
    // edited there), delete the featureFlags/ folder, run the migration from scratch.
    writeOldFormat(root, { newFlag: true, helperLabel: "HELPER_ONE edited on the release" });
    fs.rmSync(flagsDir(root), { recursive: true });
    const before = loadRegistry(root);

    const run = runMigration(root);
    assert.equal(run.status, 0, run.stderr + run.stdout);
    assert.ok(fs.existsSync(path.join(flagsDir(root), "ALPHA_NEW.ts")));
    assert.match(readFlag(root, "HELPER_ONE"), /HELPER_ONE edited on the release/);
    assert.deepEqual(jsonByKey(loadRegistry(root)), jsonByKey(before));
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
