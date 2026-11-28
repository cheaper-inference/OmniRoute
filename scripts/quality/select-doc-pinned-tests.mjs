#!/usr/bin/env node
/**
 * Doc-pinned test selection for ci.yml's `test-doc-pinned` job.
 *
 * A docs-only PR is classified code=false (classify-pr-changes.mjs), so ci.yml skips the unit,
 * Vitest and integration suites for it. Some tests READ a document as a file (AGENTS.md,
 * docs/ops/OMNI_QUEUE.md, docs/openapi.yaml, ...). They ran only in the omni-queue batch, where
 * a docs PR that broke one turned the whole batch red (#21358, batch b58).
 *
 * Given the changed files of a PR, this prints the test files under tests/ whose path literals
 * name a changed document, or a directory that contains it. The literal grammar is the impact
 * map's (lib/pathLiteralEdges.mjs: plain literals, `new URL("...", import.meta.url)`,
 * join/resolve of literal segments), read both test-relative and root-relative. Unlike the
 * impact map it keeps documents under src/, open-sse/, tests/ and docs/i18n/, matches a changed
 * path that no longer exists (a deleted or renamed document) and lets a directory literal cover
 * the documents inside it.
 *
 * The match errs on the side of running a test: a lone "docs" segment of a join reads as the
 * docs directory. What it cannot see is a document read through a helper module or by a script
 * the test spawns; those tests still run in the batch only.
 *
 * usage: node scripts/quality/select-doc-pinned-tests.mjs <changed-files.txt>
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { classifyPaths } from "./classify-pr-changes.mjs";
import { pathLiteralCandidates, trackedFiles } from "./lib/pathLiteralEdges.mjs";

const TEST_FILE_RE = /\.(test|spec)\.[cm]?[jt]sx?$/;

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
  const normalized = path.posix.normalize(text).replace(/\/+$/, "");
  if (normalized === "." || normalized === ".." || normalized.startsWith("../")) return "";
  return normalized;
}

/**
 * The changed files ci.yml classifies as documents, normalized, sorted and de-duplicated.
 * @param {string[]} changed relative paths from git diff
 */
export function changedDocuments(changed) {
  const documents = new Set();
  for (const raw of changed) {
    const file = normalizeRepoPath(raw);
    if (!file) continue;
    const { docs, code } = classifyPaths([file]);
    if (docs && !code) documents.add(file);
  }
  return [...documents].sort();
}

function ancestorDirectories(file) {
  const directories = [];
  for (let end = file.lastIndexOf("/"); end > 0; end = file.lastIndexOf("/", end - 1)) {
    directories.push(file.slice(0, end));
  }
  return directories;
}

/**
 * Root-relative paths the string literals of a test can name, each read test-relative and
 * root-relative like extractPathLiteralEdges does.
 * @param {string} testFile root-relative test path
 * @param {string} code its source
 * @returns {Set<string>}
 */
export function literalTargets(testFile, code) {
  const targets = new Set();
  const directory = path.posix.dirname(testFile);
  for (const candidate of pathLiteralCandidates(code)) {
    const literal = candidate.replace(/\\/g, "/");
    if (literal.startsWith("/")) continue;
    for (const target of [
      normalizeRepoPath(`${directory}/${literal}`),
      normalizeRepoPath(literal),
    ]) {
      if (target) targets.add(target);
    }
  }
  return targets;
}

/**
 * @param {{changed: string[], tests: Iterable<{file: string, code: string}>}} input
 *   changed: the PR's changed files; tests: the test files to search, with their source.
 * @returns {string[]} sorted, de-duplicated test files pinned to a changed document
 */
export function selectDocPinnedTests({ changed, tests }) {
  // A test is pinned when a literal names a changed document or one of its directories.
  const pinned = new Set();
  for (const document of changedDocuments(changed)) {
    pinned.add(document);
    for (const directory of ancestorDirectories(document)) pinned.add(directory);
  }
  if (!pinned.size) return [];
  // Tokenizing ~10k test files costs tens of seconds, so skip the files that cannot match.
  // A literal target ends in a segment spelled in the source, unless ".." segments consumed
  // the whole literal and it ends in a directory of the test itself.
  const lastSegments = [...new Set([...pinned].map((p) => p.slice(p.lastIndexOf("/") + 1)))];
  const selected = new Set();
  for (const { file, code } of tests) {
    const testFile = normalizeRepoPath(file);
    if (!testFile || selected.has(testFile)) continue;
    const mayMatch =
      lastSegments.some((segment) => code.includes(segment)) ||
      ancestorDirectories(testFile).some((directory) => pinned.has(directory));
    if (!mayMatch) continue;
    for (const target of literalTargets(testFile, code)) {
      if (pinned.has(target)) {
        selected.add(testFile);
        break;
      }
    }
  }
  return [...selected].sort();
}

/**
 * The tracked test files under tests/, read lazily.
 * @param {string} root repository root
 * @returns {Generator<{file: string, code: string}>}
 */
export function* readRepoTests(root) {
  for (const file of [...trackedFiles(root)].sort()) {
    if (!file.startsWith("tests/") || !TEST_FILE_RE.test(file)) continue;
    let code;
    try {
      code = fs.readFileSync(path.join(root, file), "utf8");
    } catch {
      continue; // listed by the index, absent from the tree
    }
    yield { file, code };
  }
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
  const selected = selectDocPinnedTests({ changed, tests: readRepoTests(process.cwd()) });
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
