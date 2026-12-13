#!/usr/bin/env node
/**
 * OmniRoute — wrong-text detector for the UI catalogs (KEA-10562).
 *
 * Finds locale values that are leftovers rather than translations: the key name turned into
 * words, the raw key, or English that en.json no longer has (scripts/i18n/lib/wrong-text.mjs).
 * The ratio gate misses all three because they differ from today's English.
 *
 * Advisory: the base still carries this backlog, and only the release translation wave may
 * rewrite locale catalogs. The ratio gate (check-translation-ratio.mjs) prints one WARN line from
 * this detector; once the wave clears the backlog, `--strict` becomes the gate.
 *
 * Usage:
 *   node scripts/i18n/check-wrong-text.mjs                 # per-locale table, WARN, exit 0
 *   node scripts/i18n/check-wrong-text.mjs --strict        # exit 1 when any locale has wrong text
 *   node scripts/i18n/check-wrong-text.mjs --list          # one line per key: key, kinds, locales
 *   node scripts/i18n/check-wrong-text.mjs --json          # full result (entries per locale)
 *   node scripts/i18n/check-wrong-text.mjs --locale=pt-BR,ar
 */
import { promises as fs, existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

import { flattenLeaves } from "./check-translation-ratio.mjs";
import { WRONG_TEXT_KINDS, findWrongText } from "./lib/wrong-text.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SOURCE_LOCALE = "en";
const TAG = "[i18n-wrong-text]";

/**
 * Judges the catalogs and returns the lines to print and the exit code; no I/O.
 *
 * @param {{
 *   enFlat: Map<string, string>,
 *   localeFlats: Map<string, Map<string, string>>,
 *   untranslatable?: Set<string>,
 *   strict?: boolean,
 *   only?: string[] | null,
 * }} args
 */
export function runWrongTextCheck({
  enFlat,
  localeFlats,
  untranslatable = new Set(),
  strict = false,
  only = null,
}) {
  const result = findWrongText(enFlat, localeFlats, { untranslatable });
  const codes = [...localeFlats.keys()].filter((code) => !only || only.includes(code));
  const dirty = codes
    .filter((code) => result.locales[code].counts.total > 0)
    .sort((a, b) => result.locales[b].counts.total - result.locales[a].counts.total);
  const lines = [];
  const level = strict ? "FAIL" : "WARN";
  for (const code of dirty) {
    const c = result.locales[code].counts;
    lines.push(
      `${TAG} ${level} ${code}: ${c.total} wrong text (humanized key ${c["humanized-key"]}, raw key ${c["raw-key"]}, stale English ${c["stale-english"]})`
    );
  }
  if (dirty.length === 0) {
    lines.push(
      `${TAG} OK — no wrong text in ${codes.length} locale${codes.length === 1 ? "" : "s"}`
    );
    return { exitCode: 0, lines, result };
  }
  lines.push(
    `${TAG} ${dirty.length} of ${codes.length} locales carry wrong text; ` +
      (strict
        ? "fix: the translation wave (sync-ui-keys --translate-markers), never a feature PR."
        : "advisory until the translation wave clears the backlog; --list prints the keys.")
  );
  return { exitCode: strict ? 1 : 0, lines, result };
}

/** One tab-separated line per key, for the translation wave: key, kinds, count, locales. */
export function listWrongTextKeys(result, only = null) {
  return Object.entries(result.keys)
    .map(([key, slot]) => [key, slot.kinds, slot.locales.filter((c) => !only || only.includes(c))])
    .filter(([, , locales]) => locales.length > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([key, kinds, locales]) =>
        `${key}\t${kinds.join(",")}\t${locales.length}\t${locales.join(",")}`
    );
}

/** `--strict`, `--list`, `--json`, `--locale=a,b`; argv as in process.argv (two leading entries). */
export function parseArgs(argv) {
  const opts = { strict: false, list: false, json: false, locales: null };
  for (const arg of argv.slice(2)) {
    if (arg === "--strict") opts.strict = true;
    else if (arg === "--list") opts.list = true;
    else if (arg === "--json") opts.json = true;
    else if (arg.startsWith("--locale="))
      opts.locales = arg
        .slice(9)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
  }
  return opts;
}

async function loadJson(file) {
  return JSON.parse(await fs.readFile(file, "utf8"));
}

/**
 * Loads en.json and every locale catalog of `<root>/config/i18n.json` (all of them: stale English
 * is told apart by how many locales share a value). A configured locale without a catalog is
 * skipped; the key-completeness gates report it.
 */
export async function loadCatalogs(root = ROOT) {
  const messagesDir = path.join(root, "src", "i18n", "messages");
  const config = await loadJson(path.join(root, "config", "i18n.json"));
  const allowlist = await loadJson(path.join(root, "scripts", "i18n", "untranslatable-keys.json"));
  const untranslatable = new Set(allowlist.keys ?? []);
  const enFlat = flattenLeaves(await loadJson(path.join(messagesDir, `${SOURCE_LOCALE}.json`)));
  const localeFlats = new Map();
  for (const { code } of config.locales) {
    if (code === SOURCE_LOCALE) continue;
    const file = path.join(messagesDir, `${code}.json`);
    if (existsSync(file)) localeFlats.set(code, flattenLeaves(await loadJson(file)));
  }
  return { enFlat, localeFlats, untranslatable };
}

/**
 * Runs the command and returns its exit code; output goes through `log` (and `error` for a
 * `--strict` failure).
 */
export async function main({
  argv = process.argv,
  root = ROOT,
  log = (line) => console.log(line),
  error = (line) => console.error(line),
} = {}) {
  const opts = parseArgs(argv);
  const { enFlat, localeFlats, untranslatable } = await loadCatalogs(root);
  const run = runWrongTextCheck({
    enFlat,
    localeFlats,
    untranslatable,
    strict: opts.strict,
    only: opts.locales,
  });

  if (opts.json) {
    const locales = Object.fromEntries(
      Object.entries(run.result.locales).filter(
        ([code]) => !opts.locales || opts.locales.includes(code)
      )
    );
    log(
      JSON.stringify(
        { kinds: WRONG_TEXT_KINDS, totals: run.result.totals, locales, keys: run.result.keys },
        null,
        2
      )
    );
  } else if (opts.list) {
    for (const line of listWrongTextKeys(run.result, opts.locales)) log(line);
  } else {
    const print = run.exitCode ? error : log;
    for (const line of run.lines) print(line);
  }
  return run.exitCode;
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  main()
    .then((code) => {
      process.exitCode = code;
    })
    .catch((err) => {
      console.error(`${TAG} ERROR`, err?.stack || err?.message || String(err));
      process.exit(1);
    });
}
