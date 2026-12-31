import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(
  new URL("../../scripts/release/render-release-notes.mjs", import.meta.url)
);
const tag = "v3.8.56";
const title = "## [3.8.56] — 2026-12-24";
const stats = (people, credited) =>
  [
    "### 📊 Release by the numbers",
    "",
    "| | |",
    "| --- | ---: |",
    `| 👥 People who contributed | **${people}** |`,
    "| 📝 Commits in the cycle (a PR landed by merge counts once) | **1,314** |",
    "| 📋 Changelog entries | **1,427** |",
    `| 🙌 Contributors credited in entries | **${credited}** |`,
  ].join("\n");
const finalSection = [
  title,
  "",
  stats("214", "211"),
  "",
  "### 🐛 Bug Fixes",
  "",
  "- A finalized entry.",
].join("\n");
const draft = [
  "# Highlights",
  "",
  "Curated upgrade information stays intact.",
  "",
  stats("211", "208").replace(/^### /, "## ").replace("**1,427**", "**1,426**"),
  "",
  "## More information",
  "",
  "Use the attached ledger.",
  "",
].join("\n");

function fixture(t, taggedSection = finalSection) {
  const root = mkdtempSync(path.join(os.tmpdir(), "omni-release-notes-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root, stdio: "pipe" });
  git("init", "-q");
  const changelog = path.join(root, "CHANGELOG.md");
  writeFileSync(
    changelog,
    `# Changelog\n\n${taggedSection}\n\n---\n\n## [3.8.55] — earlier\n\n- Previous entry.\n`
  );
  git("add", "CHANGELOG.md");
  git(
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.invalid",
    "commit",
    "-qm",
    "Tag"
  );
  git(
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.invalid",
    "tag",
    "-a",
    tag,
    "-m",
    "Tagged release"
  );
  // The current checkout must not be the source of published counts.
  writeFileSync(changelog, [title, "", stats("999", "998"), "", "- Later work."].join("\n"));
  git("add", "CHANGELOG.md");
  git(
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.invalid",
    "commit",
    "-qm",
    "Later"
  );
  const out = path.join(root, "artifacts");
  mkdirSync(out);
  const draftPath = path.join(root, "draft.md");
  writeFileSync(draftPath, draft);
  const render = (...args) =>
    spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: "utf8" });
  return { root, out, draftPath, render };
}

test("release body and attached ledger both derive counts from the exact tag, not the stale draft or HEAD", (t) => {
  const { out, draftPath, render } = fixture(t);
  const result = render(tag, out, draftPath);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(
    readFileSync(path.join(out, "release-body.md"), "utf8"),
    draft
      .replace("**211**", "**214**")
      .replace("**208**", "**211**")
      .replace("**1,426**", "**1,427**")
  );
  assert.equal(readFileSync(path.join(out, "CHANGELOG-v3.8.56.md"), "utf8"), finalSection + "\n");
});

test("the default release body fits even when the full tagged changelog exceeds GitHub's body limit", (t) => {
  const longSection = finalSection + "\n- " + "x".repeat(130_000);
  const { out, render } = fixture(t, longSection);
  const result = render(tag, out);
  assert.equal(result.status, 0, result.stderr);
  const notes = readFileSync(path.join(out, "release-body.md"), "utf8");
  assert.match(notes, /People who contributed \| \*\*214\*\*/);
  assert.match(notes, /Contributors credited in entries \| \*\*211\*\*/);
  assert.match(notes, /CHANGELOG-v3\.8\.56\.md/);
  assert.ok(notes.length < 125_000);
  assert.equal(readFileSync(path.join(out, "CHANGELOG-v3.8.56.md"), "utf8"), longSection + "\n");
});

test("a missing version section or missing canonical contributor row fails closed", (t) => {
  for (const invalid of [
    finalSection.replace(title, "## [3.8.55] — older"),
    finalSection.replace(/\| 🙌 Contributors credited in entries.*\n/, ""),
  ]) {
    const { out, render } = fixture(t, invalid);
    const result = render(tag, out);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Expected exactly one/);
    assert.throws(() => readFileSync(path.join(out, "release-body.md")));
    assert.throws(() => readFileSync(path.join(out, "CHANGELOG-v3.8.56.md")));
  }
});

test("an incomplete or duplicate draft count block fails instead of publishing inconsistent notes", (t) => {
  const { out, draftPath, render } = fixture(t);
  for (const invalid of [
    draft.replace(/\| 👥 People who contributed.*\n/, ""),
    draft + "\n" + stats("1", "1"),
  ]) {
    writeFileSync(draftPath, invalid);
    const result = render(tag, out, draftPath);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Expected exactly one/);
    assert.throws(() => readFileSync(path.join(out, "release-body.md")));
  }
});

test("missing tags and overlong curated bodies fail before output", (t) => {
  const { out, draftPath, render } = fixture(t);
  const missing = render("v9.9.9", out);
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /refs\/tags\/v9\.9\.9/);
  writeFileSync(draftPath, draft + "x".repeat(125_000));
  const oversized = render(tag, out, draftPath);
  assert.notEqual(oversized.status, 0);
  assert.match(oversized.stderr, /exceeds 125,000 characters/);
  assert.throws(() => readFileSync(path.join(out, "release-body.md")));
});

test("existing output files are never overwritten", (t) => {
  const { out, render } = fixture(t);
  const asset = path.join(out, "CHANGELOG-v3.8.56.md");
  writeFileSync(asset, "existing ledger");
  const result = render(tag, out);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Output already exists/);
  assert.equal(readFileSync(asset, "utf8"), "existing ledger");
  assert.throws(() => readFileSync(path.join(out, "release-body.md")));
});

test("a stats heading inside a fenced example is not a release statistics section", (t) => {
  const { out, draftPath, render } = fixture(t);
  writeFileSync(draftPath, "# Highlights\n\n```md\n" + stats("1", "1") + "\n```\n");
  const result = render(tag, out, draftPath);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Expected exactly one Release by the numbers section/);
  assert.throws(() => readFileSync(path.join(out, "release-body.md")));
});

test("fenced examples outside the real statistics section remain intact", (t) => {
  const { out, draftPath, render } = fixture(t);
  const example = "\n~~~md\n" + stats("1", "1") + "\n~~~\n";
  writeFileSync(draftPath, draft + example);
  const result = render(tag, out, draftPath);
  assert.equal(result.status, 0, result.stderr);
  const notes = readFileSync(path.join(out, "release-body.md"), "utf8");
  assert.ok(notes.endsWith(example));
  assert.match(notes, /People who contributed \| \*\*214\*\*/);
});

test("setext and indented headings after the table are not swallowed by reconciliation", (t) => {
  const { out, draftPath, render } = fixture(t);
  const following =
    "\n\nSetext highlights\n-----------------\n\nPreserve this.\n\n   ## Indented highlights\n\nPreserve this too.\n";
  const draftWithHeadings = stats("211", "208") + following;
  writeFileSync(draftPath, draftWithHeadings);
  const result = render(tag, out, draftPath);
  assert.equal(result.status, 0, result.stderr);
  const notes = readFileSync(path.join(out, "release-body.md"), "utf8");
  assert.ok(notes.endsWith(following));
  assert.match(notes, /People who contributed \| \*\*214\*\*/);
});

test("ordinary notes after the table and invalid backtick-fence info strings remain intact", (t) => {
  const { out, draftPath, render } = fixture(t);
  const intro = "# Before upgrade\n\n```not-`a-valid-fence\n\n";
  const notesAfterTable = "\n\nImportant upgrade detail.\n";
  writeFileSync(draftPath, intro + stats("211", "208") + notesAfterTable);
  const result = render(tag, out, draftPath);
  assert.equal(result.status, 0, result.stderr);
  const notes = readFileSync(path.join(out, "release-body.md"), "utf8");
  assert.ok(notes.startsWith(intro));
  assert.ok(notes.endsWith(notesAfterTable));
  assert.match(notes, /People who contributed \| \*\*214\*\*/);
});

test("both adjacent generated tables are refreshed from the tag, not the draft", (t) => {
  const tagStats =
    "\n\n**Entries by type**\n\n| Type | Count |\n| --- | ---: |\n| 🐛 Fixes | 1108 |";
  const tagged = finalSection.replace("\n\n### 🐛 Bug Fixes", tagStats + "\n\n### 🐛 Bug Fixes");
  const { out, draftPath, render } = fixture(t, tagged);
  writeFileSync(
    draftPath,
    stats("211", "208") + tagStats.replace("1108", "1107") + "\n\nCurated note.\n"
  );
  const result = render(tag, out, draftPath);
  assert.equal(result.status, 0, result.stderr);
  const notes = readFileSync(path.join(out, "release-body.md"), "utf8");
  assert.equal(notes, stats("214", "211") + tagStats + "\n\nCurated note.\n");
});

test("an incomplete adjacent Entries by type block is rejected instead of duplicating release statistics", (t) => {
  const { out, draftPath, render } = fixture(t);
  writeFileSync(draftPath, stats("211", "208") + "\n\n**Entries by type**\n\nNot a table.\n");
  const result = render(tag, out, draftPath);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Missing statistics table/);
  assert.throws(() => readFileSync(path.join(out, "release-body.md")));
});
