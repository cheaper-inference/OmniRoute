import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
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
import { fileURLToPath } from "node:url";
import { headingSlug } from "../../scripts/i18n/lib/mirror-paths.mjs";

// The README mirrors under docs/i18n/<locale>/ carried the root README's references verbatim,
// so every image (`./docs/screenshots/...`, `docs/assets/flags/...`) and repo link was broken on
// GitHub in all 66 locales. run-translation now rebases them when it writes the mirror.

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SOURCE = [
  "# Demo",
  "",
  "Intro paragraph.",
  "",
  "[Usage](#usage) and [License terms](#license-terms).",
  "",
  '<img src="./docs/screenshots/main.png" alt="Main" width="100%">',
  "",
  "## Usage",
  "",
  "See ![flag](docs/assets/flags/us.svg) and the [license](LICENSE).",
  "",
  "## License terms",
  "",
  "```bash",
  "cat ./docs/screenshots/main.png",
  "```",
  "",
].join("\n");

const FAKE_FETCH = `
globalThis.fetch = async (url, init) => {
  // An echo of the source is refused as untranslated output (#20784): translate the prose the
  // way the other Google fakes do, upper-cased, with tags and token ids kept as sent.
  const q = new URLSearchParams(init.body).getAll("q").map((html) =>
    html
      .split(/(<[^>]+>)/)
      .map((p) => (p.startsWith("<") || /^zq[a-z]+$/.test(p) ? p : p.toUpperCase()))
      .join("")
  );
  return { ok: true, status: 200, json: async () => q };
};
`;

function fixture() {
  const root = mkdtempSync(path.join(tmpdir(), "i18n-mirror-paths-"));
  cpSync(path.join(REPO, "scripts", "i18n"), path.join(root, "scripts", "i18n"), {
    recursive: true,
  });
  symlinkSync(path.join(REPO, "node_modules"), path.join(root, "node_modules"), "dir");
  mkdirSync(path.join(root, "config"), { recursive: true });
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
  writeFileSync(path.join(root, "LICENSE"), "MIT\n");
  for (const rel of ["docs/screenshots/main.png", "docs/assets/flags/us.svg"]) {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), "");
  }
  writeFileSync(path.join(root, ".i18n-state.json"), JSON.stringify({ sources: {} }));
  return root;
}

test("a root README mirror is written with references that resolve from docs/i18n/<locale>/", (t) => {
  const root = fixture();
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const res = spawnSync(
    process.execPath,
    [
      "--import",
      path.join(root, "fake-fetch.mjs"),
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
  assert.match(mirror, /<img src="\.\.\/\.\.\/screenshots\/main\.png"/);
  assert.match(mirror, /!\[[^\]]*\]\(\.\.\/\.\.\/assets\/flags\/us\.svg\)/);
  assert.match(mirror, /\]\(\.\.\/\.\.\/\.\.\/LICENSE\)/);
  // the language bar keeps its own relative form, and code stays a literal
  assert.match(mirror, /\[English\]\(\.\.\/\.\.\/\.\.\/README\.md\)/);
  assert.match(mirror, /cat \.\/docs\/screenshots\/main\.png/);
  assert.doesNotMatch(mirror, /src="\.\/docs\//);
  // the table of contents also came over from the source. Its anchors are slugs of the English
  // headings, which stop resolving once the headings are translated, so each one is rewritten to
  // the slug of the heading the translated link text names.
  assert.match(mirror, /\[USAGE\]\(#usage\)/);
  assert.match(mirror, /\[LICENSE TERMS\]\(#license-terms\)/);
});

test("a translated heading gets the anchor its translated link text names, not the English slug", (t) => {
  const root = fixture();
  t.after(() => rmSync(root, { recursive: true, force: true }));

  // A locale whose headings and link text translate away from the English slug, which is what
  // every real mirror does ("## The Promise" → "## 我们的承诺", linked as "[承诺](#the-promise)").
  const conf = JSON.parse(readFileSync(path.join(root, "config", "i18n.json"), "utf8"));
  writeFileSync(path.join(root, "config", "i18n.json"), JSON.stringify(conf));
  writeFileSync(
    path.join(root, "README.md"),
    ["# Demo", "", "[承诺](#the-promise)", "", "## The Promise", "", "Body.", ""].join("\n")
  );
  const fakeFetch = `
globalThis.fetch = async (url, init) => {
  const q = new URLSearchParams(init.body).getAll("q").map((html) =>
    html
      .split(/(<[^>]+>)/)
      .map((p) => (p.startsWith("<") || /^zq[a-z]+$/.test(p) ? p : p
        .replace(/The Promise/g, "我们的承诺")
        .replace(/承诺/g, "承诺")
        .toUpperCase()))
      .join("")
  );
  return { ok: true, status: 200, json: async () => q };
};
`;
  writeFileSync(path.join(root, "fake-fetch.mjs"), fakeFetch);

  const res = spawnSync(
    process.execPath,
    [
      "--import",
      path.join(root, "fake-fetch.mjs"),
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
  const heading = /^## (.+)$/m.exec(mirror)?.[1];
  assert.ok(heading, mirror);
  const slug = headingSlug(heading);
  assert.notEqual(slug, "the-promise", "the heading should no longer slug to the English anchor");
  assert.match(
    mirror,
    new RegExp(`\\[[^\\]]+\\]\\(#${slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\)`)
  );
});
