// Declared dependencies (omni-queue upgrade item X.1, owner decision 11): a pull request whose
// body carries a line "Depends-On: #N" lands only together with, or after, pull request N.
//
// The body is free text of the author and grants nothing: every pull request of a chain must be
// eligible on its own (label, approval at its head, protected-approved when it applies). The line
// only holds a dependent back. When a batch is composed, the chain is stored in the state with the
// head SHA of each dependency (inFlight.dependsOn); right before landing it is read again from
// GitHub: a dependency whose head moved, that left the batch, or a body whose list changed takes
// the dependent out of the batch, and with it whatever depends on the dependent.

const DEPENDS_ON = "depends-on:";
const PR_NUMBER_RE = /^#(\d{1,7})$/;

/**
 * The pull request numbers named by "Depends-On: #N" lines of `body` (one per line, case-insensitive
 * key, surrounding spaces ignored), unique and in ascending order. Anything else on such a line
 * names nothing.
 * @param {string|null|undefined} body
 * @returns {number[]}
 */
export function parseDependsOn(body) {
  const found = new Set();
  for (const raw of String(body ?? "").split("\n")) {
    const line = raw.trim();
    if (!line.toLowerCase().startsWith(DEPENDS_ON)) continue;
    const match = PR_NUMBER_RE.exec(line.slice(DEPENDS_ON.length).trim());
    if (match) found.add(Number(match[1]));
  }
  return [...found].sort((a, b) => a - b);
}

/**
 * Order `prs` so every dependency comes before its dependents, and hold back each dependent whose
 * dependencies are not all either merged into the base or in the list. Holding back is transitive:
 * a PR that depends on a held PR is held too, and so is a cycle.
 * @template {{n: number}} P
 * @param {P[]} prs   in their queue order
 * @param {{dependsOn: (n: number) => number[], isMerged: (n: number) => boolean}} rules
 * @returns {{ordered: P[], held: {pr: P, waitsOn: number[]}[]}}
 */
export function orderChains(prs, { dependsOn, isMerged }) {
  const ordered = [];
  const placed = new Set();
  let pending = [...(prs ?? [])];
  let progress = true;
  while (pending.length && progress) {
    progress = false;
    const next = [];
    for (const pr of pending) {
      const ready = dependsOn(pr.n).every((d) => d !== pr.n && (placed.has(d) || isMerged(d)));
      if (ready) {
        ordered.push(pr);
        placed.add(pr.n);
        progress = true;
      } else next.push(pr);
    }
    pending = next;
  }
  const held = pending.map((pr) => ({
    pr,
    waitsOn: dependsOn(pr.n).filter((d) => !placed.has(d) && !isMerged(d)),
  }));
  return { ordered, held };
}

/**
 * inFlight.dependsOn of a composed batch: for each PR of `prs` that declares dependencies, each
 * dependency with the head it had in the batch (`head`: null when it was already merged into the
 * base). Null when no PR of the batch declares one (the field is then left out).
 * @param {{n: number, head: string}[]} prs
 * @param {(n: number) => number[]} dependsOn
 * @returns {Object<string, {n: number, head: string|null}[]>|null}
 */
export function recordChains(prs, dependsOn) {
  const heads = new Map((prs ?? []).map((pr) => [pr.n, pr.head]));
  const chains = {};
  for (const pr of prs ?? []) {
    const deps = dependsOn(pr.n);
    if (deps.length) chains[String(pr.n)] = deps.map((d) => ({ n: d, head: heads.get(d) ?? null }));
  }
  return Object.keys(chains).length ? chains : null;
}

/**
 * Re-read of the stored chains right before landing (or recomposing). `valid` are the PRs that
 * passed every other re-check, in batch order, with their current heads. A PR with a record in
 * `stored` (its key present: the batch in flight composed it) leaves when its body's list
 * differs from the recorded one, or a recorded dependency is neither merged into the base nor
 * still in `valid` at the recorded head. A PR without a record leaves when a declared dependency
 * is neither merged nor in `valid` before it. Leaving is transitive (fixpoint).
 * @template {{n: number, head: string}} P
 * @param {P[]} valid
 * @param {{stored: Object<string, {n: number, head: string|null}[]>|null,
 *   dependsOn: (n: number) => number[], isMerged: (n: number) => boolean}} rules
 * @returns {{kept: P[], left: {pr: P, why: string, code: string}[]}}
 */
export function recheckChains(valid, { stored, dependsOn, isMerged }) {
  let kept = [...(valid ?? [])];
  const left = [];
  let changed = true;
  while (changed) {
    changed = false;
    const heads = new Map(kept.map((pr) => [pr.n, pr.head]));
    const position = new Map(kept.map((pr, i) => [pr.n, i]));
    const next = [];
    for (const pr of kept) {
      const why = chainBreak(pr, { stored, dependsOn, isMerged, heads, position });
      if (why) {
        left.push({ pr, why, code: why.code });
        changed = true;
      } else next.push(pr);
    }
    kept = next;
  }
  return {
    kept,
    left: left.map(({ pr, why }) => ({ pr, why: why.text, code: why.code })),
  };
}

function chainBreak(pr, { stored, dependsOn, isMerged, heads, position }) {
  const declared = dependsOn(pr.n);
  const recorded = stored && Object.hasOwn(stored, String(pr.n)) ? stored[String(pr.n)] : null;
  if (!recorded) {
    const before = (d) => position.has(d) && position.get(d) < position.get(pr.n);
    const missing = declared.find((d) => !isMerged(d) && !before(d));
    return missing === undefined ? null : dependencyLeft(missing, "is not in the batch before it");
  }
  const recordedNumbers = recorded.map((d) => d.n).sort((a, b) => a - b);
  if (declared.join(",") !== recordedNumbers.join(",")) {
    return { code: "depends-on-changed", text: "Depends-On list changed since composition" };
  }
  for (const dep of recorded) {
    if (dep.head === null) {
      if (!isMerged(dep.n)) return dependencyLeft(dep.n, "is no longer merged");
      continue;
    }
    if (isMerged(dep.n) && !heads.has(dep.n)) continue;
    if (!heads.has(dep.n)) return dependencyLeft(dep.n, "left the batch");
    if (heads.get(dep.n) !== dep.head) return dependencyLeft(dep.n, "head moved");
  }
  return null;
}

function dependencyLeft(n, what) {
  return { code: "dependency-left", text: `dependency #${n} ${what}` };
}
