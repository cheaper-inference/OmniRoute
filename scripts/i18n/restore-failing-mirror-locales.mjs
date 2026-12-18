#!/usr/bin/env node
// Per-locale content gate for the scheduled i18n mirror refresh.
//
// The machine translation sometimes moves a command inside a list item or leaves a paragraph
// in English, and the content tests below reject the whole run for one bad locale: 52 refresh
// runs in a row failed that way (04/12 to 17/12) while 60+ locales had translated fine.
//
//   --restore  right after the translation: when the content tests fail, find the locales
//              that break them (halving the candidate set, so a few bad locales among 66 need
//              a few dozen test runs, not 66), put each one back to the checked-out version
//              (its docs/i18n/<locale>/ files and its .i18n-state.json records) and record its
//              units as failed in the --failures-json report. The refresh then treats them like
//              a locale whose translation failed: the drift check excuses them, the PR body
//              lists them, and the next run retries them.
//   --check    run the content tests on the tree as it is (the workflow's final step runs the
//              same list inline; a unit test keeps the two lists equal).
//
// The run goes red only when the content tests still fail after the restore.

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import { realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const STATE_REL = ".i18n-state.json";
const MIRROR_ROOT = "docs/i18n";
export const RESTORE_ERROR = "content check failed after translation; restored to the base version";

/** The tests that read translated mirror content; the same list as the workflow's final check. */
export const CONTENT_TESTS = [
  "tests/unit/cli-env-quality-docs-mirrors.test.ts",
  "tests/unit/cycle-docs-mirror-contract.test.ts",
  "tests/unit/docs/remote-token-privilege-locales.test.ts",
  "tests/unit/docs/route-guard-import-locales.test.ts",
  "tests/unit/docs/vision-key-scope-locales.test.ts",
  "tests/unit/resilience-pre-dispatch-docs-mirrors.test.ts",
];

/** Runs the content tests; true when they pass. */
export function runContentTests({ root = ROOT, stdio = "inherit" } = {}) {
  const result = spawnSync(process.execPath, ["--import", "tsx/esm", "--test", ...CONTENT_TESTS], {
    cwd: root,
    stdio,
    env: { ...process.env, OMNIROUTE_GATE_MODE: "pr" },
  });
  return result.status === 0;
}

// .i18n-state.json is over 1 MiB, the default execFileSync buffer.
const GIT_BUFFER = 256 * 1024 * 1024;

function git(root, args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: GIT_BUFFER });
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, value) {
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

const LOCALE_CODE = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8}){0,2}$/;

/** Mirror locales from config/i18n.json, the translator's own source of truth. */
export function mirrorLocales(root = ROOT) {
  const config = readJson(path.join(root, "config/i18n.json"));
  const excluded = new Set(config.docsExcluded ?? ["en"]);
  return new Set(config.locales.map((entry) => entry.code).filter((code) => !excluded.has(code)));
}

/**
 * The mirror directory of `locale`, or an error. This script deletes that directory, and the
 * locale comes from a report and a state file a translation run rewrites, so it must be a known
 * mirror locale, look like a locale code, and resolve strictly inside docs/i18n/.
 */
export function localeDir(root, locale, allowed = mirrorLocales(root)) {
  if (typeof locale !== "string" || !allowed.has(locale) || !LOCALE_CODE.test(locale)) {
    throw new Error(
      `refusing locale ${JSON.stringify(locale)}: not a mirror locale of config/i18n.json`
    );
  }
  const mirrorRoot = path.resolve(root, MIRROR_ROOT);
  const dir = path.resolve(mirrorRoot, locale);
  if (path.dirname(dir) !== mirrorRoot) {
    throw new Error(`refusing locale ${JSON.stringify(locale)}: resolves outside ${MIRROR_ROOT}/`);
  }
  return dir;
}

/** Snapshot of one locale: its mirror files on disk and its state records. */
function snapshotLocale(root, state, locale) {
  const dir = localeDir(root, locale);
  const files = new Map();
  const walk = (current) => {
    if (!fs.existsSync(current)) return;
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) walk(absolute);
      else files.set(path.relative(root, absolute), fs.readFileSync(absolute));
    }
  };
  walk(dir);
  const records = new Map();
  for (const [rel, entry] of Object.entries(state.sources)) {
    if (entry.locales && locale in entry.locales) records.set(rel, entry.locales[locale]);
  }
  return { files, records };
}

/** Make the locale match `snapshot` exactly: files on disk and state records. */
function applyLocale(root, state, locale, snapshot) {
  const dir = localeDir(root, locale);
  fs.rmSync(dir, { recursive: true, force: true });
  for (const [rel, contents] of snapshot.files) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), contents);
  }
  for (const [rel, entry] of Object.entries(state.sources)) {
    if (!entry.locales) continue;
    if (snapshot.records.has(rel)) entry.locales[locale] = snapshot.records.get(rel);
    else delete entry.locales[locale];
  }
}

/** The locale as it is in the checked-out commit (HEAD). */
function baseLocale(root, locale) {
  localeDir(root, locale);
  const files = new Map();
  const listed = git(root, [
    "ls-tree",
    "-r",
    "--name-only",
    "HEAD",
    "--",
    `${MIRROR_ROOT}/${locale}/`,
  ])
    .split("\n")
    .filter(Boolean);
  for (const rel of listed) {
    files.set(
      rel,
      execFileSync("git", ["show", `HEAD:${rel}`], { cwd: root, maxBuffer: GIT_BUFFER })
    );
  }
  const baseState = JSON.parse(git(root, ["show", `HEAD:${STATE_REL}`]));
  const records = new Map();
  for (const [rel, entry] of Object.entries(baseState.sources ?? {})) {
    if (entry.locales && locale in entry.locales) records.set(rel, entry.locales[locale]);
  }
  return { files, records };
}

/**
 * Find and restore the locales that break the content tests.
 * `passes()` runs the content tests on the current tree. Returns the restored locales.
 */
export function restoreFailingLocales({
  root = ROOT,
  failuresPath,
  passes = () => runContentTests({ root }),
}) {
  const report = readJson(failuresPath);
  const translatedUnits = report.translatedUnits ?? [];
  const locales = [...new Set(translatedUnits.map((unit) => unit.locale))].sort();
  const allowed = mirrorLocales(root);
  for (const locale of locales) localeDir(root, locale, allowed);
  if (!locales.length || passes()) return [];

  const statePath = path.join(root, STATE_REL);
  const state = readJson(statePath);
  const translated = new Map(
    locales.map((locale) => [locale, snapshotLocale(root, state, locale)])
  );
  const base = new Map(locales.map((locale) => [locale, baseLocale(root, locale)]));
  const set = (group, from) => {
    for (const locale of group) applyLocale(root, state, locale, from.get(locale));
    writeJson(statePath, state);
  };

  // Everything back to the base; if that still fails, the failure is not in this run's locales.
  set(locales, base);
  if (!passes()) {
    set(locales, translated);
    return null;
  }

  const bad = [];
  const admit = (group) => {
    set(group, translated);
    if (passes()) return;
    set(group, base);
    if (group.length === 1) {
      bad.push(group[0]);
      return;
    }
    const half = Math.ceil(group.length / 2);
    admit(group.slice(0, half));
    admit(group.slice(half));
  };
  admit(locales);

  const restored = new Set(bad);
  report.failures = [
    ...(report.failures ?? []),
    ...translatedUnits
      .filter((unit) => restored.has(unit.locale))
      .map((unit) => ({ rel: unit.rel, locale: unit.locale, error: RESTORE_ERROR })),
  ];
  report.translatedUnits = translatedUnits.filter((unit) => !restored.has(unit.locale));
  writeJson(failuresPath, report);
  return bad.sort();
}

function arg(name) {
  const prefix = `${name}=`;
  const hit = process.argv.find((value) => value.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : "";
}

function main() {
  if (process.argv.includes("--check")) process.exit(runContentTests() ? 0 : 1);
  if (!process.argv.includes("--restore")) {
    console.error(
      "usage: restore-failing-mirror-locales.mjs --restore --failures-json=<path> | --check"
    );
    process.exit(2);
  }
  const failuresPath = arg("--failures-json");
  if (!failuresPath || !fs.existsSync(failuresPath)) {
    console.log("No translation report: nothing to check per locale.");
    return;
  }
  const restored = restoreFailingLocales({ failuresPath: path.resolve(failuresPath) });
  if (restored === null) {
    console.log(
      "The content tests fail even with every translated locale restored; leaving the tree as translated."
    );
  } else if (restored.length) {
    console.log(`Restored to the base version: ${restored.join(", ")}`);
  } else {
    console.log("Content tests pass on every translated locale.");
  }
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (summaryPath && restored?.length) {
    fs.appendFileSync(
      summaryPath,
      `### Locales restored after the content check\n\n${restored.map((l) => `- \`${l}\``).join("\n")}\n\n`
    );
  }
  const outputPath = process.env.GITHUB_OUTPUT;
  if (outputPath) {
    fs.appendFileSync(outputPath, `restored=${restored?.length ? restored.join(",") : ""}\n`);
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  try {
    main();
  } catch (error) {
    console.error(
      `restore-failing-mirror-locales: ${error instanceof Error ? error.message : String(error)}`
    );
    process.exit(1);
  }
}
