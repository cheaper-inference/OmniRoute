/**
 * The README mirrors under docs/i18n/<locale>/ are read on GitHub and keep the English fragment of
 * a link to another page (`docs/guide.md#how-it-works`), but the page it opens is the translated
 * one, whose heading, and so whose anchor, is translated: the link opened the page at the top. The
 * writers now pin that anchor in the target page too, for every page a root-level source links to.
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
import { inboundFragments, pinMirrorAnchors } from "../../scripts/i18n/lib/mirror-anchors.mjs";
import { rebaseMirrors, repairableMirrors } from "../../scripts/i18n/rebase-mirror-paths.mjs";
import { mirrorNeedsRebuild } from "../../scripts/i18n/run-translation.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const sha256 = (text: string) => crypto.createHash("sha256").update(text).digest("hex");

const README = [
  "# Demo",
  "",
  "See [how it works](./docs/guide.md#how-it-works).",
  '<a href="SECURITY.md#support-window">Support</a>',
  "",
].join("\n");

const SECURITY = ["# Security", "", "Intro.", "", "## Support window", "", "One year.", ""].join(
  "\n"
);

const GUIDE = [
  "# Guide",
  "",
  "- [Limits](#limits)",
  "",
  "## How it works",
  "",
  "Read [the notes](../SECURITY.md) and `run`.",
  "",
  "## Limits",
  "",
  "None.",
  "",
  "## Correction",
  "",
  "See above.",
  "",
].join("\n");

function tree(files: Record<string, string>) {
  const root = mkdtempSync(path.join(tmpdir(), "i18n-inbound-anchors-"));
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(path.join(root, path.dirname(rel)), { recursive: true });
    writeFileSync(path.join(root, rel), text, "utf8");
  }
  return { root, read: (rel: string) => readFileSync(path.join(root, rel), "utf8") };
}

test("inboundFragments maps the pages root-level documents link to with an anchor", () => {
  const inbound = inboundFragments([
    ["README.md", README],
    [
      "SECURITY.md",
      "[a](docs/guide.md#limits) [b](docs/guide.md) [c](#support-window) [d](https://x.dev/docs/guide.md#no)",
    ],
  ]);
  assert.deepEqual([...inbound.keys()].sort(), ["SECURITY.md", "docs/guide.md"]);
  assert.deepEqual([...inbound.get("docs/guide.md")!].sort(), ["how-it-works", "limits"]);
  assert.deepEqual([...inbound.get("SECURITY.md")!], ["support-window"]);
});

// Translates prose so the heading slugs change (`Limits` → `xLimits`), as in the #23743 test.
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

test("a translated page pins the anchors the root-level documents link to", (t) => {
  const locale = (code: string) => ({
    code,
    label: code.toUpperCase(),
    native: code,
    english: code,
  });
  const CHANGELOG = "# Changelog\n\nSee the [correction](docs/guide.md#correction).\n";
  const { root, read } = tree({
    "README.md": README,
    "CHANGELOG.md": CHANGELOG,
    "SECURITY.md": SECURITY,
    "docs/guide.md": GUIDE,
    // The linking pages have a mirror, but none is part of the run below: their links count all
    // the same. This script never translates CHANGELOG.md (its mirrors are synced by the release).
    "docs/i18n/ja/README.md": README,
    "docs/i18n/ja/CHANGELOG.md": CHANGELOG,
    "fake-fetch.mjs": FAKE_FETCH,
    "config/i18n.json": JSON.stringify({
      default: "en",
      docsExcluded: ["en"],
      locales: ["en", "ja"].map(locale),
    }),
    ".i18n-state.json": JSON.stringify({ sources: {} }),
  });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  cpSync(path.join(REPO, "scripts", "i18n"), path.join(root, "scripts", "i18n"), {
    recursive: true,
  });
  // "junction" needs no symlink privilege on Windows; other platforms ignore the type
  symlinkSync(path.join(REPO, "node_modules"), path.join(root, "node_modules"), "junction");

  const run = (command: string, args: string[]) => {
    const res = spawnSync(command, args, {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        GIT_CEILING_DIRECTORIES: path.dirname(root),
        OMNIROUTE_TRANSLATION_ENGINE: "google",
        OMNIROUTE_TRANSLATION_GOOGLE_API_KEY: "",
      },
    });
    assert.equal(res.status, 0, `${res.stdout}\n${res.stderr}`);
    return { out: res.stdout, all: res.stdout + res.stderr };
  };
  const script = (name: string) => path.join(root, "scripts", "i18n", name);
  const translate = () =>
    run(process.execPath, [
      "--import",
      pathToFileURL(path.join(root, "fake-fetch.mjs")).href,
      script("run-translation.mjs"),
      "--files=docs/guide.md,SECURITY.md",
    ]).all;
  assert.doesNotMatch(translate(), /no heading/);

  const guide = read("docs/i18n/ja/docs/guide.md");
  assert.match(guide, /<a id="how-it-works"><\/a>\n\n## xHow xit xworks\n/);
  assert.match(guide, /<a id="correction"><\/a>\n\n## xCorrection\n/);
  // a docs page's own in-page links are resolved by the /docs route, so they add no anchor
  assert.match(guide, /\]\(#limits\)/);
  assert.doesNotMatch(guide, /<a id="limits">/);
  assert.match(
    read("docs/i18n/ja/SECURITY.md"),
    /<a id="support-window"><\/a>\n\n## xSupport xwindow\n/
  );
  // the next run must not take the pin for broken HTML and retranslate the page
  assert.equal(mirrorNeedsRebuild(guide, GUIDE), false);

  // The repair script, run on a mirror written before the pins, produces the same file.
  const unpinned = guide.replace(/<a id="[^"]+"><\/a>\n\n/g, "");
  assert.notEqual(unpinned, guide);
  const state = JSON.parse(read(".i18n-state.json"));
  state.sources["docs/guide.md"].locales.ja.target_hash = sha256(unpinned);
  writeFileSync(path.join(root, ".i18n-state.json"), JSON.stringify(state), "utf8");
  writeFileSync(path.join(root, "docs/i18n/ja/docs/guide.md"), unpinned, "utf8");
  run("git", ["init", "-q"]);
  run("git", ["add", "docs", "README.md", "CHANGELOG.md", "SECURITY.md"]);
  const { out } = run(process.execPath, [
    script("rebase-mirror-paths.mjs"),
    "--record-state",
    "--all",
  ]);
  assert.match(out, /^docs\/i18n\/ja\/docs\/guide\.md\n1 of 4 mirrors changed\n$/);
  assert.equal(read("docs/i18n/ja/docs/guide.md"), guide);
  const repaired = JSON.parse(read(".i18n-state.json"));
  assert.equal(repaired.sources["docs/guide.md"].locales.ja.target_hash, sha256(guide));

  // A partial retranslation takes the pins off and proves them again. In a mirror whose reused
  // sections gained a heading they cannot be proven, and the run has to say which links break.
  const extra = guide.replace("\nxSee xabove.\n", "\n### xMore\n\nxSee xabove.\n");
  assert.notEqual(extra, guide);
  repaired.sources["docs/guide.md"].locales.ja.target_hash = sha256(extra);
  writeFileSync(path.join(root, ".i18n-state.json"), JSON.stringify(repaired), "utf8");
  writeFileSync(path.join(root, "docs/i18n/ja/docs/guide.md"), extra, "utf8");
  writeFileSync(path.join(root, "docs/guide.md"), GUIDE.replace("None.", "Two."), "utf8");
  const log = translate();
  assert.match(read("docs/i18n/ja/docs/guide.md"), /\n### xMore\n/);
  assert.match(log, /docs\/guide\.md \[ja\]: no heading .*#correction, #how-it-works/);
});

const HEAD = "# T (ja)\n\n🌐 [English](x)\n\n---\n\n";
const GUIDE_JA = [
  "- [制限](#limits)",
  "",
  "## 仕組み",
  "",
  "[メモ](../SECURITY.md)を読み、`run` を実行。",
  "",
  "## 制限",
  "",
  "なし。",
  "",
  "## 訂正",
  "",
  "上記を参照。",
  "",
].join("\n");

test("the on-disk repair pins them, and touches no other page of docs/", async (t) => {
  const guide = "docs/i18n/ja/docs/guide.md";
  const unlinked = "docs/i18n/ja/docs/other.md";
  const readme = "docs/i18n/ja/README.md";
  const { root, read } = tree({
    "README.md": README,
    "SECURITY.md": SECURITY,
    "docs/guide.md": GUIDE,
    "docs/other.md": GUIDE,
    [readme]: `${HEAD}[仕組み](./docs/guide.md#how-it-works)\n`,
    [guide]: HEAD + GUIDE_JA,
    [unlinked]: HEAD + GUIDE_JA,
    // a root-level mirror that no longer has an English source
    "docs/i18n/ja/GONE.md": `${HEAD}古い。\n`,
  });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const record = (source: string, mirror: string) => ({
    source_hash: sha256(source),
    locales: {
      ja: { source_hash: sha256(source), target_hash: sha256(mirror), updated_at: "then" },
    },
  });
  const state = {
    sources: {
      "docs/guide.md": record(GUIDE, HEAD + GUIDE_JA),
      "docs/other.md": record(GUIDE, HEAD + GUIDE_JA),
    },
  };
  const exists = (p: string) => ["README.md", "SECURITY.md", "docs/guide.md", guide].includes(p);

  // what `--all` takes: the root-level mirrors and the pages they link to with an anchor
  assert.deepEqual(repairableMirrors(root), ["docs/i18n/ja/GONE.md", readme, guide]);

  const opts = { root, exists, state, now: "now" };
  assert.deepEqual(await rebaseMirrors([readme, guide, unlinked], opts), [guide]);

  // the anchor is the only change: a docs page's links keep the source form
  assert.equal(
    read(guide),
    HEAD + GUIDE_JA.replace("## 仕組み", '<a id="how-it-works"></a>\n\n## 仕組み')
  );
  assert.equal(read(unlinked), HEAD + GUIDE_JA);
  const saved = state.sources["docs/guide.md"].locales.ja;
  assert.equal(saved.target_hash, sha256(read(guide)));
  assert.equal(saved.source_hash, sha256(GUIDE));
  assert.equal(saved.updated_at, "now");

  // idempotent: a second pass changes nothing
  assert.deepEqual(await rebaseMirrors([readme, guide, unlinked], opts), []);
});

const PIN = '<a id="how-it-works"></a>\n\n';
const pinGuide = (body: string, source = GUIDE, requireEvidence = false) =>
  pinMirrorAnchors(HEAD + body, source, {
    mirrorDir: "docs/i18n/ja/docs",
    sourceDir: "docs",
    fragments: ["how-it-works"],
    requireEvidence,
  });

test("a mirror that repeats the page title in its body is still paired", () => {
  // older mirrors carry the translated title under the one run-translation writes
  const repeated = `# 案内\n\n${GUIDE_JA}`;
  assert.equal(pinGuide(repeated), HEAD + repeated.replace("## 仕組み", `${PIN}## 仕組み`));
  // control: any other extra heading still leaves the position unproven
  const extra = GUIDE_JA.replace("## 仕組み", "## 追加\n\n## 仕組み");
  assert.equal(pinGuide(extra), HEAD + extra);
});

test("a name the translation puts in code does not unpair its section", () => {
  const source = GUIDE.replace("and `run`.", "and `run`, or use the demo CLI.");
  const inCode = GUIDE_JA.replace("`run` を実行。", "`run` を実行、または `demo` CLI を使用。");
  assert.notEqual(inCode, GUIDE_JA);
  assert.equal(pinGuide(inCode, source), HEAD + inCode.replace("## 仕組み", `${PIN}## 仕組み`));
  // controls: code the source's section does not write as a name of its own (not there at all,
  // part of a longer word, only in a link's address), and a part the translation lost
  for (const name of ["other", "dem", "SECURITY.md"]) {
    const foreign = inCode.replace("`demo`", `\`${name}\``);
    assert.notEqual(foreign, inCode);
    assert.equal(pinGuide(foreign, source), HEAD + foreign, name);
  }
  // and a mirror that may be behind its source is held to exactly the source's parts
  assert.equal(pinGuide(inCode, source, true), HEAD + inCode);
  assert.notEqual(pinGuide(GUIDE_JA, GUIDE, true), HEAD + GUIDE_JA);
  const lost = inCode.replace("`run` を", "それを");
  assert.equal(pinGuide(lost, source), HEAD + lost);
});
