// scripts/merge-queue/ready.mjs — the owner's block approval, pinned to head SHAs.
//
//   npm run queue -- ready [--base <branch>] [--out <dir>] [--external] [--plans <dir>]
//   npm run queue -- approve --list <file.json> [--only 1,3,5] [--dry-run]
//                            [--include-agent-surface]
//
// "ready" lists the open PRs of one managed base that could take the queue label now and do not
// carry it yet: every gate of config.prChecksRequired green on the head, mergeable, no blocking
// label, no release-freeze and no open base-red issue for the base, and a clean chain: the PR's
// head merges onto the base tip plus, in order, every labeled PR whose files cross its own
// (git merge-tree --write-tree, then commit-tree, at each step; exit 1 with a tree written is a
// conflict, anything else an error, and an error never reads as a conflict). Each line also says whether the PR
// needs protected-approved (config.protectedPaths), whether it touches an agent-instruction
// surface (AGENT_SURFACE_GLOBS: the owner's explicit OK per PR, left out of the block by
// default), the CodeQL check and the open SonarCloud issues of the PR, who wrote it (own
// session or external) and its title. It writes a JSON file with the head SHAs and a numbered
// markdown file for the owner to read; it changes nothing on GitHub.
//
// "approve" takes that JSON after the owner's OK: for each chosen item it reads the PR again and
// labels it only when the head is still the SHA of the list and the PR is still ready, applying
// protected-approved first when the item needs it, then the queue label. It stops at the first
// problem and prints what it did. The labels are applied with the caller's own token (gh), so
// the approval job of omni-queue.yml records the approval for the labeler, as for a label put
// by hand.
//
// --external reads the review plans, read-only: _tasks/pipeline/prs/1-analyzed/<N>-*.plan.md.

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { isManagedBase } from "./config.mjs";
import {
  BASE_RED_LABEL,
  FREEZE_LABEL,
  baseRedTitle,
  isProtectedPath,
  isSha,
  sanitizeBase,
  sanitizeTitle,
} from "./contracts.mjs";

export const READY_SCHEMA = "omni-queue-ready/1";

/** Agent-instruction surfaces: the owner approves each PR that touches one by name. */
export const AGENT_SURFACE_GLOBS = Object.freeze([
  "**/AGENTS.md",
  "**/CLAUDE.md",
  "**/GEMINI.md",
  "**/llm.txt",
  "skills/**/SKILL.md",
]);

/** Local refs the chain check fetches into (never pushed anywhere). */
export const READY_BASE_REF = "refs/omni-queue-ready/base";
export const readyPrRef = (n) => `refs/omni-queue-ready/pr/${n}`;

/** Reasons of evaluateEligibility that say nothing about a PR that is not labeled yet. */
const IGNORED_REASONS = new Set(["no-label", "shadow-processed"]);
const CODEQL_CHECK = "CodeQL";
const SONAR_API = "https://sonarcloud.io/api/issues/search";
const SONAR_TIMEOUT_MS = 10_000;
const PROBE_IDENTITY = { name: "omni-queue ready", email: "ready@omni-queue.invalid" };

const lower = (s) => String(s ?? "").toLowerCase();
const short = (sha) => String(sha ?? "").slice(0, 12) || "-";
const byNumber = (a, b) => a.number - b.number;
const hashes = (numbers) => numbers.map((n) => `#${n}`).join(" ");

/** Control characters flattened: file names are chosen by the PR author. */
// eslint-disable-next-line no-control-regex
const cleanPath = (path) => String(path ?? "").replace(/[\u0000-\u001f\u007f]/g, "_");

/** True when one of `files` is an agent-instruction surface. */
export function touchesAgentSurface(files) {
  return (files ?? []).some((f) => isProtectedPath(cleanPath(f), AGENT_SURFACE_GLOBS));
}

/** True when `author` is the owner's own identity (one of config.approvers). */
export function isOwnAuthor(config, author) {
  const who = lower(author);
  return config.approvers.some((a) => lower(a) === who);
}

/**
 * {gate name → state} of the PR gates (config.prChecksRequired) on `pull`'s head, read as the
 * tick reads them (Tick.snapshotPull, Tick.gateSuites): eligibility.prCheckState of each name over
 * the head's check runs; only when a gate is ambiguous (eligibility.prChecksNeedWorkflowRuns) are
 * the head's workflow runs listed, and a listing that fails leaves every suite current.
 */
export async function readPrGates(gh, eligibility, config, pull, checkRuns) {
  const gates = config.prChecksRequired ?? [];
  let suiteIsCurrent;
  if (gates.length && eligibility.prChecksNeedWorkflowRuns(checkRuns, gates)) {
    try {
      const runs = await gh.listWorkflowRuns({ headSha: pull.headSha });
      const own = (runs ?? []).filter((run) => run?.headSha === pull.headSha);
      suiteIsCurrent = eligibility.currentSuitePredicate(own);
    } catch {
      suiteIsCurrent = undefined; // the stricter reading, as the tick's
    }
  }
  return Object.fromEntries(
    gates.map((name) => [name, eligibility.prCheckState(checkRuns, name, suiteIsCurrent)])
  );
}

/** The newest CodeQL check run of the head: {state, title} or null when there is none. */
export function codeqlOf(checkRuns) {
  let latest = null;
  for (const run of checkRuns ?? []) {
    if (run?.name === CODEQL_CHECK && (!latest || run.id > latest.id)) latest = run;
  }
  if (!latest) return null;
  const state = latest.status === "completed" ? (latest.conclusion ?? "unknown") : "pending";
  return { state, title: latest.output?.title ? sanitizeTitle(latest.output.title) : null };
}

/**
 * Open SonarCloud issues of PR `n` (public API, no token): {open: number}, or {open: null, error}
 * when the API does not answer. Never throws: Sonar is a mark, not a gate.
 */
export async function sonarOf(fetchFn, { owner, repo, n }) {
  const url = new URL(SONAR_API);
  url.searchParams.set("componentKeys", `${owner}_${repo}`);
  url.searchParams.set("pullRequest", String(n));
  url.searchParams.set("issueStatuses", "OPEN,CONFIRMED");
  url.searchParams.set("ps", "1");
  try {
    const res = await fetchFn(url.toString(), { signal: AbortSignal.timeout(SONAR_TIMEOUT_MS) });
    if (!res.ok) return { open: null, error: `HTTP ${res.status}` };
    const body = await res.json();
    const total = body?.paging?.total ?? body?.total;
    return Number.isSafeInteger(total) ? { open: total } : { open: null, error: "no total" };
  } catch (error) {
    return { open: null, error: sanitizeTitle(String(error?.message ?? error)).slice(0, 120) };
  }
}

/**
 * Review plan of PR `n` in `dir` (`<n>-*.plan.md`, front matter only): {verdict, stars,
 * reviewedHead, file}, or null. Read-only.
 */
export function reviewOf(dir, n) {
  if (!dir || !existsSync(dir)) return null;
  const name = readdirSync(dir)
    .filter((f) => f.startsWith(`${n}-`) && f.endsWith(".plan.md"))
    .sort((a, b) => a.localeCompare(b))[0];
  if (!name) return null;
  const text = readFileSync(join(dir, name), "utf8");
  const end = text.startsWith("---\n") ? text.indexOf("\n---", 4) : -1;
  const front = end > 0 ? text.slice(4, end).split("\n") : [];
  const field = (key) => {
    const line = front.find((l) => l.startsWith(`${key}:`));
    if (!line) return null;
    const value = line.slice(key.length + 1).trim();
    const unquoted = value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;
    return unquoted || null;
  };
  const stars = Number.parseInt(field("stars") ?? "", 10);
  return {
    verdict: field("verdict"),
    stars: Number.isSafeInteger(stars) ? stars : null,
    reviewedHead: field("fixed_head") ?? field("head"),
    file: name,
  };
}

// ───────────────────────────── chain check (git) ─────────────────────────────

/**
 * `git merge-tree --write-tree a b` → {clean: true, tree} | {clean: false}. Exit 0 = clean; exit 1
 * WITH the toplevel tree on the first line of stdout = conflict (git writes the conflicted tree
 * too). Anything else throws, and that includes exit 1 without a tree: git 2.43 also exits 1 for
 * "not something we can merge" (an unknown commit), which must never read as a conflict.
 */
export function mergeTreeProbe(git, a, b) {
  const res = git.run(["merge-tree", "--write-tree", "--no-messages", a, b], { allowFail: true });
  const tree = res.stdout.split("\n")[0].trim();
  if (res.code === 0 && isSha(tree)) return { clean: true, tree };
  if (res.code === 1 && isSha(tree)) return { clean: false };
  const stderr = res.stderr.trim().slice(0, 500);
  throw new Error(`git merge-tree failed (exit ${res.code}): ${stderr || "no tree written"}`);
}

/**
 * Merge `candidate` onto `tipSha`, then onto the chain of the tip plus each of `steps` in order
 * (each step is merge-tree, then commit-tree with both parents, never a working tree). A step
 * that does not merge onto the chain itself is skipped (it would not land either) and reported.
 * @returns {{clean: boolean, conflictWith?: "tip"|number, skipped: number[]}}  conflictWith: the
 *   tip, or the number of the first step after which the candidate stops merging
 */
export function checkChain(git, { tipSha, steps, candidate }) {
  const skipped = [];
  if (!mergeTreeProbe(git, tipSha, candidate).clean) {
    return { clean: false, conflictWith: "tip", skipped };
  }
  let current = tipSha;
  for (const step of steps) {
    const merged = mergeTreeProbe(git, current, step.head);
    if (!merged.clean) {
      skipped.push(step.n);
      continue;
    }
    const message = `omni-queue ready probe: #${step.n}`;
    current = git.out(["commit-tree", merged.tree, "-p", current, "-p", step.head, "-m", message]);
    if (!isSha(current)) throw new Error("git commit-tree returned no commit id");
    if (!mergeTreeProbe(git, current, candidate).clean) {
      return { clean: false, conflictWith: step.n, skipped };
    }
  }
  return { clean: true, skipped };
}

/**
 * Fetch the base tip and the PR heads from `remote` into READY_BASE_REF / readyPrRef(n) of the
 * repository `git` runs in. Returns {tipSha, heads: {n: sha|null}}: a head that cannot be fetched
 * (deleted fork) is null. The leading "+" only lets these local bookkeeping refs move.
 */
export function fetchChainInputs(git, { base, numbers, remote = "origin" }) {
  const fetchArgs = ["fetch", "--no-tags", "--no-write-fetch-head", "--quiet", remote];
  const prSpec = (n) => `+refs/pull/${n}/head:${readyPrRef(n)}`;
  // Drop the local copies first: a head that fails to fetch must read as absent, never as the
  // copy an earlier run left behind.
  git.run(["update-ref", "-d", READY_BASE_REF], { allowFail: true });
  for (const n of numbers) git.run(["update-ref", "-d", readyPrRef(n)], { allowFail: true });
  git.run([...fetchArgs, `+refs/heads/${base}:${READY_BASE_REF}`]);
  const heads = {};
  const all = numbers.length
    ? git.run([...fetchArgs, ...numbers.map(prSpec)], { allowFail: true })
    : null;
  for (const n of numbers) {
    if (all.code !== 0) git.run([...fetchArgs, prSpec(n)], { allowFail: true });
    const ref = `${readyPrRef(n)}^{commit}`;
    const res = git.run(["rev-parse", "--verify", "--quiet", ref], { allowFail: true });
    heads[n] = res.code === 0 ? res.stdout.trim() : null;
  }
  const tipSha = git.out(["rev-parse", "--verify", `${READY_BASE_REF}^{commit}`]);
  return { tipSha, heads };
}

/**
 * The chain checker of the CLI: git in `cwd` (the operator's checkout), fetching from `remote`.
 * @param {{createGit: Function, cwd: string, remote?: string}} input
 */
export function createChainChecker({ createGit, cwd, remote = "origin" }) {
  const git = createGit({ cwd, identity: PROBE_IDENTITY });
  return {
    prepare: (base, numbers) => fetchChainInputs(git, { base, numbers, remote }),
    check: (input) => checkChain(git, input),
  };
}

// ───────────────────────────── assessment ─────────────────────────────

/** Blockers of the whole base: an open release-freeze for it, an open base-red issue for it. */
export async function baseBlockers(gh, eligibility, base) {
  const [freezeIssues, redIssues] = await Promise.all([
    gh.listIssues({ labels: [FREEZE_LABEL], state: "open" }),
    gh.listIssues({ labels: [BASE_RED_LABEL], state: "open" }),
  ]);
  const freeze = freezeIssues.map((i) => ({ number: i.number, title: i.title, body: i.body }));
  const blockers = [];
  for (const issue of freeze) {
    if (eligibility.isBaseFrozen(base, [issue])) {
      blockers.push({ code: "base-frozen", issue: issue.number });
    }
  }
  for (const issue of redIssues) {
    if (issue.title === baseRedTitle(base))
      blockers.push({ code: "base-red", issue: issue.number });
  }
  return { blockers, freezeIssues: freeze };
}

/** The chain reason of `pull` (null when its chain is clean). */
function chainReason(ctx, env, pull, files) {
  const fetchedHead = env.heads[pull.number] ?? null;
  if (fetchedHead !== pull.headSha) {
    const detail = `fetched head ${short(fetchedHead)}, GitHub says ${short(pull.headSha)}`;
    return { code: "head-unfetched", detail };
  }
  const mine = new Set(files);
  const steps = env.labeled
    .filter((l) => l.number !== pull.number && l.files.some((f) => mine.has(f)))
    .map((l) => ({ n: l.number, head: env.heads[l.number] }))
    .filter((s) => isSha(s.head));
  try {
    const res = ctx.chain.check({ tipSha: env.tipSha, steps, candidate: pull.headSha });
    if (res.clean) return null;
    const what =
      res.conflictWith === "tip" ? "the base tip" : `the tip + labeled #${res.conflictWith}`;
    return { code: "chain-conflict", detail: `conflicts with ${what}` };
  } catch (error) {
    const detail = sanitizeTitle(String(error?.message ?? error)).slice(0, 300);
    return { code: "chain-error", detail };
  }
}

/**
 * Whether one open PR is ready for the queue label now.
 * `ctx.chain` decides the chain (null skips it); `env` comes from baseEnv.
 * @returns {Promise<{ready: boolean, reasons: {code: string, detail: string}[], item: object,
 *   files: string[]}>}
 */
export async function assessPull(ctx, n, env) {
  const { gh, config, eligibility, fetchFn } = ctx;
  const pull = await gh.getPull(n);
  const [manifest, checkRuns] = await Promise.all([
    gh.listPullFileManifest(n),
    gh.listCheckRuns(pull.headSha),
  ]);
  const files = manifest.files;
  const snapshot = {
    number: pull.number,
    state: pull.state,
    draft: pull.draft,
    merged: pull.merged,
    baseRef: pull.baseRef,
    headSha: pull.headSha,
    title: pull.title,
    author: pull.author,
    labels: pull.labels,
    mergeable: pull.mergeable,
    mergeableState: pull.mergeableState,
    files,
    filesComplete: Number.isSafeInteger(pull.changedFiles) && manifest.listed >= pull.changedFiles,
    timeline: [],
    headStatuses: [],
    prChecks: await readPrGates(gh, eligibility, config, pull, checkRuns),
  };
  const judge = {
    config,
    freezeIssues: env.freezeIssues,
    state: env.state,
    baseSha: env.tipSha,
    now: ctx.now(),
  };
  const lane = eligibility.laneOf(snapshot, judge);
  const verdict = eligibility.evaluateEligibility(snapshot, lane ? { ...judge, lane } : judge);
  const reasons = (verdict.reasons ?? []).filter((r) => !IGNORED_REASONS.has(r.code));
  if (pull.labels.includes(config.label)) {
    reasons.push({ code: "already-labeled", detail: `label ${config.label} is applied` });
  }
  const parked = eligibility.parkedReason(snapshot, judge);
  if (parked) reasons.push(parked);
  if (pull.mergeable === null) {
    reasons.push({ code: "mergeable-unknown", detail: "GitHub has not computed mergeability" });
  }
  const item = {
    number: pull.number,
    headSha: pull.headSha,
    title: sanitizeTitle(pull.title),
    author: pull.author,
    external: !isOwnAuthor(config, pull.author),
    protected: Boolean(verdict.protectedSurface),
    agentSurface: !snapshot.filesComplete || touchesAgentSurface(files),
    codeql: codeqlOf(checkRuns),
    sonar: null,
    crosses: [],
  };
  if (!reasons.length && ctx.chain) {
    const chain = chainReason(ctx, env, pull, files);
    if (chain) reasons.push(chain);
  }
  if (!reasons.length) item.sonar = await sonarOf(fetchFn, { owner: gh.owner, repo: gh.repo, n });
  return { ready: reasons.length === 0, reasons, item, files, pull };
}

/**
 * What the assessment of one base reads once: blockers, labeled PRs (with their files), queue
 * state, tip and fetched heads. `numbers` are the PRs to assess.
 */
async function baseEnv(ctx, base, pulls, numbers) {
  const { gh, eligibility } = ctx;
  const { blockers, freezeIssues } = await baseBlockers(gh, eligibility, base);
  const labeled = [];
  for (const p of pulls.filter((pull) => pull.labels.includes(ctx.config.label))) {
    labeled.push({ number: p.number, files: await gh.listPullFiles(p.number) });
  }
  const state = await ctx.loadState(base);
  if (!ctx.chain) {
    return {
      blockers,
      freezeIssues,
      labeled,
      state,
      tipSha: await gh.getBranchSha(base),
      heads: {},
    };
  }
  const all = [...new Set([...labeled.map((l) => l.number), ...numbers])];
  const { tipSha, heads } = ctx.chain.prepare(base, all);
  return { blockers, freezeIssues, labeled, state, tipSha, heads };
}

// ───────────────────────────── output ─────────────────────────────

function reviewFlag(item) {
  if (!item.review) return item.external ? "no review plan" : null;
  const stars = item.review.stars === null ? "" : `, ${item.review.stars} stars`;
  const stale = item.review.reviewedHead === item.headSha ? "" : ", older head";
  return `review ${item.review.verdict ?? "?"}${stars}${stale}`;
}

function itemFlags(item) {
  const flags = [item.external ? "external" : "own"];
  if (item.protected) flags.push("needs protected-approved");
  if (item.agentSurface) flags.push("AGENT SURFACE: owner OK by name");
  if (item.codeql && item.codeql.state !== "success") {
    const title = item.codeql.title ? `: ${item.codeql.title}` : "";
    flags.push(`CodeQL ${item.codeql.state}${title}`);
  }
  if (item.sonar?.open === null) flags.push("Sonar unknown");
  else if (item.sonar?.open) flags.push(`Sonar ${item.sonar.open} open`);
  const review = reviewFlag(item);
  if (review) flags.push(review);
  if (item.crosses.length) flags.push(`crosses ready ${hashes(item.crosses)}`);
  return flags;
}

/** The numbered markdown the owner reads (one line per PR). */
export function renderReadyMarkdown(list) {
  const lines = [
    `# omni-queue ready list: ${list.base} @ ${short(list.baseSha)}`,
    "",
    `Generated ${list.generatedAt} (scope: ${list.scope}).`,
  ];
  if (list.baseBlockers.length) {
    const named = list.baseBlockers.map((b) => `${b.code} #${b.issue}`).join(", ");
    lines.push("", `**Base blocked: ${named}.** Nothing can be approved until it clears.`);
  }
  lines.push("", `## Ready (${list.items.length})`, "");
  if (!list.items.length) lines.push("None.");
  for (const item of list.items) {
    const head = short(item.headSha);
    const flags = itemFlags(item).join("; ");
    lines.push(`${item.index}. #${item.number} @ ${head} ${item.title} (${item.author}): ${flags}`);
  }
  const agent = list.items.filter((i) => i.agentSurface).map((i) => i.index);
  if (agent.length) {
    lines.push(
      "",
      `Agent surface items (${agent.join(", ")}) stay out of the block unless named with --only and --include-agent-surface.`
    );
  }
  lines.push("", `## Not ready (${list.notReady.length})`, "");
  for (const p of list.notReady) {
    const why = p.reasons.map((r) => `${r.code}: ${r.detail}`).join("; ");
    lines.push(`- #${p.number} @ ${short(p.headSha)} ${p.title}: ${why}`);
  }
  lines.push("");
  return lines.join("\n");
}

/** "2026-11-29T17:40:12.000Z" → "20261129T1740". */
const stamp = (iso) => String(iso).replace(/[-:]/g, "").slice(0, 13);

// ───────────────────────────── commands ─────────────────────────────

/** Managed bases the open PRs target (sorted). */
function managedBases(config, pulls) {
  const bases = [...new Set(pulls.map((p) => p.baseRef).filter((b) => isManagedBase(config, b)))];
  return bases.sort((a, b) => a.localeCompare(b));
}

function resolveBase(ctx, pulls) {
  const { config, flags } = ctx;
  if (flags.base) {
    if (!isManagedBase(config, flags.base)) {
      throw ctx.usage(`${flags.base} is not a queue-managed base`);
    }
    return flags.base;
  }
  const bases = managedBases(config, pulls);
  if (bases.length !== 1) {
    const seen = bases.join(", ") || "no managed base";
    throw ctx.usage(`ready needs --base (open PRs target ${seen})`);
  }
  return bases[0];
}

/** `ready` (see the header). Returns 0; writes the list under --out (or ctx.defaultOutDir). */
export async function cmdReady(ctx) {
  const { gh, config, flags, out, now } = ctx;
  const pulls = await gh.listOpenPulls();
  const base = resolveBase(ctx, pulls);
  const onBase = pulls.filter((p) => p.baseRef === base).sort(byNumber);
  const scope = flags.external ? "external" : "all";
  const candidates = onBase.filter(
    (p) =>
      !p.draft &&
      !p.labels.includes(config.label) &&
      (!flags.external || !isOwnAuthor(config, p.author))
  );
  const env = await baseEnv(
    ctx,
    base,
    onBase,
    candidates.map((p) => p.number)
  );
  const ready = [];
  const notReady = [];
  const filesOf = new Map();
  for (const p of candidates) {
    const res = await assessPull(ctx, p.number, env);
    if (res.ready && !env.blockers.length) {
      if (flags.external) res.item.review = reviewOf(ctx.plansDir, p.number);
      ready.push(res.item);
      filesOf.set(p.number, new Set(res.files));
      continue;
    }
    const reasons = res.ready
      ? [{ code: "base-blocked", detail: "the base is blocked" }]
      : res.reasons;
    notReady.push({
      number: p.number,
      headSha: res.item.headSha,
      title: res.item.title,
      reasons: reasons.map((r) => ({ code: r.code, detail: sanitizeTitle(r.detail) })),
    });
  }
  ready.forEach((item, i) => {
    item.index = i + 1;
    const mine = filesOf.get(item.number);
    item.crosses = ready
      .filter(
        (o) => o.number !== item.number && [...filesOf.get(o.number)].some((f) => mine.has(f))
      )
      .map((o) => o.number);
  });
  const list = {
    schema: READY_SCHEMA,
    generatedAt: now(),
    repository: `${gh.owner}/${gh.repo}`,
    base,
    baseSha: env.tipSha,
    scope,
    baseBlockers: env.blockers,
    items: ready,
    notReady,
  };
  const markdown = renderReadyMarkdown(list);
  const dir = resolve(flags.out ?? ctx.defaultOutDir);
  mkdirSync(dir, { recursive: true });
  const name = `ready-${sanitizeBase(base)}-${scope}-${stamp(list.generatedAt)}`;
  const jsonPath = join(dir, `${name}.json`);
  writeFileSync(jsonPath, `${JSON.stringify(list, null, 2)}\n`);
  writeFileSync(join(dir, `${name}.md`), markdown);
  for (const line of markdown.trimEnd().split("\n")) out(line);
  out("");
  out(`list: ${jsonPath}`);
  out(`after the owner's OK: npm run queue -- approve --list ${jsonPath} [--only 1,3]`);
  return 0;
}

function validItem(item) {
  return (
    Number.isSafeInteger(item?.index) &&
    Number.isSafeInteger(item?.number) &&
    item.number > 0 &&
    isSha(item?.headSha)
  );
}

/** Parse and check a ready list file; throws ctx.usage on anything malformed. */
function readList(ctx, path) {
  let list;
  try {
    list = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw ctx.usage(`cannot read the list ${path}: ${error.message}`);
  }
  if (list?.schema !== READY_SCHEMA) throw ctx.usage(`${path} is not a ${READY_SCHEMA} list`);
  const repository = `${ctx.gh.owner}/${ctx.gh.repo}`;
  if (list.repository !== repository) {
    throw ctx.usage(`the list is for ${list.repository}, not ${repository}`);
  }
  if (!isManagedBase(ctx.config, list.base)) {
    throw ctx.usage(`${list.base} is not a queue-managed base`);
  }
  const items = Array.isArray(list.items) ? list.items : [];
  const bad = items.find((item) => !validItem(item));
  if (bad) throw ctx.usage(`malformed item in ${path}: ${JSON.stringify(bad).slice(0, 120)}`);
  return { ...list, items };
}

/** The items --only names; without it every item but the agent-surface ones. */
function selectItems(ctx, list) {
  const { flags, out } = ctx;
  if (flags.only === undefined) {
    for (const i of list.items.filter((item) => item.agentSurface)) {
      out(
        `#${i.number}: agent surface, left out of the block (use --only with --include-agent-surface)`
      );
    }
    return list.items.filter((i) => !i.agentSurface);
  }
  if (!/^[1-9]\d{0,3}(?:,[1-9]\d{0,3}){0,199}$/.test(flags.only)) {
    throw ctx.usage("--only takes item numbers of the list, such as 1,3,5");
  }
  const chosen = [];
  for (const index of new Set(flags.only.split(",").map(Number))) {
    const item = list.items.find((i) => i.index === index);
    if (!item) throw ctx.usage(`the list has no item ${index}`);
    if (item.agentSurface && !flags["include-agent-surface"]) {
      throw ctx.usage(
        `item ${index} (#${item.number}) touches an agent surface: add --include-agent-surface once the owner approved it by name`
      );
    }
    chosen.push(item);
  }
  return chosen;
}

/** Why `item` cannot be labeled now (null when it can), given its fresh assessment `res`. */
function refusal(ctx, list, item, res) {
  if (res.pull.baseRef !== list.base) {
    return `it now targets ${res.pull.baseRef}, the list was made for ${list.base}`;
  }
  if (res.item.headSha !== item.headSha) {
    return `head is ${short(res.item.headSha)}, the list approved ${short(item.headSha)}`;
  }
  if (!res.ready) return res.reasons.map((r) => `${r.code}: ${r.detail}`).join("; ");
  if (res.item.agentSurface && !ctx.flags["include-agent-surface"]) {
    return "touches an agent surface now: needs --include-agent-surface";
  }
  if (res.item.protected && !item.protected) {
    return "needs protected-approved now, and the list did not say so";
  }
  return null;
}

/**
 * Apply `labels` to `item` in order, pinned to its listed head: the head is read again just
 * before the first label and again after the last one. A head that moved in between (a push while
 * the chain and Sonar were read, or while labeling) gets every label this call applied removed
 * again, since the approval job binds the approval to the head of the label event, which the list
 * never named. Returns {ok: true} or {ok: false, why, left}: `left` = the labels this call applied
 * that are still on the PR (a failed label or a failed removal).
 */
async function labelPinned(ctx, item, labels) {
  const { gh } = ctx;
  const headNow = async () => (await gh.getPull(item.number)).headSha;
  const moved = (sha) =>
    `head moved to ${short(sha)} while labeling (listed ${short(item.headSha)})`;
  const before = await headNow();
  if (before !== item.headSha) return { ok: false, why: moved(before), left: [] };
  const applied = [];
  try {
    for (const label of labels) {
      await gh.addLabels(item.number, [label]);
      applied.push(label);
    }
  } catch (error) {
    return { ok: false, why: `labeling failed: ${error.message}`, left: applied };
  }
  const after = await headNow();
  if (after === item.headSha) return { ok: true };
  const left = [];
  for (const label of [...applied].reverse()) {
    try {
      await gh.removeLabel(item.number, label);
    } catch {
      left.push(label);
    }
  }
  return { ok: false, why: `${moved(after)}; the labels were removed again`, left };
}

/** `approve` (see the header). 0 when every chosen item was labeled (or would be: --dry-run). */
export async function cmdApproveList(ctx) {
  const { gh, config, flags, out, err } = ctx;
  if (!flags.list) throw ctx.usage("approve needs --list <ready list .json>");
  const list = readList(ctx, flags.list);
  const chosen = selectItems(ctx, list);
  if (!chosen.length) {
    out("nothing to approve");
    return 0;
  }
  const dry = Boolean(flags["dry-run"]);
  const done = [];
  const stop = (item, why) => {
    err(`stopped at #${item.number}: ${why}`);
    out(`labeled: ${hashes(done) || "none"}`);
    const rest = chosen.slice(chosen.indexOf(item) + 1).map((i) => i.number);
    if (rest.length) out(`not attempted: ${hashes(rest)}`);
    return 1;
  };
  const pulls = (await gh.listOpenPulls()).filter((p) => p.baseRef === list.base);
  const env = await baseEnv(
    ctx,
    list.base,
    pulls,
    chosen.map((i) => i.number)
  );
  if (env.blockers.length) {
    const named = env.blockers.map((b) => `${b.code} #${b.issue}`).join(", ");
    err(`${list.base} is blocked (${named}): nothing labeled`);
    return 1;
  }
  for (const item of chosen) {
    const res = await assessPull(ctx, item.number, env);
    const why = refusal(ctx, list, item, res);
    if (why) return stop(item, why);
    const labels = res.item.protected
      ? [config.protectedApprovalLabel, config.label]
      : [config.label];
    const head = short(item.headSha);
    if (dry) {
      out(`#${item.number} @ ${head}: would apply ${labels.join(", then ")}`);
      continue;
    }
    const labeled = await labelPinned(ctx, item, labels);
    if (!labeled.ok) {
      if (labeled.left.length) out(`left on #${item.number}: ${labeled.left.join(", ")}`);
      return stop(item, labeled.why);
    }
    out(`#${item.number} @ ${head}: applied ${labels.join(", then ")}`);
    done.push(item.number);
    // A PR labeled now counts in the chains of the next items, as it will in the queue.
    env.labeled.push({ number: item.number, files: res.files });
    env.heads[item.number] = item.headSha;
  }
  if (!dry) out("approval is recorded by the omni-queue workflow when the labeler is an approver");
  return 0;
}

/** Default directory of the review plans: _tasks/ next to the git common dir (main checkout). */
export function defaultPlansDir(gitCommonDir) {
  if (!gitCommonDir) return null;
  return join(dirname(resolve(gitCommonDir)), "_tasks", "pipeline", "prs", "1-analyzed");
}
