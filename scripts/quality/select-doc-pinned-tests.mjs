#!/usr/bin/env node
/**
 * Doc-pinned test selection for ci.yml's `test-doc-pinned` job.
 *
 * A PR that changes only documents or message catalogs is classified code=false
 * (classify-pr-changes.mjs), so ci.yml skips the unit, Vitest and integration suites for it.
 * Some tests READ such a file (AGENTS.md, docs/ops/OMNI_QUEUE.md, docs/openapi.yaml,
 * src/i18n/messages/en.json, ...). They ran only in the omni-queue batch, where a docs PR that
 * broke one turned the whole batch red (#21358, batch b58).
 *
 * Given the changed files of a PR, this prints the tracked test files that name a changed
 * document, or a directory that contains it:
 *   - by a path literal, in the impact map's grammar (lib/pathLiteralEdges.mjs: plain literals,
 *     `new URL("...", import.meta.url)`, join/resolve of literal segments), read test-relative
 *     and root-relative;
 *   - by an import specifier (relative, or through the `@/` and `@omniroute/open-sse/` aliases);
 *   - by a template with interpolation, whose static prefix up to its last "/" is read as a
 *     directory (`docs/i18n/${locale}/${file}` names docs/i18n);
 *   - through a helper: a non-test module under tests/ or scripts/ that names the document
 *     pins every test that imports it or names its path. One level, no transitive closure.
 * Unlike the impact map it keeps documents under src/, open-sse/, tests/ and docs/i18n/ and
 * matches a changed path that no longer exists (a deleted or renamed document).
 *
 * The match errs on the side of running a test: a lone "docs" segment of a join reads as the
 * docs directory. What it cannot see: a document reached through two or more helper modules,
 * or read by a script the test spawns without naming its path; those tests still run in the
 * batch only.
 *
 * usage: node scripts/quality/select-doc-pinned-tests.mjs <changed-files.txt>
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { classifyPaths } from "./classify-pr-changes.mjs";
import { pathLiteralCandidates, trackedFiles } from "./lib/pathLiteralEdges.mjs";

const TEST_FILE_RE = /\.(test|spec)\.[cm]?[jt]sx?$/;
const MODULE_FILE_RE = /\.[cm]?[jt]sx?$/;
const HELPER_ROOTS = ["tests/", "scripts/"];
// tsconfig path aliases: a specifier through one is read as the path it stands for.
const ALIASES = [
  ["@omniroute/open-sse/", "open-sse/"],
  ["@/", "src/"],
];
// Bounded whitespace on purpose: two adjacent unbounded \s* around the optional "(" would
// backtrack quadratically on a long run of spaces.
const IMPORT_SPECIFIER_RE = /\b(?:from|import|require)\s{0,16}\(?\s{0,16}(["'])([^"'\n]+)\1/g;
// The static text between a backtick and the first interpolation of a template.
const TEMPLATE_PREFIX_RE = /`([^`$\\\n]*)\$\{/g;

/** Code-unit order, the same under every locale: the order a bare `sort()` gives strings. */
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/**
 * Root-relative POSIX form of a path; "" when it is blank, absolute, the root itself or outside
 * the repository.
 * @param {string} raw
 */
export function normalizeRepoPath(raw) {
  const text = String(raw ?? "")
    .trim()
    .replace(/\\/g, "/");
  if (!text || text.startsWith("/")) return "";
  let normalized = path.posix.normalize(text);
  while (normalized.endsWith("/")) normalized = normalized.slice(0, -1);
  if (normalized === "." || normalized === ".." || normalized.startsWith("../")) return "";
  return normalized;
}

/**
 * The changed files ci.yml classifies as documents or message catalogs (docs or i18n, never
 * code), normalized, sorted and de-duplicated.
 * @param {string[]} changed relative paths from git diff
 */
export function changedDocuments(changed) {
  const documents = new Set();
  for (const raw of changed) {
    const file = normalizeRepoPath(raw);
    if (!file) continue;
    const { docs, i18n, code } = classifyPaths([file]);
    if ((docs || i18n) && !code) documents.add(file);
  }
  return [...documents].sort(byCodeUnit);
}

function ancestorDirectories(file) {
  const directories = [];
  for (let end = file.lastIndexOf("/"); end > 0; end = file.lastIndexOf("/", end - 1)) {
    directories.push(file.slice(0, end));
  }
  return directories;
}

/** A module path without its extension or its `/index`: how an import may spell it. */
function moduleKey(file) {
  return file.replace(MODULE_FILE_RE, "").replace(/\/index$/, "");
}

/**
 * Root-relative paths the literals of a module can name: path literals, import specifiers and
 * the static directory of a template with interpolation, each read module-relative and
 * root-relative like extractPathLiteralEdges does.
 * @param {string} file root-relative module path
 * @param {string} code its source
 * @returns {Set<string>}
 */
export function literalTargets(file, code) {
  const targets = new Set();
  const directory = path.posix.dirname(file);
  const add = (raw) => {
    let literal = raw.replace(/\\/g, "/");
    const alias = ALIASES.find(([prefix]) => literal.startsWith(prefix) && literal !== prefix);
    if (alias) literal = alias[1] + literal.slice(alias[0].length);
    if (literal.startsWith("/")) return;
    for (const target of [
      normalizeRepoPath(`${directory}/${literal}`),
      normalizeRepoPath(literal),
    ]) {
      if (target) targets.add(target);
    }
  };
  for (const candidate of pathLiteralCandidates(code)) add(candidate);
  for (const [, , specifier] of code.matchAll(IMPORT_SPECIFIER_RE)) add(specifier);
  for (const [, prefix] of code.matchAll(TEMPLATE_PREFIX_RE)) {
    const end = prefix.lastIndexOf("/");
    if (end > 0) add(prefix.slice(0, end));
  }
  return targets;
}

/**
 * Cheap test for "this source may spell one of these path segments": tokenizing ~11k files
 * costs tens of seconds, so files that cannot match are skipped. A literal target ends in a
 * segment spelled in the source between quotes or separators (`extension`: or before a file
 * extension), unless ".." segments consumed the whole literal and it ends in a directory of
 * the module itself, which the callers check apart.
 */
function segmentMatcher(segments, { extension = false } = {}) {
  const unique = [...new Set(segments)].filter(Boolean);
  if (!unique.length) return () => false;
  const alternatives = unique
    .map((segment) => segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const matcher = new RegExp(`["'\`/\\\\](?:${alternatives})["'\`/\\\\${extension ? "." : ""}]`);
  return (code) => matcher.test(code);
}

const lastSegment = (file) => file.slice(file.lastIndexOf("/") + 1);

/**
 * @param {{changed: string[], tests: Iterable<{file: string, code: string}>,
 *   helpers?: Iterable<{file: string, code: string}>}} input
 *   changed: the PR's changed files; tests: the test files to search, with their source;
 *   helpers: the non-test modules a test may read a document through.
 * @returns {string[]} sorted, de-duplicated test files pinned to a changed document
 */
export function selectDocPinnedTests({ changed, tests, helpers = [] }) {
  // A module is pinned when a literal names a changed document or one of its directories.
  const pinned = new Set();
  for (const document of changedDocuments(changed)) {
    pinned.add(document);
    for (const directory of ancestorDirectories(document)) pinned.add(directory);
  }
  if (!pinned.size) return [];
  const mayNameDocument = segmentMatcher([...pinned].map(lastSegment));

  // One level of indirection: the helpers that name a changed document themselves.
  const helperKeys = new Set();
  for (const { file, code } of helpers) {
    const helper = normalizeRepoPath(file);
    if (!helper) continue;
    const ancestors = ancestorDirectories(helper);
    if (!mayNameDocument(code) && !ancestors.some((directory) => pinned.has(directory))) continue;
    for (const target of literalTargets(helper, code)) {
      if (pinned.has(target)) {
        helperKeys.add(moduleKey(helper));
        break;
      }
    }
  }
  const mayNameHelper = segmentMatcher([...helperKeys].map(lastSegment), { extension: true });

  const selected = new Set();
  for (const { file, code } of tests) {
    const testFile = normalizeRepoPath(file);
    if (!testFile || selected.has(testFile)) continue;
    const ancestors = ancestorDirectories(testFile);
    const mayMatch =
      mayNameDocument(code) ||
      mayNameHelper(code) ||
      ancestors.some((directory) => pinned.has(directory) || helperKeys.has(directory));
    if (!mayMatch) continue;
    for (const target of literalTargets(testFile, code)) {
      if (pinned.has(target) || helperKeys.has(moduleKey(target))) {
        selected.add(testFile);
        break;
      }
    }
  }
  return [...selected].sort(byCodeUnit);
}

function* readTracked(root, wanted) {
  for (const file of [...trackedFiles(root)].sort(byCodeUnit)) {
    if (file.includes("node_modules/") || !wanted(file)) continue;
    let code;
    try {
      code = fs.readFileSync(path.join(root, file), "utf8");
    } catch {
      continue; // listed by the index, absent from the tree
    }
    yield { file, code };
  }
}

/**
 * Every tracked test file, read lazily: tests/ and the suites next to the code
 * (src/**\/__tests__, open-sse/**\/__tests__, ...). The runner decides which suite runs each.
 * @param {string} root repository root
 * @returns {Generator<{file: string, code: string}>}
 */
export function readRepoTests(root) {
  return readTracked(root, (file) => TEST_FILE_RE.test(file));
}

/**
 * The tracked non-test modules under tests/ and scripts/, read lazily: the helpers a test may
 * read a document through.
 * @param {string} root repository root
 * @returns {Generator<{file: string, code: string}>}
 */
export function readRepoHelpers(root) {
  return readTracked(
    root,
    (file) =>
      HELPER_ROOTS.some((prefix) => file.startsWith(prefix)) &&
      MODULE_FILE_RE.test(file) &&
      !TEST_FILE_RE.test(file)
  );
}

/** Reads the changed-file list; the path is confined to the working directory. */
function readChangedList(listPath) {
  if (!listPath) throw new Error("usage: select-doc-pinned-tests.mjs <changed-files.txt>");
  const resolved = path.resolve(process.cwd(), listPath);
  const relative = path.relative(process.cwd(), resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`list path escapes the workspace: ${listPath}`);
  }
  return fs
    .readFileSync(resolved, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function main() {
  const changed = readChangedList(process.argv[2]);
  const root = process.cwd();
  const selected = selectDocPinnedTests({
    changed,
    tests: readRepoTests(root),
    helpers: readRepoHelpers(root),
  });
  if (selected.length) process.stdout.write(`${selected.join("\n")}\n`);
}

const isMain =
  process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isMain) {
  try {
    main();
  } catch (error) {
    console.error(`[select-doc-pinned-tests] ${error.message}`);
    process.exitCode = 1;
  }
}
