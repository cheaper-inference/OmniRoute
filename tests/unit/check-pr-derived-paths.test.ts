import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  orphanCleanupFiles,
  categoryOf,
  evaluateDerivedPaths,
  globToRegExp,
  loadFamilies,
  main,
  normalizeFamily,
} from "../../scripts/check/check-pr-derived-paths.mjs";
import { syncLlmMirrors } from "../../scripts/i18n/sync-llm-mirrors.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const translation = normalizeFamily(
  {
    family: "translation",
    writers: ["release/v*", "docs/i18n-*", "chore/i18n-*", "chore/derived-*"],
    companions: ["changelog.d/**"],
    categories: [
      {
        id: "ui-locale-catalogs",
        paths: ["src/i18n/messages/*.json"],
        except: ["src/i18n/messages/en.json"],
        refreshedBy: "sync-ui-keys",
      },
      { id: "docs-i18n-mirrors", paths: ["docs/i18n/**", ".i18n-state.json"] },
    ],
  },
  "inline"
);

test("glob: * stays in one segment, ** crosses directories", () => {
  assert.ok(globToRegExp("src/i18n/messages/*.json").test("src/i18n/messages/pt-BR.json"));
  assert.ok(!globToRegExp("src/i18n/messages/*.json").test("src/i18n/messages/sub/pt-BR.json"));
  assert.ok(globToRegExp("docs/i18n/**").test("docs/i18n/pt-BR/docs/guides/X.md"));
  assert.ok(globToRegExp("docs/**/*.svg").test("docs/a.svg"));
  assert.ok(globToRegExp("docs/**/*.svg").test("docs/diagrams/x/a.svg"));
  assert.ok(!globToRegExp("release/v*").test("release-notes/v1"));
  assert.ok(globToRegExp("release/v*").test("release/v3.8.55"));
  assert.ok(!globToRegExp("a.b").test("axb"), "dots are literal");
});

test("en.json is the source, never a derived file", () => {
  assert.equal(categoryOf("src/i18n/messages/en.json", translation), null);
  assert.equal(categoryOf("src/i18n/messages/ko.json", translation)?.id, "ui-locale-catalogs");
  assert.equal(categoryOf(".i18n-state.json", translation)?.id, "docs-i18n-mirrors");
});

test("a feature PR that also edits locale catalogs and mirrors fails, one entry per category", () => {
  const { violations } = evaluateDerivedPaths({
    files: [
      "src/app/x.tsx",
      "src/i18n/messages/en.json",
      "src/i18n/messages/ko.json",
      "src/i18n/messages/pt-BR.json",
      "docs/i18n/ko/llm.txt",
    ],
    branch: "feat/thing",
    families: [translation],
  });
  assert.deepEqual(
    violations.map((v) => [v.category, v.files]),
    [
      ["ui-locale-catalogs", ["src/i18n/messages/ko.json", "src/i18n/messages/pt-BR.json"]],
      ["docs-i18n-mirrors", ["docs/i18n/ko/llm.txt"]],
    ]
  );
  assert.equal(violations[0].refreshedBy, "sync-ui-keys");
});

test("a feature PR that only touches en.json passes", () => {
  const result = evaluateDerivedPaths({
    files: ["src/app/x.tsx", "src/i18n/messages/en.json", "changelog.d/features/1-x.md"],
    branch: "feat/thing",
    families: [translation],
  });
  assert.deepEqual(result, { violations: [], allowed: [] });
});

test("a translation-only PR (plus a changelog fragment) is allowed", () => {
  const { violations, allowed } = evaluateDerivedPaths({
    files: ["src/i18n/messages/ko.json", "changelog.d/fixes/9-ko.md"],
    branch: "fix/ko-wording",
    families: [translation],
  });
  assert.equal(violations.length, 0);
  assert.deepEqual(allowed, [
    { family: "translation", reason: "family-only", files: ["src/i18n/messages/ko.json"] },
  ]);
});

test("en.json next to locale edits is not a translation-only PR", () => {
  const { violations } = evaluateDerivedPaths({
    files: ["src/i18n/messages/en.json", "src/i18n/messages/ko.json"],
    branch: "fix/ko-wording",
    families: [translation],
  });
  assert.equal(violations.length, 1);
});

test("writer branches may mix derived files with anything", () => {
  for (const branch of [
    "release/v3.8.55",
    "docs/i18n-wave-1113",
    "chore/i18n-mirror-refresh",
    "chore/derived-refresh",
  ]) {
    const { violations, allowed } = evaluateDerivedPaths({
      files: ["AGENTS.md", "docs/i18n/bs/AGENTS.md"],
      branch,
      families: [translation],
    });
    assert.equal(violations.length, 0, branch);
    assert.equal(allowed[0].reason, "writer", branch);
  }
});

test("config validation names the file and the field", () => {
  assert.throws(
    () => normalizeFamily({ family: "x", categories: [] }, "f.json"),
    /f\.json: categories/
  );
  assert.throws(
    () => normalizeFamily({ family: "x", categories: [{ id: "a", paths: [] }] }, "f.json"),
    /paths must not be empty/
  );
  assert.throws(
    () =>
      normalizeFamily(
        {
          family: "x",
          categories: [
            { id: "a", paths: ["x"] },
            { id: "a", paths: ["y"] },
          ],
        },
        "f.json"
      ),
    /duplicate category id "a"/
  );
  assert.throws(
    () =>
      normalizeFamily({
        family: "x",
        writers: "release/*",
        categories: [{ id: "a", paths: ["x"] }],
      }),
    /writers/
  );
});

test("the checked-in families load and keep en.json out of every category", () => {
  const families = loadFamilies(root);
  for (const family of families) {
    for (const source of [
      "src/i18n/messages/en.json",
      "bin/cli/locales/en.json",
      "llm.txt",
      "AGENTS.md",
    ]) {
      assert.equal(
        categoryOf(source, family),
        null,
        `${family.family} claims the source ${source}`
      );
    }
  }
});

function gitIn(dir: string, ...args: string[]) {
  return execFileSync("git", args, {
    cwd: dir,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function initRepo(dir: string) {
  gitIn(dir, "init", "-q", "-b", "base");
  gitIn(dir, "config", "user.email", "test@example.invalid");
  gitIn(dir, "config", "user.name", "test");
  gitIn(dir, "config", "commit.gpgsign", "false");
  fs.mkdirSync(path.join(dir, "config/quality/derived-paths"), { recursive: true });
  fs.writeFileSync(
    path.join(dir, "config/quality/derived-paths/translation.json"),
    JSON.stringify({
      family: "translation",
      writers: ["docs/i18n-*"],
      categories: [{ id: "docs-i18n-mirrors", paths: ["docs/i18n/**"] }],
    })
  );
  fs.writeFileSync(path.join(dir, "app.ts"), "1\n");
  gitIn(dir, "add", "-A");
  gitIn(dir, "commit", "-q", "-m", "base");
  const baseSha = gitIn(dir, "rev-parse", "HEAD");
  gitIn(dir, "checkout", "-q", "-b", "feat/x");
  return baseSha;
}

function withRepo(fn: (dir: string, baseSha: string) => void) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "derived-paths-"));
  try {
    fn(dir, initRepo(dir));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function quiet<T>(fn: () => T): T {
  const { log, error } = console;
  console.log = () => {};
  console.error = () => {};
  try {
    return fn();
  } finally {
    console.log = log;
    console.error = error;
  }
}

test("main: pr mode fails a feature commit that edits a mirror; --warn reports and passes", () => {
  withRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    fs.mkdirSync(path.join(dir, "docs/i18n/ko"), { recursive: true });
    fs.writeFileSync(path.join(dir, "docs/i18n/ko/llm.txt"), "x\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "feat");
    const env = { CI: "1", BASE_SHA: baseSha };
    assert.equal(
      quiet(() => main(["--mode=pr"], env, dir)),
      1
    );
    assert.equal(
      quiet(() => main(["--mode=pr", "--warn"], env, dir)),
      0
    );
    assert.equal(
      quiet(() => main(["--mode=pr", "--branch=docs/i18n-wave-1"], env, dir)),
      0
    );
    assert.equal(
      quiet(() => main(["--mode=release"], env, dir)),
      0,
      "release mode never judges"
    );
  });
});

const LLM_MIRROR = "docs/i18n/ko/llm.txt";
const LLM_HEADER = "# OmniRoute (한국어)\n\nLanguage bar\n\n---\n\n";

for (const { name, expected, edit } of [
  { name: "accepts the copier output with the root change", expected: 0, edit: "none" },
  { name: "rejects a mirror without a root change", expected: 1, edit: "root" },
  { name: "rejects a hand-edited mirror body", expected: 1, edit: "body" },
  { name: "rejects a hand-edited locale header", expected: 1, edit: "header" },
  {
    name: "rejects a changed translation alongside the copied mirror",
    expected: 1,
    edit: "translation",
  },
  { name: "checks committed mirrors even with a synced working copy", expected: 1, edit: "dirty" },
]) {
  test(`main: ${name}`, async (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "derived-llm-mirrors-"));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    initRepo(dir);
    const write = (file: string, content: string) =>
      fs.writeFileSync(path.join(dir, file), content);
    fs.mkdirSync(path.join(dir, "docs/i18n/ko"), { recursive: true });
    write("llm.txt", "# OmniRoute\n\nOld body\n");
    write(LLM_MIRROR, `${LLM_HEADER}Old body\n`);
    write("docs/i18n/ko/README.md", "Old translation\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-qm", "base with mirrors");
    const BASE_SHA = gitIn(dir, "rev-parse", "HEAD");

    if (edit !== "root") write("llm.txt", "# OmniRoute\n\nNew body\n");
    await syncLlmMirrors({ root: dir });
    write("app.ts", "2\n");
    if (["root", "body", "dirty"].includes(edit)) write(LLM_MIRROR, `${LLM_HEADER}Hand edit\n`);
    if (edit === "header") write(LLM_MIRROR, "# Hand edit\n\n---\n\nNew body\n");
    if (edit === "translation") write("docs/i18n/ko/README.md", "New translation\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-qm", "feature change");
    if (edit === "dirty") write(LLM_MIRROR, `${LLM_HEADER}New body\n`);

    assert.equal(
      quiet(() => main(["--mode=pr"], { CI: "true", BASE_SHA }, dir)),
      expected
    );
  });
}

test("main: unresolved base is a SKIP, not a pass by accident of an empty diff", () => {
  withRepo((dir) => {
    const lines: string[] = [];
    const { log } = console;
    console.log = (line: string) => lines.push(line);
    try {
      assert.equal(main(["--mode=pr"], { CI: "1", BASE_REF: "nope" }, dir), 0);
    } finally {
      console.log = log;
    }
    assert.match(lines.join("\n"), /SKIP reason=base-unresolved/);
  });
});

test("main: --files reads an explicit change list (the classify-pr-changes format)", () => {
  withRepo((dir) => {
    const list = path.join(dir, "changed.txt");
    fs.writeFileSync(list, "app.ts\ndocs/i18n/ko/README.md\n");
    assert.equal(
      quiet(() => main(["--mode=pr", `--files=${list}`, "--branch=feat/x"], { CI: "1" }, dir)),
      1
    );
    fs.writeFileSync(list, "docs/i18n/ko/README.md\n");
    assert.equal(
      quiet(() => main(["--mode=pr", `--files=${list}`, "--branch=feat/x"], { CI: "1" }, dir)),
      0
    );
  });
});

test("main: queue batches are skipped — each PR in them was judged on its own", () => {
  withRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    fs.mkdirSync(path.join(dir, "docs/i18n/ko"), { recursive: true });
    fs.writeFileSync(path.join(dir, "docs/i18n/ko/llm.txt"), "x\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "batch");
    const env = { CI: "1", BASE_SHA: baseSha };
    for (const branch of [
      "mergify/merge-queue/abc",
      "omni-queue/release/v3.8.54/1",
      "gh-readonly-queue/main/pr-1",
    ]) {
      assert.equal(
        quiet(() => main(["--mode=pr", `--branch=${branch}`], env, dir)),
        0,
        branch
      );
    }
    assert.equal(
      quiet(() => main(["--mode=pr"], { ...env, GITHUB_EVENT_NAME: "merge_group" }, dir)),
      0
    );
  });
});

test("main: --warn in GitHub Actions also emits one ::warning annotation per violation", () => {
  withRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    fs.mkdirSync(path.join(dir, "docs/i18n/ko"), { recursive: true });
    fs.writeFileSync(path.join(dir, "docs/i18n/ko/llm.txt"), "x\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "feat");
    const lines: string[] = [];
    const { log, error } = console;
    console.log = (line: string) => lines.push(line);
    console.error = () => {};
    try {
      const env = { CI: "1", BASE_SHA: baseSha, GITHUB_ACTIONS: "true" };
      assert.equal(main(["--mode=pr", "--warn"], env, dir), 0);
      assert.equal(lines.filter((l) => l.startsWith("::warning ")).length, 1);
      lines.length = 0;
      assert.equal(main(["--mode=pr"], env, dir), 1);
      assert.equal(lines.filter((l) => l.startsWith("::warning ")).length, 0, "only in --warn");
    } finally {
      console.log = log;
      console.error = error;
    }
  });
});

// --- Orphan cleanup (2026-11-18, #20144) ------------------------------------------------------

function withDocsRepo(fn: (dir: string, baseSha: string) => void) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "derived-orphans-"));
  try {
    gitIn(dir, "init", "-q", "-b", "base");
    gitIn(dir, "config", "user.email", "test@example.invalid");
    gitIn(dir, "config", "user.name", "test");
    gitIn(dir, "config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(dir, "config/quality/derived-paths"), { recursive: true });
    fs.writeFileSync(
      path.join(dir, "config/quality/derived-paths/translation.json"),
      JSON.stringify({
        family: "translation",
        writers: ["docs/i18n-*"],
        categories: [{ id: "docs-i18n-mirrors", paths: ["docs/i18n/**", ".i18n-state.json"] }],
      })
    );
    for (const f of ["docs/plan.md", "docs/keep.md"]) {
      fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
      fs.writeFileSync(path.join(dir, f), `${f}\n`);
      for (const loc of ["ko", "fr"]) {
        const m = path.join(dir, "docs/i18n", loc, f);
        fs.mkdirSync(path.dirname(m), { recursive: true });
        fs.writeFileSync(m, `${loc} ${f}\n`);
      }
    }
    // A mirror whose source is already gone on the base (an orphan the base carries).
    fs.mkdirSync(path.join(dir, "docs/i18n/ko/docs/old"), { recursive: true });
    fs.writeFileSync(path.join(dir, "docs/i18n/ko/docs/old/gone.md"), "ko gone\n");
    // A second base orphan, upper case: code-unit order puts it before the lower-case names.
    fs.writeFileSync(path.join(dir, "docs/i18n/ko/docs/Zeta.md"), "ko zeta\n");
    const state = {
      sources: {
        "docs/plan.md": { source_hash: "p", locales: {} },
        "docs/keep.md": { source_hash: "k", locales: {} },
      },
    };
    fs.writeFileSync(path.join(dir, ".i18n-state.json"), JSON.stringify(state, null, 2) + "\n");
    fs.writeFileSync(path.join(dir, "app.ts"), "1\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "base");
    const baseSha = gitIn(dir, "rev-parse", "HEAD");
    gitIn(dir, "checkout", "-q", "-b", "chore/repo-cleanup");
    fn(dir, baseSha);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const dropPlanFromState = (dir: string, extra: Record<string, unknown> = {}) => {
  const p = path.join(dir, ".i18n-state.json");
  const state = JSON.parse(fs.readFileSync(p, "utf8"));
  delete state.sources["docs/plan.md"];
  Object.assign(state, extra);
  fs.writeFileSync(p, JSON.stringify(state, null, 2) + "\n");
};

test("orphan cleanup: deleting a doc, its mirrors and its state entry next to code is allowed", () => {
  withDocsRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    for (const f of ["docs/plan.md", "docs/i18n/ko/docs/plan.md", "docs/i18n/fr/docs/plan.md"])
      fs.rmSync(path.join(dir, f));
    fs.rmSync(path.join(dir, "docs/i18n/ko/docs/old/gone.md")); // already an orphan on the base
    dropPlanFromState(dir);
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "cleanup");
    assert.equal(
      quiet(() => main(["--mode=pr"], { CI: "1", BASE_SHA: baseSha }, dir)),
      0
    );
  });
});

test("orphan cleanup: the --json report lists the exempt files in code-unit order", () => {
  withDocsRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    for (const f of ["docs/plan.md", "docs/i18n/ko/docs/plan.md", "docs/i18n/fr/docs/plan.md"])
      fs.rmSync(path.join(dir, f));
    for (const f of ["docs/i18n/ko/docs/old/gone.md", "docs/i18n/ko/docs/Zeta.md"])
      fs.rmSync(path.join(dir, f));
    dropPlanFromState(dir);
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "cleanup");

    const chunks: string[] = [];
    const write = process.stdout.write;
    process.stdout.write = ((chunk: string | Uint8Array) => {
      chunks.push(String(chunk));
      return true;
    }) as typeof process.stdout.write;
    let code: number;
    try {
      code = main(["--mode=pr", "--json"], { CI: "1", BASE_SHA: baseSha }, dir);
    } finally {
      process.stdout.write = write;
    }
    assert.equal(code, 0);
    const report = JSON.parse(chunks.join("")) as {
      allowed: { family: string; files: string[] }[];
    };
    const orphans = report.allowed.find((entry) => entry.family === "orphan-cleanup");
    assert.deepEqual(orphans?.files, [
      ".i18n-state.json",
      "docs/i18n/fr/docs/plan.md",
      "docs/i18n/ko/docs/Zeta.md",
      "docs/i18n/ko/docs/old/gone.md",
      "docs/i18n/ko/docs/plan.md",
    ]);
  });
});

test("orphan cleanup: deleting a mirror whose source the PR keeps still fails", () => {
  withDocsRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    fs.rmSync(path.join(dir, "docs/i18n/ko/docs/keep.md"));
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "drop a live mirror");
    assert.equal(
      quiet(() => main(["--mode=pr"], { CI: "1", BASE_SHA: baseSha }, dir)),
      1
    );
  });
});

test("orphan cleanup: a state edit beyond dropping entries of removed docs still fails", () => {
  withDocsRepo((dir, baseSha) => {
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    for (const f of ["docs/plan.md", "docs/i18n/ko/docs/plan.md", "docs/i18n/fr/docs/plan.md"])
      fs.rmSync(path.join(dir, f));
    dropPlanFromState(dir, { version: 2 });
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "cleanup plus a state change");
    assert.equal(
      quiet(() => main(["--mode=pr"], { CI: "1", BASE_SHA: baseSha }, dir)),
      1
    );
  });
});

test("orphanCleanupFiles: pure rule", () => {
  const head = new Set(["docs/keep.md", "docs/i18n/ko/docs/keep.md"]);
  const base = JSON.stringify({ sources: { "docs/plan.md": {}, "docs/keep.md": { a: 1 } } });
  const out = orphanCleanupFiles({
    files: ["docs/i18n/ko/docs/plan.md", "docs/i18n/ko/docs/keep.md", ".i18n-state.json"],
    existsAtHead: (p) => head.has(p),
    readBase: (p) => (p === ".i18n-state.json" ? base : "mirror at base"),
    readHead: () => JSON.stringify({ sources: { "docs/keep.md": { a: 1 } } }),
  });
  assert.deepEqual([...out].sort(), [".i18n-state.json", "docs/i18n/ko/docs/plan.md"]);
  // a live mirror that is merely modified is never cleanup
  assert.equal(out.has("docs/i18n/ko/docs/keep.md"), false);
});

test("orphan cleanup: deleting a mirror whose source still exists stays a violation", () => {
  withDocsRepo((dir) => {
    // docs/notes.md is not in .i18n-state.json, but it exists: its mirror is not an orphan.
    fs.writeFileSync(path.join(dir, "docs/notes.md"), "notes\n");
    fs.mkdirSync(path.join(dir, "docs/i18n/ko/docs"), { recursive: true });
    fs.writeFileSync(path.join(dir, "docs/i18n/ko/docs/notes.md"), "ko notes\n");
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "untracked doc with one mirror on the base");
    const base2 = gitIn(dir, "rev-parse", "HEAD");
    fs.writeFileSync(path.join(dir, "app.ts"), "2\n");
    fs.rmSync(path.join(dir, "docs/i18n/ko/docs/notes.md"));
    gitIn(dir, "add", "-A");
    gitIn(dir, "commit", "-q", "-m", "drop the mirror");
    assert.equal(
      quiet(() => main(["--mode=pr"], { CI: "1", BASE_SHA: base2 }, dir)),
      1
    );
  });
});
