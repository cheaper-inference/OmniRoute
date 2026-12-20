// omni-queue M10: the protected surface judged on what landing changes — the three-dot diff from
// the current base tip to the PR head (github.compareFiles / readLandingFiles) — instead of the
// PR's own file list, which keeps the base the PR was opened on. Behind
// config.protectedSurfaceFromBase (default off: today's rule).
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { APPROVAL_CONTEXTS } from "../../../scripts/merge-queue/contracts.mjs";
import {
  evaluateEligibility,
  protectedSurfaceFiles,
} from "../../../scripts/merge-queue/eligibility.mjs";
import {
  COMPARE_FILES_CAP,
  createGitHubClient,
  readLandingFiles,
} from "../../../scripts/merge-queue/github.mjs";
import { sha, startFakeGitHub } from "./helpers/fake-github.mjs";
import { createHarness } from "./helpers/tick-fakes.mjs";

const config = loadConfig();
const offConfig = { ...config, mode: "live", protectedSurfaceFromBase: false };
const onConfig = { ...offConfig, protectedSurfaceFromBase: true };
const BASE = "release/v3.8.54";
const HEAD = "1".repeat(40);
const APPROVER = config.approvers[0];
const NOW = "2026-11-13T12:00:00.000Z";
const iso = (minutesAgo) => new Date(Date.parse(NOW) - minutesAgo * 60000).toISOString();

/** A labeled PR approved on its head 60 min ago; everything but the protected rule passes. */
function makePr(overrides = {}) {
  return {
    number: 101,
    state: "open",
    draft: false,
    merged: false,
    baseRef: BASE,
    headSha: HEAD,
    title: "feat(sse): stacked on #100",
    author: "contributor",
    labels: [config.label],
    mergeable: true,
    mergeableState: "clean",
    files: ["src/a.ts"],
    timeline: [{ event: "labeled", actor: APPROVER, label: config.label, createdAt: iso(60) }],
    headStatuses: [
      {
        context: APPROVAL_CONTEXTS.queue,
        state: "success",
        creator: `${config.appSlug}[bot]`,
        description: `approved by ${APPROVER}`,
        createdAt: iso(60),
        targetUrl: null,
      },
    ],
    prGreenCheck: "success",
    ...overrides,
  };
}

const ctxFor = (cfg) => ({ config: cfg, freezeIssues: [], state: null, now: NOW });
const codes = (result) => result.reasons.map((r) => r.code);

// #21572 shape: the PR below (#100) changed a workflow and landed; GitHub still lists its files.
const STACKED_LIST = [".github/workflows/omni-queue.yml", "src/a.ts"];

// ───────────────────────────── eligibility (pure) ─────────────────────────────

test("a stacked PR whose PR below already landed no longer needs protected-approved", () => {
  const pr = makePr({ files: STACKED_LIST, landingFiles: ["src/a.ts"] });
  const on = evaluateEligibility(pr, ctxFor(onConfig));
  assert.equal(on.protectedSurface, false);
  assert.equal(on.eligible, true, JSON.stringify(on.reasons));
  // Option off: today's rule reads the PR's file list and still asks for it.
  const off = evaluateEligibility(pr, ctxFor(offConfig));
  assert.equal(off.protectedSurface, true);
  assert.deepEqual(codes(off), ["protected-approval-missing"]);
});

test("landingFiles is ignored unless the option is on (left out = today's rule; shipped on)", () => {
  assert.equal(Object.hasOwn(config, "protectedSurfaceFromBase"), true, "shipped explicitly");
  assert.equal(config.protectedSurfaceFromBase, true, "shipped on");
  const pr = makePr({ files: STACKED_LIST, landingFiles: ["src/a.ts"] });
  const { protectedSurfaceFromBase: _drop, ...noKey } = offConfig;
  assert.deepEqual(protectedSurfaceFiles(pr, noKey), {
    files: STACKED_LIST,
    complete: true,
    why: null,
  });
  assert.deepEqual(codes(evaluateEligibility(pr, ctxFor(noKey))), ["protected-approval-missing"]);
});

test("a PR that changes a protected path itself still needs protected-approved", () => {
  const pr = makePr({
    files: ["AGENTS.md", "src/a.ts"],
    landingFiles: ["AGENTS.md", "src/a.ts"],
  });
  const result = evaluateEligibility(pr, ctxFor(onConfig));
  assert.equal(result.protectedSurface, true);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
  assert.match(result.reasons[0].detail, /1 file\(s\) matching `\*\*\/AGENTS\.md`/);
  assert.match(result.actions[0].body, /This PR changes protected surfaces/);
});

test("a protected file only the PR below changes still counts while that PR has not landed", () => {
  // The diff from the tip starts at the old merge base: the PR below's files are in it.
  const pr = makePr({ files: STACKED_LIST, landingFiles: STACKED_LIST });
  const result = evaluateEligibility(pr, ctxFor(onConfig));
  assert.equal(result.protectedSurface, true);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
  assert.match(result.reasons[0].detail, /\.github\/workflows/);
});

test("renames from or to a protected path count (both names are judged)", () => {
  const away = makePr({ landingFiles: ["docs/agents.md", "AGENTS.md"] }); // AGENTS.md → docs/
  const into = makePr({ landingFiles: ["skills/x/SKILL.md", "docs/x.md"] }); // docs/ → skills/
  for (const pr of [away, into]) {
    const result = evaluateEligibility(pr, ctxFor(onConfig));
    assert.equal(result.protectedSurface, true, pr.landingFiles.join(","));
    assert.deepEqual(codes(result), ["protected-approval-missing"]);
  }
});

test("a stacked PR that undoes a landed protected change is caught by the diff from the tip", () => {
  // PR A changed .github/workflows/ci.yml and landed; B, stacked on A, changes it back. GitHub
  // keeps B's base at the old tip, so B's own file list shows a.txt only.
  const pr = makePr({ files: ["a.txt"], landingFiles: [".github/workflows/ci.yml", "a.txt"] });
  const result = evaluateEligibility(pr, ctxFor(onConfig));
  assert.equal(result.protectedSurface, true);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
});

test("without landingFiles (diff cut short) the surface is incomplete: fail closed", () => {
  // Same stacked PR, its diff from the tip cut short: the PR's own file list, which does NOT
  // list the protected file landing changes, must not be trusted instead.
  const pr = makePr({ files: ["a.txt"] });
  assert.deepEqual(protectedSurfaceFiles(pr, onConfig), {
    files: ["a.txt"],
    complete: false,
    why: "diff from the base tip incomplete: GitHub did not list every file",
  });
  const result = evaluateEligibility(pr, ctxFor(onConfig));
  assert.equal(result.eligible, false);
  assert.equal(result.protectedSurface, true);
  assert.deepEqual(codes(result), ["protected-approval-missing"]);
  assert.match(result.reasons[0].detail, /diff from the base tip incomplete/);
  assert.match(result.actions[0].body, /cannot rule out protected surfaces/);
  // Option off, today's rule reads that list and cannot see the file: what the option closes.
  assert.equal(evaluateEligibility(pr, ctxFor(offConfig)).protectedSurface, false);
  // Option off, a PR file list GitHub cut short still counts as protected, as today.
  const short = evaluateEligibility(makePr({ filesComplete: false }), ctxFor(offConfig));
  assert.match(short.reasons[0].detail, /file list incomplete/);
});

test("a whole landing diff stands in for a PR file list GitHub cut short", () => {
  const pr = makePr({ files: ["src/a.ts"], filesComplete: false, landingFiles: ["src/a.ts"] });
  assert.deepEqual(protectedSurfaceFiles(pr, onConfig), {
    files: ["src/a.ts"],
    complete: true,
    why: null,
  });
  assert.equal(evaluateEligibility(pr, ctxFor(onConfig)).protectedSurface, false);
});

test("protectedSurfaceFromBase: optional boolean, left out = absent", () => {
  const raw = structuredClone(config);
  delete raw.protectedSurfaceFromBase;
  const left = validateConfig(raw);
  assert.equal(left.ok, true, left.errors.join("; "));
  assert.equal(Object.hasOwn(left.config, "protectedSurfaceFromBase"), false);
  assert.equal(validateConfig({ ...raw, protectedSurfaceFromBase: true }).ok, true);
  assert.deepEqual(validateConfig({ ...raw, protectedSurfaceFromBase: "yes" }).errors, [
    "protectedSurfaceFromBase: expected boolean",
  ]);
});

// ───────────────────────────── github.compareFiles ─────────────────────────────

async function client(t) {
  const fake = await startFakeGitHub({ token: "t0k" });
  t.after(() => fake.close());
  const gh = createGitHubClient({
    token: "t0k",
    repository: fake.repository,
    apiUrl: fake.url,
    sleep: async () => {},
    log: () => {},
  });
  return { fake, gh };
}

const comparePath = (base, head) => `/compare/${base}...${head}`;
const TIP = sha("tip");

test("compareFiles reads base...head and lists previous names of renames", async (t) => {
  const { fake, gh } = await client(t);
  const head = sha("stacked-head");
  fake.inject({
    method: "GET",
    path: comparePath(BASE, head),
    status: 200,
    body: {
      status: "diverged",
      base_commit: { sha: TIP },
      merge_base_commit: { sha: sha("mb") },
      files: [
        { filename: "src/a.ts", status: "modified" },
        { filename: "docs/agents.md", previous_filename: "AGENTS.md", status: "renamed" },
      ],
    },
  });
  assert.deepEqual(await gh.compareFiles(BASE, head), {
    files: ["src/a.ts", "docs/agents.md", "AGENTS.md"],
    listed: 2,
    truncated: false,
    mergeBase: sha("mb"),
    baseSha: TIP,
  });
  assert.equal(fake.requests.at(-1).path, comparePath(BASE, head));
});

test("readLandingFiles compares from the tip SHA it is given", async (t) => {
  const { fake, gh } = await client(t);
  const head = sha("pinned-head");
  fake.inject({
    method: "GET",
    path: comparePath(TIP, head),
    status: 200,
    body: { base_commit: { sha: TIP }, files: [{ filename: "a.txt", status: "modified" }] },
  });
  assert.deepEqual(await readLandingFiles(gh, TIP, head), { files: ["a.txt"], why: null });
  assert.equal(fake.requests.at(-1).path, comparePath(TIP, head));
});

test("compareFiles marks a list at GitHub's cap as truncated; readLandingFiles drops it", async (t) => {
  const { fake, gh } = await client(t);
  const head = sha("big-head");
  const files = Array.from({ length: COMPARE_FILES_CAP }, (_, i) => ({
    filename: `f/${i}.txt`,
    status: "added",
  }));
  fake.inject({
    method: "GET",
    path: comparePath(TIP, head),
    status: 200,
    body: { base_commit: { sha: TIP }, files },
    times: 2,
  });
  const compared = await gh.compareFiles(TIP, head);
  assert.equal(compared.truncated, true);
  assert.equal(compared.listed, COMPARE_FILES_CAP);
  assert.deepEqual(await readLandingFiles(gh, TIP, head), {
    files: null,
    why: "GitHub listed 300 files, its cap",
  });
});

test("readLandingFiles throws on a read error, a malformed answer, another tip or no tip", async (t) => {
  const { fake, gh } = await client(t);
  const gone = sha("gone-head");
  fake.inject({ method: "GET", path: comparePath(TIP, gone), status: 404, body: { message: "x" } });
  await assert.rejects(readLandingFiles(gh, TIP, gone));
  const odd = sha("odd-head");
  fake.inject({
    method: "GET",
    path: comparePath(TIP, odd),
    status: 200,
    body: { status: "ahead" },
  });
  await assert.rejects(
    readLandingFiles(gh, TIP, odd),
    new RegExp(`compare ${TIP}...${odd.slice(0, 12)}: no file list in the response`)
  );
  const nameless = sha("nameless-head");
  fake.inject({
    method: "GET",
    path: comparePath(TIP, nameless),
    status: 200,
    body: { base_commit: { sha: TIP }, files: [{ status: "modified" }] },
  });
  await assert.rejects(readLandingFiles(gh, TIP, nameless), /an entry has no filename/);
  const moved = sha("moved-head");
  fake.inject({
    method: "GET",
    path: comparePath(TIP, moved),
    status: 200,
    body: { base_commit: { sha: sha("other") }, files: [] },
  });
  await assert.rejects(readLandingFiles(gh, TIP, moved), /not the tip/);
  await assert.rejects(readLandingFiles(gh, null, moved), /base tip not read/);
  await assert.rejects(gh.compareFiles(BASE, "not-a-sha"), /invalid sha/);
});

// ───────────────────────────── tick snapshot ─────────────────────────────

/** Harness whose eligibility records every snapshot it judges. */
function recordingHarness(option) {
  const h = createHarness({ mode: "live" });
  if (option !== undefined) h.config.protectedSurfaceFromBase = option;
  const judged = [];
  const fake = h.modules.eligibility.evaluateEligibility;
  h.modules.eligibility.evaluateEligibility = (pr, ctx) => {
    judged.push(pr);
    return fake.call(h.modules.eligibility, pr, ctx);
  };
  return { h, judged };
}

test("tick: with the option off the diff from the tip is never read", async () => {
  const { h, judged } = recordingHarness(false);
  h.addPr(1);
  h.gh.files.set(1, STACKED_LIST);
  await h.tick();
  assert.ok(judged.length > 0);
  assert.ok(judged.every((pr) => !Object.hasOwn(pr, "landingFiles")));
  assert.equal(
    h.gh.reads.some((r) => r.method === "compareFiles"),
    false
  );
});

test("tick: with the option on the snapshot carries the landing files of the tip it read", async () => {
  const { h, judged } = recordingHarness(true);
  const head = h.addPr(1);
  h.gh.files.set(1, STACKED_LIST);
  h.gh.compares.set(head, { files: ["src/a.ts"] });
  await h.tick();
  assert.deepEqual(judged[0].files, STACKED_LIST, "the PR file list is kept as it is");
  assert.deepEqual(judged[0].landingFiles, ["src/a.ts"]);
  const read = h.gh.reads.find((r) => r.method === "compareFiles");
  assert.deepEqual(read.args, [h.gh.branches.get(judged[0].baseRef), head]);
});

test("tick: a truncated comparison leaves landingFiles out, with a note", async () => {
  const { h, judged } = recordingHarness(true);
  const head = h.addPr(1);
  h.gh.files.set(1, STACKED_LIST);
  h.gh.compares.set(head, { files: ["src/a.ts"], truncated: true });
  const result = await h.tick();
  assert.equal(Object.hasOwn(judged[0], "landingFiles"), false);
  assert.ok(
    result.decisions.some((d) => /#1: diff from the tip .+ protected-approved required/.test(d)),
    result.decisions.join("\n")
  );
});

test("tick: a failed comparison, or one against another tip, skips the PR this tick", async () => {
  for (const answer of [new Error("boom 502"), { files: ["src/a.ts"], baseSha: "f".repeat(40) }]) {
    const { h, judged } = recordingHarness(true);
    const head = h.addPr(1);
    h.gh.compares.set(head, answer);
    const result = await h.tick();
    assert.equal(
      judged.some((pr) => pr.number === 1),
      false
    );
    assert.ok(
      result.decisions.some((d) => /#1: snapshot failed/.test(d)),
      result.decisions.join("\n")
    );
  }
});
