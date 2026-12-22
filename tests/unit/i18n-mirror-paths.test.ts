import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  headingSlug,
  isRelativeReference,
  rebaseMirrorAnchors,
  rebaseMirrorPaths,
  rebaseReference,
  rebasesMirrorOf,
} from "../../scripts/i18n/lib/mirror-paths.mjs";
import { rebaseMirrors } from "../../scripts/i18n/rebase-mirror-paths.mjs";

const repo = new Set([
  "README.md",
  "LICENSE",
  "docs",
  "docs/screenshots",
  "docs/screenshots/MainOmniRoute.png",
  "docs/screenshots/main(1).png",
  "docs/diagrams",
  "docs/diagrams/readme-hero.svg",
  "docs/diagrams/readme-hero-dark.svg",
  "docs/assets",
  "docs/assets/flags",
  "docs/assets/flags/us.svg",
  "docs/guides",
  "docs/guides/USER_GUIDE.md",
  "docs/i18n",
  "docs/i18n/ja",
  "docs/i18n/ja/README.md",
  "docs/i18n/ar",
  "docs/i18n/ar/README.md",
  "contrib",
  "contrib/podman",
  "contrib/podman/README.md",
]);
const ctx = {
  sourceRel: "README.md",
  mirrorRel: "docs/i18n/ja/README.md",
  exists: (p: string) => repo.has(p),
};

test("isRelativeReference accepts only path references", () => {
  for (const url of ["./docs/a.png", "docs/a.png", "LICENSE", "../x.md", "a.md#top"]) {
    assert.equal(isRelativeReference(url), true, url);
  }
  for (const url of [
    "https://x.io/a.png",
    "mailto:a@b.c",
    "data:image/png;base64,AA",
    "//cdn.x/a.png",
    "/docs/a.png",
    "#anchor",
    "?q=1",
    "",
  ]) {
    assert.equal(isRelativeReference(url), false, url);
  }
});

test("only mirrors of root-level sources are rebased", () => {
  assert.equal(rebasesMirrorOf("README.md"), true);
  assert.equal(rebasesMirrorOf("CHANGELOG.md"), true);
  assert.equal(rebasesMirrorOf("docs/guides/USER_GUIDE.md"), false);
});

test("a root README image is rebased from docs/i18n/<locale>/", () => {
  assert.equal(
    rebaseReference("./docs/screenshots/MainOmniRoute.png", ctx),
    "../../screenshots/MainOmniRoute.png"
  );
  assert.equal(rebaseReference("docs/assets/flags/us.svg", ctx), "../../assets/flags/us.svg");
  assert.equal(rebaseReference("LICENSE", ctx), "../../../LICENSE");
});

test("anchors, queries, directories and <…> destinations keep their shape", () => {
  assert.equal(
    rebaseReference("contrib/podman/README.md#data-directory", ctx),
    "../../../contrib/podman/README.md#data-directory"
  );
  assert.equal(
    rebaseReference("docs/guides/USER_GUIDE.md?plain=1", ctx),
    "../../guides/USER_GUIDE.md?plain=1"
  );
  assert.equal(rebaseReference("contrib/podman/", ctx), "../../../contrib/podman/");
  assert.equal(rebaseReference("<docs/guides/USER_GUIDE.md>", ctx), "<../../guides/USER_GUIDE.md>");
});

test("a peer mirror link written from the root is rebased sideways", () => {
  assert.equal(rebaseReference("docs/i18n/ar/README.md", ctx), "../ar/README.md");
});

test("references that already resolve from the mirror, or resolve nowhere, are left alone", () => {
  // the language bar and anything a translator already fixed
  assert.equal(rebaseReference("../../../README.md", ctx), "../../../README.md");
  assert.equal(rebaseReference("../ar/README.md", ctx), "../ar/README.md");
  // broken in the source too: no path is invented
  assert.equal(rebaseReference("docs/missing.png", ctx), "docs/missing.png");
  // non-relative
  assert.equal(rebaseReference("https://x.io/docs/a.png", ctx), "https://x.io/docs/a.png");
});

test("rebaseMirrorPaths covers markdown links, images, HTML attributes, srcset and reference definitions", () => {
  const input = [
    "🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇸🇦 [ar](../ar/README.md)",
    "",
    '<img src="./docs/diagrams/readme-hero.svg" alt="hero" width="100%">',
    '<source media="(prefers-color-scheme: dark)" srcset="./docs/diagrams/readme-hero-dark.svg 1x, ./docs/diagrams/readme-hero.svg 2x">',
    '<a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/us.svg"></a>',
    '![screenshot](./docs/screenshots/MainOmniRoute.png) and [license](LICENSE "MIT")',
    "[guide]: docs/guides/USER_GUIDE.md",
  ].join("\n");
  const expected = [
    "🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇸🇦 [ar](../ar/README.md)",
    "",
    '<img src="../../diagrams/readme-hero.svg" alt="hero" width="100%">',
    '<source media="(prefers-color-scheme: dark)" srcset="../../diagrams/readme-hero-dark.svg 1x, ../../diagrams/readme-hero.svg 2x">',
    '<a href="../ar/README.md"><img src="../../assets/flags/us.svg"></a>',
    '![screenshot](../../screenshots/MainOmniRoute.png) and [license](../../../LICENSE "MIT")',
    "[guide]: ../../guides/USER_GUIDE.md",
  ].join("\n");
  assert.equal(rebaseMirrorPaths(input, ctx), expected);
});

test("rebaseMirrorPaths never touches fenced code or inline code", () => {
  const input = [
    "Run `cat ./docs/screenshots/MainOmniRoute.png` then see ![x](./docs/screenshots/MainOmniRoute.png).",
    "```html",
    '<img src="./docs/screenshots/MainOmniRoute.png">',
    "```",
    "~~~",
    "[link](LICENSE)",
    "~~~",
  ].join("\n");
  const out = rebaseMirrorPaths(input, ctx).split("\n");
  assert.equal(
    out[0],
    "Run `cat ./docs/screenshots/MainOmniRoute.png` then see ![x](../../screenshots/MainOmniRoute.png)."
  );
  assert.deepEqual(out.slice(1), input.split("\n").slice(1));
});

test("rebaseMirrorPaths reads a markdown destination with balanced parentheses in full", () => {
  assert.equal(
    rebaseMirrorPaths(
      '![s](docs/screenshots/main(1).png) and [t](./docs/screenshots/main(1).png "x")',
      ctx
    ),
    '![s](../../screenshots/main(1).png) and [t](../../screenshots/main(1).png "x")'
  );
  // an unbalanced ")" still ends the destination
  assert.equal(rebaseMirrorPaths("([license](LICENSE))", ctx), "([license](../../../LICENSE))");
});

test("rebaseMirrorPaths keeps a code span that wraps onto the next line literal", () => {
  const input = ["Example: `cat", "[license](LICENSE)` stays code.", "", "[license](LICENSE)"].join(
    "\n"
  );
  const out = rebaseMirrorPaths(input, ctx).split("\n");
  assert.equal(out[0], "Example: `cat");
  assert.equal(out[1], "[license](LICENSE)` stays code.");
  // a blank line ends the paragraph, so a later backtick-free link is still rebased
  assert.equal(out[3], "[license](../../../LICENSE)");
});

test("rebaseMirrorPaths is idempotent", () => {
  const input =
    '<img src="./docs/diagrams/readme-hero.svg"> ![s](docs/screenshots/MainOmniRoute.png)';
  const once = rebaseMirrorPaths(input, ctx);
  assert.notEqual(once, input);
  assert.equal(rebaseMirrorPaths(once, ctx), once);
});

test("headingSlug keeps letters of every script and drops punctuation", () => {
  assert.equal(headingSlug("The Promise"), "the-promise");
  assert.equal(headingSlug("组合：旗舰功能"), "组合旗舰功能");
  assert.equal(headingSlug("为什么选择 OmniRoute？"), "为什么选择-omniroute");
  // backticks are stripped by the caller, as GitHub drops a code span's markup
  assert.equal(headingSlug("零配置 auto"), "零配置-auto");
  // inline HTML is not part of the slug
  assert.equal(headingSlug("Resilience <sup>3</sup> layers"), "resilience-3-layers");
});

test("headingSlug drops an emoji and its variation selector, as GitHub does", () => {
  // USER_GUIDE.md links `## ☁️ Cloud Agents` as `#-cloud-agents`: the emoji goes, and U+FE0F goes
  // with it instead of surviving as a combining mark.
  assert.equal(headingSlug("☁️ Cloud Agents"), "-cloud-agents");
  assert.equal(headingSlug("💰 Pricing at a Glance"), "-pricing-at-a-glance");
  // a bare U+FE0F with no emoji base does not leave a stray mark in the slug either
  assert.equal(headingSlug("\uFE0F Cloud Agents"), "-cloud-agents");
});

test("rebaseMirrorAnchors points a dead table-of-contents anchor at the heading its text names", () => {
  const input = [
    "# README (中文 (简体))",
    "",
    "| **开始** | [组合](#combos-the-flagship) · [远程模式](#remote-mode) |",
    "",
    "## 组合：旗舰功能",
    "",
    "### 远程模式：笔记本电脑上的 CLI",
  ].join("\n");
  assert.equal(
    rebaseMirrorAnchors(input),
    [
      "# README (中文 (简体))",
      "",
      "| **开始** | [组合](#组合旗舰功能) · [远程模式](#远程模式笔记本电脑上的-cli) |",
      "",
      "## 组合：旗舰功能",
      "",
      "### 远程模式：笔记本电脑上的 CLI",
    ].join("\n")
  );
});

test("rebaseMirrorAnchors leaves an anchor whose text is not a heading prefix alone", () => {
  // The label names the section in the reader's words, but it is not the start of the mirror
  // heading ("零配置：直接使用 auto"), so there is nothing safe to point the anchor at.
  const input = [
    "[零配置 `auto`](#zero-config-just-use-auto)",
    "",
    "## 零配置：直接使用 `auto`",
  ].join("\n");
  assert.equal(rebaseMirrorAnchors(input), input);
});

test("rebaseMirrorAnchors leaves an anchor alone when it resolves, is not a heading, or is ambiguous", () => {
  const input = [
    "- [already fine](#可用)",
    "- [no such heading](#no-such-heading)",
    "- [手写锚点](#free-tokens)",
    "- [重复](#重复)",
    "- [external](https://x.io/a#frag)",
    "",
    "## 可用",
    "",
    '<a id="free-tokens"></a>',
    "",
    "## 重复",
    "",
    "## 重复",
  ].join("\n");
  // every anchor resolves except the two with no single target, and those keep their form
  assert.equal(rebaseMirrorAnchors(input), input);
});

test("rebaseMirrorAnchors does not resolve an ambiguous prefix", () => {
  const input = ["- [路由](#routing)", "", "## 路由策略", "", "## 路由引擎"].join("\n");
  assert.equal(rebaseMirrorAnchors(input), input);
});

test("rebaseMirrorAnchors never touches fenced code or inline code", () => {
  const input = [
    "```md",
    "[组合](#combos-the-flagship)",
    "```",
    "Run `[组合](#combos-the-flagship)` literally.",
    "",
    "## 组合：旗舰功能",
  ].join("\n");
  const out = rebaseMirrorAnchors(input);
  assert.equal(out.split("\n")[1], "[组合](#combos-the-flagship)");
  assert.equal(out.split("\n")[3], "Run `[组合](#combos-the-flagship)` literally.");
});

test("rebaseMirrorAnchors is idempotent", () => {
  const input = ["[组合](#combos-the-flagship)", "", "## 组合：旗舰功能"].join("\n");
  const once = rebaseMirrorAnchors(input);
  assert.equal(once, ["[组合](#组合旗舰功能)", "", "## 组合：旗舰功能"].join("\n"));
  assert.equal(rebaseMirrorAnchors(once), once);
});

test("rebaseMirrorAnchors counts every form GitHub renders as a heading", () => {
  // A setext heading declares `details`, so the existing `#details` link resolves and stays put.
  const setext = ["[API](#details)", "", "Details", "-------", "", "## API"].join("\n");
  assert.equal(rebaseMirrorAnchors(setext), setext);
  // an ATX heading indented by up to three spaces is still a heading
  assert.equal(
    rebaseMirrorAnchors(["[API](#details)", "", "   ## Details"].join("\n")),
    ["[API](#details)", "", "   ## Details"].join("\n")
  );
});

test("rebaseMirrorAnchors leaves an anchor that a percent-decoded fragment already reaches", () => {
  // Browsers decode the fragment before looking for the target, so this link already works.
  const input = ["[API](#%E9%85%8D%E7%BD%AE)", "", "## 配置", "", "## API"].join("\n");
  assert.equal(rebaseMirrorAnchors(input), input);
  // a malformed sequence does not throw, and the anchor is judged on its literal form
  assert.equal(rebaseMirrorAnchors("[API](#%E9)"), "[API](#%E9)");
});

test("rebaseMirrorAnchors numbers a repeated heading slug the way GitHub does", () => {
  // `## Setup!` and `## Setup` render as `setup` and `setup-1`, so `#setup-1` already resolves.
  const input = ["[Setup](#setup-1)", "", "## Setup!", "", "## Setup"].join("\n");
  assert.equal(rebaseMirrorAnchors(input), input);
});

test("rebaseMirrorAnchors keeps a link title while replacing the destination", () => {
  assert.equal(
    rebaseMirrorAnchors(['[安装](#install "tip")', "", "## 安装"].join("\n")),
    ['[安装](#安装 "tip")', "", "## 安装"].join("\n")
  );
});

test("rebaseMirrorAnchors ignores a fence that only looks like it closes", () => {
  // ```not-a-close does not close the block, so the link inside it stays literal.
  const input = ["```not-a-close", "[安装](#install)", "```", "", "## 安装"].join("\n");
  assert.equal(rebaseMirrorAnchors(input), input);
});

test("rebaseMirrorAnchors does not treat an anchor inside a fence as a target", () => {
  // The `<a id="install">` is an example, not a target, so the prose link is repaired.
  const input = [
    "[安装](#install)",
    "",
    "```html",
    '<a id="install"></a>',
    "```",
    "",
    "## 安装",
  ].join("\n");
  assert.match(rebaseMirrorAnchors(input), /^\[安装\]\(#安装\)/);
});

test("rebaseMirrorAnchors slugs a heading from its rendered text, not its link destination", () => {
  // The heading renders as "组合", so both the heading and the repaired link slug to 组合, and a
  // second pass changes nothing.
  const input = ["[组合](#old)", "", "## [组合](#old)"].join("\n");
  const once = rebaseMirrorAnchors(input);
  assert.equal(once, ["[组合](#组合)", "", "## [组合](#old)"].join("\n"));
  assert.equal(rebaseMirrorAnchors(once), once);
});

test("rebaseMirrors repairs mirrors of root sources and skips mirrors of docs pages", async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "mirror-paths-"));
  try {
    const write = (rel: string, text: string) => {
      mkdirSync(path.join(root, path.dirname(rel)), { recursive: true });
      writeFileSync(path.join(root, rel), text, "utf8");
    };
    const served = "docs/i18n/ja/docs/guides/USER_GUIDE.md";
    write("docs/i18n/ja/README.md", "![s](./docs/screenshots/MainOmniRoute.png)\n");
    write(served, "![s](../screenshots/MainOmniRoute.png)\n");
    const exists = (p: string) => repo.has(p) || p === "docs/i18n/ja/docs/guides/USER_GUIDE.md";
    const changed = await rebaseMirrors(["docs/i18n/ja/README.md", served], { root, exists });
    assert.deepEqual(changed, ["docs/i18n/ja/README.md"]);
    assert.equal(
      readFileSync(path.join(root, "docs/i18n/ja/README.md"), "utf8"),
      "![s](../../screenshots/MainOmniRoute.png)\n"
    );
    assert.equal(
      readFileSync(path.join(root, served), "utf8"),
      "![s](../screenshots/MainOmniRoute.png)\n"
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
