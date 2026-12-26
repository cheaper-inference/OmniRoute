import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const mod = await import("../../scripts/release/reconcile-changelog.mjs");
const { readFragments, fragmentOrigins } = mod;
const REPO = "cheaper-inference/OmniRoute";

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: "t",
      GIT_AUTHOR_EMAIL: "t@example.com",
      GIT_COMMITTER_NAME: "t",
      GIT_COMMITTER_EMAIL: "t@example.com",
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
    },
  }).trim();
}

function commitFile(cwd: string, rel: string, text: string, subject: string) {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), text);
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "-m", subject);
  return git(cwd, "rev-parse", "--short=9", "HEAD");
}

function makeRepo(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "reconcile-fragments-"));
  git(dir, "init", "-q", "-b", "main");
  git(dir, "commit", "-q", "--allow-empty", "-m", "root");
  return dir;
}

test("readFragments: origin = the commit that ADDED the fragment, text + prefix parsed, one git walk", () => {
  const dir = makeRepo();
  try {
    const h1 = commitFile(
      dir,
      "changelog.d/features/xquik.md",
      "- **feat(search):** Add Xquik X search\n  with typed results\n",
      "feat(search): add Xquik (#11370)"
    );
    const h2 = commitFile(
      dir,
      "changelog.d/fixes/11685-antigravity.md",
      "- Default Antigravity connections to auto-sync\n",
      "fix(antigravity): auto-sync (#11887)"
    );
    // a later commit that only EDITS the fragment must not become its origin
    commitFile(
      dir,
      "changelog.d/fixes/11685-antigravity.md",
      "- Default Antigravity connections to auto-sync (edited)\n",
      "chore: touch fragment (#12000)"
    );
    // README/.gitkeep are never fragments
    commitFile(dir, "changelog.d/maintenance/.gitkeep", "", "chore: keep");

    const frags = readFragments(dir);
    assert.deepEqual(
      frags.map((f) => [f.path, f.section, f.originHash, f.originPr, f.prefixPr]),
      [
        ["changelog.d/features/xquik.md", "features", h1, 11370, null],
        ["changelog.d/fixes/11685-antigravity.md", "fixes", h2, 11887, 11685],
      ]
    );
    assert.equal(frags[0].text, "- **feat(search):** Add Xquik X search\n  with typed results");
    assert.equal(frags[1].text, "- Default Antigravity connections to auto-sync (edited)");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("fragmentOrigins: a fragment deleted and re-added keeps its ORIGINAL adding commit", () => {
  const dir = makeRepo();
  try {
    const first = commitFile(
      dir,
      "changelog.d/fixes/phantom.md",
      "- fix: original\n",
      "fix: original (#100)"
    );
    fs.rmSync(path.join(dir, "changelog.d/fixes/phantom.md"));
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "chore(release): aggregate fragments");
    commitFile(dir, "changelog.d/fixes/phantom.md", "- fix: original\n", "merge: re-add (#200)");

    const origins = fragmentOrigins(dir);
    assert.ok(
      origins.get("changelog.d/fixes/phantom.md")?.hash.startsWith(first),
      "oldest add wins"
    );
    assert.match(origins.get("changelog.d/fixes/phantom.md")?.subject ?? "", /\(#100\)$/);
    assert.equal(readFragments(dir)[0].originPr, 100);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("readFragments: empty tree / missing changelog.d is not an error", () => {
  const dir = makeRepo();
  try {
    assert.deepEqual(readFragments(dir), []);
    assert.equal(fragmentOrigins(dir).size, 0);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("readFragments: inventory comes from the WORKING TREE, origins from git (v3.8.52 lesson)", () => {
  // Second reconciliation pass with the first pass's fragment deletions still uncommitted: HEAD
  // carries every fragment, the disk does not. Reading HEAD re-folded ~990 bullets in v3.8.52.
  const dir = makeRepo();
  try {
    const hKept = commitFile(
      dir,
      "changelog.d/fixes/kept.md",
      "- **fix(a):** still on disk\n",
      "fix(a): kept (#100)"
    );
    commitFile(
      dir,
      "changelog.d/fixes/consumed.md",
      "- **fix(b):** folded by the previous pass\n",
      "fix(b): consumed (#200)"
    );
    // pass 1 consumed this fragment (unlinked from disk, deletion NOT committed yet)
    fs.rmSync(path.join(dir, "changelog.d/fixes/consumed.md"));
    // a fragment that exists on disk but was never committed is still part of the inventory
    fs.mkdirSync(path.join(dir, "changelog.d/features"), { recursive: true });
    fs.writeFileSync(
      path.join(dir, "changelog.d/features/untracked.md"),
      "- **feat(c):** written, not committed\n"
    );
    // README/.gitkeep on disk are never fragments
    fs.writeFileSync(path.join(dir, "changelog.d/features/README.md"), "# how to\n");

    const frags = readFragments(dir);
    assert.deepEqual(
      frags.map((f) => [f.path, f.section, f.originHash, f.originPr]),
      [
        ["changelog.d/features/untracked.md", "features", null, null],
        ["changelog.d/fixes/kept.md", "fixes", hKept, 100],
      ],
      "only fragments present on disk are folded; a fragment deleted in the working tree is gone"
    );
    assert.equal(frags[0].text, "- **feat(c):** written, not committed");
    assert.equal(frags[1].text, "- **fix(a):** still on disk");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("readFragments: a queue map resolves the origin PR of a merge-ff commit; absent map = legacy", () => {
  // omni-queue merge-ff keeps the contributor's commit (no `(#N)`), so the origin PR comes from
  // the queue merge (scripts/merge-queue/history-map.mjs); commits outside the map read as before.
  const dir = makeRepo();
  try {
    commitFile(dir, "changelog.d/fixes/a.md", "- **fix(a):** squash\n", "fix(a): squash (#100)");
    commitFile(dir, "changelog.d/fixes/b.md", "- **fix(b):** contributor\n", "wip: fragment b");
    const full = git(dir, "rev-parse", "HEAD");
    const map = new Map([[full, { pr: 321 }]]);

    assert.deepEqual(
      readFragments(dir, map).map((f) => [f.path, f.originPr]),
      [
        ["changelog.d/fixes/a.md", 100],
        ["changelog.d/fixes/b.md", 321],
      ]
    );
    assert.deepEqual(
      readFragments(dir).map((f) => [f.path, f.originPr]),
      [
        ["changelog.d/fixes/a.md", 100],
        ["changelog.d/fixes/b.md", null],
      ],
      "without the map nothing changes"
    );
    assert.deepEqual(readFragments(dir, new Map()), readFragments(dir), "empty map = legacy");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

function reconcileHistory<T extends { number: number }>(
  cwd: string,
  base: string,
  prs: T[],
  fetchPr: (n: number) => unknown = () => null
) {
  const history = mod.readReleaseHistory({ base, head: "HEAD", cwd, prs });
  const extraPrs = mod.collectExtraPrs({
    ...history,
    known: new Set(prs.map((pr) => pr.number)),
    fetchPr,
  });
  const { changelog, report } = mod.reconcile({
    ...history,
    extraPrs,
    changelog: "# Changelog\n\n## [3.8.55] — TBD\n",
    version: "3.8.55",
    repo: REPO,
    prs,
    today: "2026-12-05",
    baseTip: base.slice(0, 10),
    headTip: git(cwd, "rev-parse", "--short=10", "HEAD"),
  });
  return { changelog, report };
}

test("reconcile: a two-parent PR merge generates one credited bullet and one landing", () => {
  const dir = makeRepo();
  try {
    const base = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "contributor");
    commitFile(dir, "a", "first", "fix: internal PR commit");
    commitFile(dir, "a", "second", "fix: internal follow-up");
    const headRefOid = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-q", "main");
    git(
      dir,
      "merge",
      "-q",
      "--no-ff",
      "contributor",
      "-m",
      "Merge pull request #701 from alice/fix"
    );
    const mergeCommit = { oid: git(dir, "rev-parse", "HEAD") };
    const { changelog, report } = reconcileHistory(dir, base, [
      {
        number: 701,
        headRefOid,
        mergeCommit,
        title: "fix(a): correct the result",
        author: { login: "alice" },
      },
    ]);

    assert.ok(
      changelog.includes(
        `- **fix(a):** correct the result ([#701](https://github.com/${REPO}/pull/701)) — thanks @alice`
      )
    );
    assert.doesNotMatch(
      changelog,
      /internal PR commit|internal follow-up|direct commit|landed by omni-queue/
    );
    assert.match(changelog, /Pull requests landed by merge commit \| \*\*1\*\*/);
    assert.equal(report.bullets, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("reconcile: foreign squash commits inside a merge keep their own PRs", () => {
  const dir = makeRepo();
  try {
    const base = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "contributor");
    commitFile(dir, "a", "foreign", "feat(a): add the foreign feature (#702)");
    commitFile(dir, "b", "fetched", "fix(b): keep the fetched fix (#703)");
    commitFile(dir, "c", "issue", "fix: a subject naming an issue (#704)");
    const headRefOid = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-q", "main");
    git(dir, "merge", "-q", "--no-ff", "contributor", "-m", "Merge pull request #701");
    const { changelog, report } = reconcileHistory(
      dir,
      base,
      [
        {
          number: 701,
          headRefOid,
          mergeCommit: { oid: git(dir, "rev-parse", "HEAD") },
          title: "fix(c): landing title",
          author: { login: "alice" },
        },
        { number: 702, title: "Different PR title", author: { login: "bob" } },
      ],
      (n) => (n === 703 ? { number: 703, state: "MERGED", author: { login: "carol" } } : null)
    );

    assert.match(changelog, /add the foreign feature \(\[#702\][^\n]* — thanks @bob/);
    assert.match(changelog, /keep the fetched fix \(\[#703\][^\n]* — thanks @carol/);
    assert.match(changelog, /landing title \(\[#701\][^\n]* — thanks @alice/);
    assert.doesNotMatch(changelog, /Different PR title|pull\/704\)/);
    assert.equal(report.bullets, 3);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("reconcile: stacked PRs get titled, credited entries only when they landed in the cycle", () => {
  const dir = makeRepo();
  try {
    const base = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "stack");
    commitFile(dir, "a", "stacked feature", "wip: first stacked commit");
    const first = git(dir, "rev-parse", "HEAD");
    commitFile(dir, "b", "stacked fix", "wip: second stacked commit");
    const second = git(dir, "rev-parse", "HEAD");
    commitFile(dir, "c", "stack landing", "wip: stack landing commit");
    const headRefOid = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-q", "main");
    git(dir, "merge", "-q", "--no-ff", "stack", "-m", "Merge pull request #701");
    const mergeCommit = { oid: git(dir, "rev-parse", "HEAD") };
    const { changelog, report } = reconcileHistory(dir, base, [
      { number: 701, headRefOid, mergeCommit, title: "docs(c): document the stack" },
      {
        number: 702,
        headRefOid: first,
        mergeCommit,
        title: "feat(a): add a stacked feature",
        author: { login: "alice" },
      },
      {
        number: 703,
        headRefOid: second,
        mergeCommit: { oid: second },
        title: "fix(b): fix the stacked result",
        author: { login: "diegosouzapw" },
      },
      { number: 704, mergeCommit: { oid: base }, title: "fix: previous cycle" },
      { number: 705, title: "fix: legacy cache without a merge OID" },
    ]);

    assert.match(
      changelog,
      /New Features\n\n- \*\*feat\(a\):\*\* add a stacked feature \(\[#702\][^\n]* — thanks @alice/
    );
    assert.match(
      changelog,
      /Bug Fixes\n\n- \*\*fix\(b\):\*\* fix the stacked result \(\[#703\][^\n]*/
    );
    assert.doesNotMatch(changelog, /pull\/(?:704|705)\)|thanks @diegosouzapw/);
    assert.match(changelog, /Changelog entries \| \*\*3\*\*/);
    assert.match(changelog, /Pull requests referenced \| \*\*3\*\*/);
    assert.match(changelog, /Contributors credited in entries \| \*\*1\*\*/);
    assert.match(changelog, /\| ✨ Features \| 1 \|/);
    assert.match(changelog, /\| 🐛 Fixes \| 1 \|/);
    assert.equal(report.stacked, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("reconcile: smaller train member ranges own their commits and fragment while a queue landing keeps precedence", () => {
  const dir = makeRepo();
  try {
    const base = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "first");
    commitFile(dir, "a", "member A", "fix: member A internal commit");
    const firstHead = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "second", base);
    commitFile(
      dir,
      "changelog.d/features/b.md",
      "- **feat(b):** document member B\n",
      "feat: member B internal commit"
    );
    const secondHead = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "train", base);
    git(dir, "merge", "-q", "--no-ff", "first", "-m", "Integrate first member");
    git(dir, "merge", "-q", "--no-ff", "second", "-m", "Integrate second member");
    const trainHead = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-q", "main");
    git(dir, "merge", "-q", "--no-ff", "train", "-m", "Land the train");
    const carrier = { oid: git(dir, "rev-parse", "HEAD") };

    git(dir, "switch", "-qc", "queued");
    commitFile(dir, "q", "queue", "fix: queue internal commit");
    const queueHead = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-q", "main");
    git(
      dir,
      "merge",
      "-q",
      "--no-ff",
      "queued",
      "-m",
      `Merge PR #704: fix(q): queue title (@dave)\n\nOmni-Queue-PR: 704\nOmni-Queue-Head: ${queueHead}\nOmni-Queue-Author: dave`
    );
    const { changelog, report } = reconcileHistory(dir, base, [
      {
        number: 701,
        headRefOid: trainHead,
        mergeCommit: carrier,
        title: "train of 2 PRs",
        author: { login: "owner" },
      },
      {
        number: 702,
        headRefOid: firstHead,
        mergeCommit: carrier,
        title: "fix(a): first member title",
        author: { login: "alice" },
      },
      {
        number: 703,
        headRefOid: secondHead,
        mergeCommit: carrier,
        title: "feat(b): second member title",
        author: { login: "bob" },
      },
      {
        number: 705,
        headRefOid: queueHead,
        // A legacy cache can propose a different PR for the queue head without a landing OID.
        title: "fix(q): generic merge metadata",
        author: { login: "eve" },
      },
    ]);

    assert.ok(
      changelog.includes(
        `- **fix(a):** first member title ([#702](https://github.com/${REPO}/pull/702)) — thanks @alice`
      )
    );
    assert.ok(
      changelog.includes(
        `- **feat(b):** document member B ([#703](https://github.com/${REPO}/pull/703)) — thanks @bob`
      )
    );
    assert.ok(
      changelog.includes(
        `- **fix(q):** queue title ([#704](https://github.com/${REPO}/pull/704)) — thanks @dave`
      )
    );
    assert.doesNotMatch(
      changelog,
      /internal commit|second member title|pull\/(?:701|705)\)|direct commit/
    );
    assert.match(changelog, /Pull requests landed by merge commit \| \*\*2\*\*/);
    assert.match(changelog, /Pull requests landed by omni-queue \| \*\*1\*\*/);
    assert.equal(report.bullets, 3);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("reconcile: a queue train with only member commits does not get a stacked entry", () => {
  const dir = makeRepo();
  try {
    commitFile(
      dir,
      "config/merge-queue/config.json",
      '{"approvers":["owner"]}',
      "chore: configure queue"
    );
    const base = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "member");
    commitFile(dir, "a", "member", "fix: internal member commit");
    const memberHead = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-qc", "train", base);
    git(
      dir,
      "merge",
      "-q",
      "--no-ff",
      "member",
      "-m",
      `Integrate the member\n\nMerge-Train-PR: 702\nMerge-Train-Head: ${memberHead}\nMerge-Train-Author: alice`
    );
    const trainHead = git(dir, "rev-parse", "HEAD");
    git(dir, "switch", "-q", "main");
    git(
      dir,
      "merge",
      "-q",
      "--no-ff",
      "train",
      "-m",
      `Merge PR #701: chore: land the train (@owner)\n\nOmni-Queue-PR: 701\nOmni-Queue-Head: ${trainHead}\nOmni-Queue-Author: owner`
    );
    const mergeCommit = { oid: git(dir, "rev-parse", "HEAD") };
    const { changelog, report } = reconcileHistory(dir, base, [
      { number: 701, headRefOid: trainHead, mergeCommit, title: "chore: land the train" },
      { number: 702, headRefOid: memberHead, mergeCommit, title: "fix: member change" },
    ]);
    assert.match(changelog, /member change \(\[#702\][^\n]* — thanks @alice/);
    assert.doesNotMatch(changelog, /pull\/701\)/);
    assert.equal(report.stacked, 0);
    assert.equal(report.bullets, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
