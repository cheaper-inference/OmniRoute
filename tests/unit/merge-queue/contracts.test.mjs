// Shared contracts of omni-queue (scripts/merge-queue/contracts.mjs + gitexec.mjs).
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  APPROVAL_CONTEXTS,
  CANDIDATE_PREFIX,
  EVENT_TYPES,
  HISTORY_LIMIT,
  INELIGIBLE_REASONS,
  PREFLIGHT_ID_RE,
  PREFLIGHT_LIMIT,
  PREFLIGHT_STATUSES,
  PREFLIGHT_STAT_KEYS,
  STATE_BRANCH,
  TRAILERS,
  appendEvent,
  baseCheckRef,
  baseCheckSha12,
  batchIdFor,
  botIdentity,
  buildMergeMessage,
  candidateRef,
  commentMarker,
  dashboardTitle,
  initialState,
  isPreflightId,
  isProtectedPath,
  matchesGlob,
  parseCandidateRef,
  parseQueueTrailers,
  preflightIdFor,
  sanitizeBase,
  sanitizeTitle,
  stateFilePath,
  validEventFields,
  validateState,
  workflowRunIdOfJobUrl,
} from "../../../scripts/merge-queue/contracts.mjs";
import { authEnv, createGit, GitError } from "../../../scripts/merge-queue/gitexec.mjs";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";

const SHA_A = "a".repeat(40);
const SHA_B = "b".repeat(40);
const NOW = "2026-11-13T12:00:00.000Z";

test("the state branch is outside the candidate glob that triggers the full CI", () => {
  assert.equal(CANDIDATE_PREFIX, "omni-queue/");
  assert.equal(STATE_BRANCH.startsWith(CANDIDATE_PREFIX), false);
  assert.equal(matchesGlob(STATE_BRANCH, "omni-queue/**"), false);
  assert.equal(matchesGlob(candidateRef("release/v3.8.54", "b1", SHA_A), "omni-queue/**"), true);
});

test("ref naming is deterministic, unique per SHA and round-trips", () => {
  assert.equal(sanitizeBase("release/v3.8.54"), "release-v3.8.54");
  const ref = candidateRef("release/v3.8.54", batchIdFor(42), SHA_A);
  assert.equal(ref, `omni-queue/release-v3.8.54/b42-${"a".repeat(12)}`);
  assert.notEqual(ref, candidateRef("release/v3.8.54", "b42", SHA_B));
  assert.deepEqual(parseCandidateRef(`refs/heads/${ref}`), {
    sanitizedBase: "release-v3.8.54",
    id: `b42-${"a".repeat(12)}`,
    kind: "batch",
  });
  assert.equal(batchIdFor(42, 1), "b42-r1");
  const check = baseCheckRef("release/v3.8.54", SHA_B);
  assert.equal(parseCandidateRef(check).kind, "base-check");
  // An infra retry of a base check: same SHA, NEW ref, the SHA named once.
  const retry = baseCheckRef("release/v3.8.54", SHA_B, 1);
  assert.equal(retry, `omni-queue/release-v3.8.54/basecheck-${"b".repeat(12)}-r1`);
  assert.equal(parseCandidateRef(retry).kind, "base-check");
  assert.equal(baseCheckSha12(parseCandidateRef(check).id), "b".repeat(12));
  assert.equal(baseCheckSha12(parseCandidateRef(retry).id), "b".repeat(12));
  for (const id of [
    `basecheck-${"b".repeat(12)}-r1-${"b".repeat(12)}`,
    `basecheck-${"b".repeat(12)}-r0`,
    `basecheck-${"b".repeat(11)}`,
    `b1-${"b".repeat(12)}`,
  ]) {
    assert.equal(baseCheckSha12(id), null, id);
  }
  assert.throws(() => baseCheckRef("release/v3.8.54", SHA_B, -1));
  assert.equal(parseCandidateRef("release/v3.8.54"), null);
  assert.equal(parseCandidateRef("omni-queue/a/b/c"), null);
  assert.equal(stateFilePath("release/v3.8.54"), "state/release-v3.8.54.json");
  assert.equal(dashboardTitle("release/v3.8.54"), "🚦 omni-queue: release/v3.8.54");
});

test("a preflight id is pf<PR number>, with -r<n> for a repeat, and nothing else", () => {
  assert.equal(preflightIdFor(21345), "pf21345");
  assert.equal(preflightIdFor(21345, 1), "pf21345");
  // Attempt 2 is the one repeat after an infrastructure outcome.
  assert.equal(preflightIdFor(21345, 2), "pf21345-r1");
  assert.equal(preflightIdFor(1), "pf1");
  assert.equal(preflightIdFor(9999999, 10), "pf9999999-r9");
  for (const id of ["pf1", "pf21345", "pf21345-r1", "pf9999999", "pf9999999-r9"]) {
    assert.equal(isPreflightId(id), true, id);
    assert.match(id, PREFLIGHT_ID_RE);
  }
  for (const id of [
    "",
    "pf",
    "pf0",
    "pf021345",
    "pf12345678",
    "pf21345-r0",
    "pf21345-r10",
    "pf21345-r",
    "pf21345-r1-r1",
    "PF21345",
    "xpf21345",
    "pf21345x",
    "pf-21345",
    "pf2.5",
    " pf21345",
    "pf21345\n",
    // The id is the part of the ref before the SHA suffix, never the whole last segment.
    `pf21345-${"a".repeat(12)}`,
    null,
    undefined,
    21345,
    ["pf21345"],
  ]) {
    assert.equal(isPreflightId(id), false, JSON.stringify(id));
  }
  for (const [prNumber, attempt] of [
    [0],
    [-7],
    [2.5],
    ["21345"],
    [null],
    [undefined],
    [10000000],
    [21345, 0],
    [21345, 11],
    [21345, 1.5],
    [21345, "2"],
    [21345, null],
  ]) {
    assert.throws(
      () => preflightIdFor(prNumber, attempt),
      /invalid preflight id/,
      JSON.stringify([prNumber, attempt])
    );
  }
});

test("a preflight ref has the shape of a candidate ref", () => {
  const ref = candidateRef("release/v3.8.54", preflightIdFor(21345), SHA_A);
  assert.equal(ref, `omni-queue/release-v3.8.54/pf21345-${"a".repeat(12)}`);
  const repeat = candidateRef("release/v3.8.54", preflightIdFor(21345, 2), SHA_A);
  assert.equal(repeat, `omni-queue/release-v3.8.54/pf21345-r1-${"a".repeat(12)}`);
  for (const name of [ref, repeat]) {
    // One segment for the base and one for the id, under the candidate prefix: the trigger glob
    // of ci.yml and the ruleset of the queue's refs (omni-queue/**/*) cover it as they cover a
    // batch candidate, and the state branch stays outside.
    assert.equal(name.startsWith(CANDIDATE_PREFIX), true);
    assert.equal(name.split("/").length, 3);
    assert.equal(matchesGlob(name, "omni-queue/**"), true);
    assert.equal(matchesGlob(name, "omni-queue/**/*"), true);
    const parsed = parseCandidateRef(`refs/heads/${name}`);
    assert.equal(parsed.sanitizedBase, "release-v3.8.54");
    // The same kind as a batch candidate: candidate-base.mjs holds it to the rules of one.
    assert.equal(parsed.kind, "batch");
    // The id of the ref is the preflight id plus the SHA suffix every batch ref carries.
    assert.equal(isPreflightId(parsed.id.replace(/-[0-9a-f]{12}$/, "")), true, parsed.id);
  }
  assert.notEqual(ref, candidateRef("release/v3.8.54", preflightIdFor(21345), SHA_B));
});

test("no batch id and no base-check id is a preflight id, and no preflight id is one of them", () => {
  // Every batch id comes from batchIdFor and starts with "b"; a base check starts with
  // "basecheck-". Neither can be taken for a preflight, whatever the sequence or the retry.
  for (const seq of [0, 1, 9, 42, 21345, 9999999]) {
    for (const retry of [0, 1, 9, 12]) {
      const id = batchIdFor(seq, retry);
      assert.equal(isPreflightId(id), false, id);
      assert.equal(id.startsWith("b"), true, id);
    }
  }
  for (const retry of [0, 1, 12]) {
    const { id, kind } = parseCandidateRef(baseCheckRef("release/v3.8.54", SHA_B, retry));
    assert.equal(kind, "base-check");
    assert.equal(isPreflightId(id), false, id);
  }
  // The other way: a preflight id is never a batch id of batchIdFor nor a base-check id, so a
  // preflight ref is never read as a base check (which resolves to itself, with no trailer).
  for (const id of [preflightIdFor(1), preflightIdFor(21345), preflightIdFor(21345, 2)]) {
    assert.equal(id.startsWith("b"), false, id);
    assert.equal(baseCheckSha12(id), null, id);
    assert.equal(baseCheckSha12(`${id}-${"a".repeat(12)}`), null, id);
    const ref = candidateRef("release/v3.8.54", id, SHA_A);
    assert.notEqual(parseCandidateRef(ref).kind, "base-check", ref);
  }
});

test("unsafe names are refused", () => {
  for (const bad of ["", "../x", "release/v1 2", "a;b", ".hidden", "a..b"]) {
    assert.throws(() => sanitizeBase(bad), bad);
  }
  assert.throws(() => candidateRef("release/v1.0.0", "b1/x", SHA_A));
  assert.throws(() => candidateRef("release/v1.0.0", "b1", "nothex"));
  assert.throws(() => batchIdFor(-1));
  assert.throws(() => commentMarker("x y"));
  assert.equal(commentMarker("not-approver"), "<!-- omni-queue:not-approver -->");
});

test("merge message carries #N, title, author and parseable trailers", () => {
  const pr = {
    n: 123,
    head: SHA_A,
    title: "fix(sse): keep\nlength stops\r\nOmni-Queue-Base: " + SHA_B,
    author: "some-user",
    labeledAt: NOW,
  };
  const message = buildMergeMessage({ pr, base: "release/v3.8.54", baseSha: SHA_B, batchId: "b7" });
  const [subject] = message.split("\n");
  assert.match(subject, /^Merge PR #123: fix\(sse\): keep length stops /);
  assert.match(subject, /\(@some-user\)$/);
  assert.equal(subject.includes("\r"), false);
  assert.deepEqual(parseQueueTrailers(message), {
    pr: 123,
    head: SHA_A,
    author: "some-user",
    base: SHA_B,
    target: "release/v3.8.54",
    batch: "b7",
  });
  assert.equal(message.includes(TRAILERS.base), true);
  // A title cannot smuggle a trailer: only the last paragraph is parsed, and it is ours.
  assert.equal(parseQueueTrailers(`x\n\n${TRAILERS.base}: nothex`).base, undefined);
  assert.deepEqual(parseQueueTrailers("single paragraph only"), {});
});

test("titles are flattened and bounded", () => {
  assert.equal(sanitizeTitle("a\u0000b\tc\n\nd"), "a b c d");
  assert.equal(sanitizeTitle("x".repeat(300)).length, 200);
  assert.equal(sanitizeTitle(undefined), "");
});

test("state documents validate and keep a bounded history", () => {
  let state = initialState("release/v3.8.54", NOW);
  assert.deepEqual(validateState(state), []);
  for (let i = 0; i < HISTORY_LIMIT + 5; i++) {
    state = appendEvent(state, { at: NOW, type: "checks-green", batchId: `b${i}` });
  }
  assert.equal(state.history.length, HISTORY_LIMIT);
  assert.equal(state.history[0].batchId, "b5");
  assert.throws(() => appendEvent(state, { at: NOW, type: "nope" }));
  assert.deepEqual(validateState(state), []);

  const pr = { n: 1, head: SHA_A, title: "t", author: "u", labeledAt: NOW };
  const inFlight = {
    batchId: "b1",
    kind: "batch",
    candidateRef: candidateRef("release/v3.8.54", "b1", SHA_B),
    candidateSha: SHA_B,
    baseSha: SHA_A,
    treeSha: null,
    prs: [pr],
    stage: "testing",
    startedAt: NOW,
    attempts: 0,
    bisect: { rootBatchId: "b1", segments: [[pr]], culprits: [], landed: [], steps: 1 },
  };
  assert.deepEqual(validateState({ ...state, inFlight }), []);
  // timedOutRuns: absent in documents written before it existed; a count when present
  assert.deepEqual(validateState({ ...state, inFlight: { ...inFlight, timedOutRuns: 1 } }), []);
  for (const bad of [-1, 1.5, "1", null]) {
    assert.deepEqual(
      validateState({ ...state, inFlight: { ...inFlight, timedOutRuns: bad } }),
      ["inFlight.timedOutRuns"],
      String(bad)
    );
  }
  assert.ok(validateState({ ...state, inFlight: { ...inFlight, stage: "x" } }).length > 0);
  assert.ok(
    validateState({ ...state, inFlight: { ...inFlight, prs: [{ ...pr, head: "short" }] } }).length >
      0
  );
  assert.ok(validateState({ ...state, paused: { reason: "why", since: NOW, detail: "" } }).length);
  assert.ok(validateState({ ...state, version: 2 }).length > 0);
  assert.ok(validateState(null).length > 0);
  assert.ok(EVENT_TYPES.includes("would-land"));
});

test("state.alertedEpisodes is optional and holds at most 50 nonempty strings", () => {
  const state = initialState("release/v3.8.54");
  const keys = Array.from({ length: 50 }, (_, i) => `parked:b${i}`);
  assert.deepEqual(validateState(state), []);
  for (const alertedEpisodes of [[], keys]) {
    assert.deepEqual(validateState({ ...state, alertedEpisodes }), []);
  }
  for (const alertedEpisodes of [null, "parked:b1", [""], [1], [...keys, "parked:new"]]) {
    assert.deepEqual(validateState({ ...state, alertedEpisodes }), ["alertedEpisodes"]);
  }
});

test("state.batchWindow: absent in older documents; a positive integer when present", () => {
  const state = initialState("release/v3.8.54", NOW);
  assert.equal(Object.hasOwn(state, "batchWindow"), false);
  assert.deepEqual(validateState(state), [], "a state without it still loads");
  for (const ok of [1, 6, 12, 40]) {
    // 40: above any maxSize, still valid; the read clamps it (eligibility.currentBatchWindow)
    assert.deepEqual(validateState({ ...state, batchWindow: ok }), [], String(ok));
  }
  for (const bad of [0, -1, 2.5, "6", null, true]) {
    assert.deepEqual(validateState({ ...state, batchWindow: bad }), ["batchWindow"], String(bad));
  }
});

test("would-dequeue (shadow mode) is a history event the state document accepts", () => {
  assert.ok(EVENT_TYPES.includes("would-dequeue"));
  const state = initialState("release/v3.8.54", NOW);
  const event = { at: NOW, type: "would-dequeue", prs: [7], sha: SHA_A, detail: "base-conflict" };
  const next = appendEvent(state, event);
  assert.deepEqual(next.history, [event]);
  assert.deepEqual(validateState(next), []);
});

test("history events must carry prs as an array of PR numbers when they carry it at all", () => {
  const state = initialState("release/v3.8.54", NOW);
  const withEvent = (extra) => ({
    ...state,
    history: [{ at: NOW, type: "landed", batchId: "b1", ...extra }],
  });
  assert.deepEqual(validateState(withEvent({})), [], "prs absent");
  assert.deepEqual(validateState(withEvent({ prs: [] })), []);
  assert.deepEqual(validateState(withEvent({ prs: [123, 7] })), []);
  for (const prs of [{}, "123", null, [0], [-1], [1.5], ["12"], [12, null]]) {
    assert.deepEqual(validateState(withEvent({ prs })), ["history[]"], JSON.stringify(prs));
  }
});

test("preflight-red and preflight-infra are history events; preflight-pending and preflight-red are ineligibility reasons", () => {
  const state = initialState("release/v3.8.54", NOW);
  for (const type of ["preflight-red", "preflight-infra"]) {
    assert.ok(EVENT_TYPES.includes(type), type);
    const event = { at: NOW, type, batchId: "pf21345", prs: [21345], detail: "why" };
    assert.deepEqual(validateState(appendEvent(state, event)), [], type);
  }
  // A preflight-red names its failed checks in the structured field a checks-red uses.
  const red = {
    at: NOW,
    type: "preflight-red",
    batchId: "pf21345",
    prs: [21345],
    sha: SHA_A,
    failedChecks: [{ name: "Lint", conclusion: "failure" }],
    detail: `Lint; base ${SHA_B.slice(0, 12)}`,
  };
  assert.deepEqual(validateState(appendEvent(state, red)), []);
  // It also names the PR head the run tested and, when the same tick had already landed or blamed
  // that head, which of the two: both optional, each of one shape on every event type.
  for (const extra of [
    { head: SHA_B },
    { head: SHA_B, outcome: "landed" },
    { outcome: "culprit-found" },
  ]) {
    const event = { ...red, ...extra };
    assert.deepEqual(validateState(appendEvent(state, event)), [], JSON.stringify(extra));
    assert.deepEqual(validEventFields(event), event);
  }
  // A value this version does not write still loads (a rollback reads what a newer one wrote).
  assert.deepEqual(validateState(appendEvent(state, { ...red, outcome: "something-later" })), []);
  for (const extra of [
    { head: "0123456789ab" },
    { head: 1 },
    { head: null },
    { outcome: "" },
    { outcome: true },
  ]) {
    const [field] = Object.keys(extra);
    assert.deepEqual(
      validateState({ ...state, history: [{ ...red, ...extra }] }),
      ["history[]"],
      JSON.stringify(extra)
    );
    // The tick leaves such a field out rather than write an event that fails the save.
    assert.equal(field in validEventFields({ ...red, ...extra }), false, JSON.stringify(extra));
  }
  for (const code of ["preflight-pending", "preflight-red"]) {
    assert.ok(INELIGIBLE_REASONS.includes(code), code);
  }
  // The lifecycle and the counters, as this version writes them.
  assert.deepEqual([...PREFLIGHT_STATUSES], ["queued", "testing", "green", "red", "infra"]);
  assert.deepEqual(
    [...PREFLIGHT_STAT_KEYS],
    ["started", "green", "red", "infra", "expired", "abandoned", "falseRed", "caught", "missed"]
  );
});

test("state.preflight: absent in older documents; when present, entries of the documented shape, at most 200", () => {
  const state = initialState("release/v3.8.54", NOW);
  assert.equal(Object.hasOwn(state, "preflight"), false);
  assert.deepEqual(validateState(state), [], "a state without it still loads");
  const queued = { head: SHA_A, since: NOW, status: "queued", attempt: 1 };
  const testing = {
    ...queued,
    status: "testing",
    labeledAt: NOW,
    batchId: preflightIdFor(21345),
    candidateRef: candidateRef("release/v3.8.54", preflightIdFor(21345), SHA_B),
    candidateSha: SHA_B,
    baseSha: SHA_A,
    startedAt: NOW,
  };
  const red = {
    ...testing,
    status: "red",
    attempt: 2,
    decidedAt: NOW,
    failedChecks: [
      {
        name: "Lint",
        conclusion: "failure",
        htmlUrl: "https://github.com/acme/widgets/actions/runs/1/job/2",
      },
      { name: "Candidate Pre-flight (static)", conclusion: "failure" },
    ],
    error: "src/a.ts: 'x' is defined but never used",
  };
  const infra = { ...queued, status: "infra", decidedAt: NOW, why: "no verdict within 30 min" };
  const preflight = {
    21345: testing,
    21346: queued,
    21347: red,
    21348: infra,
    21349: { ...testing, status: "green", decidedAt: NOW },
  };
  assert.deepEqual(validateState({ ...state, preflight }), []);
  assert.deepEqual(validateState({ ...state, preflight: {} }), []);
  // Shape only, never a value: a status or an attempt this version does not write, and a field
  // it does not know, still load (after a rollback it reads what a newer version wrote).
  const later = { ...queued, status: "a-status-of-later-code", attempt: 3, laterField: [1] };
  assert.deepEqual(validateState({ ...state, preflight: { 1: later } }), []);

  const withEntry = (entry) => validateState({ ...state, preflight: { 21345: entry } });
  for (const [field, value] of [
    ["head", "short"],
    ["head", undefined],
    ["since", "yesterday"],
    ["since", undefined],
    ["status", ""],
    ["status", 5],
    ["status", undefined],
    ["attempt", 0],
    ["attempt", 1.5],
    ["attempt", "1"],
    ["attempt", undefined],
    ["labeledAt", 5],
    ["batchId", "../x"],
    ["batchId", 21345],
    ["candidateRef", "release/v3.8.54"],
    ["candidateSha", "short"],
    ["candidateSha", [SHA_B]],
    ["baseSha", "short"],
    ["startedAt", "soon"],
    ["decidedAt", 1],
    ["failedChecks", {}],
    ["failedChecks", [{ name: "Lint" }]],
    ["failedChecks", [{ name: "Lint", conclusion: "failure", htmlUrl: 5 }]],
    ["error", 5],
    ["why", []],
  ]) {
    assert.deepEqual(
      withEntry({ ...red, why: "a reason", [field]: value }),
      [`preflight[21345].${field}`],
      `${field}: ${JSON.stringify(value)}`
    );
  }
  for (const entry of [null, [], "testing", 1]) {
    assert.deepEqual(withEntry(entry), ["preflight[21345]"], JSON.stringify(entry));
  }
  // The key is a PR number a preflight id can name; the map is a map.
  for (const key of ["0", "01", "x", "-1", "1.5", "12345678"]) {
    assert.deepEqual(validateState({ ...state, preflight: { [key]: queued } }), ["preflight"], key);
  }
  for (const notMap of [[], null, "x", 1]) {
    assert.deepEqual(validateState({ ...state, preflight: notMap }), ["preflight"]);
  }
  const many = (count) =>
    Object.fromEntries(Array.from({ length: count }, (_, i) => [String(i + 1), queued]));
  assert.equal(PREFLIGHT_LIMIT, 200);
  assert.deepEqual(validateState({ ...state, preflight: many(200) }), []);
  assert.deepEqual(validateState({ ...state, preflight: many(201) }), ["preflight"]);
});

test("state.preflightStats: absent in older documents; when present, since and the nine counters", () => {
  const state = initialState("release/v3.8.54", NOW);
  assert.equal(Object.hasOwn(state, "preflightStats"), false);
  const stats = {
    since: NOW,
    started: 3,
    green: 1,
    red: 1,
    infra: 1,
    expired: 0,
    abandoned: 0,
    falseRed: 0,
    caught: 1,
    missed: 0,
  };
  assert.deepEqual(validateState({ ...state, preflightStats: stats }), []);
  assert.deepEqual(validateState({ ...state, preflightStats: { ...stats, later: "x" } }), []);
  assert.deepEqual(validateState({ ...state, preflightStats: { ...stats, since: "soon" } }), [
    "preflightStats.since",
  ]);
  for (const key of PREFLIGHT_STAT_KEYS) {
    for (const bad of [-1, 1.5, "1", null, undefined]) {
      assert.deepEqual(
        validateState({ ...state, preflightStats: { ...stats, [key]: bad } }),
        [`preflightStats.${key}`],
        `${key}: ${bad}`
      );
    }
  }
  for (const notStats of [[], null, "x", 1]) {
    assert.deepEqual(validateState({ ...state, preflightStats: notStats }), ["preflightStats"]);
  }
});

test("protected-surface globs match instruction files at any depth only", () => {
  const { protectedPaths } = loadConfig();
  for (const path of [
    "AGENTS.md",
    "open-sse/AGENTS.md",
    "CLAUDE.md",
    "docs/i18n/pt-BR/GEMINI.md",
    ".agents/skills/x/SKILL.md",
    ".claude/settings.json",
    "skills/omniroute/SKILL.md",
    "llm.txt",
    "docs/i18n/ar/llm.txt",
    ".github/copilot-instructions.md",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  for (const path of [
    "src/app/page.tsx",
    "docs/AGENTS.md.bak",
    "skills/omniroute/README.md",
    "config/quality/skill-templates/a.md",
    "notes/llm.txt.old",
    "MYAGENTS.md",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), false, path);
  }
});

test("protected-surface globs match the derived-refresh autoland guards", () => {
  const { protectedPaths } = loadConfig();
  for (const path of [
    "scripts/release/derived-refresh-autoland.mjs",
    "config/quality/derived-paths/new-family.json",
    "scripts/check/check-pr-derived-paths.mjs",
    "scripts/docs/freeTierProviderTable.mjs",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  for (const path of [
    "scripts/release/nested/derived-refresh-x.mjs",
    "scripts/docs/freeTierProviderTableOther.mjs",
    "config/quality/quality-baseline.json",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), false, path);
  }
});

test("approval contexts and bot identity", () => {
  assert.deepEqual(APPROVAL_CONTEXTS, {
    queue: "omni-queue/approval",
    protected: "omni-queue/protected-approval",
  });
  assert.deepEqual(botIdentity("omni-queue", 123), {
    name: "omni-queue[bot]",
    email: "123+omni-queue[bot]@users.noreply.github.com",
  });
});

test("gitexec keeps the token out of argv and redacts it from errors", () => {
  const token = "ghs_FAKE_TOKEN_FOR_TEST_1234567890";
  const env = authEnv(token);
  assert.equal(env.GIT_CONFIG_KEY_0, "http.https://github.com/.extraheader");
  assert.equal(env.GIT_CONFIG_VALUE_0.includes(token), false, "token is base64-encoded");
  assert.deepEqual(authEnv(undefined), {});

  const dir = mkdtempSync(join(tmpdir(), "omni-queue-git-"));
  try {
    const git = createGit({ cwd: dir, token });
    git.out(["init", "-q"]);
    assert.equal(git.run(["rev-parse", "--is-inside-work-tree"]).stdout.trim(), "true");
    const failed = git.run(["rev-parse", "--verify", token], { allowFail: true });
    assert.notEqual(failed.code, 0);
    assert.equal(failed.stderr.includes(token), false);
    assert.throws(
      () => git.out(["rev-parse", "--verify", token]),
      (err) => err instanceof GitError && !err.message.includes(token)
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("gitexec: Git and its children receive neither the tick's tokens nor its alert secrets", () => {
  const secrets = {
    OMNI_QUEUE_TOKEN: "ghs_app_token_in_the_tick_env",
    OMNI_QUEUE_LAND_TOKEN: "ghp_land_token_in_the_tick_env",
    OMNI_QUEUE_ALERT_EMAIL_TO: "alerts@example.invalid",
    OMNI_QUEUE_SMTP_USER: "sender@example.invalid",
    OMNI_QUEUE_SMTP_APP_PASSWORD: "fake-app-password",
  };
  const names = Object.keys(secrets);
  const saved = Object.fromEntries(names.map((name) => [name, process.env[name]]));
  Object.assign(process.env, secrets);
  const dir = mkdtempSync(join(tmpdir(), "omni-queue-git-env-"));
  try {
    // A shell alias prints the environment git hands its child processes.
    const dump = (git, opts) => git.out(["-c", "alias.envdump=!env", "envdump"], opts).split("\n");
    for (const git of [
      createGit({ cwd: dir, token: "ghs_x" }),
      createGit({ cwd: dir, env: { OMNI_QUEUE_TOKEN: "from-env-option" } }),
    ]) {
      for (const lines of [dump(git), dump(git, { env: { OMNI_QUEUE_LAND_TOKEN: "per-call" } })]) {
        assert.ok(lines.length > 3, "the environment was printed");
        assert.ok(lines.some((l) => l.startsWith("GIT_TERMINAL_PROMPT=")));
        for (const name of names) {
          assert.ok(!lines.some((l) => l.startsWith(`${name}=`)), `${name} reached git`);
        }
      }
    }
    const authed = dump(createGit({ cwd: dir, token: "ghs_x" }));
    assert.ok(
      authed.some((l) => l.startsWith("GIT_CONFIG_VALUE_0=")),
      "auth still travels"
    );
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    rmSync(dir, { recursive: true, force: true });
  }
});

test("titles cannot carry GitHub skip markers into the candidate's head commit", () => {
  for (const title of [
    "fix: thing [skip ci]",
    "fix: thing [CI SKIP]",
    "fix: thing [ no ci ]",
    "fix: thing [skip actions]",
    "fix: thing [actions skip]",
    "fix: thing [skipci]",
  ]) {
    const flat = sanitizeTitle(title);
    assert.doesNotMatch(
      flat,
      /\[\s*(skip\s*ci|ci\s*skip|no\s*ci|skip\s*actions|actions\s*skip)\s*\]/i
    );
    const message = buildMergeMessage({
      pr: { n: 9, head: SHA_A, title, author: "u", labeledAt: NOW },
      base: "release/v3.8.54",
      baseSha: SHA_B,
      batchId: "b1",
    });
    assert.doesNotMatch(message, /\[\s*(skip|ci|no|actions)[^\]]*\]/i, title);
    assert.doesNotMatch(message, /^skip-checks\s*:/im, title);
  }
  assert.equal(sanitizeTitle("feat: [skip ci] x"), "feat: (skip ci) x");
  assert.equal(sanitizeTitle("docs: [skipping] tests"), "docs: [skipping] tests");
});

test("protected globs also match paths that contain a newline (fail closed)", () => {
  const { protectedPaths } = loadConfig();
  assert.equal(isProtectedPath("x\ny/AGENTS.md", protectedPaths), true);
  assert.equal(isProtectedPath(".claude/a\nb", protectedPaths), true);
  assert.equal(matchesGlob("src/a\nb.ts", "src/*.ts"), true);
  assert.equal(matchesGlob("src/a/b.ts", "src/*.ts"), false);
});

test("validateState accepts legacy pauses and validates automatic probes and their schedule", () => {
  const state = initialState("release/v3.8.54", NOW);
  state.paused = { reason: "error", since: NOW, detail: "waiting", baseSha: null, issue: null };
  assert.deepEqual(validateState(state), []);
  const auto = { probe: "retry", attempts: 1, nextProbeAt: "2026-11-13T12:10:00.000Z" };
  for (const probe of [
    "retry",
    "land-credential",
    "land-token-present",
    "queue-refs-protected",
    "withdrawals-empty",
  ]) {
    state.paused.auto = { ...auto, probe };
    assert.deepEqual(validateState(state), [], probe);
  }
  for (const invalid of [
    null,
    [],
    { ...auto, probe: "unknown" },
    { ...auto, attempts: 0 },
    { ...auto, attempts: 1.5 },
    { ...auto, attempts: "1" },
    { ...auto, nextProbeAt: "tomorrow" },
    { ...auto, nextProbeAt: "2026-11-13" },
  ]) {
    state.paused.auto = invalid;
    assert.ok(validateState(state).includes("paused.auto"), JSON.stringify(invalid));
  }
  state.paused = { ...state.paused, reason: "manual", auto };
  assert.ok(validateState(state).includes("paused.auto"), "a manual pause must stay manual");
});

test("workflowRunIdOfJobUrl reads the run id of a job's html_url, and nothing else", () => {
  const repo = "https://github.com/cheaper-inference/OmniRoute";
  assert.equal(
    workflowRunIdOfJobUrl(`${repo}/actions/runs/46926653953/job/143648698430`),
    46926653953
  );
  // A check run created through the Checks API, the run page itself, a foreign shape: none.
  for (const url of [
    `${repo}/runs/143648698430`,
    `${repo}/actions/runs/46926653953`,
    `${repo}/actions/runs/46926653953/job/`,
    `${repo}/actions/runs/0x1/job/2`,
    `${repo}/actions/runs/99999999999999999999/job/2`,
    "not a url",
    "",
    null,
    undefined,
    42,
  ]) {
    assert.equal(workflowRunIdOfJobUrl(url), null, String(url));
  }
});

test("root-hint event and optional state fields validate by shape", () => {
  const base = "release/v3.8.56";
  const state = initialState(base, NOW);
  state.rootHintStats = {
    since: NOW,
    reds: 0,
    hinted: 2,
    culpritNamed: 0,
    culpritUnnamed: 0,
    namedLanded: 0,
  };
  const fields = {
    batchId: "b1",
    prs: [1, 2],
    named: [3],
    checks: ["Static"],
    paths: ["src/a.ts"],
  };
  state.history.push({ type: "root-hint", at: NOW, ...fields });
  // Validation does not prove attribution, correlate counters, or require a new field on old states.
  assert.deepEqual(validateState(initialState(base, NOW)), []);
  assert.deepEqual(validateState(state), []);
  const bad = structuredClone(state);
  bad.history[0].paths = [42];
  bad.rootHintStats.culpritNamed = -1;
  assert.deepEqual(validateState(bad).sort(), ["history[]", "rootHintStats.culpritNamed"]);
});

test("root hint statistics accept only true and shadow as explicit modes", () => {
  const state = initialState("release/v3.8.56", NOW);
  const stats = {
    since: NOW,
    reds: 0,
    hinted: 0,
    culpritNamed: 0,
    culpritUnnamed: 0,
    namedLanded: 0,
  };
  for (const mode of [true, "shadow"]) {
    state.rootHintStats = { ...stats, mode };
    assert.deepEqual(validateState(state), []);
  }
  for (const mode of [false, "typo", null, 1]) {
    state.rootHintStats = { ...stats, mode };
    assert.deepEqual(validateState(state), ["rootHintStats.mode"]);
  }
});

test("parked root hint evidence is either an overflow marker or up to 50 full paths of 1024 characters", () => {
  const base = "release/v3.8.56";
  const state = initialState(base, NOW);
  const baseSha = "a".repeat(40);
  const evidence = {
    checks: ["Static"],
    annotations: Array.from({ length: 50 }, (_, i) => ({
      check: "Static",
      path: String(i).padStart(1024, "a"),
    })),
  };
  const parked = {
    batchId: "b1",
    candidateSha: "b".repeat(40),
    prs: [],
    signatures: [],
    bisect: null,
    rootHintEvidence: evidence,
  };
  state.inFlight = {
    batchId: "basecheck-aaaaaaaaaaaa",
    kind: "base-check",
    candidateRef: baseCheckRef(base, baseSha),
    candidateSha: baseSha,
    baseSha,
    treeSha: null,
    prs: [],
    stage: "testing",
    startedAt: NOW,
    attempts: 0,
    bisect: null,
    pendingRed: parked,
  };
  assert.deepEqual(validateState(state), []);
  parked.rootHintEvidence = { overflow: true };
  assert.deepEqual(validateState(state), []);
  for (const invalid of [
    null,
    { overflow: false },
    { overflow: true, ...evidence },
    { ...evidence, checks: [] },
    { ...evidence, annotations: [...evidence.annotations, evidence.annotations[0]] },
    { ...evidence, annotations: [{ check: "Static", path: "x".repeat(1025) }] },
    { ...evidence, annotations: [{ check: "Other", path: "src/a.ts" }] },
    { ...evidence, annotations: [{ check: "Static", path: "" }] },
  ]) {
    parked.rootHintEvidence = invalid;
    assert.deepEqual(validateState(state), ["inFlight.pendingRed.rootHintEvidence"]);
  }
});
