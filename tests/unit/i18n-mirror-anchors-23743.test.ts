/**
 * #23743 — the README mirrors under docs/i18n/<locale>/ keep the root README's in-page links
 * (`[Quick start](#install-connect-a-provider-then-route-through-one-endpoint)`), but GitHub
 * derives a heading's anchor from its text, and the mirror's heading is translated. Every
 * reference to a heading without an explicit `<a id>` lands nowhere (66 per locale on
 * release/v3.8.56). The mirror writer now pins the English anchor above the translated heading.
 *
 * The relative-path rebase from #20329 shipped as code, but the README mirrors on disk were
 * never rewritten (feature PRs may not carry docs/i18n), and run-translation only rebases what it
 * retranslates, and the README retranslation keeps failing. rebase-mirror-paths.mjs now repairs
 * paths and anchors in the mirrors already on disk; with --record-state it re-hashes only the
 * in-sync ones, so the drift report is unchanged.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  pinMirrorAnchors,
  pinSourceAnchors,
  stripPinnedAnchors,
} from "../../scripts/i18n/lib/mirror-anchors.mjs";
import { rebaseMirrors, saveRecords } from "../../scripts/i18n/rebase-mirror-paths.mjs";
import { mirrorNeedsRebuild } from "../../scripts/i18n/run-translation.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const sha256 = (text: string) => crypto.createHash("sha256").update(text).digest("hex");

const SOURCE = [
  "# Demo",
  "",
  "- [Usage](#usage)",
  "- [Setup](#setup)",
  "",
  "## Usage",
  "",
  "Run it.",
  "",
  "![s](docs/shot.png)",
  "",
  '<a id="setup"></a>',
  "",
  "## Setup",
  "",
  "Install it.",
  "",
  "## Notes",
  "",
  "Nothing else.",
  "",
].join("\n");

// Translates prose so the heading slugs change (`Usage` → `xUsage`); tags and token ids are kept
// as sent, like the other Google fakes. Upper-casing would keep the slug and hide the bug.
const FAKE_FETCH = `
globalThis.fetch = async (url, init) => {
  const q = new URLSearchParams(init.body).getAll("q").map((html) =>
    html
      .split(/(<[^>]+>)/)
      .map((p) => (p.startsWith("<") || /^zq[a-z]+$/.test(p) ? p : p.replace(/[A-Za-z]+/g, (w) => "x" + w)))
      .join("")
  );
  return { ok: true, status: 200, json: async () => q };
};
`;

function translatorFixture() {
  const root = mkdtempSync(path.join(tmpdir(), "i18n-mirror-anchors-"));
  cpSync(path.join(REPO, "scripts", "i18n"), path.join(root, "scripts", "i18n"), {
    recursive: true,
  });
  // "junction" needs no symlink privilege on Windows; other platforms ignore the type
  symlinkSync(path.join(REPO, "node_modules"), path.join(root, "node_modules"), "junction");
  mkdirSync(path.join(root, "config"), { recursive: true });
  mkdirSync(path.join(root, "docs"), { recursive: true }); // run-translation scans docs/
  const locale = (code: string) => ({
    code,
    label: code.toUpperCase(),
    native: code,
    english: code,
  });
  writeFileSync(
    path.join(root, "config", "i18n.json"),
    JSON.stringify({ default: "en", docsExcluded: ["en"], locales: ["en", "ja"].map(locale) })
  );
  writeFileSync(path.join(root, "fake-fetch.mjs"), FAKE_FETCH);
  writeFileSync(path.join(root, "README.md"), SOURCE);
  writeFileSync(path.join(root, ".i18n-state.json"), JSON.stringify({ sources: {} }));
  return root;
}

test("#23743: a translated README mirror pins the English anchor of every referenced heading", (t) => {
  const root = translatorFixture();
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const res = spawnSync(
    process.execPath,
    [
      "--import",
      pathToFileURL(path.join(root, "fake-fetch.mjs")).href,
      path.join(root, "scripts", "i18n", "run-translation.mjs"),
      "--files=README.md",
    ],
    {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        GIT_CEILING_DIRECTORIES: path.dirname(root),
        OMNIROUTE_TRANSLATION_ENGINE: "google",
        OMNIROUTE_TRANSLATION_GOOGLE_API_KEY: "",
      },
    }
  );
  assert.equal(res.status, 0, `${res.stdout}\n${res.stderr}`);

  const mirror = readFileSync(path.join(root, "docs", "i18n", "ja", "README.md"), "utf8");
  // the heading is translated, so its GitHub slug moved; the TOC link still says #usage
  assert.match(mirror, /^## xUsage$/m);
  assert.match(mirror, /\]\(#usage\)/);
  assert.match(mirror, /<a id="usage"><\/a>\n\n## xUsage\n/);
  // controls: an explicit anchor is carried once, never doubled; an unreferenced heading gets none
  assert.equal(mirror.match(/<a id="setup"><\/a>/g)?.length, 1);
  assert.doesNotMatch(mirror, /<a id="notes">/);
  // the pins are `<a>` tags the source lacks: the next run must not take them for broken HTML
  // and retranslate the whole mirror
  assert.equal(mirrorNeedsRebuild(mirror, SOURCE), false);
});

// On-disk repair: the README mirrors already on disk (paths and anchors).
const MIRROR_HEAD = "# README (ja)\n\n🌐 [English](../../../README.md)\n\n---\n\n";
const MIRROR_BODY = [
  "- [使い方](#usage)",
  "- [設定](#setup)",
  "",
  "## 使い方",
  "",
  "![s](docs/shot.png)",
  "",
  '<a id="setup"></a>',
  "",
  "## 設定",
  "",
  "## メモ",
  "",
].join("\n");

function repairFixture(mirrors: Record<string, string>) {
  const root = mkdtempSync(path.join(tmpdir(), "i18n-mirror-repair-"));
  const write = (rel: string, text: string) => {
    mkdirSync(path.join(root, path.dirname(rel)), { recursive: true });
    writeFileSync(path.join(root, rel), text, "utf8");
  };
  write("README.md", SOURCE);
  write("docs/shot.png", "");
  for (const [rel, text] of Object.entries(mirrors)) write(rel, text);
  const tracked = new Set([
    "README.md",
    "docs",
    "docs/shot.png",
    "docs/i18n",
    ...Object.keys(mirrors),
  ]);
  for (const rel of Object.keys(mirrors)) tracked.add(path.posix.dirname(rel));
  const read = (rel: string) => readFileSync(path.join(root, rel), "utf8");
  return { root, read, exists: (p: string) => tracked.has(p) };
}

test("#23743: the on-disk repair pins anchors once and leaves a misaligned mirror's headings alone", async (t) => {
  const aligned = "docs/i18n/ja/README.md";
  // the source moved a section after the shared `<a id="setup">` since this mirror was
  // translated (the README mirrors today): the segment before it still lines up
  const drifted = "docs/i18n/zh-CN/README.md";
  // control: an extra heading in the linked heading's own segment, so position no longer says
  // which heading is which
  const misaligned = "docs/i18n/ko/README.md";
  const { root, read, exists } = repairFixture({
    [aligned]: MIRROR_HEAD + MIRROR_BODY,
    [drifted]: MIRROR_HEAD + MIRROR_BODY.replace("## メモ\n", ""),
    [misaligned]: MIRROR_HEAD + MIRROR_BODY.replace("## 使い方\n", "## 追加\n\n## 使い方\n"),
  });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const all = [aligned, drifted, misaligned];

  await rebaseMirrors(all, { root, exists });

  const fixed = read(aligned);
  assert.match(fixed, /<a id="usage"><\/a>\n\n## 使い方\n/);
  assert.match(fixed, /!\[s\]\(\.\.\/\.\.\/shot\.png\)/); // the path rebase still runs
  assert.equal(fixed.match(/<a id="setup"><\/a>/g)?.length, 1);
  assert.doesNotMatch(fixed, /<a id="notes">/);

  assert.match(read(drifted), /<a id="usage"><\/a>\n\n## 使い方\n/);

  const untouched = read(misaligned);
  assert.doesNotMatch(untouched, /<a id="usage">/);
  assert.match(untouched, /!\[s\]\(\.\.\/\.\.\/shot\.png\)/);

  // idempotent: a second pass changes nothing
  assert.deepEqual(await rebaseMirrors(all, { root, exists }), []);
});

test("#23743: with state, the repair leaves the drift report as it found it", async (t) => {
  const inSync = "docs/i18n/ja/README.md";
  // where the README mirrors sit today: their retranslation keeps failing and the derived-number
  // refresh rewrote them, so they are already reported as hand-edited
  const handEdited = "docs/i18n/de/README.md";
  const staleSource = "docs/i18n/fr/README.md";
  const unrecorded = "docs/i18n/ko/README.md";
  const text = MIRROR_HEAD + MIRROR_BODY;
  const { root, read, exists } = repairFixture({
    [inSync]: text,
    [handEdited]: text,
    [staleSource]: text,
    [unrecorded]: text,
  });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const sourceHash = sha256(SOURCE);
  const state = {
    sources: {
      "README.md": {
        source_hash: sourceHash,
        locales: {
          ja: { source_hash: sourceHash, target_hash: sha256(text), updated_at: "then" },
          de: {
            source_hash: sourceHash,
            target_hash: sha256("an older version"),
            updated_at: "then",
          },
          fr: {
            source_hash: sha256("older source"),
            target_hash: sha256(text),
            updated_at: "then",
          },
        },
      },
    },
  };

  // the CLI passes run-translation's Prettier formatter; the hash is taken after it
  const format = async (next: string) => `${next.trimEnd()}\n<!-- formatted -->\n`;
  const changed = await rebaseMirrors([inSync, handEdited, staleSource, unrecorded], {
    root,
    exists,
    state,
    format,
    now: "now",
  });

  assert.deepEqual(changed, [inSync, handEdited]);
  const { ja, de, fr } = state.sources["README.md"].locales;
  // in sync: repaired and re-hashed, so it stays in sync
  assert.match(read(inSync), /<a id="usage"><\/a>/);
  assert.match(read(inSync), /<!-- formatted -->\n$/);
  assert.equal(ja.target_hash, sha256(read(inSync)));
  assert.equal(ja.updated_at, "now");
  // already reported as hand-edited: repaired, record untouched, so it stays reported
  assert.match(read(handEdited), /<a id="usage"><\/a>/);
  assert.match(read(handEdited), /!\[s\]\(\.\.\/\.\.\/shot\.png\)/);
  assert.equal(de.target_hash, sha256("an older version"));
  assert.equal(de.updated_at, "then");
  // controls: a rewrite would turn a stale mirror into a hand-edited one, and a mirror with no
  // record has nothing to keep honest, so both stay exactly as they are
  assert.equal(read(staleSource), text);
  assert.equal(fr.target_hash, sha256(text));
  assert.equal(fr.updated_at, "then");
  assert.equal(read(unrecorded), text);
  assert.equal(state.sources["README.md"].locales.ko, undefined);
});

test("#23743: a stale mirror's reordered sections get no anchor, and the title stays on line 0", () => {
  const source = [
    "# Readme",
    "",
    "- [Beta](#beta)",
    "- [Alpha](#alpha)",
    "- [Top](#readme)",
    "",
    "## Beta",
    "",
    "Run `beta-cmd`.",
    "",
    "## Alpha",
    "",
    "Run `alpha-cmd`.",
    "",
  ].join("\n");
  const head = "# README (ja)\n\n🌐 [English](../../../README.md)\n\n---\n\n";
  const toc = "- [ベータ](#beta)\n- [アルファ](#alpha)\n- [トップ](#readme)\n\n";
  // translated before the source swapped its sections: same count and levels, other content
  const swapped = `${head}${toc}## アルファ\n\n\`alpha-cmd\` を実行。\n\n## ベータ\n\n\`beta-cmd\` を実行。\n`;
  assert.equal(pinMirrorAnchors(swapped, source), swapped);

  // control: the same mirror in the source's order is pinned
  const current = `${head}${toc}## ベータ\n\n\`beta-cmd\` を実行。\n\n## アルファ\n\n\`alpha-cmd\` を実行。\n`;
  const pinned = pinMirrorAnchors(current, source);
  assert.match(pinned, /<a id="beta"><\/a>\n\n## ベータ\n/);
  assert.match(pinned, /<a id="alpha"><\/a>\n\n## アルファ\n/);
  // run-translation's title, language bar and `---` stay first: the source's own title (#readme)
  // is not part of the body either writer pins, so nothing goes above the mirror's title
  assert.ok(pinned.startsWith(head));
  assert.doesNotMatch(pinned, /<a id="readme">/);

  // the pins come off again for the structure checks, the source's own anchors stay
  const withOwn = `<a id="own"></a>\n\n${pinned}`;
  assert.equal(
    stripPinnedAnchors(withOwn, `<a id="own"></a>\n\n${source}`),
    `<a id="own"></a>\n\n${current}`
  );
});

test("#23743: headings pair on the repo paths their sections link to, not on file names", () => {
  const source = [
    "- [Config](#config)",
    "- [API](#api)",
    "",
    "## Config",
    "",
    "See [the guide](docs/config/index.md).",
    "",
    "## API",
    "",
    "See [the guide](docs/api/index.md).",
    "",
  ].join("\n");
  const toc = "- [設定](#config)\n- [API](#api)\n\n";
  const section = (heading: string, dir: string) =>
    `## ${heading}\n\n[ガイド](../../${dir}/index.md) を参照。\n\n`;
  const opts = { mirrorDir: "docs/i18n/ja" };
  // stale and swapped: both sections link to an index.md, in different directories
  const swapped = toc + section("API", "api") + section("設定", "config");
  assert.equal(pinSourceAnchors(swapped, source, opts), swapped);
  // control: in the source's order, with rebased paths, the headings pair
  const current = toc + section("設定", "config") + section("API の一覧", "api");
  const pinned = pinSourceAnchors(current, source, opts);
  assert.match(pinned, /<a id="config"><\/a>\n\n## 設定\n/);
  assert.match(pinned, /<a id="api"><\/a>\n\n## API の一覧\n/);
  // and with the paths not rebased yet, read from the mirror's directory
  const unrebased = current.replaceAll("../../", "docs/");
  assert.match(pinSourceAnchors(unrebased, source, opts), /<a id="config"><\/a>\n\n## 設定\n/);
});

test("#23743: a mirror that may be behind its source gets no anchor on position alone", () => {
  const source = "- [One](#one)\n- [Two](#two)\n\n## One\n\nProse.\n\n## Two\n\nMore prose.\n";
  const mirror = "- [一](#one)\n- [二](#two)\n\n## 一\n\n文章。\n\n## 二\n\nさらに。\n";
  // a fresh translation has the source's structure: position is enough
  assert.match(pinSourceAnchors(mirror, source), /<a id="one"><\/a>\n\n## 一\n/);
  // a possibly stale mirror with prose-only sections: nothing proves which heading is which
  assert.equal(pinSourceAnchors(mirror, source, { requireEvidence: true }), mirror);
});

test("#23743: the repair's records survive a later failure and keep another writer's records", async (t) => {
  const inSync = "docs/i18n/ja/README.md";
  const missing = "docs/i18n/ko/README.md"; // listed, but not on disk: rebaseMirrors throws
  const text = MIRROR_HEAD + MIRROR_BODY;
  const { root, read, exists } = repairFixture({ [inSync]: text });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const sourceHash = sha256(SOURCE);
  const record = (target: string) => ({
    source_hash: sourceHash,
    target_hash: target,
    updated_at: "then",
  });
  const initial = {
    sources: {
      "README.md": {
        source_hash: sourceHash,
        locales: { ja: record(sha256(text)), fr: record("fr-before") },
      },
    },
  };
  writeFileSync(path.join(root, ".i18n-state.json"), JSON.stringify(initial));
  const state = structuredClone(initial);
  const recorded: Array<{ sourceRel: string; locale: string; record: unknown }> = [];

  await assert.rejects(
    rebaseMirrors([inSync, missing], { root, exists, state, recorded, now: "now" })
  );
  // another writer saved the fr record after the repair read the state
  const other = structuredClone(initial);
  other.sources["README.md"].locales.fr = record("fr-after");
  writeFileSync(path.join(root, ".i18n-state.json"), JSON.stringify(other));
  await saveRecords(recorded, root);

  const saved = JSON.parse(read(".i18n-state.json"));
  assert.equal(saved.sources["README.md"].locales.ja.target_hash, sha256(read(inSync)));
  assert.equal(saved.sources["README.md"].locales.ja.updated_at, "now");
  assert.equal(saved.sources["README.md"].locales.fr.target_hash, "fr-after");
});
