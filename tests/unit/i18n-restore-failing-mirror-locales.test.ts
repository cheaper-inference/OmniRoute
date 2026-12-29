import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  RESTORE_ERROR,
  restoreFailingLocales,
} from "../../scripts/i18n/restore-failing-mirror-locales.mjs";

// No translation and no external service: the "translation" is written by hand and the content
// tests are replaced by a predicate that rejects any mirror containing the word BROKEN.

function git(cwd: string, ...args: string[]) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: "t",
      GIT_AUTHOR_EMAIL: "t@example.invalid",
      GIT_COMMITTER_NAME: "t",
      GIT_COMMITTER_EMAIL: "t@example.invalid",
    },
  });
}

function write(root: string, rel: string, contents: string) {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), contents);
}

type StateEntry = { source_hash: string; locales: Record<string, unknown>; note?: string };
type State = { sources: Record<string, StateEntry> };

const record = (hash: string) => ({ source_hash: hash, target_hash: `t-${hash}` });

/** Base: good + bad mirrors of docs/a.md. The run retranslates both and adds docs/b.md. */
function translatedRepo(badLocales: string[], { padBytes = 0 } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "i18n-restore-"));
  git(root, "init", "-q");
  git(root, "config", "commit.gpgsign", "false");
  const locales = ["aa", "bb", "cc", "dd"];
  write(
    root,
    "config/i18n.json",
    JSON.stringify({ default: "en", locales: ["en", ...locales].map((code) => ({ code })) })
  );
  const baseState: State = { sources: { "docs/a.md": { source_hash: "old", locales: {} } } };
  for (const locale of locales) {
    write(root, `docs/i18n/${locale}/docs/a.md`, `${locale} old a\n`);
    baseState.sources["docs/a.md"].locales[locale] = record("old");
  }
  // The real .i18n-state.json is over 5 MiB; a padded state exercises git's output buffer.
  const padding: StateEntry | null = padBytes
    ? { source_hash: "pad", locales: {}, note: "x".repeat(padBytes) }
    : null;
  if (padding) baseState.sources["docs/pad.md"] = padding;
  write(root, ".i18n-state.json", `${JSON.stringify(baseState, null, 2)}\n`);
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "base");

  const state: State = {
    sources: {
      "docs/a.md": { source_hash: "new", locales: {} },
      "docs/b.md": { source_hash: "b1", locales: {} },
    },
  };
  const translatedUnits: Array<{ rel: string; locale: string }> = [];
  for (const locale of locales) {
    const mark = badLocales.includes(locale) ? "BROKEN" : "fine";
    write(root, `docs/i18n/${locale}/docs/a.md`, `${locale} new a ${mark}\n`);
    write(root, `docs/i18n/${locale}/docs/b.md`, `${locale} new b\n`);
    state.sources["docs/a.md"].locales[locale] = record("new");
    state.sources["docs/b.md"].locales[locale] = record("b1");
    translatedUnits.push({ rel: "docs/a.md", locale }, { rel: "docs/b.md", locale });
  }
  if (padding) state.sources["docs/pad.md"] = padding;
  write(root, ".i18n-state.json", `${JSON.stringify(state, null, 2)}\n`);
  const failuresPath = path.join(root, "..", `${path.basename(root)}-failures.json`);
  fs.writeFileSync(
    failuresPath,
    JSON.stringify({ translated: 8, failed: 0, failures: [], translatedUnits })
  );

  let runs = 0;
  const passes = () => {
    runs += 1;
    for (const locale of locales) {
      const file = path.join(root, `docs/i18n/${locale}/docs/a.md`);
      if (fs.readFileSync(file, "utf8").includes("BROKEN")) return false;
    }
    return true;
  };
  return { root, failuresPath, passes, runCount: () => runs };
}

const read = (root: string, rel: string) =>
  fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), "utf8") : null;

test("a bad locale goes back to the base version, a good one keeps its translation", () => {
  const repo = translatedRepo(["cc"]);
  const restored = restoreFailingLocales({
    root: repo.root,
    failuresPath: repo.failuresPath,
    passes: repo.passes,
  });

  assert.deepEqual(restored, ["cc"]);
  // The bad locale: mirror back to the base, the file this run added is gone, state as in base.
  assert.equal(read(repo.root, "docs/i18n/cc/docs/a.md"), "cc old a\n");
  assert.equal(read(repo.root, "docs/i18n/cc/docs/b.md"), null);
  const state = JSON.parse(read(repo.root, ".i18n-state.json")!);
  assert.deepEqual(state.sources["docs/a.md"].locales.cc, record("old"));
  assert.equal(state.sources["docs/b.md"].locales.cc, undefined);
  // The good locales keep this run's translation and records.
  for (const locale of ["aa", "bb", "dd"]) {
    assert.equal(read(repo.root, `docs/i18n/${locale}/docs/a.md`), `${locale} new a fine\n`);
    assert.equal(read(repo.root, `docs/i18n/${locale}/docs/b.md`), `${locale} new b\n`);
    assert.deepEqual(state.sources["docs/a.md"].locales[locale], record("new"));
  }
  // The report names the bad locale's units as failed, so the drift check excuses them and
  // the PR body lists them; they are no longer counted as translated.
  const report = JSON.parse(fs.readFileSync(repo.failuresPath, "utf8"));
  assert.deepEqual(
    report.failures.map((f: { rel: string; locale: string; error: string }) => [
      f.rel,
      f.locale,
      f.error,
    ]),
    [
      ["docs/a.md", "cc", RESTORE_ERROR],
      ["docs/b.md", "cc", RESTORE_ERROR],
    ]
  );
  assert.ok(report.translatedUnits.every((u: { locale: string }) => u.locale !== "cc"));
  assert.equal(repo.passes(), true, "the content check passes after the restore");
});

test("several bad locales are all found and restored", () => {
  const repo = translatedRepo(["aa", "dd"]);
  const restored = restoreFailingLocales({
    root: repo.root,
    failuresPath: repo.failuresPath,
    passes: repo.passes,
  });
  assert.deepEqual(restored, ["aa", "dd"]);
  assert.equal(read(repo.root, "docs/i18n/bb/docs/a.md"), "bb new a fine\n");
  assert.equal(read(repo.root, "docs/i18n/aa/docs/a.md"), "aa old a\n");
});

test("a clean run is left untouched after one content check", () => {
  const repo = translatedRepo([]);
  const before = fs.readFileSync(repo.failuresPath, "utf8");
  assert.deepEqual(
    restoreFailingLocales({
      root: repo.root,
      failuresPath: repo.failuresPath,
      passes: repo.passes,
    }),
    []
  );
  assert.equal(repo.runCount(), 1);
  assert.equal(fs.readFileSync(repo.failuresPath, "utf8"), before);
});

test("a failure the base itself has is not blamed on any locale", () => {
  const repo = translatedRepo(["bb"]);
  const restored = restoreFailingLocales({
    root: repo.root,
    failuresPath: repo.failuresPath,
    passes: () => false,
  });
  assert.equal(restored, null);
  // Nothing was restored: the translated tree is left as it was for the final check to report.
  assert.equal(read(repo.root, "docs/i18n/aa/docs/a.md"), "aa new a fine\n");
  assert.equal(read(repo.root, "docs/i18n/bb/docs/a.md"), "bb new a BROKEN\n");
});

test("the per-locale check runs exactly the workflow's final content tests", async () => {
  const { CONTENT_TESTS } = await import("../../scripts/i18n/restore-failing-mirror-locales.mjs");
  const yml = fs.readFileSync(
    path.join(import.meta.dirname, "../../.github/workflows/i18n-mirror-refresh.yml"),
    "utf8"
  );
  const step = yml.slice(yml.indexOf("- name: Check translated mirror content"));
  const run = step.slice(0, step.indexOf("\n      - name:"));
  const listed = [...run.matchAll(/tests\/unit\/\S+\.test\.ts/g)].map((m) => m[0]);
  assert.deepEqual(listed, CONTENT_TESTS);
  // The restore step runs after the translation and before the llm.txt sync and the checks.
  const order = [
    "id: translate",
    "id: restore",
    "Sync the llm.txt mirrors",
    "Check the refreshed mirrors",
  ];
  const at = order.map((needle) => yml.indexOf(needle));
  assert.ok(
    at.every((i, n) => i > 0 && (n === 0 || i > at[n - 1])),
    JSON.stringify(at)
  );
});

test("a translation state larger than 1 MiB is read back from git", () => {
  const repo = translatedRepo(["bb"], { padBytes: 2 * 1024 * 1024 });
  const restored = restoreFailingLocales({
    root: repo.root,
    failuresPath: repo.failuresPath,
    passes: repo.passes,
  });
  assert.deepEqual(restored, ["bb"]);
  assert.equal(read(repo.root, "docs/i18n/bb/docs/a.md"), "bb old a\n");
});

for (const locale of ["..", "", ".", "../docs", "zz"]) {
  test(`a report naming locale ${JSON.stringify(locale)} deletes nothing and fails clearly`, () => {
    const repo = translatedRepo(["bb"]);
    const report = JSON.parse(fs.readFileSync(repo.failuresPath, "utf8"));
    report.translatedUnits.push({ rel: "docs/a.md", locale });
    fs.writeFileSync(repo.failuresPath, JSON.stringify(report));
    const before = fs.readFileSync(repo.failuresPath, "utf8");

    assert.throws(
      () =>
        restoreFailingLocales({
          root: repo.root,
          failuresPath: repo.failuresPath,
          passes: repo.passes,
        }),
      /refusing locale/
    );
    assert.equal(repo.runCount(), 0, "refused before any test run or write");
    for (const name of ["aa", "bb", "cc", "dd"]) {
      assert.match(read(repo.root, `docs/i18n/${name}/docs/a.md`) ?? "", /new a/);
    }
    assert.equal(fs.readFileSync(repo.failuresPath, "utf8"), before);
  });
}

test("every real mirror locale passes the locale check", async () => {
  const { localeDir, mirrorLocales } =
    await import("../../scripts/i18n/restore-failing-mirror-locales.mjs");
  const repoRoot = path.join(import.meta.dirname, "../..");
  const locales = [...mirrorLocales(repoRoot)];
  const dirs = fs
    .readdirSync(path.join(repoRoot, "docs/i18n"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  assert.ok(locales.includes("pt-BR") && locales.includes("zh-CN"));
  assert.ok(!locales.includes("en"));
  for (const dir of dirs) assert.ok(locales.includes(dir), `${dir} is a config locale`);
  for (const locale of locales) {
    assert.equal(localeDir(repoRoot, locale), path.join(repoRoot, "docs/i18n", locale));
  }
});
