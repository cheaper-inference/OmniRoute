/**
 * `pr` mode of check-key-completeness for the PRs that DO edit locale catalogs (plan "derived
 * numbers and texts resolved only at release", 2026-11-13; scripts/i18n/lib/touched-catalogs.mjs).
 *
 * A feature PR touches en.json only, and the gate skips. A translation wave, the release refresh
 * or a translation-only PR still edits catalogs; skipping them too let a wave that deleted a key
 * or overwrote a translation with `__MISSING__` pass until the release PR (review of 2026-11-13).
 * Each changed catalog is judged against itself at the merge base instead.
 */

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { findCatalogRegressions, isClean } from "../../scripts/i18n/lib/touched-catalogs.mjs";
import { sameIcuNames } from "../../scripts/i18n/lib/icu-names.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SCRIPT = "scripts/i18n/check-key-completeness.mjs";
const COPIED = [
  SCRIPT,
  "scripts/check/lib/gateMode.mjs",
  "scripts/i18n/lib/release-mode.mjs",
  "scripts/i18n/lib/touched-catalogs.mjs",
  "scripts/i18n/lib/icu-names.mjs",
];

function git(dir: string, ...args: string[]) {
  return execFileSync("git", args, {
    cwd: dir,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function writeJson(dir: string, rel: string, value: unknown) {
  const file = path.join(dir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
}

const EN = {
  common: {
    save: "Save",
    rows: "{count} rows parsed",
    title: "Title",
    brand: "OmniRoute",
  },
};

/** Base branch `release/v9.9.9` with en + pt-BR + ko UI catalogs and en + ko CLI catalogs. */
function makeRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "i18n-touched-"));
  git(dir, "init", "-q", "-b", "release/v9.9.9");
  git(dir, "config", "user.email", "test@example.invalid");
  git(dir, "config", "user.name", "test");
  git(dir, "config", "commit.gpgsign", "false");
  for (const rel of COPIED) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.copyFileSync(path.join(REPO, rel), path.join(dir, rel));
  }
  writeJson(dir, "scripts/i18n/untranslatable-keys.json", { keys: ["common.brand"] });
  writeJson(dir, "src/i18n/messages/en.json", EN);
  writeJson(dir, "src/i18n/messages/pt-BR.json", {
    common: { save: "Salvar", rows: "{count} linhas lidas", title: "Título", brand: "OmniRoute" },
  });
  writeJson(dir, "src/i18n/messages/ko.json", {
    common: { save: "저장", rows: "{count}개 행", title: "제목", brand: "OmniRoute" },
  });
  writeJson(dir, "bin/cli/locales/en.json", { common: { ok: "OK", done: "Done" } });
  writeJson(dir, "bin/cli/locales/ko.json", { common: { ok: "확인", done: "완료" } });
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "base");
  return dir;
}

function branch(dir: string, name: string, edit: () => void) {
  git(dir, "checkout", "-q", "-b", name, "release/v9.9.9");
  edit();
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", `edit on ${name}`);
}

function run(dir: string, headRef: string, args: string[] = []) {
  const res = spawnSync(process.execPath, [SCRIPT, ...args], {
    cwd: dir,
    encoding: "utf8",
    env: {
      PATH: process.env.PATH ?? "",
      HOME: dir,
      GITHUB_EVENT_NAME: "pull_request",
      GITHUB_HEAD_REF: headRef,
      BASE_REF: "release/v9.9.9",
    },
  });
  return { code: res.status, out: `${res.stdout}${res.stderr}` };
}

test("a wave that deletes a key or overwrites translations fails in pr mode", () => {
  const dir = makeRepo();
  try {
    branch(dir, "docs/i18n-wave-1113", () => {
      writeJson(dir, "src/i18n/messages/ko.json", {
        common: { save: "__MISSING__:Save", title: "제목", brand: "OmniRoute", stray: "x" },
      });
      writeJson(dir, "src/i18n/messages/pt-BR.json", {
        common: { save: "Save", rows: "{rows} linhas lidas", title: "Título", brand: "OmniRoute" },
      });
    });
    const res = run(dir, "docs/i18n-wave-1113");
    assert.equal(res.code, 1, res.out);
    assert.match(
      res.out,
      /judging the 2 locale catalog\(s\) this PR changed against the merge base/
    );
    assert.match(
      res.out,
      /FAIL — 2\/2 changed locale catalog\(s\) regressed against the merge base/
    );
    assert.match(res.out, /ko: 1 lost key\(s\) the merge base had \(common\.rows\)/);
    assert.match(res.out, /ko: .*1 key\(s\) en\.json does not have \(common\.stray\)/);
    assert.match(res.out, /ko: .*1 translation\(s\) replaced by __MISSING__ \(common\.save\)/);
    assert.match(
      res.out,
      /pt-BR: 1 translation\(s\) replaced by the English text \(common\.save\)/
    );
    assert.match(
      res.out,
      /pt-BR: .*1 value\(s\) whose placeholders\/tags no longer match English \(common\.rows\)/
    );
    assert.doesNotMatch(res.out, /common\.brand/, "an untranslatable key may equal English");

    const warn = run(dir, "docs/i18n-wave-1113", ["--warn"]);
    assert.equal(warn.code, 0, warn.out);
    assert.match(warn.out, /WARN — 2\/2 changed locale catalog\(s\) regressed/);

    // Release mode on the same tree is the absolute gate, unchanged.
    const strict = run(dir, "docs/i18n-wave-1113", ["--mode=release"]);
    assert.equal(strict.code, 1, strict.out);
    assert.match(strict.out, /\[i18n-keys:ui\] FAIL — 1\/2 locales differ from en\.json/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a wave that only improves translations passes; a feature PR touching en.json only skips", () => {
  const dir = makeRepo();
  try {
    branch(dir, "docs/i18n-wave-good", () => {
      writeJson(dir, "src/i18n/messages/ko.json", {
        common: { save: "저장하기", rows: "{count}개 행 읽음", title: "제목", brand: "OmniRoute" },
      });
    });
    const good = run(dir, "docs/i18n-wave-good");
    assert.equal(good.code, 0, good.out);
    assert.match(
      good.out,
      /\[i18n-keys:ui\] OK — the 1 changed locale catalog\(s\) kept every key/
    );

    branch(dir, "feat/new-panel", () => {
      writeJson(dir, "src/i18n/messages/en.json", {
        common: { ...EN.common, rows: "{rows} rows parsed", panel: "Panel" },
      });
    });
    const feature = run(dir, "feat/new-panel");
    assert.equal(feature.code, 0, feature.out);
    assert.match(feature.out, /\[i18n-keys:ui\] SKIP reason=pr-mode — mode=pr \(/);
    assert.doesNotMatch(feature.out, /judging/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a locale catalog new in the PR must carry the whole en.json key set", () => {
  const dir = makeRepo();
  try {
    branch(dir, "chore/i18n-add-fr", () => {
      writeJson(dir, "src/i18n/messages/fr.json", {
        common: { save: "Enregistrer", rows: "{count} lignes", title: "Titre" },
      });
    });
    const res = run(dir, "chore/i18n-add-fr");
    assert.equal(res.code, 1, res.out);
    assert.match(
      res.out,
      /fr \(new catalog\): 1 lost key\(s\) the merge base had \(common\.brand\)/
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("the CLI catalogs get the same changed-catalog judgment", () => {
  const dir = makeRepo();
  try {
    branch(dir, "chore/i18n-cli", () => {
      writeJson(dir, "bin/cli/locales/ko.json", { common: { ok: "확인" } });
    });
    const res = run(dir, "chore/i18n-cli", ["--catalog=cli"]);
    assert.equal(res.code, 1, res.out);
    assert.match(res.out, /\[i18n-keys:cli\] FAIL — 1\/1 changed locale catalog/);
    assert.match(res.out, /ko: 1 lost key\(s\) the merge base had \(common\.done\)/);
    const ui = run(dir, "chore/i18n-cli");
    assert.equal(ui.code, 0, ui.out);
    assert.match(ui.out, /\[i18n-keys:ui\] SKIP reason=pr-mode/, "no UI catalog changed");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

const KO_UI = { save: "저장", rows: "{count}개 행", title: "제목", brand: "OmniRoute" };
const KO_CLI = { ok: "확인", done: "완료" };

/**
 * A published version on `origin/main` that put two bad translations back to English (one per
 * catalog family), and a release line that moved on without it.
 */
function makePublishedMain(dir: string, mainUi: object = { ...KO_UI, title: "Title" }) {
  git(dir, "checkout", "-q", "-b", "main", "release/v9.9.9");
  writeJson(dir, "src/i18n/messages/ko.json", { common: mainUi });
  writeJson(dir, "bin/cli/locales/ko.json", { common: { ...KO_CLI, done: "Done" } });
  git(dir, "commit", "-q", "-am", "publish");
  git(dir, "update-ref", "refs/remotes/origin/main", "main");
  git(dir, "checkout", "-q", "release/v9.9.9");
  writeJson(dir, "notes.json", { next: true });
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "next cycle");
}

function syncBack(dir: string, edit?: () => void) {
  git(dir, "checkout", "-q", "-b", "chore/derived-sync", "release/v9.9.9");
  git(dir, "merge", "-q", "--no-edit", "main");
  if (!edit) return;
  edit();
  git(dir, "commit", "-q", "-am", "edit on top of the sync");
}

test("a sync-back may bring in the English texts main published", () => {
  const dir = makeRepo();
  try {
    makePublishedMain(dir);
    syncBack(dir);
    const ui = run(dir, "chore/derived-sync");
    assert.equal(ui.code, 0, ui.out);
    assert.match(
      ui.out,
      /\[i18n-keys:ui\] accepted 1 English text\(s\) in 1 catalog\(s\): .*origin\/main \([0-9a-f]{8}\)/
    );
    assert.match(ui.out, /\[i18n-keys:ui\] OK — the 1 changed locale catalog/);
    const cli = run(dir, "chore/derived-sync", ["--catalog=cli"]);
    assert.equal(cli.code, 0, cli.out);
    assert.match(cli.out, /\[i18n-keys:cli\] accepted 1 English text\(s\) in 1 catalog\(s\)/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a sync-back still fails on a translation main did not change", () => {
  const dir = makeRepo();
  try {
    makePublishedMain(dir);
    syncBack(dir, () => {
      writeJson(dir, "src/i18n/messages/ko.json", {
        common: { ...KO_UI, title: "Title", save: "Save" },
      });
    });
    const res = run(dir, "chore/derived-sync");
    assert.equal(res.code, 1, res.out);
    assert.match(res.out, /ko: 1 translation\(s\) replaced by the English text \(common\.save\)/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a sync-back never excuses a lost key, a marker or a broken placeholder", () => {
  const dir = makeRepo();
  try {
    makePublishedMain(dir, {
      title: "__MISSING__:Title",
      rows: "{linhas}개 행",
      brand: "OmniRoute",
    });
    syncBack(dir);
    const res = run(dir, "chore/derived-sync");
    assert.equal(res.code, 1, res.out);
    assert.match(res.out, /ko: 1 lost key\(s\) the merge base had \(common\.save\)/);
    assert.match(res.out, /1 translation\(s\) replaced by __MISSING__ \(common\.title\)/);
    assert.match(res.out, /1 value\(s\) whose placeholders\/tags no longer match English/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("outside a sync-back the English text main published is still a regression", () => {
  const dir = makeRepo();
  try {
    makePublishedMain(dir);
    const english = () =>
      writeJson(dir, "src/i18n/messages/ko.json", { common: { ...KO_UI, title: "Title" } });
    const expectFailure = (name: string) => {
      const res = run(dir, name);
      assert.equal(res.code, 1, res.out);
      assert.match(
        res.out,
        /ko: 1 translation\(s\) replaced by the English text \(common\.title\)/
      );
      assert.doesNotMatch(res.out, /accepted/);
    };

    // The same text, copied by hand into a PR that does not contain main.
    branch(dir, "chore/i18n-copy", english);
    expectFailure("chore/i18n-copy");

    // The sync-back landed and the release line translated the text again.
    syncBack(dir);
    git(dir, "checkout", "-q", "release/v9.9.9");
    git(dir, "merge", "-q", "--no-edit", "--no-ff", "chore/derived-sync");
    writeJson(dir, "src/i18n/messages/ko.json", { common: { ...KO_UI, title: "표제" } });
    git(dir, "commit", "-q", "-am", "translate again");
    branch(dir, "chore/i18n-after-sync", english);
    expectFailure("chore/i18n-after-sync");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a text the line translated again after a sync-back is not undone by the next one", () => {
  const dir = makeRepo();
  try {
    makePublishedMain(dir);
    syncBack(dir);
    git(dir, "checkout", "-q", "release/v9.9.9");
    git(dir, "merge", "-q", "--no-edit", "--no-ff", "chore/derived-sync");
    writeJson(dir, "src/i18n/messages/ko.json", { common: { ...KO_UI, title: "표제" } });
    git(dir, "commit", "-q", "-am", "translate again");
    // main moves on, so the line no longer contains it.
    git(dir, "checkout", "-q", "main");
    writeJson(dir, "hotfix.json", { fixed: true });
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "hotfix");
    git(dir, "update-ref", "refs/remotes/origin/main", "main");
    // Any branch that merges main can now put the old English text back.
    git(dir, "checkout", "-q", "-b", "feat/anything", "release/v9.9.9");
    git(dir, "merge", "-q", "--no-edit", "main");
    writeJson(dir, "src/i18n/messages/ko.json", { common: { ...KO_UI, title: "Title" } });
    git(dir, "commit", "-q", "-am", "english again");
    const res = run(dir, "feat/anything");
    assert.equal(res.code, 1, res.out);
    assert.match(res.out, /ko: 1 translation\(s\) replaced by the English text \(common\.title\)/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("without origin/main in the clone a sync-back is judged like any other PR", () => {
  const dir = makeRepo();
  try {
    makePublishedMain(dir);
    syncBack(dir);
    git(dir, "update-ref", "-d", "refs/remotes/origin/main");
    const res = run(dir, "chore/derived-sync");
    assert.equal(res.code, 1, res.out);
    assert.match(res.out, /ko: 1 translation\(s\) replaced by the English text \(common\.title\)/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("findCatalogRegressions: only what got worse in the locale counts", () => {
  const baseEn = { a: "Alpha", b: "{n} items", c: "Gamma", d: "Delta", e: "OmniRoute" };
  const baseLocale = { a: "Alfa", b: "{n} itens", c: "__MISSING__:Gamma", e: "OmniRoute" };

  // Translating an absent key, replacing a marker, keeping an allowlisted brand: all clean.
  const improved = findCatalogRegressions({
    baseEn,
    headEn: baseEn,
    baseLocale,
    headLocale: { a: "Alfa!", b: "{n} itens", c: "Gama", d: "Delta-pt", e: "OmniRoute" },
    untranslatable: new Set(["e"]),
  });
  assert.ok(isClean(improved), JSON.stringify(improved));

  // A marker where there was none before is a regression only if a real translation was there.
  const markedAbsent = findCatalogRegressions({
    baseEn,
    headEn: baseEn,
    baseLocale,
    headLocale: { ...baseLocale, d: "__MISSING__:Delta" },
  });
  assert.ok(isClean(markedAbsent), JSON.stringify(markedAbsent));

  // English rewritten (placeholder renamed) in the same PR: the stale translation is the release
  // refresh's job, not a regression of this catalog.
  const rewritten = findCatalogRegressions({
    baseEn,
    headEn: { ...baseEn, b: "{count} items" },
    baseLocale,
    headLocale: { ...baseLocale, a: "Alfa nova" },
  });
  assert.ok(isClean(rewritten), JSON.stringify(rewritten));

  // A placeholder the locale already had wrong at the base is not this PR's doing.
  const preexisting = findCatalogRegressions({
    baseEn,
    headEn: baseEn,
    baseLocale: { ...baseLocale, b: "{x} itens" },
    headLocale: { ...baseLocale, b: "{y} itens" },
  });
  assert.deepEqual(preexisting.placeholder, []);

  const broken = findCatalogRegressions({
    baseEn,
    headEn: baseEn,
    baseLocale,
    headLocale: { a: "Alpha", b: "{m} itens", e: "OmniRoute" },
  });
  assert.deepEqual(broken.lost, ["c"]);
  assert.deepEqual(broken.identical, ["a"]);
  assert.deepEqual(broken.placeholder, ["b"]);
});

test("a blank translation counts as absent: filling it is clean, emptying a translation is a loss", () => {
  const en = { a: "Alpha", b: "{n} items", c: "Gamma", e: "OmniRoute" };
  const judge = (baseLocale: object, headLocale: object) =>
    findCatalogRegressions({
      baseEn: en,
      headEn: en,
      baseLocale,
      headLocale,
      untranslatable: new Set(["e"]),
    });
  const translated = { a: "Alfa", b: "{n} itens", c: "Gama", e: "OmniRoute" };

  // The translator may answer with the English word itself; no translation was lost.
  for (const blank of ["", "  "]) {
    const filled = judge(
      { ...translated, a: blank, c: blank },
      { ...translated, a: "Alpha", c: "Gama" }
    );
    assert.ok(isClean(filled), JSON.stringify(filled));
  }

  // Whatever the screen showed before (translation, English copy or marker), blank shows nothing.
  for (const blank of ["", "  "]) {
    const emptied = judge(
      { ...translated, b: "__MISSING__:{n} items", c: "Gamma" },
      { ...translated, a: blank, b: blank, c: blank, e: blank }
    );
    assert.deepEqual(emptied.lost, ["a", "b", "c", "e"]);
  }

  // A key that was already blank is not this PR's doing.
  assert.ok(isClean(judge({ ...translated, a: "" }, { ...translated, a: "" })));

  // Filling a blank gets the same placeholder check as translating an absent key.
  assert.deepEqual(judge({ ...translated, b: "" }, { ...translated, b: "{m} itens" }).placeholder, [
    "b",
  ]);
});

test("the gate lets the refresh fill a blank with the English word and stops a PR that blanks one", () => {
  const dir = makeRepo();
  const ko = { save: "저장", rows: "{count}개 행", title: "제목", brand: "OmniRoute" };
  try {
    writeJson(dir, "src/i18n/messages/ko.json", { common: { ...ko, title: "" } });
    git(dir, "commit", "-q", "-am", "blank title on the base");

    branch(dir, "chore/derived-refresh", () => {
      writeJson(dir, "src/i18n/messages/ko.json", { common: { ...ko, title: "Title" } });
    });
    const refresh = run(dir, "chore/derived-refresh");
    assert.equal(refresh.code, 0, refresh.out);
    assert.match(refresh.out, /OK — the 1 changed locale catalog\(s\) kept every key/);

    branch(dir, "chore/i18n-blanks", () => {
      writeJson(dir, "src/i18n/messages/ko.json", { common: { ...ko, save: "", title: "" } });
    });
    const blanked = run(dir, "chore/i18n-blanks");
    assert.equal(blanked.code, 1, blanked.out);
    assert.match(blanked.out, /ko: 1 lost key\(s\) the merge base had \(common\.save\)/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("sameIcuNames follows the ICU grammar of the placeholder-parity test", () => {
  assert.equal(sameIcuNames("{count} rows parsed", "{count} linhas"), true);
  assert.equal(sameIcuNames("{count} rows parsed", "{rows} linhas"), false);
  assert.equal(
    sameIcuNames(
      "Restricted to {count} endpoint{count, plural, one {} other {s}}.",
      "Omejeno na {count} {count, plural, one {končno točko} other {končnih točk}}."
    ),
    true
  );
  assert.equal(sameIcuNames("in <em>this</em> browser", "dans ce navigateur"), false);
  assert.equal(sameIcuNames("'{model}'", "'{modelo}'"), true, "a quoted run is literal text");
});

test("catalog comparison preserves literal base URLs and still rejects copied prose and markers", () => {
  const literal = "https://relay.example.com/v1";
  const en = {
    providers: {
      ccCompatibleBaseUrlPlaceholder: literal,
      readableBaseUrlPlaceholder: "Enter a base URL",
      urlStatus: "Ready",
    },
  };
  const oldCatalog = {
    providers: {
      ccCompatibleBaseUrlPlaceholder: "https://example.com/v1",
      readableBaseUrlPlaceholder: "Informe a URL-base",
      urlStatus: "Pronto",
    },
  };
  const newCatalog = {
    providers: {
      ccCompatibleBaseUrlPlaceholder: literal,
      readableBaseUrlPlaceholder: "Enter a base URL",
      urlStatus: "__MISSING__:Ready",
    },
  };
  const actual = findCatalogRegressions({
    baseEn: en,
    headEn: en,
    baseLocale: oldCatalog,
    headLocale: newCatalog,
  });
  assert.deepEqual(actual.identical, ["providers.readableBaseUrlPlaceholder"]);
  assert.deepEqual(actual.marker, ["providers.urlStatus"]);
});
