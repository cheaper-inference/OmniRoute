import { test } from "node:test";
import assert from "node:assert/strict";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import os from "node:os";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  insertNextSection,
  extractSection,
  versionAfter,
} from "../../scripts/release/sync-next-cycle.mjs";

const SCRIPT_PATH = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../scripts/release/sync-next-cycle.mjs"
);

// Pure-function guards for the parallel-cycle sync-back (generate-release
// Phase 5 step 20): main's CHANGELOG must win VERBATIM and the next cycle's
// section must be re-inserted on top without eating any of main's bullets
// (anti-CHANGELOG-eat protocol, design doc
// _tasks/release-flow/2026-07-04_proposta-ciclo-paralelo-v2.md).

const MAIN = `# Changelog

## [Unreleased]

---

## [3.8.44] — 2026-07-04

### ✨ New Features

- **feat(a):** shipped feature one. (#1)
- **feat(b):** shipped feature two. (#2)

### 🙌 Contributors

| Contributor | PRs / Issues |
| --- | --- |
| [@x](https://github.com/x) | #1 |

---

## [3.8.43] — 2026-07-02

- **old:** bullet. (#0)
`;

const CYCLE_SECTION = `## [3.8.45] — TBD

### ✨ New Features

- **feat(new):** cycle bullet accumulated before the sync. (#9)`;

test("insertNextSection puts the cycle section before main's latest version, keeping main intact", () => {
  const out = insertNextSection(MAIN, CYCLE_SECTION, "3.8.45");
  const i45 = out.indexOf("## [3.8.45]");
  const i44 = out.indexOf("## [3.8.44]");
  const i43 = out.indexOf("## [3.8.43]");
  assert.ok(i45 !== -1 && i44 !== -1 && i43 !== -1, "all three sections present");
  assert.ok(i45 < i44 && i44 < i43, "ordering: 3.8.45 → 3.8.44 → 3.8.43");
  // main's content survives verbatim (no bullet eaten)
  assert.ok(out.includes("shipped feature one"), "main bullet 1 intact");
  assert.ok(out.includes("shipped feature two"), "main bullet 2 intact");
  assert.ok(out.includes("| [@x](https://github.com/x) | #1 |"), "contributors row intact");
  // the cycle's accumulated bullet survives
  assert.ok(out.includes("cycle bullet accumulated before the sync"), "cycle bullet intact");
});

test("insertNextSection synthesizes a TBD placeholder when the cycle has no section yet", () => {
  const out = insertNextSection(MAIN, null, "3.8.45");
  assert.ok(out.includes("## [3.8.45] — TBD"));
  assert.ok(out.indexOf("## [3.8.45]") < out.indexOf("## [3.8.44]"));
});

test("insertNextSection replaces a pre-existing copy of the next section instead of duplicating", () => {
  const withNext = insertNextSection(MAIN, CYCLE_SECTION, "3.8.45");
  const again = insertNextSection(withNext, CYCLE_SECTION, "3.8.45");
  const count = (again.match(/## \[3\.8\.45\]/g) || []).length;
  assert.equal(count, 1, "exactly one [3.8.45] heading after re-run (idempotent)");
});

test("extractSection returns header through the line before the next heading, trimming the separator", () => {
  const withNext = insertNextSection(MAIN, CYCLE_SECTION, "3.8.45");
  const section = extractSection(withNext, "3.8.45");
  assert.ok(section, "section found");
  assert.ok(section.startsWith("## [3.8.45]"));
  assert.ok(section.includes("cycle bullet accumulated"));
  assert.ok(!section.includes("## [3.8.44]"), "does not bleed into the next section");
  assert.ok(!section.trimEnd().endsWith("---"), "trailing separator trimmed");
});

test("extractSection returns null when the version has no section", () => {
  assert.equal(extractSection(MAIN, "9.9.9"), null);
});

test("versionAfter finds the heading right below a version's section", () => {
  assert.equal(versionAfter(MAIN, "3.8.44"), "3.8.43");
  assert.equal(versionAfter(MAIN, "3.8.43"), null, "last section has nothing below");
  assert.equal(versionAfter(MAIN, "9.9.9"), null, "missing version → null");
});

// Live-failure guards for the v3.8.45 run (2026-07-06) — source-shape assertions,
// same style as tests/unit/validate-release-green.test.ts.
test("git() passes a widened maxBuffer (ENOBUFS on `git show origin/main:CHANGELOG.md` — the CHANGELOG alone is >1 MiB)", () => {
  const src = readFileSync(SCRIPT_PATH, "utf8");
  const gitFn = src.slice(src.indexOf("function git("), src.indexOf("function main("));
  assert.ok(gitFn.includes("maxBuffer"), "git() helper must set maxBuffer above the 1 MiB default");
});

test("i18n resync also propagates the FINALIZED [prevVersion] section into the mirrors, not just [NEXT]", () => {
  const src = readFileSync(SCRIPT_PATH, "utf8");
  assert.ok(
    src.includes('"release:sync-changelog-i18n", "--", NEXT, prevVersion'),
    "syncs the new cycle section"
  );
  assert.ok(
    src.includes("versionAfter(mainChangelog, prevVersion)"),
    "computes the boundary below the shipped section"
  );
  assert.ok(
    src.includes('"release:sync-changelog-i18n", "--", prevVersion, belowPrev'),
    "syncs the shipped (finalized) section — without this all 42 mirrors keep it as TBD"
  );
});

// WS0.3 (v3.8.49 quality plan): the captain's sync-back push is the one write path
// with NO CI gate — the merged tree must pass release-green --quick BEFORE the push,
// or the whole PR queue inherits a red tip (G1). --skip-green-gate is the documented
// emergency escape hatch (pre-existing tip reds verified by hand).

test("greenGateArgs returns the quick release-green command by default", async () => {
  const { greenGateArgs } = await import("../../scripts/release/sync-next-cycle.mjs");
  assert.deepEqual(greenGateArgs(["node", "script", "3.8.49"]), [
    "scripts/quality/validate-release-green.mjs",
    "--quick",
  ]);
});

test("greenGateArgs returns null only with the explicit --skip-green-gate flag", async () => {
  const { greenGateArgs } = await import("../../scripts/release/sync-next-cycle.mjs");
  assert.equal(greenGateArgs(["node", "script", "3.8.49", "--skip-green-gate"]), null);
  assert.notEqual(greenGateArgs(["node", "script", "3.8.49", "--other"]), null);
});

// The push now goes through syncPushArgs() (side branch by default, the release branch
// only with --direct-push): the gate must still run before it. This assertion used to pin
// the literal direct push `git(["push", "origin", BRANCH]` — the default path no longer
// pushes to the release branch (ruleset 21899981 refuses it), see the tests below.
test("sync-next-cycle gates the push on release-green (source guard)", () => {
  const src = readFileSync(SCRIPT_PATH, "utf8");
  const mainIdx = src.indexOf("function main()");
  const gateCallIdx = src.indexOf("greenGateArgs(process.argv)", mainIdx);
  const pushIdx = src.indexOf("git(syncPushArgs(", mainIdx);
  assert.ok(gateCallIdx > mainIdx, "main() must call greenGateArgs(process.argv)");
  assert.ok(pushIdx > mainIdx, "main() must push through syncPushArgs()");
  assert.ok(pushIdx > gateCallIdx, "the release-green gate must run BEFORE the push");
});

// ── Sync-back lands through a pull request ─────────────────────────────────────────
// release/vX+1 is the default branch and ruleset 21899981 ("Require PR on default
// branch", no bypass actors) refuses a direct push. The default path pushes the merge
// commit to chore/derived-sync-back-main-<sha12> and opens a PR into the release branch; the old
// direct push survives only behind --direct-push. The script never merges the PR.

const MAIN_SHA = "0123456789abcdef0123456789abcdef01234567";

test("syncBackBranchName uses the first 12 hex of the synced origin/main commit", async () => {
  const { syncBackBranchName } = await import("../../scripts/release/sync-next-cycle.mjs");
  assert.equal(syncBackBranchName(MAIN_SHA), "chore/derived-sync-back-main-0123456789ab");
  assert.equal(
    syncBackBranchName(MAIN_SHA.toUpperCase()),
    "chore/derived-sync-back-main-0123456789ab",
    "normalized to lower case"
  );
  assert.throws(() => syncBackBranchName("abc123"), /12/, "rejects a short SHA");
  assert.throws(() => syncBackBranchName("zzzzzzzzzzzzzzzz"), /hex/i, "rejects non-hex input");
});

test("parseSyncArgs: PR flow by default, direct push only with the explicit flag", async () => {
  const { parseSyncArgs } = await import("../../scripts/release/sync-next-cycle.mjs");
  assert.deepEqual(parseSyncArgs(["node", "script", "3.8.56"]), {
    next: "3.8.56",
    skipGreenGate: false,
    directPush: false,
    help: false,
    unknown: [],
  });
  const all = parseSyncArgs(["node", "script", "--skip-green-gate", "3.8.56", "--direct-push"]);
  assert.equal(all.next, "3.8.56", "the version may come after a flag");
  assert.equal(all.skipGreenGate, true);
  assert.equal(all.directPush, true);
  assert.equal(parseSyncArgs(["node", "script", "--help"]).help, true);
  assert.equal(parseSyncArgs(["node", "script", "-h"]).help, true);
  assert.deepEqual(parseSyncArgs(["node", "script", "3.8.56", "--force"]).unknown, ["--force"]);
  assert.equal(parseSyncArgs(["node", "script"]).next, null, "missing version → null");
  assert.equal(parseSyncArgs(["node", "script", "v3.8.56"]).next, null, "malformed version → null");
});

test("syncPushArgs never targets the release branch unless --direct-push was given", async () => {
  const { syncPushArgs } = await import("../../scripts/release/sync-next-cycle.mjs");
  const side = "chore/derived-sync-back-main-0123456789ab";
  const pr = syncPushArgs({ directPush: false, branch: "release/v3.8.56", sideBranch: side });
  assert.deepEqual(pr, ["push", "origin", `HEAD:refs/heads/${side}`]);
  assert.ok(!pr.join(" ").includes("release/v3.8.56"), "PR path never names the release branch");
  assert.ok(!pr.some((a) => a.startsWith("-")), "no --force / --no-verify on the PR path");
  const direct = syncPushArgs({ directPush: true, branch: "release/v3.8.56", sideBranch: side });
  assert.deepEqual(direct, ["push", "origin", "HEAD:refs/heads/release/v3.8.56"]);
});

test("githubRepoFromRemoteUrl reads owner/name from https and ssh remotes", async () => {
  const { githubRepoFromRemoteUrl } = await import("../../scripts/release/sync-next-cycle.mjs");
  const want = "cheaper-inference/OmniRoute";
  assert.equal(githubRepoFromRemoteUrl("https://github.com/cheaper-inference/OmniRoute.git"), want);
  assert.equal(githubRepoFromRemoteUrl("https://github.com/cheaper-inference/OmniRoute"), want);
  assert.equal(githubRepoFromRemoteUrl("git@github.com:cheaper-inference/OmniRoute.git"), want);
  assert.equal(
    githubRepoFromRemoteUrl("ssh://git@github.com/cheaper-inference/OmniRoute.git"),
    want
  );
  assert.equal(githubRepoFromRemoteUrl("https://gitlab.com/a/b.git"), null, "non-GitHub → null");
  assert.equal(githubRepoFromRemoteUrl(""), null);
});

test("ghPrCreateArgs builds an argument array with --body-file and never a merge", async () => {
  const { ghPrCreateArgs, syncBackPrTitle } =
    await import("../../scripts/release/sync-next-cycle.mjs");
  const title = syncBackPrTitle("release/v3.8.56");
  assert.equal(title, "chore(release): sync-back main → release/v3.8.56");
  const args = ghPrCreateArgs({
    repo: "cheaper-inference/OmniRoute",
    base: "release/v3.8.56",
    head: "chore/derived-sync-back-main-0123456789ab",
    title,
    bodyFile: "/x/body.md",
  });
  assert.deepEqual(args, [
    "pr",
    "create",
    "--repo",
    "cheaper-inference/OmniRoute",
    "--base",
    "release/v3.8.56",
    "--head",
    "chore/derived-sync-back-main-0123456789ab",
    "--title",
    "chore(release): sync-back main → release/v3.8.56",
    "--body-file",
    "/x/body.md",
  ]);
  assert.ok(!args.includes("--body"), "body goes through a file, never inline");
});

test("ghOpenPrListArgs looks up an OPEN PR for exactly this head and base", async () => {
  const { ghOpenPrListArgs } = await import("../../scripts/release/sync-next-cycle.mjs");
  const args = ghOpenPrListArgs({
    repo: "cheaper-inference/OmniRoute",
    base: "release/v3.8.56",
    head: "chore/derived-sync-back-main-0123456789ab",
  });
  assert.equal(args[0], "pr");
  assert.equal(args[1], "list");
  const flag = (name) => args[args.indexOf(name) + 1];
  assert.equal(flag("--repo"), "cheaper-inference/OmniRoute");
  assert.equal(flag("--head"), "chore/derived-sync-back-main-0123456789ab");
  assert.equal(flag("--base"), "release/v3.8.56");
  assert.equal(flag("--state"), "open");
  assert.equal(flag("--json"), "url");
});

test("syncBackPrBody states merge-commit-only, green gates and the ancestry check, with no AI attribution", async () => {
  const { syncBackPrBody } = await import("../../scripts/release/sync-next-cycle.mjs");
  const body = syncBackPrBody({
    branch: "release/v3.8.56",
    mainSha: MAIN_SHA,
    prevVersion: "3.8.55",
    greenGate: "passed",
  });
  assert.match(body, /MERGE COMMIT/);
  assert.match(body, /never squash or rebase/i);
  assert.match(body, /551 files on v3\.8\.50 → v3\.8\.51/);
  assert.match(body, /required gates must be green on the head/i);
  assert.ok(
    body.includes("git merge-base --is-ancestor origin/main origin/release/v3.8.56"),
    "post-landing ancestry check names the release branch"
  );
  assert.ok(body.includes("0123456789ab"), "names the synced main commit");
  assert.ok(body.includes("v3.8.55"), "names the shipped version");
  assert.doesNotMatch(body, /co-authored-by|generated with|claude|copilot|\bAI\b|🤖/i);
});

test("syncBackNextSteps prints the PR URL and the three landing statements", async () => {
  const { syncBackNextSteps } = await import("../../scripts/release/sync-next-cycle.mjs");
  const out = syncBackNextSteps({
    branch: "release/v3.8.56",
    prUrl: "https://github.com/cheaper-inference/OmniRoute/pull/1",
  });
  assert.equal(
    out.split("\n")[0],
    "[sync-next-cycle] sync-back PR: https://github.com/cheaper-inference/OmniRoute/pull/1"
  );
  assert.match(out, /MERGE COMMIT/);
  assert.match(out, /never squash or rebase/i);
  assert.match(out, /required gates must be green/i);
  assert.ok(out.includes("git merge-base --is-ancestor origin/main origin/release/v3.8.56"));
});

test("SYNC_USAGE documents --direct-push as refused by this repository", async () => {
  const { SYNC_USAGE } = await import("../../scripts/release/sync-next-cycle.mjs");
  assert.ok(SYNC_USAGE.includes("--direct-push"));
  assert.ok(SYNC_USAGE.includes("--skip-green-gate"));
  assert.match(SYNC_USAGE, /refuse/i);
  assert.match(SYNC_USAGE, /21899981/);
});

test("the script never merges the PR it opens (source guard)", () => {
  const src = readFileSync(SCRIPT_PATH, "utf8");
  assert.doesNotMatch(src, /"pr",\s*"merge"/, "no gh pr merge argument array");
  assert.doesNotMatch(src, /--admin/, "no admin bypass");
  assert.doesNotMatch(src, /--no-verify/, "no hook bypass");
  const pushLines = src.split("\n").filter((l) => l.includes('"push"'));
  assert.ok(pushLines.length > 0, "push lines found");
  for (const l of pushLines) {
    assert.doesNotMatch(l, /"--force|"-f"|\+HEAD/, `no force-push: ${l.trim()}`);
  }
  assert.ok(!src.includes('git(["push", "origin", BRANCH]'), "the direct push is gone");
});

// ── Side branch name accepted by the derived-paths gate ────────────────────────────
// v3.8.55: the gate (scripts/check/check-pr-derived-paths.mjs) rejected the PR from
// chore/sync-back-main-<sha12>: derived files and translation mirrors only enter through
// the "writers" globs of config/quality/derived-paths/*.json. A sync-back merge carries
// all three families, so its branch has to be a writer of every one of them.

const REPO_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

test("the sync-back side branch is a writer of every derived-paths family; the old name was not", async () => {
  const { syncBackBranchName, legacySyncBackBranchName } =
    await import("../../scripts/release/sync-next-cycle.mjs");
  const { loadFamilies, evaluateDerivedPaths } =
    await import("../../scripts/check/check-pr-derived-paths.mjs");
  const families = loadFamilies(REPO_ROOT);
  assert.ok(families.length >= 3, "the baselines, generated and translation families are loaded");
  // One real file per family, next to a feature file: the mixed-PR shape of a sync-back merge.
  const files = [
    "docs/reference/derived-facts.json",
    "docs/i18n/pt-BR/README.md",
    "config/quality/e2e-timings.json",
    "src/lib/some-feature.ts",
  ];
  const current = syncBackBranchName(MAIN_SHA);
  assert.match(current, /^chore\/derived-/);
  const ok = evaluateDerivedPaths({ files, branch: current, families });
  assert.deepEqual(ok.violations, [], "the new name raises no derived-paths violation");
  assert.deepEqual(
    ok.allowed.map((a) => a.family).sort(),
    ["baselines", "generated", "translation"],
    "and is accepted as a writer in each of the three families"
  );
  const old = evaluateDerivedPaths({
    files,
    branch: legacySyncBackBranchName(MAIN_SHA),
    families,
  });
  assert.deepEqual(
    [...new Set(old.violations.map((v) => v.family))].sort(),
    ["baselines", "generated", "translation"],
    "the old name was rejected in each of them (the v3.8.55 failure)"
  );
});

test("legacySyncBackBranchName keeps the pre-v3.8.56 name, with the same SHA validation", async () => {
  const { legacySyncBackBranchName } = await import("../../scripts/release/sync-next-cycle.mjs");
  assert.equal(legacySyncBackBranchName(MAIN_SHA), "chore/sync-back-main-0123456789ab");
  assert.throws(() => legacySyncBackBranchName("abc123"), /12/);
});

test("findPublishedSideBranch prefers the new name and recognises a branch published under the old one", async () => {
  const { findPublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  const newName = "chore/derived-sync-back-main-0123456789ab";
  const oldName = "chore/sync-back-main-0123456789ab";
  assert.equal(
    findPublishedSideBranch(MAIN_SHA, () => false),
    null
  );
  assert.deepEqual(
    findPublishedSideBranch(MAIN_SHA, (n) => n === newName),
    {
      name: newName,
      legacy: false,
    }
  );
  assert.deepEqual(
    findPublishedSideBranch(MAIN_SHA, (n) => n === oldName),
    {
      name: oldName,
      legacy: true,
    }
  );
  assert.deepEqual(
    findPublishedSideBranch(MAIN_SHA, () => true),
    { name: newName, legacy: false },
    "both present: the new one wins"
  );
});

test("legacySideBranchAdvice names both branches, never opens a PR from the old name and never forces", async () => {
  const { legacySideBranchAdvice } = await import("../../scripts/release/sync-next-cycle.mjs");
  const msg = legacySideBranchAdvice({
    legacy: "chore/sync-back-main-0123456789ab",
    current: "chore/derived-sync-back-main-0123456789ab",
    prUrl: "",
  });
  assert.ok(msg.includes("chore/sync-back-main-0123456789ab"));
  assert.ok(msg.includes("chore/derived-sync-back-main-0123456789ab"));
  assert.match(msg, /derived-paths/);
  assert.match(
    msg,
    /git push origin origin\/chore\/sync-back-main-0123456789ab:refs\/heads\/chore\/derived-sync-back-main-0123456789ab/
  );
  assert.doesNotMatch(msg, /--force|\+refs/, "no force push suggested");
  const withPr = legacySideBranchAdvice({
    legacy: "chore/sync-back-main-0123456789ab",
    current: "chore/derived-sync-back-main-0123456789ab",
    prUrl: "https://github.com/cheaper-inference/OmniRoute/pull/7",
  });
  // The whole line, not a substring search for the URL: the advice prints the open PR on its own line.
  assert.ok(
    withPr
      .split("\n")
      .includes(
        "Open PR from the old name (close it after the new one is open): https://github.com/cheaper-inference/OmniRoute/pull/7"
      )
  );
});

test("main() takes the re-run decision from decidePublishedSideBranch and exits with its code (source guard)", () => {
  const src = readFileSync(SCRIPT_PATH, "utf8");
  const mainIdx = src.indexOf("function main()");
  const decideIdx = src.indexOf("decidePublishedSideBranch({", mainIdx);
  assert.ok(decideIdx > mainIdx, "main() calls decidePublishedSideBranch");
  const mainBody = src.slice(mainIdx);
  assert.match(mainBody, /action\.kind === "legacy"[\s\S]*process\.exit\(action\.exitCode\)/);
  assert.match(mainBody, /action\.kind === "abort-not-ancestor"[\s\S]*process\.exit\(1\)/);
  assert.match(mainBody, /action\.kind === "reuse"/);
  const fnStart = src.indexOf("export function decidePublishedSideBranch");
  const fnBody = src.slice(fnStart, src.indexOf("\n}\n", fnStart));
  assert.ok(fnBody.includes("findPublishedSideBranch("), "uses the old-name-aware lookup");
  assert.ok(fnBody.includes("legacySideBranchAdvice("), "legacy branch gets the advice, no PR");
  assert.ok(!fnBody.includes("openSyncBackPr"), "the decision never opens a PR itself");
});

// ── decidePublishedSideBranch: the re-run decision, dependencies injected ──────────
const SIDE_NEW = "chore/derived-sync-back-main-0123456789ab";
const SIDE_OLD = "chore/sync-back-main-0123456789ab";

function decideFixture({ onOrigin = [], ancestor = true, pr = "" } = {}) {
  const calls = [];
  const remoteSha = "f".repeat(40);
  return {
    calls,
    deps: {
      mainSha: MAIN_SHA,
      side: SIDE_NEW,
      remoteHead: (name) => {
        calls.push(["ls-remote", name]);
        return onOrigin.includes(name) ? `${remoteSha}\trefs/heads/${name}` : "";
      },
      fetchBranch: (name) => calls.push(["fetch", name]),
      isAncestor: (a, b) => {
        calls.push(["ancestor", a, b]);
        return ancestor;
      },
      openPrOf: (name) => {
        calls.push(["pr", name]);
        return pr;
      },
    },
    remoteSha,
  };
}

test("decidePublishedSideBranch: nothing on origin → none, and nothing is fetched or looked up", async () => {
  const { decidePublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  const f = decideFixture();
  assert.deepEqual(decidePublishedSideBranch(f.deps), { kind: "none" });
  assert.deepEqual(
    f.calls,
    [
      ["ls-remote", SIDE_NEW],
      ["ls-remote", SIDE_OLD],
    ],
    "both names are asked, nothing else"
  );
});

test("decidePublishedSideBranch: current name already on origin → reuse, with the remote SHA", async () => {
  const { decidePublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  const f = decideFixture({ onOrigin: [SIDE_NEW] });
  assert.deepEqual(decidePublishedSideBranch(f.deps), {
    kind: "reuse",
    name: SIDE_NEW,
    remoteSha: f.remoteSha,
  });
  assert.deepEqual(
    f.calls.filter(([c]) => c !== "ls-remote"),
    [
      ["fetch", SIDE_NEW],
      ["ancestor", MAIN_SHA, f.remoteSha],
    ],
    "fetch first, then the ancestry test against the remote SHA; no PR lookup here"
  );
});

test("decidePublishedSideBranch: a published branch without origin/main aborts and names it", async () => {
  const { decidePublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  for (const name of [SIDE_NEW, SIDE_OLD]) {
    const f = decideFixture({ onOrigin: [name], ancestor: false, pr: "ignored" });
    const act = decidePublishedSideBranch(f.deps);
    assert.equal(act.kind, "abort-not-ancestor");
    assert.equal(act.name, name);
    assert.equal(
      act.message,
      `[sync-next-cycle] ABORT: origin/${name} exists but does not contain origin/main ` +
        "(0123456789ab) — inspect it by hand; this script never force-pushes."
    );
    assert.ok(!f.calls.some(([c]) => c === "pr"), "no PR lookup before the ancestry holds");
  }
});

test("decidePublishedSideBranch: old name with an open PR → legacy, exit 0, advice carries the PR line", async () => {
  const { decidePublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  const prUrl = "https://github.com/cheaper-inference/OmniRoute/pull/22320";
  const f = decideFixture({ onOrigin: [SIDE_OLD], pr: prUrl });
  const act = decidePublishedSideBranch(f.deps);
  assert.equal(act.kind, "legacy");
  assert.equal(act.exitCode, 0);
  assert.ok(
    act.advice
      .split("\n")
      .includes(`Open PR from the old name (close it after the new one is open): ${prUrl}`)
  );
  assert.ok(
    f.calls.some(([c, n]) => c === "pr" && n === SIDE_OLD),
    "asks for the PR of the OLD head"
  );
});

test("decidePublishedSideBranch: old name without a PR → legacy, exit 1, push-to-new-name advice, no PR line", async () => {
  const { decidePublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  const f = decideFixture({ onOrigin: [SIDE_OLD], pr: "" });
  const act = decidePublishedSideBranch(f.deps);
  assert.equal(act.kind, "legacy");
  assert.equal(act.exitCode, 1);
  const lines = act.advice.split("\n");
  assert.ok(lines.includes(`  git push origin origin/${SIDE_OLD}:refs/heads/${SIDE_NEW}`));
  assert.ok(!lines.some((l) => l.startsWith("Open PR from the old name")));
});

test("decidePublishedSideBranch: both names on origin → the current one is reused, the old one ignored", async () => {
  const { decidePublishedSideBranch } = await import("../../scripts/release/sync-next-cycle.mjs");
  const f = decideFixture({ onOrigin: [SIDE_NEW, SIDE_OLD] });
  assert.equal(decidePublishedSideBranch(f.deps).kind, "reuse");
  assert.ok(!f.calls.some(([c, n]) => c === "fetch" && n === SIDE_OLD));
});

// ── node_modules of the temporary sync worktree: hard links, never a symlink ───────
// AGENTS.md → "Worktree isolation": a symlink resolving outside the project root kills
// Turbopack; scripts/dev/new-worktree.sh uses `cp -al`. Same form here.

function makeFakeNodeModules() {
  const base = mkdtempSync(path.join(os.tmpdir(), "sync-nm-"));
  const source = path.join(base, "main", "node_modules");
  mkdirSync(path.join(source, "pkg", "lib"), { recursive: true });
  writeFileSync(path.join(source, "pkg", "package.json"), '{"name":"pkg"}');
  writeFileSync(path.join(source, "pkg", "lib", "index.js"), "module.exports = 1;\n");
  symlinkSync("../pkg/lib/index.js", path.join(source, "pkg", "link.js"));
  const wt = path.join(base, "wt");
  mkdirSync(wt, { recursive: true });
  return { base, source, dest: path.join(wt, "node_modules"), wt };
}

test("linkNodeModules builds a real directory of hard links, not a symlink", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    const res = linkNodeModules({ source, dest });
    assert.equal(res.linked, true);
    assert.equal(lstatSync(dest).isSymbolicLink(), false, "not a symlink");
    assert.equal(lstatSync(dest).isDirectory(), true, "a real directory");
    const a = statSync(path.join(source, "pkg", "lib", "index.js"));
    const b = statSync(path.join(dest, "pkg", "lib", "index.js"));
    assert.equal(b.ino, a.ino, "a file inside shares the inode of the original");
    assert.equal(b.dev, a.dev);
    assert.ok(a.nlink >= 2, "link count went up");
    assert.equal(
      lstatSync(path.join(dest, "pkg", "link.js")).isSymbolicLink(),
      true,
      "inner symlinks stay symlinks (cp -a, no dereference)"
    );
    assert.ok(!existsSync(path.join(dest, "node_modules")), "no nested node_modules/node_modules");
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules is idempotent: a second call keeps the tree and does not nest it", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    assert.equal(linkNodeModules({ source, dest }).linked, true);
    const again = linkNodeModules({ source, dest });
    assert.equal(again.linked, false, "already there: nothing done");
    assert.ok(
      !existsSync(path.join(dest, "node_modules")),
      "cp -al onto an existing dir would nest"
    );
    assert.equal(
      statSync(path.join(dest, "pkg", "package.json")).ino,
      statSync(path.join(source, "pkg", "package.json")).ino
    );
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules replaces a symlink left by an older run with hard links, leaving the target alone", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    symlinkSync(source, dest, "dir");
    assert.equal(lstatSync(dest).isSymbolicLink(), true);
    assert.equal(linkNodeModules({ source, dest }).linked, true);
    assert.equal(lstatSync(dest).isSymbolicLink(), false);
    assert.equal(lstatSync(dest).isDirectory(), true);
    assert.ok(existsSync(path.join(source, "pkg", "package.json")), "the original is untouched");
    assert.ok(!existsSync(path.join(source, "node_modules")), "no nesting inside the original");
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules fails loudly: missing source, and a cp that cannot link", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, wt } = makeFakeNodeModules();
  try {
    assert.throws(
      () =>
        linkNodeModules({ source: path.join(base, "absent"), dest: path.join(wt, "node_modules") }),
      /node_modules.*(not found|missing|does not exist)/i
    );
    assert.ok(!existsSync(path.join(wt, "node_modules")), "nothing half-built is left behind");
    // Destination whose parent does not exist: cp exits non-zero.
    assert.throws(
      () =>
        linkNodeModules({ source, dest: path.join(base, "no", "such", "parent", "node_modules") }),
      /hard-link|cp -al|failed/i
    );
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("a cp that fails half way leaves no partial node_modules that a re-run would mistake for complete", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  const fakeBin = path.join(base, "bin");
  mkdirSync(fakeBin);
  // A `cp` that builds half of the destination and then fails (hard-link limit, disk full).
  const fakeCp = path.join(fakeBin, "cp");
  writeFileSync(fakeCp, '#!/bin/sh\nmkdir -p "$4/half"\necho "cp: Too many links" >&2\nexit 1\n', {
    mode: 0o755,
  });
  const realPath = process.env.PATH;
  process.env.PATH = `${fakeBin}:${realPath}`;
  try {
    assert.throws(
      () => linkNodeModules({ source, dest }),
      /hard-link copy .*failed.*Too many links/
    );
    assert.ok(!existsSync(dest), "the partial copy was removed");
  } finally {
    process.env.PATH = realPath;
    rmSync(base, { recursive: true, force: true });
  }
});

test("removing a worktree that holds hard-linked node_modules leaves the original intact", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const base = mkdtempSync(path.join(os.tmpdir(), "sync-nm-wt-"));
  const repo = path.join(base, "repo");
  const git = (args, cwd = repo) =>
    execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  try {
    mkdirSync(repo);
    git(["init", "-q", "-b", "main"]);
    writeFileSync(path.join(repo, "a.txt"), "a");
    git(["add", "a.txt"]);
    git(["-c", "user.name=t", "-c", "user.email=t@example.invalid", "commit", "-qm", "init"]);
    const source = path.join(repo, "node_modules");
    mkdirSync(path.join(source, "pkg"), { recursive: true });
    writeFileSync(path.join(source, "pkg", "index.js"), "x");
    const wt = path.join(base, "wt");
    git(["worktree", "add", "-q", "--detach", wt, "HEAD"]);
    linkNodeModules({ source, dest: path.join(wt, "node_modules") });
    // Same command the script uses at the end.
    git(["worktree", "remove", "--force", wt]);
    assert.ok(!existsSync(wt), "worktree gone");
    assert.equal(readFileSync(path.join(source, "pkg", "index.js"), "utf8"), "x");
    assert.equal(realpathSync(source), realpathSync(path.join(repo, "node_modules")));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("main() no longer symlinks node_modules and uses linkNodeModulesAbortMessage before the green gate (source guard)", () => {
  const src = readFileSync(SCRIPT_PATH, "utf8");
  assert.doesNotMatch(src, /symlinkSync/, "no symlink to the main checkout's node_modules");
  const mainIdx = src.indexOf("function main()");
  const linkIdx = src.indexOf("linkNodeModulesAbortMessage(", mainIdx);
  const gateIdx = src.indexOf('execFileSync("node", gate', mainIdx);
  assert.ok(linkIdx > mainIdx && gateIdx > linkIdx, "linked before the gate runs");
  assert.doesNotMatch(
    src.slice(mainIdx),
    /rmSync\(nm/,
    "no rm of the linked tree outside the worktree removal"
  );
  const fnStart = src.indexOf("export function linkNodeModules(");
  const fnBody = src.slice(fnStart, src.indexOf("\n}\n", fnStart));
  assert.match(
    fnBody,
    /execFileSync\("cp", \["-al"/,
    "cp -al with an argument array (Hard Rule 13)"
  );
});

// ── linkNodeModules: the remaining edge cases ──────────────────────────────────────

function withFakeCp(base, script, fn) {
  const fakeBin = path.join(base, "fakebin");
  mkdirSync(fakeBin, { recursive: true });
  writeFileSync(path.join(fakeBin, "cp"), `#!/bin/sh\n${script}\n`, { mode: 0o755 });
  const realPath = process.env.PATH;
  process.env.PATH = `${fakeBin}:${realPath}`;
  try {
    return fn();
  } finally {
    process.env.PATH = realPath;
  }
}

test("linkNodeModules refuses a source that is a plain file", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, wt } = makeFakeNodeModules();
  try {
    const source = path.join(base, "node_modules-as-file");
    writeFileSync(source, "not a directory");
    assert.throws(
      () => linkNodeModules({ source, dest: path.join(wt, "node_modules") }),
      /is not a directory/
    );
    assert.ok(!existsSync(path.join(wt, "node_modules")));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules refuses to hard-link a tree onto itself and leaves it intact", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source } = makeFakeNodeModules();
  try {
    assert.throws(() => linkNodeModules({ source, dest: source }), /onto itself/);
    assert.throws(
      () => linkNodeModules({ source, dest: path.join(source, "..", "node_modules") }),
      /onto itself/,
      "same path spelled differently"
    );
    assert.ok(existsSync(path.join(source, "pkg", "package.json")));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules does not hide a lstat error other than ENOENT", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source } = makeFakeNodeModules();
  try {
    const aFile = path.join(base, "a-file");
    writeFileSync(aFile, "x");
    // A parent component that is a file: lstat fails with ENOTDIR, not ENOENT.
    assert.throws(
      () => linkNodeModules({ source, dest: path.join(aFile, "node_modules") }),
      (e) => e.code === "ENOTDIR"
    );
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules refuses a destination that is an ordinary file and keeps it", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    writeFileSync(dest, "stray file");
    assert.throws(() => linkNodeModules({ source, dest }), /exists and is not a directory/);
    assert.equal(readFileSync(dest, "utf8"), "stray file", "the file was not touched");
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules reports the first line of cp's stderr, or the exec message when cp is silent", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    withFakeCp(base, 'echo "cp: first line" >&2; echo "second line" >&2; exit 1', () =>
      assert.throws(
        () => linkNodeModules({ source, dest }),
        (e) => /failed \(cp -al .*\): cp: first line$/.test(e.message)
      )
    );
    withFakeCp(base, "exit 1", () =>
      assert.throws(
        () => linkNodeModules({ source, dest }),
        (e) => /failed \(cp -al .*\): Command failed: cp -al/.test(e.message)
      )
    );
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules rejects a cp that exits 0 but did not produce a real directory", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    withFakeCp(base, 'echo stray > "$4"', () =>
      assert.throws(() => linkNodeModules({ source, dest }), /is not a real directory after/)
    );
    withFakeCp(base, 'ln -s "$3" "$4"', () => {
      rmSync(dest, { force: true });
      assert.throws(() => linkNodeModules({ source, dest }), /is not a real directory after/);
    });
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModules says so when the partial copy cannot be removed", async () => {
  const { linkNodeModules } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  const locked = path.join(dest, "locked");
  const note = `(the partial copy could not be removed: delete ${dest} by hand)`;
  try {
    // A cp that leaves a read-only directory holding a file: rmSync cannot unlink inside it.
    // (root ignores directory modes and does remove it; then the message must NOT carry the note.)
    withFakeCp(
      base,
      'mkdir -p "$4/locked"; echo x > "$4/locked/f"; chmod 555 "$4/locked"; echo "cp: boom" >&2; exit 1',
      () =>
        assert.throws(
          () => linkNodeModules({ source, dest }),
          (e) =>
            e.message.includes("cp: boom") &&
            (existsSync(dest)
              ? e.message.endsWith(note)
              : !e.message.includes("could not be removed"))
        )
    );
    if (!(process.getuid && process.getuid() === 0)) {
      assert.ok(existsSync(locked), "without root the locked directory survives the cleanup");
    }
  } finally {
    if (existsSync(locked)) execFileSync("chmod", ["755", locked]);
    rmSync(base, { recursive: true, force: true });
  }
});

test("linkNodeModulesAbortMessage: null when linked, the ABORT line when linking fails", async () => {
  const { linkNodeModulesAbortMessage } = await import("../../scripts/release/sync-next-cycle.mjs");
  const { base, source, dest } = makeFakeNodeModules();
  try {
    assert.equal(linkNodeModulesAbortMessage({ source, dest }), null);
    assert.equal(lstatSync(dest).isDirectory(), true);
    assert.equal(
      linkNodeModulesAbortMessage({
        source: path.join(base, "absent"),
        dest: path.join(base, "d2"),
      }),
      `[sync-next-cycle] ABORT: node_modules not found at ${path.join(base, "absent")}: run the install in the main checkout first`
    );
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

// ── main() re-run path, driven through fake `git` and `gh` executables ──────────────
// The real script is never run here: PATH points at two shell stubs that answer only what
// the idempotent re-run path asks, and log every call so the test can prove that no worktree
// is created, nothing is pushed and no PR is created.

const FAKE_GIT = `#!/bin/sh
echo "git $*" >> "$FAKE_LOG"
case "$1" in
  rev-parse)
    case "$2" in
      --show-toplevel) echo "$FAKE_ROOT" ;;
      origin/main) echo "$FAKE_MAIN_SHA" ;;
    esac ;;
  fetch) exit 0 ;;
  show) echo '{"version":"3.8.55"}' ;;
  remote) echo "https://github.com/cheaper-inference/OmniRoute.git" ;;
  ls-remote)
    for n in $FAKE_ON_ORIGIN; do
      if [ "refs/heads/$n" = "$4" ]; then printf '%s\\t%s\\n' "$FAKE_REMOTE_SHA" "$4"; fi
    done
    exit 0 ;;
  merge-base) exit "$FAKE_ANCESTOR_RC" ;;
  *) echo "unexpected git call: $*" >&2; exit 99 ;;
esac
`;
const FAKE_GH = `#!/bin/sh
echo "gh $*" >> "$FAKE_LOG"
case "$2" in
  list) echo "$FAKE_PR_URL" ;;
  *) echo "unexpected gh call: $*" >&2; exit 99 ;;
esac
`;

function runMainWithFakes({ onOrigin, ancestorRc = 0, prUrl = "" }) {
  const base = mkdtempSync(path.join(os.tmpdir(), "sync-main-"));
  const bin = path.join(base, "bin");
  mkdirSync(bin);
  writeFileSync(path.join(bin, "git"), FAKE_GIT, { mode: 0o755 });
  writeFileSync(path.join(bin, "gh"), FAKE_GH, { mode: 0o755 });
  const log = path.join(base, "calls.log");
  const res = spawnSync("node", [SCRIPT_PATH, "3.8.56"], {
    cwd: base,
    encoding: "utf8",
    env: {
      ...process.env,
      PATH: `${bin}:${process.env.PATH}`,
      FAKE_LOG: log,
      FAKE_ROOT: base,
      FAKE_MAIN_SHA: MAIN_SHA,
      FAKE_REMOTE_SHA: "f".repeat(40),
      FAKE_ON_ORIGIN: onOrigin.join(" "),
      FAKE_ANCESTOR_RC: String(ancestorRc),
      FAKE_PR_URL: prUrl,
    },
  });
  const calls = existsSync(log) ? readFileSync(log, "utf8").split("\n").filter(Boolean) : [];
  rmSync(base, { recursive: true, force: true });
  return { status: res.status, out: res.stdout.split("\n"), err: res.stderr.split("\n"), calls };
}

function assertNothingWritten(calls) {
  assert.ok(
    !calls.some((c) => /^git (worktree|push|merge |commit)/.test(c) || /^gh pr create/.test(c)),
    `no worktree, push, merge, commit or PR creation: ${calls.join(" | ")}`
  );
}

test("main(): a branch published under the old name with no PR stops with exit 1 and the advice, nothing created", () => {
  const r = runMainWithFakes({ onOrigin: [SIDE_OLD] });
  assert.equal(r.status, 1);
  assert.ok(
    r.err.includes(`  git push origin origin/${SIDE_OLD}:refs/heads/${SIDE_NEW}`),
    "the advice is printed to stderr"
  );
  assertNothingWritten(r.calls);
});

test("main(): a branch published under the old name with an open PR stops with exit 0 and the PR in the advice", () => {
  const prUrl = "https://github.com/cheaper-inference/OmniRoute/pull/22320";
  const r = runMainWithFakes({ onOrigin: [SIDE_OLD], prUrl });
  assert.equal(r.status, 0);
  assert.ok(
    r.err.includes(`Open PR from the old name (close it after the new one is open): ${prUrl}`)
  );
  assertNothingWritten(r.calls);
});

test("main(): a published branch without origin/main aborts with exit 1 before any PR lookup", () => {
  const r = runMainWithFakes({ onOrigin: [SIDE_NEW], ancestorRc: 1 });
  assert.equal(r.status, 1);
  assert.ok(
    r.err.includes(
      `[sync-next-cycle] ABORT: origin/${SIDE_NEW} exists but does not contain origin/main ` +
        "(0123456789ab) — inspect it by hand; this script never force-pushes."
    )
  );
  assert.ok(!r.calls.some((c) => c.startsWith("gh ")), "no gh call");
  assertNothingWritten(r.calls);
});

test("main(): a side branch under the current name with an open PR prints it and stops, creating nothing", () => {
  const prUrl = "https://github.com/cheaper-inference/OmniRoute/pull/22320";
  const r = runMainWithFakes({ onOrigin: [SIDE_NEW], prUrl });
  assert.equal(r.status, 0);
  assert.ok(
    r.out.includes(
      `[sync-next-cycle] ${SIDE_NEW} is already on origin with an open PR — nothing to do.`
    )
  );
  assert.ok(r.out.includes(`[sync-next-cycle] sync-back PR: ${prUrl}`));
  assertNothingWritten(r.calls);
});
