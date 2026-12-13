// omni-queue M10-S2: land.landingChangedPaths on real git. For every PR merge commit M of the
// candidate's first-parent chain it lists `git diff-tree -r --no-renames --name-only -z M^1 M`:
// what that PR adds on top of the base and the PRs before it, read from the candidate the queue is
// about to land, never from GitHub. Anything it cannot read whole is an error (the tick fails
// closed), never an empty list.
import assert from "node:assert/strict";
import test from "node:test";

import { candidateRef } from "../../../../scripts/merge-queue/contracts.mjs";
import {
  composeCandidate,
  fetchInputs,
  prepareRepo,
  pushCandidate,
} from "../../../../scripts/merge-queue/compose.mjs";
import { landingChangedPaths } from "../../../../scripts/merge-queue/land.mjs";
import { createSandbox, prRef } from "./helpers/git-sandbox.mjs";

const BASE = "release/v1.0.0";

function setup(t) {
  const sb = createSandbox({ base: BASE });
  t.after(() => sb.cleanup());
  const git = sb.scratchGit(sb.newDir("scratch"));
  prepareRepo({ git, remoteUrl: sb.remoteUrl, filter: null });
  return { sb, git };
}

function compose(git, prs, batchId = "b1") {
  const { baseSha, heads } = fetchInputs({ git, base: BASE, prs });
  const res = composeCandidate({ git, base: BASE, baseSha, prs, batchId, heads });
  assert.equal(res.included.length, prs.length);
  pushCandidate({ git, sha: res.candidateSha, ref: candidateRef(BASE, batchId, res.candidateSha) });
  return res;
}

test("one entry per PR merge commit, oldest first, with what that PR adds on top", (t) => {
  const { sb, git } = setup(t);
  const one = prRef(1, sb.publishPr(1, { "src/a.ts": "a\n" }));
  const two = prRef(2, sb.publishPr(2, { "AGENTS.md": "rules\n", "src/b.ts": "b\n" }));
  // #3 also writes src/a.ts exactly as #1 does: on top of #1 that file does not change again.
  const three = prRef(3, sb.publishPr(3, { "src/a.ts": "a\n", "docs/x y.md": "x\n" }));
  const res = compose(git, [one, two, three]);

  const merges = landingChangedPaths({
    git,
    expectedBaseSha: res.baseSha,
    candidateSha: res.candidateSha,
  });
  assert.deepEqual(
    merges.map(({ pr, head, paths }) => ({ pr, head, paths })),
    [
      { pr: 1, head: one.head, paths: ["src/a.ts"] },
      { pr: 2, head: two.head, paths: ["AGENTS.md", "src/b.ts"] },
      { pr: 3, head: three.head, paths: ["docs/x y.md"] },
    ]
  );
  assert.ok(merges.every((m) => /^[0-9a-f]{40}$/.test(m.sha)));
  assert.equal(merges.at(-1).sha, res.candidateSha);
});

test("a renamed protected file is listed under both names (--no-renames)", (t) => {
  const { sb, git } = setup(t);
  sb.advanceBase({ "AGENTS.md": "rules\n" });
  sb.work(["checkout", "--quiet", "--detach", sb.baseSha()]);
  sb.work(["mv", "AGENTS.md", "agents.txt"]);
  sb.work(["commit", "--quiet", "-m", "move"]);
  const head = sb.work(["rev-parse", "HEAD"]).stdout;
  sb.work(["push", "--quiet", "origin", `${head}:refs/pull/4/head`]);
  const res = compose(git, [prRef(4, head)]);
  const [merge] = landingChangedPaths({
    git,
    expectedBaseSha: res.baseSha,
    candidateSha: res.candidateSha,
  });
  assert.deepEqual(merge.paths, ["AGENTS.md", "agents.txt"]);
});

test("a candidate the scratch repository does not hold is an error, not an empty list", (t) => {
  const { sb, git } = setup(t);
  const base = sb.baseSha();
  assert.throws(
    () => landingChangedPaths({ git, expectedBaseSha: base, candidateSha: "f".repeat(40) }),
    /failed/
  );
});

test("a commit on the chain that is not a queue merge commit is an error", (t) => {
  const { sb, git } = setup(t);
  const res = compose(git, [prRef(5, sb.publishPr(5, { "src/e.ts": "e\n" }))]);
  // A plain commit on top of the candidate (no trailers, one parent).
  const tree = git.out(["rev-parse", `${res.candidateSha}^{tree}`]);
  const plain = git.out(["commit-tree", tree, "-p", res.candidateSha, "-m", "planted"]);
  assert.throws(
    () => landingChangedPaths({ git, expectedBaseSha: res.baseSha, candidateSha: plain }),
    /not a queue merge commit/
  );
});

test("invalid SHAs are refused before git runs", (t) => {
  const { sb, git } = setup(t);
  assert.throws(
    () => landingChangedPaths({ git, expectedBaseSha: "main", candidateSha: sb.baseSha() }),
    /invalid/
  );
});
