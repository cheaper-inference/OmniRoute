#!/usr/bin/env node
// scripts/ad-hoc/migrate-feature-flags-to-files.mjs (one-shot)
// Converts the old feature-flag registry into one file per flag,
// src/shared/constants/featureFlags/<KEY>.ts, writes the generated index
// (scripts/dev/gen-feature-flags.mjs) and turns src/shared/constants/featureFlagDefinitions.ts
// into a re-export of that index.
//
//   node --import tsx/esm scripts/ad-hoc/migrate-feature-flags-to-files.mjs [--root <repo root>]
//
// It runs only on a tree that still has the old registry and no flag file: over a migrated tree
// it could drop flags that landed in the new format and undo edits to the flag files, so it
// refuses there, before writing anything. To bring in flags from a release that predates the
// migration (REBASE_RECIPE below): merge the release, keep the release side of the old registry
// modules in every conflict, delete the featureFlags/ folder and run this script again.
//
// The old registry is loaded at run time, so a flag built by a helper or spread from another
// module is migrated by value, with its properties in the same order. Comments come from the old
// source: the note above a flag in a list, the notes between its properties, and the notes of the
// module that defined it (except the "kept in its own module under the file-size cap" notes and
// the category banners). The run also refuses when code outside the registry imports a module it
// would delete, and ends by loading the new registry in a fresh process and comparing each
// definition with the old one as JSON text.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

import {
  compareText,
  generateFeatureFlagIndex,
  INDEX_FILE_NAME,
} from "../dev/gen-feature-flags.mjs";

const SCRIPT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const REGISTRY_FILE = "featureFlagDefinitions.ts";
const TYPES_FILE = "featureFlagTypes.ts";
const FLAGS_DIR_NAME = "featureFlags";
const CODE_DIRS = ["src", "open-sse", "tests", "scripts", "electron", "bin"];
const CODE_FILE = /\.(?:ts|tsx|mts|cts|mjs|cjs|js|jsx)$/;
const SPECIFIER = /(?:\bfrom\s+|\bimport\s*\(\s*)["']([^"']+)["']/g;
const BANNER = /^\/\/\s*[─━]{3,}/;
const SIZE_CAP_NOTE_START = /^(?:#\d+\s*[—-]\s*)?(?:flags\s+)?kept\b/i;

export const REBASE_RECIPE = `To bring in flags from a release that predates this migration:
  1. merge the release; in every conflict keep the release side of featureFlagDefinitions*.ts
     and of the other old flag modules,
  2. delete src/shared/constants/featureFlags/ entirely,
  3. run node --import tsx/esm scripts/ad-hoc/migrate-feature-flags-to-files.mjs again.`;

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

/** Throws when the tree is not an unmigrated one: old registry present, no flag file yet. */
function assertUnmigrated(registry, flagsDir) {
  if (!fs.existsSync(registry)) throw new Error(`${REGISTRY_FILE} not found`);
  const importsIndex = specifiers(fs.readFileSync(registry, "utf8")).some((spec) =>
    spec.startsWith(`./${FLAGS_DIR_NAME}/`)
  );
  if (importsIndex) {
    throw new Error(
      `${REGISTRY_FILE} already re-exports the generated index: nothing to migrate.\n${REBASE_RECIPE}`
    );
  }
  if (fs.existsSync(flagsDir) && fs.readdirSync(flagsDir).length > 0) {
    throw new Error(
      `src/shared/constants/${FLAGS_DIR_NAME}/ is not empty: a run over it could drop flags or undo edits.\n${REBASE_RECIPE}`
    );
  }
}

/**
 * The registry and the flag modules it imports, directly or through another of them: files of
 * the constants folder itself, except the type module.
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

// ── comments of the old source ───────────────────────────────────────────────────────────

/** Leading comments at a position, consecutive // lines joined into one block. */
function commentBlocks(text, pos) {
  const blocks = [];
  let previousEnd = -1;
  for (const range of ts.getLeadingCommentRanges(text, pos) ?? []) {
    const raw = text.slice(range.pos, range.end);
    const gap = previousEnd >= 0 ? text.slice(previousEnd, range.pos) : null;
    const continuesLineBlock =
      range.kind === ts.SyntaxKind.SingleLineCommentTrivia &&
      blocks.length > 0 &&
      blocks[blocks.length - 1].kind === range.kind &&
      gap !== null &&
      gap.trim() === "" &&
      gap.split("\n").length === 2;
    if (continuesLineBlock) blocks[blocks.length - 1].lines.push(raw.trim());
    else blocks.push({ kind: range.kind, lines: raw.split("\n").map((line) => line.trim()) });
    previousEnd = range.end;
  }
  return blocks.map(normalizeBlock);
}

/** Comment lines without their source indentation; block comment bodies aligned on " *". */
function normalizeBlock(block) {
  if (block.kind === ts.SyntaxKind.SingleLineCommentTrivia) return block.lines;
  return block.lines.map((line, i) => (i > 0 && line.startsWith("*") ? ` ${line}` : line));
}

function plainText(lines) {
  return lines
    .map((line) =>
      line
        .trim()
        .replace(/^(?:\/\*\*?|\*\/|\*|\/\/)\s?/, "")
        .replace(/\*\/$/, "")
    )
    .join(" ")
    .trim();
}

/** A note whose first sentence says the module only exists to stay under the file-size cap. */
function isSizeCapNote(lines) {
  const firstSentence = plainText(lines).split(/\.\s/)[0];
  return SIZE_CAP_NOTE_START.test(firstSentence) && firstSentence.includes("file-size cap");
}

function keepComment(lines) {
  return !BANNER.test(lines[0]) && !isSizeCapNote(lines);
}

function flagKeyOf(node) {
  if (!ts.isObjectLiteralExpression(node)) return null;
  for (const prop of node.properties) {
    if (
      ts.isPropertyAssignment(prop) &&
      prop.name.getText() === "key" &&
      ts.isStringLiteral(prop.initializer)
    ) {
      return prop.initializer.text;
    }
  }
  return null;
}

/** The node whose leading comments belong to one flag: its element in a list, if any. */
function listElementOf(node) {
  let current = node;
  while (current.parent && !ts.isSourceFile(current.parent)) {
    if (ts.isArrayLiteralExpression(current.parent)) return current;
    current = current.parent;
  }
  return null;
}

/**
 * Comments of every flag literal in one module: { own, inner: {property: lines[]}, module }.
 * "module" holds the notes of the module's statements; the registry's own are not carried.
 */
function moduleComments(file, isRegistry) {
  const text = fs.readFileSync(file, "utf8");
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const moduleNotes = isRegistry
    ? []
    : source.statements.flatMap((s) => commentBlocks(text, s.getFullStart())).filter(keepComment);
  const found = new Map();
  const visit = (node) => {
    const key = flagKeyOf(node);
    if (key) {
      const element = listElementOf(node);
      const own = element ? commentBlocks(text, element.getFullStart()).filter(keepComment) : [];
      const inner = {};
      for (const prop of node.properties) {
        const notes = commentBlocks(text, prop.getFullStart()).filter(keepComment);
        if (notes.length > 0 && prop.name) inner[prop.name.getText()] = notes;
      }
      found.set(key, { own, inner, module: moduleNotes, file });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

// ── flag files ───────────────────────────────────────────────────────────────────────────

function literal(value) {
  return value === undefined ? "undefined" : JSON.stringify(value);
}

/** The flag file source: the definition's properties in their runtime order, plus its notes. */
export function flagFileSource(def, notes, root) {
  const header = [];
  if (notes?.module.length > 0) {
    header.push(
      "// Notes carried over from the module that defined this flag,",
      `// ${path.relative(root, notes.file)}:`,
      ...notes.module.flat()
    );
  }
  if (notes?.own.length > 0) header.push(...notes.own.flat());
  const body = Object.keys(def).flatMap((field) => [
    ...(notes?.inner[field] ?? []).flat().map((line) => `  ${line}`),
    `  ${field}: ${literal(def[field])},`,
  ]);
  return [
    'import type { FeatureFlagDefinition } from "../featureFlagTypes";',
    "",
    ...header,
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
    { cwd: SCRIPT_ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
  );
  if (run.status !== 0) throw new Error(`could not load the new registry:\n${run.stderr}`);
  return JSON.parse(run.stdout);
}

/** Differences between two registries, comparing each definition as JSON text. */
function registryDifferences(before, after) {
  const problems = [];
  const afterByKey = new Map(after.map((d) => [d.key, JSON.stringify(d)]));
  for (const def of before) {
    const moved = afterByKey.get(def.key);
    if (moved === undefined) problems.push(`${def.key}: missing after the migration`);
    else if (moved !== JSON.stringify(def)) problems.push(`${def.key}: definition changed`);
  }
  const beforeKeys = new Set(before.map((d) => d.key));
  for (const def of after) {
    if (!beforeKeys.has(def.key)) problems.push(`${def.key}: not in the old registry`);
  }
  return problems;
}

export async function migrate({ root = SCRIPT_ROOT, log = console.log } = {}) {
  const constantsDir = path.join(root, "src", "shared", "constants");
  const flagsDir = path.join(constantsDir, FLAGS_DIR_NAME);
  const registry = path.join(constantsDir, REGISTRY_FILE);
  assertUnmigrated(registry, flagsDir);

  const modules = registryModules(root, constantsDir);
  const removable = new Set([...modules].filter((file) => file !== registry));
  const blocked = outsideImporters(root, modules, removable);
  if (blocked.length > 0) {
    throw new Error(
      `refusing to migrate, these modules would be deleted:\n  ${blocked.join("\n  ")}`
    );
  }

  const notesByKey = new Map();
  for (const file of modules) {
    for (const [key, notes] of moduleComments(file, file === registry)) notesByKey.set(key, notes);
  }
  const { FEATURE_FLAG_DEFINITIONS: loaded } = await import(pathToFileURL(registry).href);
  const before = JSON.parse(JSON.stringify(loaded));
  const format = await formatter();

  fs.mkdirSync(flagsDir, { recursive: true });
  for (const def of loaded) {
    const source = flagFileSource(def, notesByKey.get(def.key), root);
    fs.writeFileSync(path.join(flagsDir, `${def.key}.ts`), await format(source));
  }
  const { source, problems } = generateFeatureFlagIndex(
    flagsDir,
    path.join(constantsDir, TYPES_FILE)
  );
  if (problems.length > 0) {
    throw new Error(`cannot index the flag files:\n  ${problems.join("\n  ")}`);
  }
  fs.writeFileSync(path.join(flagsDir, INDEX_FILE_NAME), source);
  fs.writeFileSync(registry, THIN_REGISTRY);
  const deleted = [...removable].map((file) => path.relative(root, file)).sort(compareText);
  for (const file of removable) fs.rmSync(file);

  const differences = registryDifferences(before, loadRegistryInFreshProcess(registry));
  if (differences.length > 0) {
    throw new Error(`the new registry differs from the old one:\n  ${differences.join("\n  ")}`);
  }
  const withNotes = loaded.filter((def) => {
    const notes = notesByKey.get(def.key);
    return notes && notes.own.length + notes.module.length + Object.keys(notes.inner).length > 0;
  }).length;
  log(
    `[migrate-feature-flags] ${loaded.length} flag files written, ${withNotes} with notes from the old source`
  );
  if (deleted.length > 0) log(`[migrate-feature-flags] deleted modules: ${deleted.join(", ")}`);
  log("[migrate-feature-flags] each new definition is JSON-identical to the old one");
  return { written: loaded.length, deleted };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  migrate(parseArgs(process.argv.slice(2))).catch((error) => {
    console.error(`[migrate-feature-flags] ${error instanceof Error ? error.message : error}`);
    process.exit(1);
  });
}
