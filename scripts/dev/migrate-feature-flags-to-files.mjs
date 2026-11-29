#!/usr/bin/env node
// scripts/dev/migrate-feature-flags-to-files.mjs
// Moves every feature-flag definition into its own file, src/shared/constants/featureFlags/<KEY>.ts,
// writes the generated index (scripts/dev/gen-feature-flags.mjs) and turns
// src/shared/constants/featureFlagDefinitions.ts into a re-export of that index.
//
//   node --import tsx/esm scripts/dev/migrate-feature-flags-to-files.mjs [--root <repo root>]
//
// Safe to run again. A flag file whose definition is unchanged is left as it is, so a second run
// writes nothing. After a merge brings the old registry modules back with more flags (pull
// requests that landed before the migration), a run moves the new and changed definitions, drops
// the files of flags the merged registry no longer has, and deletes the old modules again.
//
// The old registry is loaded at run time, so a flag built by a helper or spread from another
// module is migrated by value. The run refuses, before writing anything, when code outside the
// registry imports one of the modules it would delete. It ends by loading the new registry in a
// fresh process and comparing it with the old one, key by key.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

import { compareText, generateFeatureFlagIndex, INDEX_FILE_NAME } from "./gen-feature-flags.mjs";

const SCRIPT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const REGISTRY_FILE = "featureFlagDefinitions.ts";
const TYPES_FILE = "featureFlagTypes.ts";
const FLAGS_DIR_NAME = "featureFlags";
const CODE_DIRS = ["src", "open-sse", "tests", "scripts", "electron", "bin"];
const CODE_FILE = /\.(?:ts|tsx|mts|cts|mjs|cjs|js|jsx)$/;
const SPECIFIER = /(?:\bfrom\s+|\bimport\s*\(\s*)["']([^"']+)["']/g;
const FIELD_ORDER = [
  "key",
  "label",
  "description",
  "descriptionI18nKey",
  "category",
  "defaultValue",
  "type",
  "enumValues",
  "requiresRestart",
  "warningLevel",
];

export const THIN_REGISTRY = `import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { FEATURE_FLAG_INDEX } from "./featureFlags/index";

export type { FeatureFlagDefinition };

/**
 * Every feature flag. Each one is defined in its own file, src/shared/constants/featureFlags/<KEY>.ts;
 * the generated index (npm run gen:feature-flags) lists them by category, then key.
 */
export const FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = FEATURE_FLAG_INDEX;
`;

function parseArgs(argv) {
  const at = argv.indexOf("--root");
  return { root: at >= 0 ? path.resolve(argv[at + 1]) : SCRIPT_ROOT };
}

function specifiers(source) {
  return [...source.matchAll(SPECIFIER)].map((m) => m[1]);
}

/** Resolves an import specifier to an absolute .ts path, or null when it is not a local file. */
function resolveSpecifier(root, importer, spec) {
  let base = null;
  if (spec.startsWith(".")) base = path.resolve(path.dirname(importer), spec);
  else if (spec.startsWith("@/")) base = path.join(root, "src", spec.slice(2));
  if (base === null) return null;
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return path.normalize(base.replace(/\.(?:mjs|js)$/, ".ts"));
}

/**
 * The registry and the flag modules it imports, directly or through another of them: files of
 * the constants folder itself, except the type module and the new per-flag folder.
 */
function registryModules(root, constantsDir) {
  const registry = path.join(constantsDir, REGISTRY_FILE);
  const found = new Set([registry]);
  const queue = [registry];
  while (queue.length > 0) {
    const file = queue.shift();
    for (const spec of specifiers(fs.readFileSync(file, "utf8"))) {
      const target = resolveSpecifier(root, file, spec);
      if (!target || path.dirname(target) !== constantsDir) continue;
      if (path.basename(target) === TYPES_FILE || found.has(target)) continue;
      if (!fs.existsSync(target)) continue;
      found.add(target);
      queue.push(target);
    }
  }
  return found;
}

function* codeFiles(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* codeFiles(abs);
    else if (CODE_FILE.test(entry.name)) yield abs;
  }
}

/** "<module> is imported by <file>" for every outside importer of a module to delete. */
function outsideImporters(root, modules, removable) {
  const problems = [];
  for (const dir of CODE_DIRS) {
    for (const file of codeFiles(path.join(root, dir))) {
      if (modules.has(file)) continue;
      for (const spec of specifiers(fs.readFileSync(file, "utf8"))) {
        const target = resolveSpecifier(root, file, spec);
        if (target && removable.has(target)) {
          problems.push(
            `${path.relative(root, target)} is imported by ${path.relative(root, file)}`
          );
        }
      }
    }
  }
  return problems;
}

function literal(value) {
  return value === undefined ? "undefined" : JSON.stringify(value);
}

/** The flag file source for one definition, fields in FeatureFlagDefinition order. */
export function flagFileSource(def) {
  const known = FIELD_ORDER.filter((field) => Object.hasOwn(def, field));
  const rest = Object.keys(def).filter((field) => !FIELD_ORDER.includes(field));
  const body = [...known, ...rest].map((field) => `  ${field}: ${literal(def[field])},`);
  return [
    'import type { FeatureFlagDefinition } from "../featureFlagTypes";',
    "",
    "export default {",
    ...body,
    "} satisfies FeatureFlagDefinition;",
    "",
  ].join("\n");
}

async function formatter() {
  const prettier = await import("prettier");
  const config = (await prettier.resolveConfig(path.join(SCRIPT_ROOT, "package.json"))) ?? {};
  return (source) => prettier.format(source, { ...config, parser: "typescript" });
}

function loadRegistryInFreshProcess(registry) {
  const url = pathToFileURL(registry).href;
  const code = `const m = await import(${JSON.stringify(url)});
process.stdout.write(JSON.stringify(m.FEATURE_FLAG_DEFINITIONS));`;
  const run = spawnSync(
    process.execPath,
    ["--import", "tsx/esm", "--input-type=module", "-e", code],
    {
      cwd: SCRIPT_ROOT,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    }
  );
  if (run.status !== 0) throw new Error(`could not load the new registry:\n${run.stderr}`);
  return JSON.parse(run.stdout);
}

function sameDefinitions(before, after) {
  const problems = [];
  const afterByKey = new Map(after.map((d) => [d.key, d]));
  for (const def of before) {
    const moved = afterByKey.get(def.key);
    if (!moved) problems.push(`${def.key}: missing after the migration`);
    else if (!isDeepStrictEqual(moved, def)) problems.push(`${def.key}: definition changed`);
  }
  const beforeKeys = new Set(before.map((d) => d.key));
  for (const def of after) {
    if (!beforeKeys.has(def.key)) problems.push(`${def.key}: not in the old registry`);
  }
  if (after.length !== before.length)
    problems.push(`${before.length} flags before, ${after.length} after`);
  return problems;
}

export async function migrate({ root = SCRIPT_ROOT, log = console.log } = {}) {
  const constantsDir = path.join(root, "src", "shared", "constants");
  const flagsDir = path.join(constantsDir, FLAGS_DIR_NAME);
  const registry = path.join(constantsDir, REGISTRY_FILE);

  const modules = registryModules(root, constantsDir);
  const removable = new Set([...modules].filter((file) => file !== registry));
  const blocked = outsideImporters(root, modules, removable);
  if (blocked.length > 0) {
    throw new Error(
      `refusing to migrate, these modules would be deleted:\n  ${blocked.join("\n  ")}`
    );
  }

  const { FEATURE_FLAG_DEFINITIONS: loaded } = await import(pathToFileURL(registry).href);
  const before = JSON.parse(JSON.stringify(loaded));
  const wasThin = removable.size === 0 && fs.readFileSync(registry, "utf8") === THIN_REGISTRY;
  const format = await formatter();

  fs.mkdirSync(flagsDir, { recursive: true });
  const written = [];
  let unchanged = 0;
  for (const def of loaded) {
    const target = path.join(flagsDir, `${def.key}.ts`);
    if (fs.existsSync(target)) {
      const current = await import(pathToFileURL(target).href);
      if (isDeepStrictEqual(current.default, def)) {
        unchanged += 1;
        continue;
      }
    }
    fs.writeFileSync(target, await format(flagFileSource(def)));
    written.push(def.key);
  }

  const keys = new Set(loaded.map((def) => def.key));
  const orphans = wasThin
    ? []
    : fs
        .readdirSync(flagsDir)
        .filter((name) => name.endsWith(".ts") && name !== INDEX_FILE_NAME)
        .filter((name) => !keys.has(name.replace(/\.ts$/, "")))
        .sort(compareText);
  for (const name of orphans) fs.rmSync(path.join(flagsDir, name));

  const { source, problems } = generateFeatureFlagIndex(
    flagsDir,
    path.join(constantsDir, TYPES_FILE)
  );
  if (problems.length > 0)
    throw new Error(`cannot index the flag files:\n  ${problems.join("\n  ")}`);
  fs.writeFileSync(path.join(flagsDir, INDEX_FILE_NAME), source);
  fs.writeFileSync(registry, THIN_REGISTRY);
  const deleted = [...removable].map((file) => path.relative(root, file)).sort(compareText);
  for (const file of removable) fs.rmSync(file);

  const mismatches = sameDefinitions(before, loadRegistryInFreshProcess(registry));
  if (mismatches.length > 0) {
    throw new Error(`the new registry differs from the old one:\n  ${mismatches.join("\n  ")}`);
  }

  log(
    `[migrate-feature-flags] ${loaded.length} flags: ${written.length} written, ${unchanged} unchanged`
  );
  if (orphans.length > 0) log(`[migrate-feature-flags] dropped flag files: ${orphans.join(", ")}`);
  if (deleted.length > 0) log(`[migrate-feature-flags] deleted modules: ${deleted.join(", ")}`);
  log("[migrate-feature-flags] the new registry is deep-equal to the old one, key by key");
  return { written, unchanged, orphans, deleted };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  migrate(parseArgs(process.argv.slice(2))).catch((error) => {
    console.error(`[migrate-feature-flags] ${error instanceof Error ? error.message : error}`);
    process.exit(1);
  });
}
