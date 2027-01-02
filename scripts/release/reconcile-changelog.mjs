#!/usr/bin/env node
// scripts/release/reconcile-changelog.mjs
//
// Reconcile the living `## [<version>]` CHANGELOG section against the FULL development cycle
// (Phase 0a.1–0a.3a of /generate-release), so that at the moment a release is cut:
//   • every cycle commit is represented by a bullet whose PRIMARY reference is that commit's PR,
//   • every bullet carries the merged PR link and `— thanks @author` (Hard Rule #16),
//   • fragments are folded in under the RIGHT version section (not the first heading that
//     matches — `[Unreleased]` still carries a `### ✨ New Features` heading),
//   • fragments that duplicate bullets already shipped in a previous version are dropped,
//   • the section opens with "📊 Release by the numbers" + "🏆 Top 25 contributors" (v3.8.50 format).
//
// It never touches bullets that already exist in the section (the changelog-integrity gate
// compares bullet lines against the base), never touches `[Unreleased]`, and never edits any
// other version section. Run `npm run release:contributors -- <version> --inject` afterwards to
// (re)build the `### 🙌 Contributors` table, then `release:sync-changelog-i18n`.
//
// Lessons baked in (v3.8.51 reconciliation, 2026-09-07 — PR #12971):
//   • prefix of a fragment filename is NOT a reliable PR number (issue numbers, closed/recreated
//     PRs, literal `#PR_NUMBER`); the commit that ADDED the fragment (`git log --diff-filter=A`)
//     is the definitive origin — unless that commit is a "carrier" PR that only back-filled
//     fragments for other people's PRs (`--carrier N`), then the prefix wins;
//   • a commit is covered only when its OWN PR is a primary ref (a `/pull/N` link or the last
//     `#N` on the bullet line) — an incidental mention ("Opper #11629 + 1min.ai #11631") must not
//     hide a PR's own bullet;
//   • gen-contributors only reads lines that start with "- ", so fragment bullets are collapsed
//     to a single line (pre-existing section bullets are left verbatim).
//
// Lessons baked in (v3.8.52 reconciliation, 2026-10-18):
//   • a bullet that cites the ISSUE a PR closes (`closingIssuesReferences`) does NOT cover that
//     PR — only the PR's own primary ref does. The old "closes a cited issue" shortcut hid the own
//     bullet of nine external PRs (#15113 #15415 #15423 #15703 #15754 #15772 #16091 #16269
//     #16445) and dropped one author from the Contributors table; it is gone, not behind a flag;
//   • the fragment inventory is the WORKING TREE (`changelog.d/**` on disk), never a git ref: a
//     second pass with the first pass's deletions still uncommitted re-read 969 fragments from
//     HEAD and duplicated ~990 bullets (and `--drop-fragment` for all of them produced 457 spurious
//     "uncovered" bullets instead). A fragment deleted on disk is consumed; the commit it came from
//     stays covered through the `([#N](…/pull/N))` link the first pass appended to its bullet.
//     Only the ORIGIN of a fragment (the commit that added it) still comes from git history.
//
// Merge commits are matched to PRs by their second parent (the PR head), including legacy
// train members. The smallest landing range wins shared commits, and omni-queue takes precedence.
// After generating entries, any in-cycle merged PR still lacking a primary reference gets an
// entry from its title. Train carriers are excluded from this fallback for stacked PRs.
//
// The run ends with a credit check: the outside PRs whose finished entry does not name their
// author. It only prints them. Add the missing `— thanks @login` to the entry by hand.
//
// Usage:
//   node scripts/release/reconcile-changelog.mjs [--version 3.8.51] [--base <ref>] [--head <ref>]
//        [--release-branch release/v3.8.51] [--credit 12255=backryun] [--carrier 11938]
//        [--drop-fragment changelog.d/fixes/x.md] [--fragment-pr changelog.d/fixes/y.md=11845]
//        [--prs <cached gh json>] [--dry-run] [--report <path.json>]
//
// Defaults: version = package.json; release branch = release/v<version>; head = HEAD;
// base = parent of the commit that opened the cycle (first commit carrying the version string,
// see resolveCycleBase in list-uncovered-commits.mjs) — pass `--base origin/release/v<prev>` to
// use the previous release tip explicitly. Exit 0 always (advisory: the captain reviews the diff).

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveCycleBase } from "./list-uncovered-commits.mjs";
import { mergePrByCommit } from "./merge-pr-history.mjs";
import { queuePrByCommit, readTrainAuthors } from "../merge-queue/history-map.mjs";
import { realpathSync } from "node:fs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const MAINTAINER = "diegosouzapw";
export const SECTION_HEADINGS = Object.freeze({
  features: "### ✨ New Features",
  fixes: "### 🐛 Bug Fixes",
  maintenance: "### 📝 Maintenance",
});
const TYPE_LABEL = {
  fix: "🐛 Fixes",
  feat: "✨ Features",
  docs: "📚 Docs",
  chore: "🧹 Chore",
  test: "🧪 Tests",
  refactor: "♻️ Refactor",
  perf: "⚡ Performance",
  security: "🔒 Security",
  ci: "⚙️ CI",
  deps: "📦 Dependencies",
  build: "🏗️ Build",
  revert: "⏪ Reverts",
  other: "🔀 Other",
};
const BOT_RE = /dependabot|\[bot\]|^app\//i;
const DEPENDABOT_RE = /^(?:app\/)?dependabot(?:-preview)?(?:\[bot\])?$/i;
const GITHUB_NOREPLY_RE = /^(?:\d+\+)?([A-Za-z0-9-]+)@users\.noreply\.github\.com$/i;
/** Accounts that are not the author, by lowercase login: who gets the credit, or null for nobody. */
const CREDIT_LOGINS = new Map([
  ["keakreleasebot", "ekeane"],
  ["cavorubot", null],
]);

// ───────────────────────────── pure helpers (unit-tested) ─────────────────────────────

/** `[#N](url)` → `#N`, `[@h](url)` → `@h` so refs/handles can be scanned uniformly. */
export const normalizeLinks = (s) =>
  s.replace(/\[#(\d+)\]\([^)]*\)/g, "#$1").replace(/\[@([A-Za-z0-9_-]+)\]\([^)]*\)/g, "@$1");
export const refsIn = (s) => [...s.matchAll(/#(\d+)/g)].map((m) => Number(m[1]));
export const prLink = (repo, n) => `[#${n}](https://github.com/${repo}/pull/${n})`;

/**
 * Primary refs of a bullet: every `/pull/N` link, the LAST `#N` on its first line (the
 * conventional trailing `(#N)` back-reference) and every explicit `(#N …)` group — a group
 * that OPENS with the ref, e.g. `(#11436)` or `(#11436 — thanks @x)`. An incidental mention
 * inside prose (`(Opper #11629 + 1min.ai #11631)`) does not count.
 */
export function primaryRefs(bullet) {
  const flat = normalizeLinks(bullet.replace(/\n\s+/g, " "));
  const out = new Set([...bullet.matchAll(/\/pull\/(\d+)\)/g)].map((m) => Number(m[1])));
  const refs = refsIn(flat);
  if (refs.length) out.add(refs[refs.length - 1]);
  for (const m of flat.matchAll(/\(#(\d+)(?=[\s,)—-])/g)) out.add(Number(m[1]));
  return out;
}

/** Commit hashes a bullet documents explicitly as `(direct commit \`<hash>\`)`. */
export const directHashes = (bullet) =>
  [...bullet.matchAll(/direct commit `([0-9a-f]{7,40})`/g)].map((m) => m[1]);

/**
 * Split a markdown text into bullet blocks per section heading. A block is a `- ` line plus its
 * indented continuation lines. `fixedSection` forces every bullet into one section (fragments).
 * `collapse` joins continuation lines into the first line (fragments only — never pre-existing
 * section bullets, which the changelog-integrity gate compares line by line).
 */
export function parseBlocks(text, { fixedSection = null, collapse = false } = {}) {
  const out = { features: [], fixes: [], maintenance: [] };
  let cur = fixedSection;
  let block = null;
  const flush = () => {
    if (block && cur) {
      out[cur].push(
        collapse
          ? block.map((l, i) => (i ? l.trim() : l.replace(/\s+$/, ""))).join(" ")
          : block.join("\n")
      );
    }
    block = null;
  };
  for (const line of text.split("\n")) {
    if (!fixedSection && line.startsWith("### ")) {
      flush();
      cur = Object.keys(SECTION_HEADINGS).find((k) => SECTION_HEADINGS[k] === line.trim()) || null;
      continue;
    }
    if (line.startsWith("- ")) {
      flush();
      if (cur) block = [line];
      continue;
    }
    if (block && /^\s+\S/.test(line)) {
      block.push(line);
      continue;
    }
    flush();
  }
  flush();
  return out;
}

/** Escape every regex metacharacter (CodeQL js/incomplete-sanitization: never escape just one). */
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** What ends a login: in @opencode-ai/plugin the name is a package scope; in "@a/@b" both are logins. */
const LOGIN_END = "(?![A-Za-z0-9_-]|/[A-Za-z0-9_-])";
const mentions = (b, h) => new RegExp(`@${escapeRegExp(h)}${LOGIN_END}`, "i").test(b);

/** The login to credit for a GitHub account, or null when the account gets no credit. */
const creditLogin = (login) => {
  const key = login?.toLowerCase();
  return CREDIT_LOGINS.has(key) ? CREDIT_LOGINS.get(key) : login;
};

/** Append `— thanks @a / @b` (or extend an existing trailing thanks group) for handles not yet mentioned. */
export function addCredit(bullet, handles, maintainer = MAINTAINER) {
  const hs = [...new Set(handles.map(creditLogin))].filter(
    (h) => h && h !== maintainer && !mentions(bullet, h)
  );
  if (!hs.length) return bullet;
  const lines = bullet.split("\n");
  let last = lines[lines.length - 1];
  const add = hs.map((h) => `@${h}`).join(" / ");
  if (/thanks\s+@[A-Za-z0-9_-]+(\s*\/\s*@[A-Za-z0-9_-]+)*\s*$/.test(last)) {
    last = `${last.replace(/\s*$/, "")} / ${add}`;
  } else if (/thanks\s+@[A-Za-z0-9_-]+(\s*\/\s*@[A-Za-z0-9_-]+)*\)\s*$/.test(last)) {
    last = `${last.replace(/\)\s*$/, "")} / ${add})`;
  } else {
    last = `${last.replace(/\s*$/, "")} — thanks ${add}`;
  }
  lines[lines.length - 1] = last;
  return lines.join("\n");
}

/** Append a `([#N](…))` link to the last line of a bullet, before any trailing thanks group. */
export function appendLink(bullet, repo, n) {
  if (refsIn(normalizeLinks(bullet)).includes(n)) return bullet;
  const lines = bullet.split("\n");
  let last = lines[lines.length - 1];
  const th = last.match(/\s*—\s*thanks\s+@[^\n]*$/);
  last = th
    ? `${last.slice(0, th.index).replace(/\s*$/, "")} (${prLink(repo, n)})${th[0]}`
    : `${last.replace(/\s*$/, "")} (${prLink(repo, n)})`;
  lines[lines.length - 1] = last;
  return lines.join("\n");
}

/**
 * Check the finished entries against the people who opened the PRs, and report without editing.
 * A PR passes when one of the entries that cite it as a primary ref names its author, so a passing
 * mention in the entry of another PR is not a missing credit. Maintainer PRs and accounts that get
 * no credit are out.
 *
 * `authors` maps a PR number to its GitHub login, or to null when nobody knows it. `landed` holds
 * the PRs that must have an entry.
 */
export function checkCredits({ bullets, authors, landed }) {
  const entriesOf = new Map();
  for (const b of bullets) {
    for (const n of primaryRefs(b)) entriesOf.set(n, [...(entriesOf.get(n) || []), b]);
  }
  const check = { checked: 0, missing: [], noEntry: [], noAuthor: [] };
  const numbers = [...new Set([...landed, ...entriesOf.keys()])].filter((n) => authors.has(n));
  for (const pr of numbers.sort((a, b) => a - b)) {
    const account = authors.get(pr);
    // a deleted account has no login: gh prints it as a bare `app/`
    if (!account || account === "app/") {
      check.noAuthor.push(pr);
      continue;
    }
    const login = BOT_RE.test(account) ? null : creditLogin(account);
    if (!login || login === MAINTAINER) continue;
    check.checked++;
    const entries = entriesOf.get(pr);
    if (!entries) check.noEntry.push({ pr, login });
    else if (!entries.some((b) => mentions(b, login))) {
      check.missing.push({ pr, login, entry: entries[0] });
    }
  }
  return check;
}

/** What the run prints for checkCredits(): the count always, then one line per PR to look at. */
export const creditCheckLines = ({ checked, missing, noEntry, noAuthor }) => [
  `[reconcile-changelog] credits: ${checked} outside PRs checked, ${missing.length} without their author in the entry`,
  ...missing.map(
    ({ pr, login, entry }) => `  no credit: #${pr} @${login}: ${entry.split("\n")[0].slice(0, 90)}`
  ),
  ...noEntry.map(({ pr, login }) => `  no entry: #${pr} @${login}`),
  ...noAuthor.map((pr) => `  no author found: #${pr}`),
];

/** Conventional-commit subject → { type, text } with the type prefix bolded (repo format). */
export function bulletFromSubject(subject, special = {}) {
  let s = subject
    .replace(/\s*\(#\d+\)\s*$/, "")
    .replace(/^\[?URGENT\]?\s*/i, "")
    .trim();
  if (special[s]) s = special[s];
  const m = s.match(/^([a-z]+)(\([^)]*\))?(!)?:\s*(.+)$/i);
  if (!m) return { type: "other", text: s };
  return { type: m[1].toLowerCase(), text: `**${m[1].toLowerCase()}${m[2] || ""}:** ${m[4]}` };
}

export const sectionForType = (type) =>
  type === "feat"
    ? "features"
    : ["fix", "perf", "security", "revert"].includes(type)
      ? "fixes"
      : "maintenance";

/** Type of an existing bullet (`- **fix(x):** …` or `- fix(x): …`), else "other". */
export function typeOfBullet(bullet) {
  const m = normalizeLinks(bullet).match(/^- \*{0,2}([a-z]+)(?:\([^)]*\))?!?:\*{0,2}/i);
  return m ? m[1].toLowerCase() : "other";
}

/** Text key used to spot twins (two fragments for one PR, a direct-commit twin of a synced PR). */
export const dedupKey = (b) =>
  normalizeLinks(b)
    .split("\n")[0]
    .replace(/\s*\((?:#\d+[^)]*|direct commit[^)]*)\)\s*/g, " ")
    .replace(/\s*—\s*thanks.*$/, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);

/**
 * Keep one bullet per dedupKey (the best-linked one) and MERGE every `([#N](…))` /
 * `(direct commit …)` group the dropped twins carried into the survivor.
 */
export function dedupeBullets(list) {
  const best = new Map();
  const score = (b) => (b.match(/\/pull\//g) || []).length * 10 + b.length / 1000;
  for (const b of list) {
    const k = dedupKey(b);
    if (!best.has(k) || score(b) > best.get(k).score) best.set(k, { b, score: score(b) });
  }
  const extras = new Map();
  const dropped = [];
  for (const b of list) {
    const k = dedupKey(b);
    if (best.get(k).b === b) continue;
    dropped.push(b);
    if (!extras.has(k)) extras.set(k, []);
    for (const m of b.matchAll(/\(\[#\d+\]\([^)]*\)\)|\(direct commit `[0-9a-f]+`\)/g)) {
      extras.get(k).push(m[0]);
    }
  }
  const seen = new Set();
  const kept = [];
  for (const b of list) {
    const k = dedupKey(b);
    if (best.get(k).b !== b || seen.has(k)) continue;
    seen.add(k);
    let out = b;
    for (const g of extras.get(k) || []) {
      if (out.includes(g)) continue;
      const th = out.match(/\s*—\s*thanks[^\n]*$/);
      out = th ? `${out.slice(0, th.index)} ${g}${th[0]}` : `${out} ${g}`;
    }
    kept.push(out);
  }
  return { kept, dropped };
}

/** Extract `## [version]` … up to the next `## [` (exclusive). */
export function versionSectionRange(changelog, version) {
  const esc = version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = changelog.match(new RegExp(`^## \\[${esc}\\][^\\n]*$`, "m"));
  if (!m) return null;
  const bodyStart = m.index + m[0].length;
  const rest = changelog.slice(bodyStart);
  const next = rest.search(/\n## \[/);
  return { start: m.index, bodyStart, end: next === -1 ? changelog.length : bodyStart + next };
}

/** Everything under every `## [` heading OTHER than `version` (used to spot already-shipped text). */
export function otherSectionsText(changelog, version) {
  const r = versionSectionRange(changelog, version);
  if (!r) return changelog;
  return changelog.slice(0, r.start) + changelog.slice(r.end);
}

/**
 * Commits covered by the bullets: a PR commit only when its OWN PR is a primary ref (a bullet
 * citing the issue that PR closes is not coverage — v3.8.52 lesson); no-PR commits by any ref or
 * a documented `direct commit` hash.
 */
export function computeCoverage(
  rows,
  bullets,
  { originHashes = new Set(), skipHashes = new Set() } = {}
) {
  const cited = new Set();
  const hashes = [];
  for (const b of bullets) {
    for (const n of primaryRefs(b)) cited.add(n);
    hashes.push(...directHashes(b));
  }
  const documentedHash = (full) =>
    hashes.some((h) => full.startsWith(h) || h.startsWith(full.slice(0, 9)));
  const uncovered = rows.filter((r) => {
    const h = r.hash.slice(0, 9);
    if (skipHashes.has(h) || originHashes.has(h)) return false;
    if (r.pr) return !cited.has(r.pr);
    return !(documentedHash(r.hash) || r.refs.some((x) => cited.has(x)));
  });
  return { cited, uncovered };
}

/**
 * Landings in the cycle: one per direct or squash commit, and one per PR landed by a merge.
 */
export function landingUnits(rows) {
  const queuePrs = new Set();
  const mergePrs = new Set();
  let commits = 0;
  for (const r of rows) {
    if (r.queue) queuePrs.add(r.queue.pr);
    else if (r.merge) mergePrs.add(r.pr);
    else commits++;
  }
  for (const n of queuePrs) mergePrs.delete(n);
  return {
    count: commits + queuePrs.size + mergePrs.size,
    queuePrs: queuePrs.size,
    ...(mergePrs.size ? { mergePrs: mergePrs.size } : {}),
  };
}

/**
 * Rank commit authors by their GitHub login, using the PR author or mailmap name as a fallback.
 * A PR landed by merge counts once per author, including omni-queue landings.
 */
export function rankAuthors(rows, limit = 25) {
  const counts = {};
  const names = {};
  const keys = new Map();
  const countedLandings = new Set();
  for (const r of rows) {
    if (BOT_RE.test(r.authorName)) continue;
    const maintainer =
      /^(?:diegosouzapw|Diego Rodrigues de Sa e Souza)$/i.test(r.authorName) ||
      /diegosouzapw/i.test(r.authorEmail ?? "");
    const account = r.authorEmail?.match(GITHUB_NOREPLY_RE)?.[1];
    const identity = maintainer ? MAINTAINER : creditLogin(account || r.prAuthor) || r.authorName;
    if ([account, identity].some((x) => creditLogin(x) === null)) continue;
    const normalized = identity.toLowerCase();
    if (!keys.has(normalized)) keys.set(normalized, identity);
    const k = keys.get(normalized);
    names[k] ??= {};
    names[k][r.authorName] = (names[k][r.authorName] || 0) + 1;
    const landing = r.queue ?? r.merge;
    if (landing) {
      const key = `${landing.pr}:${normalized}`;
      if (countedLandings.has(key)) continue;
      countedLandings.add(key);
    }
    counts[k] = (counts[k] || 0) + 1;
  }
  const display = (k) =>
    k === MAINTAINER ? MAINTAINER : Object.entries(names[k]).sort((a, b) => b[1] - a[1])[0][0];
  return {
    counts,
    top: Object.entries(counts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, limit)
      .map(([k, c]) => [display(k) === k ? k : `${display(k)} (@${k})`, c]),
  };
}

const fmt = (n) => n.toLocaleString("en-US");
const medal = (i) => (i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : String(i + 1));

/** Render the whole `## [version]` section (header → stats → ranking → three sections). */
export function renderSection({
  version,
  today,
  baseTip,
  headTip,
  rows,
  all,
  ranking,
  prNumbers,
  dateSuffix = "TBD",
}) {
  const bullets = Object.values(all)
    .flat()
    .filter((b) => b.startsWith("- "));
  const byType = {};
  const SEC_DEFAULT = { features: "feat", fixes: "fix", maintenance: "chore" };
  for (const k of Object.keys(all)) {
    for (const b of all[k].filter((x) => x.startsWith("- "))) {
      let t = typeOfBullet(b);
      if (!TYPE_LABEL[t] || t === "other") t = SEC_DEFAULT[k];
      byType[TYPE_LABEL[t]] = (byType[TYPE_LABEL[t]] || 0) + 1;
    }
  }
  const prRefs = new Set();
  const handles = new Set();
  for (const b of bullets) {
    for (const n of refsIn(normalizeLinks(b))) if (prNumbers.has(n)) prRefs.add(n);
    // A name in code, such as `@latest`, is not a person.
    const prose = normalizeLinks(b).replace(/`[^`]*`/g, "");
    for (const m of prose.matchAll(new RegExp(`@([A-Za-z0-9_-]+)${LOGIN_END}`, "g"))) {
      handles.add(m[1]);
    }
  }
  const people = new Set([...Object.keys(ranking.counts), ...handles].map((x) => x.toLowerCase()));
  const units = landingUnits(rows);
  const queued = units.queuePrs > 0;
  const merged = units.mergePrs > 0;
  const countLabel = merged
    ? " (a PR landed by merge counts once)"
    : queued
      ? " (a PR landed by omni-queue counts once)"
      : "";
  const lines = [
    `## [${version}] — ${dateSuffix}`,
    ``,
    `_Living section — reconciled ${today} from all cycle commits (\`${baseTip}\` → \`${headTip}\`, ${fmt(rows.length)} non-merge commits). Bullets carry the merged PR and its author; direct pushes are listed with their commit hash. Regenerated at each \`/generate-release\` phase._`,
    ``,
    `### 📊 Release by the numbers`,
    ``,
    `| | |`,
    `| --- | ---: |`,
    `| 👥 People who contributed | **${fmt(people.size)}** |`,
    `| 📝 Commits in the cycle${countLabel} | **${fmt(units.count)}** |`,
    ...(queued ? [`| 🚦 Pull requests landed by omni-queue | **${fmt(units.queuePrs)}** |`] : []),
    ...(merged ? [`| 🔀 Pull requests landed by merge commit | **${fmt(units.mergePrs)}** |`] : []),
    `| 🔀 Pull requests referenced | **${fmt(prRefs.size)}** |`,
    `| 📋 Changelog entries | **${fmt(bullets.length)}** |`,
    `| 🙌 Contributors credited in entries | **${fmt(handles.size)}** |`,
    `| 🤖 Automated dependency commits | ${rows.filter((r) => DEPENDABOT_RE.test(r.authorName)).length} |`,
    ``,
    `**Entries by type**`,
    ``,
    `| Type | Count |`,
    `| --- | ---: |`,
    ...Object.entries(byType)
      .sort((a, b) => b[1] - a[1])
      .map(([t, c]) => `| ${t} | ${c} |`),
    ``,
    `### 🏆 Top 25 contributors this cycle`,
    ``,
    `_By commits in \`${baseTip}..${headTip}\`, author identities consolidated via the commit author's GitHub login, the merged PR's login, and \`.mailmap\`. Bots excluded.${queued || merged ? " A PR landed by merge (omni-queue or merge commit) counts as one commit per author." : ""}_`,
    ``,
    `| # | Contributor | Commits |`,
    `| ---: | --- | ---: |`,
    ...ranking.top.map(([n, c], i) => `| ${medal(i)} | ${n} | ${c} |`),
    ``,
  ];
  for (const k of ["features", "fixes", "maintenance"]) {
    lines.push(SECTION_HEADINGS[k], "", ...all[k], "");
  }
  return `${lines.join("\n")}\n---\n`;
}

// ───────────────────────────── data acquisition (git + gh) ─────────────────────────────

const git = (args, cwd = ROOT) =>
  execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 1 << 28 }).trim();
const gh = (args) => execFileSync("gh", args, { encoding: "utf8", maxBuffer: 1 << 28 });

export function repoSlug(cwd = ROOT) {
  const url = git(["remote", "get-url", "origin"], cwd);
  const m = url.match(/github\.com[:/]([^/]+\/[^/.]+)/);
  return m ? m[1] : "cheaper-inference/OmniRoute";
}

/**
 * Non-merge commits in `base..head` with mailmap identities, PR number and co-author trailers.
 *
 * The landing map supplies the PR of the merge that brought a commit into the cycle. Mapped
 * rows carry `queue` or `merge` metadata. Otherwise use the `(#N)` suffix of a squash subject.
 * `subjectPr` keeps a `(#N)` suffix of a mapped commit: reconcile() restores it as the row's PR
 * when N is a real merged PR (a foreign squash the contributor merged into their branch).
 */
export function readCommits(
  base,
  head,
  cwd = ROOT,
  prByCommit = queuePrByCommit({
    range: `${base}..${head}`,
    cwd,
    trainAuthors: readTrainAuthors(cwd),
  })
) {
  const raw = git(
    [
      "log",
      "--no-merges",
      "--use-mailmap",
      "--date=short",
      "--format=%H%x1f%ad%x1f%aN%x1f%aE%x1f%s%x1f%(trailers:key=Co-authored-by,valueonly,separator=%x1e)%x1e%x1e",
      `${base}..${head}`,
    ],
    cwd
  );
  return raw
    .split("\x1e\x1e")
    .map((s) => s.replace(/^\n/, ""))
    .filter((s) => s.trim())
    .map((r) => {
      const [hash, date, authorName, authorEmail, subject, coa] = r.split("\x1f");
      const refs = refsIn(subject);
      const prMatch = subject.match(/\(#(\d+)\)\s*$/);
      const q = prByCommit?.get(hash) ?? null;
      const subjectPr = prMatch ? Number(prMatch[1]) : null;
      return {
        hash,
        date,
        authorName,
        authorEmail,
        subject,
        refs,
        pr: q ? q.pr : subjectPr,
        prAuthor: null,
        ...(q?.source === "merge"
          ? { merge: { ...q, subjectPr } }
          : q
            ? {
                queue: {
                  pr: q.pr,
                  author: q.author,
                  title: q.title,
                  mergeSha: q.mergeSha,
                  subjectPr,
                  ...(q.train === undefined ? {} : { train: q.train }),
                },
              }
            : {}),
        coauthors: (coa || "")
          .split("\x1e")
          .map((s) => s.trim())
          .filter(Boolean),
      };
    });
}

export function fetchMergedPrs(repo, releaseBranch) {
  return JSON.parse(
    gh([
      "pr",
      "list",
      "--repo",
      repo,
      "--state",
      "merged",
      "--base",
      releaseBranch,
      "--limit",
      "5000",
      "--json",
      "number,title,author,body,closingIssuesReferences,mergedAt,headRefOid,mergeCommit",
    ])
  );
}

export function fetchPr(repo, n) {
  try {
    return JSON.parse(
      execFileSync(
        "gh",
        [
          "pr",
          "view",
          String(n),
          "--repo",
          repo,
          "--json",
          "number,title,author,body,closingIssuesReferences,state,mergedAt",
        ],
        {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "ignore"],
        }
      )
    );
  } catch {
    return null;
  }
}

/**
 * Map every `changelog.d/**` path that ever existed under `cwd` to the OLDEST commit that added it
 * (`{ hash, subject }`). One history walk instead of one `git log --diff-filter=A` per fragment: the
 * per-fragment form cost ~4.5 s each on a loaded devbox (364 fragments ≈ 30 min in the v3.8.51 r3 pass).
 */
export function fragmentOrigins(cwd = ROOT, dirs = Object.keys(SECTION_HEADINGS)) {
  const origins = new Map();
  let log = "";
  try {
    log = git(
      [
        "log",
        "--diff-filter=A",
        "--name-only",
        "--format=%x01%H%x09%s",
        "--",
        ...dirs.map((d) => `changelog.d/${d}/`),
      ],
      cwd
    );
  } catch {
    return origins;
  }
  let current = null;
  for (const line of log.split("\n")) {
    if (line.startsWith("\u0001")) {
      const [hash, subject = ""] = line.slice(1).split("\t");
      current = { hash, subject };
      continue;
    }
    // newest-first → the last write for a path is its oldest adding commit (re-added phantoms keep
    // the original origin, exactly as the per-file `.pop()` did).
    if (line && current) origins.set(line, current);
  }
  return origins;
}

/**
 * Fragment files present in the WORKING TREE under `cwd` + the commit that ADDED each one (the
 * definitive origin of the credit, from git history). The inventory is deliberately read from disk,
 * not from a ref: a fragment the previous pass unlinked (deletion not yet committed) is consumed.
 */
export function readFragments(cwd = ROOT, prByCommit = null) {
  const out = [];
  const origins = fragmentOrigins(cwd);
  for (const dir of Object.keys(SECTION_HEADINGS)) {
    const abs = path.join(cwd, "changelog.d", dir);
    if (!fs.existsSync(abs)) continue;
    const paths = fs
      .readdirSync(abs)
      .filter((x) => x.endsWith(".md") && !/README\.md$|\.gitkeep$/.test(x))
      .map((x) => `changelog.d/${dir}/${x}`)
      .sort();
    for (const f of paths) {
      const origin = origins.get(f) || { hash: "", subject: "" };
      const om = origin.subject.match(/\(#(\d+)\)\s*$/);
      // A mapped adding commit gets its PR from the merge that landed it.
      const q = origin.hash ? (prByCommit?.get(origin.hash) ?? null) : null;
      const qPr = q?.pr ?? null;
      const pm = f.match(/\/(\d{4,6})-/);
      out.push({
        path: f,
        section: dir,
        text: fs.readFileSync(path.join(cwd, f), "utf8").trim(),
        originHash: origin.hash ? origin.hash.slice(0, 9) : null,
        originPr: qPr ?? (om ? Number(om[1]) : null),
        prefixPr: pm ? Number(pm[1]) : null,
        // the adding commit's own `(#N)`, for reconcile()'s foreign-squash check (merge-ff only)
        // + the queue author, the credit when gh has no metadata for the queue PR
        ...(qPr !== null && q.source !== "merge"
          ? { originSubjectPr: om ? Number(om[1]) : null, originQueueAuthor: q.author ?? null }
          : {}),
      });
    }
  }
  return out;
}

export function readReleaseHistory({ base, head, cwd = ROOT, prs }) {
  const range = `${base}..${head}`;
  const queueMap = queuePrByCommit({ range, cwd, trainAuthors: readTrainAuthors(cwd) });
  const carrierPrs = new Set();
  for (const { train } of queueMap.values()) if (train) carrierPrs.add(train);
  const prByCommit = mergePrByCommit({ range, cwd, prs, queueMap, carrierPrs });
  return {
    rows: readCommits(base, head, cwd, prByCommit),
    fragments: readFragments(cwd, prByCommit),
    cycleCommits: new Set(git(["rev-list", range], cwd).split("\n")),
    carrierPrs,
  };
}
/**
 * PRs missing from the merged-PR list: every row PR (fetched as before), plus each mapped
 * `(#N)` subject that is a MERGED PR — the
 * only kind reconcile() may treat as a foreign squash. `fetchPr(n)` is injected for tests.
 */
export function collectExtraPrs({ rows, fragments = [], known, fetchPr: fetch }) {
  const extra = new Map();
  for (const n of new Set(rows.map((r) => r.pr).filter((n) => n && !known.has(n)))) {
    const p = fetch(n);
    if (p) extra.set(n, p);
  }
  const subjects = [
    ...rows.map((r) => (r.queue ?? r.merge)?.subjectPr),
    ...fragments.map((f) => f.originSubjectPr),
  ].filter((n) => n && !known.has(n) && !extra.has(n));
  for (const n of new Set(subjects)) {
    const p = fetch(n);
    if (p && (p.state === "MERGED" || p.mergedAt)) extra.set(n, p);
  }
  return extra;
}

// ───────────────────────────── the reconciliation itself ─────────────────────────────

export function reconcile({
  changelog,
  version,
  repo,
  rows,
  prs,
  fragments,
  cycleCommits = new Set(),
  carrierPrs = new Set(),
  extraPrs = new Map(),
  credits = {},
  carriers = new Set(),
  dropFragments = new Set(),
  fragmentPr = {},
  fragmentCredit = {},
  today,
  baseTip,
  headTip,
  skipHashes = new Set(),
  special = {},
}) {
  const prBy = new Map(prs.map((p) => [p.number, p]));
  const mergedPrNumbers = new Set(prBy.keys());
  for (const [n, p] of extraPrs) {
    if (!prBy.has(n)) prBy.set(n, p);
    if (p.state === "MERGED" || p.mergedAt) mergedPrNumbers.add(n);
  }
  const prAuthor = (n) => prBy.get(n)?.author?.login || null;
  // A foreign squash keeps its own merged PR. An issue number leaves the landing in place.
  const foreignPr = (subjectPr, landingPr) =>
    subjectPr && subjectPr !== landingPr && mergedPrNumbers.has(subjectPr) ? subjectPr : null;
  for (const r of rows) {
    const landing = r.queue ?? r.merge;
    const own = landing ? foreignPr(landing.subjectPr, landing.pr) : null;
    if (own) {
      r.pr = own;
      delete r.queue;
      delete r.merge;
    }
  }
  for (const r of rows) r.prAuthor = r.pr ? prAuthor(r.pr) || r.queue?.author || null : null;
  const issueToPrs = new Map();
  for (const p of prs)
    for (const ci of p.closingIssuesReferences || []) {
      if (!issueToPrs.has(ci.number)) issueToPrs.set(ci.number, []);
      issueToPrs.get(ci.number).push(p.number);
    }

  const range = versionSectionRange(changelog, version);
  if (!range) throw new Error(`CHANGELOG.md has no "## [${version}]" section`);
  const existing = parseBlocks(changelog.slice(range.bodyStart, range.end));
  const shippedElsewhere = normalizeLinks(otherSectionsText(changelog, version));

  const blocks = {
    features: [...existing.features],
    fixes: [...existing.fixes],
    maintenance: [...existing.maintenance],
  };
  const srcOf = new Map();
  for (const f of fragments) {
    const parsed = parseBlocks(f.text, { fixedSection: f.section, collapse: true });
    for (const b of parsed[f.section]) {
      blocks[f.section].push(b);
      srcOf.set(b, f);
    }
  }

  const dropped = [];
  const patched = [];
  const mismatches = [];
  const originHashes = new Set();
  for (const k of Object.keys(blocks)) {
    const out = [];
    for (let b of blocks[k]) {
      const frag = srcOf.get(b);
      const first = b.split("\n")[0].trim();
      if (frag && dropFragments.has(frag.path)) {
        dropped.push({ why: "dropped by --drop-fragment", first, src: frag.path });
        continue;
      }
      const probe = normalizeLinks(first)
        .replace(/\s*\(#\d+.*$/, "")
        .slice(0, 90);
      if (frag && probe.length > 40 && shippedElsewhere.includes(probe)) {
        dropped.push({
          why: "text already shipped in another version section",
          first,
          src: frag.path,
        });
        continue;
      }
      if (frag) {
        const refs0 = refsIn(normalizeLinks(b));
        const override = fragmentPr[frag.path];
        const oPr = foreignPr(frag.originSubjectPr, frag.originPr) || frag.originPr;
        const fPr = frag.prefixPr;
        // merge-ff: the queue merge already validated the origin PR, gh metadata or not
        const queueOrigin = oPr && oPr === frag.originPr && frag.originQueueAuthor !== undefined;
        const authorOf = (n) =>
          prAuthor(n) || (queueOrigin && n === oPr ? frag.originQueueAuthor : null);
        let defPrs = override
          ? [override]
          : oPr && prBy.has(oPr) && !carriers.has(oPr)
            ? [oPr]
            : fPr && prBy.has(fPr)
              ? [fPr]
              : oPr && prBy.has(oPr)
                ? [oPr]
                : queueOrigin
                  ? [oPr]
                  : [];
        if (!defPrs.length)
          for (const n of refs0) for (const pr of issueToPrs.get(n) || []) defPrs.push(pr);
        defPrs = [...new Set(defPrs)];
        if (oPr && fPr && prBy.has(fPr) && oPr !== fPr) {
          mismatches.push(
            `${frag.path}: prefix #${fPr} (${prAuthor(fPr)}) vs origin #${oPr} (${prAuthor(oPr)}) → used #${defPrs.join("/")}`
          );
        }
        if (b.includes("#PR_NUMBER") && defPrs.length) {
          b = b
            .replace(/\[#PR_NUMBER\]\([^)]*\)/g, prLink(repo, defPrs[0]))
            .replace(/#PR_NUMBER/g, `#${defPrs[0]}`);
        }
        for (const h of fragmentCredit[frag.path] || []) b = addCredit(b, [h]);
        for (const n of defPrs) {
          const before = b;
          b = appendLink(b, repo, n);
          b = addCredit(b, [authorOf(n), ...(credits[n] || [])]);
          if (b !== before) patched.push(`${frag.path} → #${n} @${authorOf(n)}`);
        }
        if (!override && !(oPr && carriers.has(oPr)) && frag.originHash)
          originHashes.add(frag.originHash);
      }
      out.push(b);
    }
    blocks[k] = out;
  }

  const allExisting = Object.values(blocks)
    .flat()
    .filter((b) => b.startsWith("- "));
  const { uncovered } = computeCoverage(rows, allExisting, { originHashes, skipHashes });

  const gen = { features: [], fixes: [], maintenance: [] };
  const creditedBullet = (text, reference, pr, fallbackAuthor = null) =>
    addCredit(`- ${text} ${reference}`, [prAuthor(pr) || fallbackAuthor, ...(credits[pr] || [])]);
  const deps = [];
  const landingSubject = (r) =>
    r.merge?.title || r.queue?.title || (r.queue?.train && prBy.get(r.pr)?.title) || r.subject;
  const reference = (r) =>
    r.pr ? `(${prLink(repo, r.pr)})` : `(direct commit \`${r.hash.slice(0, 10)}\`)`;
  // A merge can retain many commits from the PR. Generate one entry for the entire landing.
  const mergeBulleted = new Set();
  for (const r of [...uncovered].sort(
    (a, b) => (a.pr || 0) - (b.pr || 0) || a.date.localeCompare(b.date)
  )) {
    if (r.queue || r.merge) {
      if (mergeBulleted.has(r.pr)) continue;
      mergeBulleted.add(r.pr);
    }
    if (DEPENDABOT_RE.test(r.prAuthor || r.authorName)) {
      deps.push(r);
      continue;
    }
    const c = bulletFromSubject(landingSubject(r), special);
    gen[sectionForType(c.type)].push(creditedBullet(c.text, reference(r), r.pr, r.queue?.author));
  }
  if (deps.length) {
    gen.maintenance.push(
      `- **deps:** ${deps.length} Dependabot bumps — ${deps
        .map(
          (r) =>
            `${landingSubject(r)
              .replace(/^deps(\([^)]*\))?:\s*/, "")
              .replace(/\s*\(#\d+\)\s*$/, "")} ${reference(r)}`
        )
        .join("; ")}`
    );
  }

  const all = {};
  const dedupDropped = [];
  for (const k of Object.keys(blocks)) {
    const existingSet = new Set(existing[k]);
    const merged = [...blocks[k], ...gen[k]];
    const kept = merged.filter((b) => existingSet.has(b));
    const { kept: rest, dropped: dd } = dedupeBullets(merged.filter((b) => !existingSet.has(b)));
    dedupDropped.push(...dd);
    all[k] = [...kept, ...rest];
  }

  const cited = new Set(
    Object.values(all)
      .flat()
      .flatMap((b) => [...primaryRefs(b)])
  );
  const stackedPrs = [];
  for (const { number, title, mergeCommit } of prs) {
    if (!cycleCommits.has(mergeCommit?.oid) || cited.has(number)) continue;
    if (carrierPrs.has(number) || carriers.has(number)) continue;
    const { type, text } = bulletFromSubject(title, special);
    all[sectionForType(type)].push(creditedBullet(text, `(${prLink(repo, number)})`, number));
    cited.add(number);
    stackedPrs.push(number);
  }

  const creditCheck = checkCredits({
    bullets: Object.values(all).flat(),
    authors: new Map([
      ...[...prBy.keys()].map((n) => [n, prAuthor(n)]),
      // a merge proves the PR, even with no author; a bare (#N) subject may cite an issue
      ...rows.filter((r) => r.prAuthor || r.queue || r.merge).map((r) => [r.pr, r.prAuthor]),
    ]),
    landed: rows.map((r) => r.pr),
  });

  const ranking = rankAuthors(rows);
  const section = renderSection({
    version,
    today,
    baseTip,
    headTip,
    rows,
    all,
    ranking,
    prNumbers: new Set(prBy.keys()),
  });
  const next = `${changelog.slice(0, range.start)}${section}${changelog.slice(range.end + 1)}`;
  const report = {
    version,
    baseTip,
    headTip,
    commits: rows.length,
    existing: Object.fromEntries(Object.entries(existing).map(([k, v]) => [k, v.length])),
    fragments: fragments.length,
    generated: Object.fromEntries(Object.entries(gen).map(([k, v]) => [k, v.length])),
    bullets: Object.values(all)
      .flat()
      .filter((b) => b.startsWith("- ")).length,
    dropped,
    patched: patched.length,
    mismatches,
    dedupDropped,
    uncovered: uncovered.length,
    depsRolled: deps.length,
    stacked: stackedPrs.length,
    stackedPrs,
    creditCheck,
    ranking: ranking.top,
  };
  return { changelog: next, report };
}

// ───────────────────────────── CLI ─────────────────────────────

function parseArgs(argv) {
  const o = {
    credit: {},
    carriers: new Set(),
    dropFragments: new Set(),
    fragmentPr: {},
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const v = () => argv[++i];
    if (a === "--version") o.version = v();
    else if (a === "--base") o.base = v();
    else if (a === "--head") o.head = v();
    else if (a === "--release-branch") o.releaseBranch = v();
    else if (a === "--prs") o.prs = v();
    else if (a === "--report") o.report = v();
    else if (a === "--dry-run") o.dryRun = true;
    else if (a === "--carrier") o.carriers.add(Number(v()));
    else if (a === "--drop-fragment") o.dropFragments.add(v());
    else if (a === "--credit") {
      const [n, hs] = v().split("=");
      o.credit[Number(n)] = hs.split(",").map((h) => h.replace(/^@/, ""));
    } else if (a === "--fragment-pr") {
      const [p, n] = v().split("=");
      o.fragmentPr[p] = Number(n);
    }
  }
  return o;
}

export function main(argv = process.argv.slice(2)) {
  const o = parseArgs(argv);
  const version =
    o.version || JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version;
  const releaseBranch = o.releaseBranch || `release/v${version}`;
  const head = o.head || "HEAD";
  let base = o.base;
  if (!base) {
    const { base: open, source } = resolveCycleBase(version);
    base = `${open}^`;
    console.log(`[reconcile-changelog] base = parent of the ${source} commit ${open.slice(0, 10)}`);
  }
  const repo = repoSlug();
  const prs = o.prs
    ? JSON.parse(fs.readFileSync(o.prs, "utf8"))
    : fetchMergedPrs(repo, releaseBranch);
  const known = new Set(prs.map((p) => p.number));
  const history = readReleaseHistory({ base, head, prs });
  const { rows, fragments } = history;
  const extraPrs = collectExtraPrs({ rows, fragments, known, fetchPr: (n) => fetchPr(repo, n) });
  const changelog = fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8");
  const baseTip = git(["rev-parse", "--short=10", base]);
  const headTip = git(["rev-parse", "--short=10", head]);
  // the cycle-open bump and the living-section restore are the only legitimate non-bullet commits
  const skipHashes = new Set(
    rows
      .filter(
        (r) =>
          /^chore\(release\): (open v[\d.]+ development cycle|restore the living)/.test(
            r.subject
          ) || /^Release v[\d.]+$/.test(r.subject)
      )
      .map((r) => r.hash.slice(0, 9))
  );
  const { changelog: next, report } = reconcile({
    changelog,
    version,
    repo,
    ...history,
    prs,
    extraPrs,
    credits: o.credit,
    carriers: o.carriers,
    dropFragments: o.dropFragments,
    fragmentPr: o.fragmentPr,
    today: new Date().toISOString().slice(0, 10),
    baseTip,
    headTip,
    skipHashes,
  });
  if (!o.dryRun) {
    fs.writeFileSync(path.join(ROOT, "CHANGELOG.md"), next);
    for (const f of fragments) {
      try {
        fs.unlinkSync(path.join(ROOT, f.path));
      } catch {
        /* already gone */
      }
    }
  }
  if (o.report) fs.writeFileSync(o.report, JSON.stringify(report, null, 1));
  const { dropped, mismatches, dedupDropped, ranking, stackedPrs, creditCheck, ...summary } =
    report;
  console.log(`[reconcile-changelog] ${o.dryRun ? "(dry-run) " : ""}${JSON.stringify(summary)}`);
  for (const d of dropped) console.log(`  dropped: ${d.why} — ${d.first.slice(0, 90)}`);
  for (const m of mismatches) console.log(`  review: ${m}`);
  for (const d of dedupDropped) console.log(`  deduped: ${d.slice(0, 90)}`);
  if (stackedPrs.length) console.log(`  stacked: ${stackedPrs.map((n) => `#${n}`).join(" ")}`);
  for (const line of creditCheckLines(creditCheck)) console.log(line);
  console.log(
    `[reconcile-changelog] next: npm run release:contributors -- ${version} --inject && npx prettier --write CHANGELOG.md && npm run release:sync-changelog-i18n -- ${version} <prev> && npm run check:changelog-integrity`
  );
  return 0;
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  process.exit(main());
}
