// scripts/release/lib/test-merge.mjs
//
// GitHub's test merge of a PR (refs/pull/<n>/merge): the commit its `pull_request` runs check out,
// so its first parent says which base that CI runs on. Used by scripts/release/rehome-open-prs.mjs.
//
// Two facts to know before retargeting a PR (measured on 2026-12-24, v3.8.56 -> v3.8.57):
//
//   1. Retargeting a PR does not rebuild its test merge. GitHub rebuilds it on a push to the PR,
//      when the merge base of the two branches changes, or when it is older than 12 hours:
//      https://blog.github.com/changelog/2026-02-19-changes-to-test-merge-commit-generation-for-pull-requests/
//      A PR retargeted before that runs its CI on the old base.
//   2. Reading a PR can rebuild it. After a push to the base, the first API read of `mergeable`
//      makes GitHub compute the merge again, and one older than 12 hours is rebuilt on the base the
//      PR has at that moment. Its 12 hours restart, and no CI run follows.
//      https://docs.github.com/en/rest/guides/using-the-rest-api-to-interact-with-your-git-database
//      So never ask for `mergeable` before a retarget. Listing refs and reading a commit are safe.

import { execFileSync } from "node:child_process";

/** Objects asked for in one GraphQL query. */
const CHUNK = 50;

/** What is read of a test merge: when GitHub built it, and the base commit it was built on. */
const FIELDS = "committedDate parents(first: 1) { nodes { oid } }";
const toMerge = (commit) => ({
  builtAt: Date.parse(commit.committedDate),
  base: commit.parents.nodes[0].oid,
});

/** Runs git and returns its output, or null when it fails (git prints the reason on stderr). */
export function git(args) {
  try {
    return execFileSync("git", args, { encoding: "utf8" });
  } catch {
    return null;
  }
}

function chunksOf(items) {
  const chunks = [];
  for (let i = 0; i < items.length; i += CHUNK) chunks.push(items.slice(i, i + CHUNK));
  return chunks;
}

/** The test merges of PRs that move from frozenBase to nextBase. gh and git run the commands. */
export function testMerges({ gh, git: gitFn, repo, frozenBase, nextBase }) {
  const commits = new Map();
  const onNext = new Map();

  /** One GraphQL query over the repository. A failed one answers {}, so every field reads as absent. */
  const query = (fields) => {
    const [owner, name] = repo.split("/");
    const text = `query { repository(owner: "${owner}", name: "${name}") { ${fields.join(" ")} } }`;
    const raw = gh(["api", "graphql", "-f", "query=" + text], { allowFail: true });
    return raw === null ? {} : JSON.parse(raw).data.repository;
  };

  /**
   * The test merges as they are now, without touching the PRs (fact 2). Map of PR number to
   * { builtAt (ms), base }, null when the PR never had one, undefined when it could not be read.
   */
  const read = (numbers) => {
    // Without a ref, ls-remote would list every ref of the repository.
    if (numbers.length === 0) return new Map();
    const refs = numbers.map((n) => "refs/pull/" + n + "/merge");
    const listed = gitFn(["ls-remote", "https://github.com/" + repo + ".git", ...refs]);
    if (listed === null) return new Map(numbers.map((n) => [n, undefined]));

    const shas = new Map();
    for (const [, sha, n] of listed.matchAll(/^([0-9a-f]+)\trefs\/pull\/(\d+)\/merge$/gm)) {
      shas.set(Number(n), sha);
    }
    for (const chunk of chunksOf([...shas.values()].filter((sha) => !commits.has(sha)))) {
      const found = query(
        chunk.map((sha, i) => `c${i}: object(oid: "${sha}") { ... on Commit { ${FIELDS} } }`)
      );
      chunk.forEach((sha, i) => {
        if (found["c" + i]) commits.set(sha, toMerge(found["c" + i]));
      });
    }
    return new Map(numbers.map((n) => [n, shas.has(n) ? commits.get(shas.get(n)) : null]));
  };

  /**
   * Which of these base commits are nextBase's own, in neither the frozen base nor main? Map of sha
   * to true or false; a sha that could not be read is not in it.
   */
  const areOnNext = (shas) => {
    for (const chunk of chunksOf([...new Set(shas)].filter((sha) => !onNext.has(sha)))) {
      const compared = chunk.map((sha, i) => `c${i}: compare(headRef: "${sha}") { status }`);
      const history = (branch) =>
        `ref(qualifiedName: "refs/heads/${branch}") { ${compared.join(" ")} }`;
      const { next, frozen, main } = query([
        "next: " + history(nextBase),
        "frozen: " + history(frozenBase),
        "main: " + history("main"),
      ]);
      chunk.forEach((sha, i) => {
        const [inNext, ...inOthers] = [next, frozen, main].map((ref) => ref?.["c" + i]?.status);
        if (!inNext || inOthers.includes(undefined)) return;
        // nextBase also carries the history of the frozen base and, after a sync-back, of main.
        const fromOthers = inOthers.includes("BEHIND") || inOthers.includes("IDENTICAL");
        onNext.set(sha, inNext === "IDENTICAL" || (inNext === "BEHIND" && !fromOthers));
      });
    }
    return onNext;
  };

  /**
   * Makes GitHub compute the test merges (fact 2), so only for PRs ALREADY on nextBase. Map of PR
   * number to { place, builtAt }: "next" or "old" is the base it was built on, "conflict" means
   * GitHub cannot merge the PR and starts no CI, "unknown" not computed yet or not read.
   */
  const compute = (numbers) => {
    const places = new Map();
    for (const chunk of chunksOf(numbers)) {
      const found = query(
        chunk.map(
          (n) => `p${n}: pullRequest(number: ${n}) { mergeable potentialMergeCommit { ${FIELDS} } }`
        )
      );
      const merges = new Map();
      for (const n of chunk) {
        const commit = found["p" + n]?.potentialMergeCommit;
        if (commit) merges.set(n, toMerge(commit));
      }
      const known = areOnNext([...merges.values()].map((merge) => merge.base));
      for (const n of chunk) {
        const merge = merges.get(n);
        let place = "unknown";
        if (found["p" + n]?.mergeable === "CONFLICTING") place = "conflict";
        else if (known.has(merge?.base)) place = known.get(merge.base) ? "next" : "old";
        places.set(n, { place, builtAt: merge?.builtAt });
      }
    }
    return places;
  };

  return { read, areOnNext, compute };
}
