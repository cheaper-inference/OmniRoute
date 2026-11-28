/**
 * Doc-pinned test selection (ci.yml job `test-doc-pinned`).
 *
 * A docs-only PR skips the unit, Vitest and integration suites (classify-pr-changes: code=false),
 * but some tests READ a document as a file. They ran only in the omni-queue batch, so a docs PR
 * could be green on its own and red in the batch: #21358 trimmed AGENTS.md and broke
 * tests/unit/routing-strategy-docs-sync-15159.test.ts (batch b58). The selector names the tests
 * whose path literals point at a changed document, so the PR runs them.
 */
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after } from "node:test";

import {
  changedDocuments,
  literalTargets,
  readRepoTests,
  selectDocPinnedTests,
} from "../../scripts/quality/select-doc-pinned-tests.mjs";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const SCRIPT = path.join(REPO_ROOT, "scripts/quality/select-doc-pinned-tests.mjs");

const fixtureRoots: string[] = [];
after(() => {
  for (const root of fixtureRoots) fs.rmSync(root, { recursive: true, force: true });
});

/** A small test tree: one entry per way a test can name a document. */
const TREE: Record<string, string> = {
  "tests/unit/agents-root.test.ts": 'const text = read("AGENTS.md");',
  "tests/unit/agents-url.test.ts":
    'const text = readFileSync(new URL("../../AGENTS.md", import.meta.url), "utf8");',
  "tests/unit/merge-queue/runbook.test.mjs":
    'const RUNBOOK = join(ROOT, "docs", "ops", "OMNI_QUEUE.md");',
  "tests/unit/docs/ops-scan.test.ts": 'for (const name of readdirSync("docs/ops")) check(name);',
  "tests/unit/docs/all-docs-scan.test.ts":
    'const DOCS = path.resolve(here, "../../../docs");\nwalk(DOCS);',
  "tests/unit/nested-agents.test.ts": 'const text = doc("open-sse/services/AGENTS.md");',
  "tests/unit/mirror.test.ts": "const text = doc('docs/i18n/bs/AGENTS.md');",
  "tests/unit/windows.test.ts": 'const text = read(".\\\\docs\\\\guides\\\\I18N.md");',
  "tests/unit/import-only.test.ts": 'import guide from "../../docs/ops/OMNI_QUEUE.md";',
  "tests/unit/unrelated.test.ts": 'const text = read("package.json");',
  "tests/integration/openapi.test.ts": 'const spec = read("./docs/openapi.yaml");',
};
const tests = Object.entries(TREE).map(([file, code]) => ({ file, code }));
const select = (changed: string[]) => selectDocPinnedTests({ changed, tests });

test("a changed document selects the tests that name it, root- or test-relative", () => {
  assert.deepEqual(select(["AGENTS.md"]), [
    "tests/unit/agents-root.test.ts",
    "tests/unit/agents-url.test.ts",
  ]);
});

test("a path joined from literal segments selects its test", () => {
  assert.ok(select(["docs/ops/OMNI_QUEUE.md"]).includes("tests/unit/merge-queue/runbook.test.mjs"));
});

test("a directory literal covers every document inside it", () => {
  assert.deepEqual(select(["docs/ops/OMNI_QUEUE.md"]), [
    "tests/unit/docs/all-docs-scan.test.ts",
    "tests/unit/docs/ops-scan.test.ts",
    "tests/unit/merge-queue/runbook.test.mjs",
  ]);
  // A document no test names is still covered by the tests that name its directory. A lone
  // "docs" segment of a join reads as that directory too: the selection errs on the side of
  // running a test, never on the side of skipping one.
  assert.deepEqual(select(["docs/guides/NEW_GUIDE.md"]), [
    "tests/unit/docs/all-docs-scan.test.ts",
    "tests/unit/merge-queue/runbook.test.mjs",
  ]);
});

test("the repository root is never a covering directory", () => {
  const rootReader = [
    { file: "tests/unit/root.test.ts", code: 'const ROOT = resolve(here, "../..");' },
  ];
  assert.deepEqual(selectDocPinnedTests({ changed: ["AGENTS.md"], tests: rootReader }), []);
});

test("documents inside source trees and translation mirrors are selected too", () => {
  // The impact map leaves src/, open-sse/ and docs/i18n/ to import edges; a docs-only PR has none.
  assert.deepEqual(select(["open-sse/services/AGENTS.md"]), ["tests/unit/nested-agents.test.ts"]);
  assert.deepEqual(select(["docs/i18n/bs/AGENTS.md"]), [
    "tests/unit/docs/all-docs-scan.test.ts",
    "tests/unit/merge-queue/runbook.test.mjs",
    "tests/unit/mirror.test.ts",
  ]);
});

test("a document no test reads selects nothing", () => {
  assert.deepEqual(select(["SECURITY.md"]), []);
  assert.deepEqual(select([]), []);
});

test("a file outside the docs classification is ignored", () => {
  assert.deepEqual(select(["package.json"]), []);
  assert.deepEqual(select(["src/lib/db/core.ts", "tests/unit/unrelated.test.ts"]), []);
  assert.deepEqual(changedDocuments(["package.json", "docs/a.md", "src/i18n/messages/en.json"]), [
    "docs/a.md",
  ]);
});

test("changed paths are normalized: no ./, no backslash, no blank entry", () => {
  assert.deepEqual(changedDocuments(["./AGENTS.md", "docs\\ops\\OMNI_QUEUE.md", "", "  "]), [
    "AGENTS.md",
    "docs/ops/OMNI_QUEUE.md",
  ]);
  assert.deepEqual(select(["./AGENTS.md"]), select(["AGENTS.md"]));
  assert.deepEqual(select(["docs\\openapi.yaml"]), [
    "tests/integration/openapi.test.ts",
    "tests/unit/docs/all-docs-scan.test.ts",
    "tests/unit/merge-queue/runbook.test.mjs",
  ]);
  assert.ok(select(["docs/guides/I18N.md"]).includes("tests/unit/windows.test.ts"));
});

test("the output is sorted and free of duplicates", () => {
  const twice = [...tests, ...tests].reverse();
  const out = selectDocPinnedTests({
    changed: ["docs/ops/OMNI_QUEUE.md", "AGENTS.md", "AGENTS.md", "docs/openapi.yaml"],
    tests: twice,
  });
  assert.deepEqual(out, [...new Set(out)].sort());
  assert.equal(out.length, 6);
});

test("an import specifier is not a file read", () => {
  assert.ok(!select(["docs/ops/OMNI_QUEUE.md"]).includes("tests/unit/import-only.test.ts"));
});

test("literal targets never leave the repository", () => {
  const targets = literalTargets(
    "tests/unit/a.test.ts",
    'read("../../../outside.md"); read("/etc/hosts.md"); read("../../README.md");'
  );
  assert.ok(targets.has("README.md"));
  for (const target of targets) {
    assert.ok(target && !target.startsWith("..") && !target.startsWith("/"), target);
  }
});

function fixture(files: Record<string, string>) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "doc-pinned-"));
  fixtureRoots.push(root);
  for (const [file, contents] of Object.entries(files)) {
    const absolute = path.join(root, file);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, contents);
  }
  execFileSync("git", ["init", "-q"], { cwd: root });
  execFileSync("git", ["add", "--", ...Object.keys(files)], { cwd: root });
  return root;
}

test("CLI: prints one selected test per line for the changed-file list", () => {
  const root = fixture({
    ...TREE,
    "tests/_helpers/reader.ts": 'export const text = read("AGENTS.md");',
    "changed-files.txt": "AGENTS.md\ndocs/ops/OMNI_QUEUE.md\nsrc/i18n/messages/en.json\n",
  });
  const run = spawnSync(process.execPath, [SCRIPT, "changed-files.txt"], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(
    run.stdout,
    [
      "tests/unit/agents-root.test.ts",
      "tests/unit/agents-url.test.ts",
      "tests/unit/docs/all-docs-scan.test.ts",
      "tests/unit/docs/ops-scan.test.ts",
      "tests/unit/merge-queue/runbook.test.mjs",
      "",
    ].join("\n")
  );
});

test("CLI: an empty selection prints nothing and exits 0", () => {
  const root = fixture({ ...TREE, "changed-files.txt": "SECURITY.md\n" });
  const run = spawnSync(process.execPath, [SCRIPT, "changed-files.txt"], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, "");
});

test("CLI: a list path outside the workspace or a missing list fails closed", () => {
  const root = fixture({ ...TREE });
  for (const args of [["../changed-files.txt"], ["missing.txt"], []]) {
    const run = spawnSync(process.execPath, [SCRIPT, ...args], { cwd: root, encoding: "utf8" });
    assert.notEqual(run.status, 0, JSON.stringify(args));
    assert.equal(run.stdout, "");
  }
});

// The real tree. Oracle: every test file that spells the document as a quoted literal.
function quotedLiteralOracle(names: string) {
  const out = execFileSync("git", ["grep", "-lE", `["'\`](${names})\\.md["'\`]`, "--", "tests/"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  return out.split("\n").filter((file) => /\.(test|spec)\.[cm]?[jt]sx?$/.test(file));
}

test("real tree: an AGENTS.md / CLAUDE.md edit selects the test #21358 broke in the batch", () => {
  const selected = selectDocPinnedTests({
    changed: ["AGENTS.md", "CLAUDE.md"],
    tests: readRepoTests(REPO_ROOT),
  });
  assert.ok(selected.includes("tests/unit/routing-strategy-docs-sync-15159.test.ts"));
  const oracle = quotedLiteralOracle("AGENTS|CLAUDE");
  assert.ok(oracle.length >= 10, `oracle too small: ${oracle.length}`);
  assert.deepEqual(
    oracle.filter((file) => !selected.includes(file)),
    [],
    "every test that names the document as a literal is selected"
  );
  assert.deepEqual(selected, [...new Set(selected)].sort());
});
