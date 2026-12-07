import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  globToRegExp,
  loadTreeReaders,
  TREE_READERS_RELATIVE_PATH,
} from "../../scripts/quality/lib/treeReaderEdges.mjs";
import { selectImpacted } from "../../scripts/quality/select-impacted-tests.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const treeReaders = loadTreeReaders(root);
const packReader = "tests/unit/pack-artifact-entrypoint-closures.test.ts";

const replays = [
  {
    prs: "#22276/#22268",
    changed: ["bin/omniroute.mjs", "bin/cli/launch-env.mjs"],
    expected: [packReader],
  },
  {
    prs: "#20762",
    changed: ["src/app/api/v1/images/edits/route.ts", "open-sse/utils/kieMedia.ts"],
    expected: [
      "tests/unit/hard-session-lease-bypass-inventory.test.ts",
      "tests/unit/fal-boundary.test.ts",
    ],
  },
  {
    prs: "#20868",
    changed: [
      "docs/i18n/zh-CN/README.md",
      "docs/i18n/de/docs/architecture/QUALITY_GATES.md",
      "docs/i18n/de/docs/ops/RELEASE_CHECKLIST.md",
    ],
    expected: [
      "tests/unit/podman-machine-guidance-8497.test.ts",
      "tests/unit/cycle-docs-mirror-contract.test.ts",
    ],
  },
  {
    prs: "#22035/#22037",
    changed: ["src/app/api/radar/star/route.ts"],
    expected: ["tests/unit/error-public-boundaries-hardening.test.ts"],
  },
  {
    prs: "fixture-only",
    changed: ["tests/unit/fixtures/error-public-boundaries-hardening.fixture.ts"],
    expected: ["tests/unit/error-public-boundaries-hardening.test.ts"],
  },
  {
    prs: "published-script-only",
    changed: ["scripts/build/assembleStandalone.mjs"],
    expected: [packReader],
  },
];

for (const { prs, changed, expected } of replays) {
  test(`PR ${prs} → selects its declared tree readers`, () => {
    const sources = Object.fromEntries(
      changed.filter((file) => /^(src|open-sse)\//.test(file)).map((file) => [file, []])
    );
    const map = { sources, artifacts: {} };
    const selected = selectImpacted({ changed, map, treeReaders });
    const withoutTreeReaders = selectImpacted({ changed, map });

    assert.ok(!selected.includes("__RUN_ALL__"));
    for (const reader of expected) {
      assert.ok(selected.includes(reader), `${reader} should be selected`);
      assert.ok(!withoutTreeReaders.includes(reader), `${reader} requires the declared edge`);
    }
  });
}

test("the pack tree reader declares exactly the published scripts", () => {
  const { files }: { files: string[] } = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8")
  );
  const publishedScripts = [...new Set(files.filter((file) => /^scripts\/.*\.[mc]js$/.test(file)))];
  const pack = treeReaders.find(({ test }) => test === packReader);
  assert.ok(pack, `${packReader} needs a tree-reader declaration`);
  assert.deepEqual(
    pack.reads.filter((file) => file.startsWith("scripts/")),
    publishedScripts.sort()
  );
});

test("an unpublished script does not select the pack tree reader", () => {
  const selected = selectImpacted({
    changed: ["scripts/check/check-pr-derived-paths.mjs"],
    map: { sources: {}, artifacts: {} },
    treeReaders,
  });
  assert.ok(!selected.includes(packReader));
});

test("hub changes keep RUN_ALL precedence over tree-reader hits", () => {
  assert.deepEqual(
    selectImpacted({
      changed: ["bin/omniroute.mjs", "package.json"],
      map: { sources: {}, artifacts: {} },
      treeReaders,
    }),
    ["__RUN_ALL__"]
  );
});

test("tree-reader declarations reference existing tests and tracked paths", () => {
  const registry: { tests: Record<string, { reads: string[]; why: string }> } = JSON.parse(
    fs.readFileSync(path.join(root, TREE_READERS_RELATIVE_PATH), "utf8")
  );
  const tracked = execFileSync("git", ["ls-files", "-z"], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  })
    .split("\0")
    .filter(Boolean);

  for (const [reader, { reads, why }] of Object.entries(registry.tests)) {
    assert.ok(fs.statSync(path.join(root, reader), { throwIfNoEntry: false })?.isFile(), reader);
    assert.ok(typeof why === "string" && why.trim(), `${reader} needs a reason`);
    for (const glob of reads) {
      assert.ok(!path.posix.isAbsolute(glob) && !path.win32.isAbsolute(glob), glob);
      assert.ok(!glob.startsWith("../"), glob);
      const pattern = globToRegExp(glob);
      assert.ok(
        tracked.some((file) => pattern.test(file)),
        `${reader}: ${glob} matches no file`
      );
    }
  }
});

test("globstar matches zero or more path segments", () => {
  const pattern = globToRegExp("a/**/b.ts");
  assert.match("a/b.ts", pattern);
  assert.match("a/x/y/b.ts", pattern);
  assert.doesNotMatch("src/a/b.ts", pattern);
  assert.match("a/x/y/b.ts", globToRegExp("a/**"));
});

test("star and question mark stay within one path segment", () => {
  assert.match("a.ts", globToRegExp("*.ts"));
  assert.doesNotMatch("src/a.ts", globToRegExp("*.ts"));
  assert.match("src/a.ts", globToRegExp("src/?.ts"));
  assert.doesNotMatch("src/aa.ts", globToRegExp("src/?.ts"));
  assert.doesNotMatch("src//.ts", globToRegExp("src/?.ts"));
});

test("braces select alternatives and regex punctuation stays literal", () => {
  const alternatives = globToRegExp("{x,y}.md");
  assert.match("x.md", alternatives);
  assert.match("y.md", alternatives);
  assert.doesNotMatch("yXmd", alternatives);

  const provider = globToRegExp("src/[provider]/r.ts");
  assert.match("src/[provider]/r.ts", provider);
  assert.doesNotMatch("src/p/r.ts", provider);
  assert.doesNotMatch("src/provider/r.ts", provider);
  assert.match("src/a(b)+c.ts", globToRegExp("src/a(b)+c.ts"));
});

test("long unclosed brace alternatives compile in under one second", () => {
  const commas = "{" + ",".repeat(200_000);
  const segments = "{" + "a,".repeat(100_000);
  const start = performance.now();
  assert.doesNotThrow(() => globToRegExp(commas));
  assert.doesNotThrow(() => globToRegExp(segments));
  const elapsed = performance.now() - start;

  assert.ok(elapsed < 1000, `Compiling both globs took ${elapsed.toFixed(1)} ms`);
});

test("brace edge cases keep the tokenization of the previous expression", () => {
  // Sources produced before the brace alternative was made linear (S8786); the change must keep them.
  const expected: Array<[string, string]> = [
    ["{a,,b}.md", "^(?:a||b)\\.md$"],
    ["{,}", "^(?:|)$"],
    ["{a}.md", "^\\{a\\}\\.md$"],
    ["{a,{b,c}}", "^\\{a,(?:b|c)\\}$"],
    ["x{a,b", "^x\\{a,b$"],
    ["{a,b}}", "^(?:a|b)\\}$"],
    ["src/{a,b}/[id]/*.ts", "^src\\/(?:a|b)\\/\\[id\\]\\/[^/]*\\.ts$"],
  ];
  for (const [glob, source] of expected) assert.equal(globToRegExp(glob).source, source, glob);
});

test("loadTreeReaders tolerates a missing registry and rejects malformed declarations", (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "tia-tree-readers-"));
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }));
  assert.deepEqual(loadTreeReaders(tempRoot), []);

  const registryPath = path.join(tempRoot, TREE_READERS_RELATIVE_PATH);
  fs.mkdirSync(path.dirname(registryPath), { recursive: true });
  fs.writeFileSync(registryPath, "{");
  assert.throws(() => loadTreeReaders(tempRoot), SyntaxError);

  for (const entry of [{}, { reads: [] }, { reads: [42] }]) {
    fs.writeFileSync(registryPath, JSON.stringify({ tests: { "tests/unit/x.test.ts": entry } }));
    assert.throws(() => loadTreeReaders(tempRoot), /non-empty reads array/);
  }
});
