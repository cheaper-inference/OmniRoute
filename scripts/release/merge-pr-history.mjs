import { isSha } from "../merge-queue/contracts.mjs";
import { defaultRunGit } from "../merge-queue/history-map.mjs";

/** Map two-parent PR landings by their merged heads, preserving existing queue attribution. */
export function mergePrByCommit({
  range,
  prs,
  queueMap = new Map(),
  cwd,
  runGit = defaultRunGit(cwd),
}) {
  if (!range || range.startsWith("-") || /\s/.test(range)) {
    throw new Error(`mergePrByCommit: invalid range ${JSON.stringify(range)}`);
  }
  const map = new Map(queueMap);
  const byHead = new Map();
  for (const pr of prs) {
    if (!isSha(pr.headRefOid)) continue;
    if (!byHead.has(pr.headRefOid)) byHead.set(pr.headRefOid, []);
    byHead.get(pr.headRefOid).push(pr);
  }
  if (!byHead.size) return map;

  const landings = [];
  for (const line of runGit(["rev-list", "--merges", "--parents", range]).split("\n")) {
    const [sha, first, second, ...otherParents] = line.trim().split(/\s+/);
    if (!isSha(sha) || !isSha(first) || !isSha(second) || otherParents.length) continue;
    if (queueMap.get(second)?.mergeSha === sha) continue;
    const candidates = byHead.get(second);
    if (!candidates) continue;
    // Members of a legacy train report the carrier's merge OID. Use an exact OID match to
    // disambiguate shared heads when available, and otherwise require a unique head.
    const matches = candidates.filter((pr) => pr.mergeCommit?.oid === sha);
    const pr = matches.length === 1 ? matches[0] : candidates.length === 1 ? candidates[0] : null;
    if (!pr) continue;
    const commits = runGit(["rev-list", `${first}..${second}`])
      .split("\n")
      .filter(isSha);
    landings.push({
      commits,
      info: { pr: pr.number, author: pr.author?.login, title: pr.title, source: "merge" },
    });
  }

  // The smallest range owns a shared commit. A carrier receives only what its members left.
  for (const { commits, info } of landings.sort((a, b) => a.commits.length - b.commits.length)) {
    for (const sha of commits) {
      if (!map.has(sha)) map.set(sha, info);
    }
  }
  return map;
}
