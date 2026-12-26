#!/usr/bin/env node
/**
 * Repairs translated mirrors already on disk: rebases the relative links and images copied
 * verbatim from the English source (see lib/mirror-paths.mjs) and pins the source's heading
 * anchors the mirror, or a root-level source, links to (see lib/mirror-anchors.mjs, #23743). New
 * mirrors get both when run-translation.mjs writes them; this repairs the ones it has not
 * rewritten since.
 *
 *   node scripts/i18n/rebase-mirror-paths.mjs docs/i18n/ja/README.md [...]
 *   node scripts/i18n/rebase-mirror-paths.mjs --dry-run docs/i18n/{ja,ko}/README.md
 *   node scripts/i18n/rebase-mirror-paths.mjs --record-state --all
 *
 * `--all` takes every mirror of a root-level source, and of the pages those sources link to with
 * an anchor. Existence is checked against the files git tracks (plus their directories), so paths
 * are rebased the same way in a sparse checkout; the anchors come from the root-level sources
 * that have a mirror on disk. A linked `docs/**` page only gets its anchors: its paths keep the
 * source form (see rebasesMirrorOf). Mirrors of other `docs/**` pages are skipped.
 *
 * `--record-state` keeps `.i18n-state.json` honest: a mirror in sync with its source and record
 * is repaired and re-hashed, one already reported as hand-edited is repaired and stays reported,
 * and one behind its source is left alone (see repairMode). The drift check reports the same
 * mirrors before and after. Without it, run `npm run i18n:run -- --adopt --targets-only`
 * afterwards so the state records the rewrite.
 */
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import { existsSync, promises as fs, realpathSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { fragmentsToPin, pinMirrorAnchors, readInboundFragments } from "./lib/mirror-anchors.mjs";
import { rebaseMirrorPaths, rebasesMirrorOf, rootLevelMirrors } from "./lib/mirror-paths.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const MIRROR = /^docs\/i18n\/([^/]+)\/(.+)$/;
const STATE = ".i18n-state.json";

const sha256 = (buffer) => crypto.createHash("sha256").update(buffer).digest("hex");

export function trackedPaths(root = ROOT) {
  const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, maxBuffer: 1 << 28 })
    .toString("utf8")
    .split("\0")
    .filter(Boolean);
  const all = new Set(files);
  for (const file of files) {
    for (let dir = path.posix.dirname(file); dir !== "."; dir = path.posix.dirname(dir)) {
      if (all.has(dir)) break;
      all.add(dir);
    }
  }
  return all;
}

/** Every mirror `--all` takes: the root-level ones, then the pages they link to with an anchor. */
export function repairableMirrors(root = ROOT) {
  const mirrors = rootLevelMirrors(root);
  const locales = [...new Set(mirrors.map((rel) => MIRROR.exec(rel)[1]))];
  const linked = [...readInboundFragments(root).keys()]
    .filter((page) => !rebasesMirrorOf(page))
    .flatMap((page) => locales.map((locale) => `docs/i18n/${locale}/${page}`))
    .filter((rel) => existsSync(path.join(root, rel)));
  return [...mirrors, ...linked.sort()];
}

/**
 * What the repair may do with one mirror under `state`, so the drift check reports after the
 * repair exactly what it reported before:
 *   "record" — in sync with its source and its record: repair it and move its target_hash;
 *   "keep"   — the file already differs from its record (reported as hand-edited): repair it and
 *              leave the record, so it stays reported; this is where a mirror whose
 *              retranslation keeps failing sits;
 *   "skip"   — no record, no source, or behind its source with a matching file: a rewrite would
 *              turn a stale mirror into a hand-edited one.
 */
function repairMode(state, sourceRel, locale, sourceBytes, mirrorBytes) {
  const entry = state.sources?.[sourceRel];
  const info = entry?.locales?.[locale];
  if (!info?.target_hash || sourceBytes === null) return "skip";
  if (info.target_hash !== sha256(mirrorBytes)) return "keep";
  const sourceHash = sha256(sourceBytes);
  return entry.source_hash === sourceHash && info.source_hash === sourceHash ? "record" : "skip";
}

/**
 * Repairs `mirrorRels` in place and returns the ones that changed (or would, with `dryRun`).
 * With `state` (a parsed `.i18n-state.json`), each mirror is repaired as repairMode allows, and
 * only an in-sync mirror's record gets the repaired file's target_hash and updated_at.
 * Each record it moves is also pushed to `recorded` as `{ sourceRel, locale, record }`, right
 * after its mirror is written, so a caller can save them even when a later mirror throws.
 * `format(text, absPath)` runs on a repaired mirror before it is written and hashed, so the
 * recorded hash matches what lint-staged would commit (run-translation formats the same way).
 */
export async function rebaseMirrors(
  mirrorRels,
  {
    root = ROOT,
    dryRun = false,
    exists,
    state,
    format,
    recorded = [],
    now = new Date().toISOString(),
  } = {}
) {
  const has =
    exists ??
    (
      (set) => (p) =>
        set.has(p)
    )(trackedPaths(root));
  const inbound = readInboundFragments(root);
  const changed = [];
  for (const mirrorRel of mirrorRels) {
    const match = MIRROR.exec(mirrorRel);
    if (!match) throw new Error(`not a mirror under docs/i18n/<locale>/: ${mirrorRel}`);
    const [, locale, sourceRel] = match;
    const rootLevel = rebasesMirrorOf(sourceRel);
    if (!rootLevel && !inbound.has(sourceRel)) continue;
    const abs = path.join(root, ...mirrorRel.split("/"));
    const bytes = await fs.readFile(abs);
    const sourceAbs = path.join(root, sourceRel);
    const sourceBytes = existsSync(sourceAbs) ? await fs.readFile(sourceAbs) : null;
    const mode = state ? repairMode(state, sourceRel, locale, sourceBytes, bytes) : "keep";
    if (mode === "skip") continue;
    const text = bytes.toString("utf8");
    const rebased = rootLevel
      ? rebaseMirrorPaths(text, { sourceRel, mirrorRel, exists: has })
      : text;
    // Only an in-sync mirror is known to share its source's structure; any other one may be
    // behind it, so its headings are paired on content evidence alone (lib/mirror-anchors.mjs).
    const anchors = {
      mirrorDir: path.posix.dirname(mirrorRel),
      sourceDir: path.posix.dirname(sourceRel),
      requireEvidence: mode !== "record",
      fragments: fragmentsToPin(rebased, sourceRel, inbound),
    };
    let next =
      sourceBytes === null
        ? rebased
        : pinMirrorAnchors(rebased, sourceBytes.toString("utf8"), anchors);
    if (next === text) continue;
    if (format && !dryRun) {
      next = await format(next, abs);
      if (next === text) continue;
    }
    changed.push(mirrorRel);
    if (dryRun) continue;
    await fs.writeFile(abs, next, "utf8");
    if (mode === "record") {
      const record = {
        ...state.sources[sourceRel].locales[locale],
        target_hash: sha256(Buffer.from(next, "utf8")),
        updated_at: now,
      };
      state.sources[sourceRel].locales[locale] = record;
      recorded.push({ sourceRel, locale, record });
    }
  }
  return changed;
}

/** Reads `.i18n-state.json` under `root`. */
export async function readState(root = ROOT) {
  return JSON.parse(await fs.readFile(path.join(root, STATE), "utf8"));
}

/**
 * Writes `recorded` into `.i18n-state.json` as it is on disk now, not into the snapshot the repair
 * read at startup, so a record another writer saved meanwhile is kept. Same format and
 * temp-file-then-rename as run-translation's writeStateAtomic.
 */
export async function saveRecords(recorded, root = ROOT) {
  if (recorded.length === 0) return;
  const state = await readState(root);
  for (const { sourceRel, locale, record } of recorded) {
    const locales = state.sources?.[sourceRel]?.locales;
    if (locales?.[locale]) locales[locale] = record;
  }
  const file = path.join(root, STATE);
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(state, null, 2) + "\n", "utf8");
  await fs.rename(tmp, file);
}

const isDirectRun = process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename;
if (isDirectRun) {
  const args = process.argv.slice(2);
  const flags = new Set(["--dry-run", "--record-state", "--all"]);
  const dryRun = args.includes("--dry-run");
  const recordState = args.includes("--record-state");
  const listed = args
    .filter((a) => !flags.has(a))
    .map((f) => path.relative(ROOT, path.resolve(f)).split(path.sep).join("/"));
  const files = args.includes("--all") ? [...new Set([...repairableMirrors(), ...listed])] : listed;
  if (!files.length) {
    console.error(
      "Usage: node scripts/i18n/rebase-mirror-paths.mjs [--dry-run] [--record-state] (--all | <mirror.md>...)"
    );
    process.exit(2);
  }
  const state = recordState ? await readState() : undefined;
  // Loaded only to write: run-translation needs the installed dependencies (Prettier), and a dry
  // run has to work without them.
  const format = dryRun ? undefined : (await import("./run-translation.mjs")).formatMarkdown;
  const recorded = [];
  let changed;
  try {
    changed = await rebaseMirrors(files, { dryRun, state, format, recorded });
  } finally {
    // the mirrors already rewritten keep their records even when a later one fails
    await saveRecords(recorded);
  }
  for (const rel of changed) console.log(`${dryRun ? "[DRY] " : ""}${rel}`);
  console.log(
    `${changed.length} of ${files.length} mirrors ${dryRun ? "would change" : "changed"}`
  );
}
