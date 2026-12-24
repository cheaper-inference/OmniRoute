import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

import {
  analyzeForgottenSiblingTests,
  changedSymbolsReader,
  markdown,
} from "../../scripts/check/check-forgotten-sibling-tests.mjs";

function fixture(files: Record<string, string>) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "forgotten-sibling-"));
  for (const [file, contents] of Object.entries(files)) {
    const absolute = path.join(root, file);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, contents);
  }
  return root;
}

test("detects a missing sibling test for a static consumer", () => {
  const root = fixture({
    "src/lib/value.ts": "export const value = 1;\n",
    "src/lib/consumer.ts": 'import { value } from "./value";\nexport const doubled = value * 2;\n',
    "tests/unit/consumer.test.ts": 'import "../../src/lib/consumer";\n',
  });

  const result = analyzeForgottenSiblingTests({
    root,
    changedEntries: [{ status: "M", file: "src/lib/value.ts" }],
    impactMap: { sources: { "src/lib/consumer.ts": ["tests/unit/consumer.test.ts"] } },
    allowlist: [],
  });

  assert.deepEqual(result.findings, [
    {
      changedModule: "src/lib/value.ts",
      changedSymbols: [],
      consumer: "src/lib/consumer.ts",
      candidateTest: "tests/unit/consumer.test.ts",
      reason: "candidate sibling test is absent from the PR diff",
    },
  ]);
});

test("updating the candidate sibling test clears the finding", () => {
  const root = fixture({
    "src/lib/value.ts": "export const value = 1;\n",
    "src/lib/consumer.ts": 'import { value } from "./value";\n',
    "tests/unit/consumer.test.ts": 'import "../../src/lib/consumer";\n',
  });

  const result = analyzeForgottenSiblingTests({
    root,
    changedEntries: [
      { status: "M", file: "src/lib/value.ts" },
      { status: "M", file: "tests/unit/consumer.test.ts" },
    ],
    impactMap: { sources: { "src/lib/consumer.ts": ["tests/unit/consumer.test.ts"] } },
    allowlist: [],
  });

  assert.equal(result.findings.length, 0);
});

test("barrel and dynamic-import consumers remain advisory diagnostics", () => {
  const root = fixture({
    "src/lib/value.ts": "export const value = 1;\n",
    "src/lib/index.ts": 'export { value } from "./value";\n',
    "src/lib/lazy.ts": 'export const load = () => import("./value");\n',
    "tests/unit/index.test.ts": 'import "../../src/lib/index";\n',
    "tests/unit/lazy.test.ts": 'import "../../src/lib/lazy";\n',
  });

  const result = analyzeForgottenSiblingTests({
    root,
    changedEntries: [{ status: "M", file: "src/lib/value.ts" }],
    impactMap: {
      sources: {
        "src/lib/index.ts": ["tests/unit/index.test.ts"],
        "src/lib/lazy.ts": ["tests/unit/lazy.test.ts"],
      },
    },
    allowlist: [],
  });

  assert.equal(result.findings.length, 0);
  assert.deepEqual(
    result.diagnostics.map(({ consumer, kind }) => ({ consumer, kind })),
    [
      { consumer: "src/lib/index.ts", kind: "barrel" },
      { consumer: "src/lib/lazy.ts", kind: "dynamic-import" },
    ]
  );
});

/** `modules` changed files, each imported by `consumers` files that share the same test list. */
function crossProduct(modules: number, consumers: number, tests: number) {
  const files: Record<string, string> = {};
  const sources: Record<string, string[]> = {};
  const list = Array.from({ length: tests }, (_, i) => `tests/unit/t${i}.test.ts`);
  for (let m = 0; m < modules; m++) {
    files[`src/lib/m${m}.ts`] = `export const m${m} = 1;\n`;
    for (let c = 0; c < consumers; c++) {
      files[`src/lib/m${m}c${c}.ts`] = `import { m${m} } from "./m${m}";\n`;
      sources[`src/lib/m${m}c${c}.ts`] = list;
    }
  }
  const changedEntries = Array.from({ length: modules }, (_, m) => ({
    status: "M",
    file: `src/lib/m${m}.ts`,
  }));
  return { root: fixture(files), changedEntries, impactMap: { sources }, allowlist: [] };
}

test("an item limit bounds the rows and keeps the totals exact", () => {
  const input = crossProduct(2, 3, 4);
  const all = analyzeForgottenSiblingTests(input);
  assert.equal(all.findings.length, 24);
  assert.equal(all.totals.findings, 24);

  const asked: string[] = [];
  const some = analyzeForgottenSiblingTests({
    ...input,
    itemLimit: 5,
    changedSymbolsFor: (file: string) => {
      asked.push(file);
      return ["b", "a"];
    },
  });
  assert.deepEqual(some.totals, { findings: 24, diagnostics: 0, suppressed: 0, maskingRisks: 0 });
  assert.deepEqual(
    some.findings.map((item: { candidateTest: string }) => item.candidateTest),
    all.findings.slice(0, 5).map((item: { candidateTest: string }) => item.candidateTest)
  );
  assert.deepEqual(some.findings[0].changedSymbols, ["a", "b"]);
  // The symbols cost one git diff per file: only a file that has a kept row is asked for.
  assert.deepEqual([...new Set(asked)], ["src/lib/m0.ts"]);
});

test("only a production file lists the symbols its diff adds", () => {
  // A script, a workflow or a document can have a row of its own (a test that reads it by path),
  // and those rows never carried symbols.
  const root = fixture({ "src/a.ts": "", "scripts/b.mjs": "", "docs/c.md": "" });
  const git = (...args: string[]) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", ...args], {
      cwd: root,
      encoding: "utf8",
    });
  git("init", "-q", "-b", "main");
  git("add", "-A");
  git("commit", "-q", "-m", "base");
  const base = git("rev-parse", "HEAD").trim();
  for (const file of ["src/a.ts", "scripts/b.mjs", "docs/c.md"]) {
    fs.writeFileSync(path.join(root, file), "export function added() {}\nconst other = 1;\n");
  }
  git("commit", "-q", "-a", "-m", "change");

  const symbolsFor = changedSymbolsReader(root, base);
  assert.deepEqual(symbolsFor("src/a.ts"), ["added", "other"]);
  assert.deepEqual(symbolsFor("scripts/b.mjs"), []);
  assert.deepEqual(symbolsFor("docs/c.md"), []);
});

test("the report counts the rows that were not kept", () => {
  const report = markdown(
    analyzeForgottenSiblingTests({ ...crossProduct(2, 3, 50), itemLimit: 250 }),
    "base"
  );
  assert.match(report, /^Unallowlisted findings: 300$/m);
  assert.match(report, /… and 100 more not listed/);
});

test("a diff with millions of rows fits in a small heap", () => {
  // A release pull request reached 4 GB here and took the whole Fast Quality Gates job with it.
  const { root, changedEntries } = crossProduct(1, 300, 0);
  const moduleUrl = pathToFileURL(
    path.resolve("scripts/check/check-forgotten-sibling-tests.mjs")
  ).href;
  const script = `
    const { analyzeForgottenSiblingTests } = await import(process.env.MODULE_URL);
    const list = Array.from({ length: 10000 }, (_, i) => "tests/unit/t" + i + ".test.ts");
    const sources = {};
    for (let c = 0; c < 300; c++) sources["src/lib/m0c" + c + ".ts"] = list;
    const { totals, findings } = analyzeForgottenSiblingTests({
      root: process.env.FIXTURE_ROOT,
      changedEntries: JSON.parse(process.env.CHANGED),
      impactMap: { sources },
      allowlist: [],
      itemLimit: 100,
    });
    console.log(JSON.stringify({ total: totals.findings, kept: findings.length }));
  `;
  const child = spawnSync(
    process.execPath,
    ["--max-old-space-size=160", "--input-type=module", "--eval", script],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_OPTIONS: "",
        MODULE_URL: moduleUrl,
        FIXTURE_ROOT: root,
        CHANGED: JSON.stringify(changedEntries),
      },
    }
  );
  assert.equal(child.status, 0, child.stderr.slice(0, 800));
  assert.deepEqual(JSON.parse(child.stdout), { total: 3_000_000, kept: 100 });
});
