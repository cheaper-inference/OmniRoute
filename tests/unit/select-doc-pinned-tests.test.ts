/**
 * Doc-pinned test selection (ci.yml job `test-doc-pinned`).
 *
 * A docs-only PR skips the unit, Vitest and integration suites (classify-pr-changes: code=false),
 * but some tests READ a document as a file. They ran only in the omni-queue batch, so a docs PR
 * could be green on its own and red in the batch: #21358 trimmed AGENTS.md and broke
 * tests/unit/routing-strategy-docs-sync-15159.test.ts (batch b58). The selector names the tests
 * whose path literals point at a changed document, so the PR runs them.
 *
 * Second round (2026-11-28): a template with interpolation pins its static directory, a document
 * read through a helper module pins the tests that name the helper (one level), an import is a
 * read, message catalogs count like documents, and tests outside tests/ are searched too.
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
  readRepoHelpers,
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
    "tests/unit/import-only.test.ts",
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
  // A message catalog is a document here (classifier: i18n, never code); i18n tooling is code.
  assert.deepEqual(
    changedDocuments([
      "package.json",
      "docs/a.md",
      "src/i18n/messages/en.json",
      "src/i18n/request.ts",
      "scripts/i18n/run-translation.mjs",
      "config/i18n.json",
    ]),
    ["docs/a.md", "src/i18n/messages/en.json"]
  );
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
  assert.equal(out.length, 7);
});

test("an imported document is a read, by relative path or by alias", () => {
  assert.ok(select(["docs/ops/OMNI_QUEUE.md"]).includes("tests/unit/import-only.test.ts"));
  const catalogs = [
    {
      file: "tests/unit/relative.test.ts",
      code: 'import en from "../../src/i18n/messages/en.json";',
    },
    { file: "tests/unit/alias.test.tsx", code: 'import en from "@/i18n/messages/en.json";' },
    { file: "tests/unit/mocked.test.tsx", code: 'vi.mock("@/i18n/messages/en.json", () => ({}));' },
    {
      file: "tests/unit/other-locale.test.ts",
      code: 'import pt from "@/i18n/messages/pt-BR.json";',
    },
    { file: "tests/unit/package.test.ts", code: 'import { load } from "js-yaml";' },
  ];
  assert.deepEqual(
    selectDocPinnedTests({ changed: ["src/i18n/messages/en.json"], tests: catalogs }),
    ["tests/unit/alias.test.tsx", "tests/unit/mocked.test.tsx", "tests/unit/relative.test.ts"]
  );
});

// tests/unit/resilience-pre-dispatch-docs-mirrors.test.ts reads
// `docs/i18n/${locale}/${relativeSource}`: no literal names the mirror, the directory does.
test("a template with interpolation pins its static directory", () => {
  const templates = [
    {
      file: "tests/unit/mirrors.test.ts",
      code: "const text = read(`docs/i18n/${locale}/${relativeSource}`);",
    },
    {
      file: "tests/unit/catalogs.test.ts",
      code: "const messages = await import(`@/i18n/messages/${locale}.json`);",
    },
    {
      file: "tests/unit/relative-template.test.ts",
      code: "const text = read(new URL(`../../docs/ops/${name}.md`, import.meta.url));",
    },
    // The static part must name a directory: an empty prefix, a prefix without "/" and the
    // repository root pin nothing.
    { file: "tests/unit/bare.test.ts", code: "read(`${name}.md`); read(`docs${suffix}`);" },
    { file: "tests/unit/root.test.ts", code: "read(new URL(`../../${path}`, import.meta.url));" },
  ];
  const pick = (changed: string[]) => selectDocPinnedTests({ changed, tests: templates });
  assert.deepEqual(pick(["docs/i18n/pt-BR/docs/architecture/RESILIENCE_GUIDE.md"]), [
    "tests/unit/mirrors.test.ts",
  ]);
  assert.deepEqual(pick(["docs/ops/OMNI_QUEUE.md"]), ["tests/unit/relative-template.test.ts"]);
  assert.deepEqual(pick(["src/i18n/messages/de.json"]), ["tests/unit/catalogs.test.ts"]);
  assert.deepEqual(pick(["AGENTS.md", "docs/architecture/A.md"]), []);
});

// tests/_helpers/mirrorFreshness.ts reads .i18n-state.json and scripts/release/facts.mjs reads
// docs/reference/derived-facts.json: the tests that use them name the helper, not the document.
const HELPERS = [
  {
    file: "tests/_helpers/mirrorFreshness.ts",
    code: 'return JSON.parse(fs.readFileSync(path.join(root, ".i18n-state.json"), "utf8"));',
  },
  {
    file: "scripts/release/facts.mjs",
    code: 'export const FACTS_SNAPSHOT_PATH = "docs/reference/derived-facts.json";',
  },
  {
    file: "tests/_helpers/wrapsFacts.ts",
    code: 'export { loadFactsSnapshot } from "../../scripts/release/facts.mjs";',
  },
  { file: "tests/_helpers/fixtures/index.ts", code: 'export const guide = read("docs/guide.md");' },
  { file: "tests/_helpers/other.ts", code: 'export const text = read("package.json");' },
];
const HELPER_TESTS = [
  {
    file: "tests/unit/explicit.test.ts",
    code: 'import { plan } from "../_helpers/mirrorFreshness.ts";',
  },
  {
    file: "tests/unit/extensionless.test.ts",
    code: 'import { plan } from "../_helpers/mirrorFreshness";',
  },
  {
    file: "tests/unit/js-suffix.test.ts",
    code: 'const m = await import("../_helpers/mirrorFreshness.js");',
  },
  {
    file: "tests/unit/facts.test.ts",
    code: 'import { loadFactsSnapshot } from "../../scripts/release/facts.mjs";',
  },
  {
    file: "tests/unit/spawns.test.mjs",
    code: 'execFileSync(process.execPath, ["scripts/release/facts.mjs"]);',
  },
  {
    file: "tests/unit/index-import.test.ts",
    code: 'import { guide } from "../_helpers/fixtures";',
  },
  {
    file: "tests/unit/two-levels.test.ts",
    code: 'import { loadFactsSnapshot } from "../_helpers/wrapsFacts.ts";',
  },
  { file: "tests/unit/other.test.ts", code: 'import { text } from "../_helpers/other.ts";' },
];
const viaHelpers = (changed: string[], helpers = HELPERS) =>
  selectDocPinnedTests({ changed, tests: HELPER_TESTS, helpers });

test("a document read by a helper module pins the tests that name the helper", () => {
  assert.deepEqual(viaHelpers([".i18n-state.json"]), [
    "tests/unit/explicit.test.ts",
    "tests/unit/extensionless.test.ts",
    "tests/unit/js-suffix.test.ts",
  ]);
  // Imported, or named as a path the test spawns.
  assert.deepEqual(viaHelpers(["docs/reference/derived-facts.json"]), [
    "tests/unit/facts.test.ts",
    "tests/unit/spawns.test.mjs",
  ]);
  assert.deepEqual(viaHelpers(["docs/guide.md"]), ["tests/unit/index-import.test.ts"]);
  assert.deepEqual(viaHelpers(["docs/reference/derived-facts.json"], []), []);
  assert.deepEqual(viaHelpers(["SECURITY.md"]), []);
});

test("helpers are followed one level: a helper of a helper pins nothing", () => {
  assert.ok(
    !viaHelpers(["docs/reference/derived-facts.json"]).includes("tests/unit/two-levels.test.ts")
  );
});

test("tests outside tests/ are searched like the others", () => {
  const colocated = [
    { file: "open-sse/services/__tests__/agents.test.ts", code: 'read("../../../AGENTS.md");' },
    {
      file: "src/shared/components/Card.test.tsx",
      code: 'import en from "@/i18n/messages/en.json";',
    },
  ];
  assert.deepEqual(
    selectDocPinnedTests({ changed: ["AGENTS.md", "src/i18n/messages/en.json"], tests: colocated }),
    ["open-sse/services/__tests__/agents.test.ts", "src/shared/components/Card.test.tsx"]
  );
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
    "tests/_helpers/state.ts": 'export const state = read(".i18n-state.json");',
    "tests/unit/uses-state.test.ts": 'import { state } from "../_helpers/state.ts";',
    "open-sse/services/__tests__/colocated.test.ts": 'read("../../../AGENTS.md");',
    "src/i18n/messages/en.json": "{}",
    "src/shared/components/Card.test.tsx": 'import en from "@/i18n/messages/en.json";',
    "changed-files.txt":
      "AGENTS.md\ndocs/ops/OMNI_QUEUE.md\nsrc/i18n/messages/en.json\n.i18n-state.json\n",
  });
  const run = spawnSync(process.execPath, [SCRIPT, "changed-files.txt"], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(
    run.stdout,
    [
      "open-sse/services/__tests__/colocated.test.ts",
      "src/shared/components/Card.test.tsx",
      "tests/unit/agents-root.test.ts",
      "tests/unit/agents-url.test.ts",
      "tests/unit/docs/all-docs-scan.test.ts",
      "tests/unit/docs/ops-scan.test.ts",
      "tests/unit/import-only.test.ts",
      "tests/unit/merge-queue/runbook.test.mjs",
      "tests/unit/uses-state.test.ts",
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

// One read of the tree for every real-tree case below.
let repo: { tests: { file: string; code: string }[]; helpers: { file: string; code: string }[] };
function realTree(changed: string[], { helpers = true } = {}) {
  repo ??= { tests: [...readRepoTests(REPO_ROOT)], helpers: [...readRepoHelpers(REPO_ROOT)] };
  return selectDocPinnedTests({ changed, tests: repo.tests, helpers: helpers ? repo.helpers : [] });
}

test("real tree: an AGENTS.md / CLAUDE.md edit selects the test #21358 broke in the batch", () => {
  const selected = realTree(["AGENTS.md", "CLAUDE.md"]);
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

test("real tree: a translated mirror selects the test that reads it through a template", () => {
  const selected = realTree(["docs/i18n/pt-BR/docs/architecture/RESILIENCE_GUIDE.md"]);
  for (const file of [
    "tests/unit/resilience-pre-dispatch-docs-mirrors.test.ts",
    "tests/unit/cli-env-quality-docs-mirrors.test.ts",
    "tests/unit/cycle-docs-mirror-contract.test.ts",
  ])
    assert.ok(selected.includes(file), file);
});

test("real tree: the facts snapshot selects a test that reads it through scripts/release/facts.mjs", () => {
  const changed = ["docs/reference/derived-facts.json"];
  const file = "tests/unit/routing-strategy-docs-sync-15159.test.ts";
  assert.ok(realTree(changed).includes(file));
  assert.ok(!realTree(changed, { helpers: false }).includes(file), "selected through the helper");
});

test("real tree: the translation ledger selects the tests behind tests/_helpers/mirrorFreshness.ts", () => {
  const selected = realTree([".i18n-state.json"]);
  assert.ok(selected.includes("tests/unit/docs/remote-token-privilege-locales.test.ts"));
  assert.ok(selected.includes("tests/unit/mirror-freshness-helper.test.ts"));
});

test("real tree: the English catalog selects a test that reads it", () => {
  const selected = realTree(["src/i18n/messages/en.json"]);
  assert.ok(selected.includes("tests/unit/global-error-messages.test.ts"));
  assert.ok(selected.length >= 20, `only ${selected.length} tests read the catalog`);
});

test("real tree: tests outside tests/ are part of the search", () => {
  repo ??= { tests: [...readRepoTests(REPO_ROOT)], helpers: [...readRepoHelpers(REPO_ROOT)] };
  const files = repo.tests.map(({ file }) => file);
  assert.ok(files.some((file) => file.startsWith("open-sse/") && file.includes("/__tests__/")));
  assert.ok(files.some((file) => file.startsWith("src/")));
  assert.ok(!files.some((file) => file.includes("node_modules/")));
  assert.ok(repo.helpers.some(({ file }) => file === "scripts/release/facts.mjs"));
  assert.ok(repo.helpers.some(({ file }) => file === "tests/_helpers/mirrorFreshness.ts"));
  assert.ok(!repo.helpers.some(({ file }) => /\.(test|spec)\.[cm]?[jt]sx?$/.test(file)));
});
