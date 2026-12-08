// M14 on the dashboard: the suspects of the newest checks-red event of the bisection in flight,
// as one plain line (a hint: nothing acts on it, nobody is mentioned).
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { initialState } from "../../../scripts/merge-queue/contracts.mjs";
import { renderDashboard } from "../../../scripts/merge-queue/dashboard.mjs";

const sha = (seed) => createHash("sha1").update(seed).digest("hex");
const BASE = "release/v3.8.55";
const NOW = "2026-11-29T10:42:00Z";
const live = { ...loadConfig(), mode: "live" };
const pr = (n) => ({ n, head: sha(`h${n}`), title: `PR ${n}`, author: `dev${n}`, labeledAt: NOW });
const SUSPECT = {
  job: "Unit Tests (3/8)",
  rule: "R2",
  prs: [22],
  evidence: "changes the test: tests/unit/widget.test.ts",
};
const LINE =
  "- Suspects: #22 (rule R2: changes the test: tests/unit/widget.test.ts) in Unit Tests \\(3/8\\)";

function render({ history, bisect = true, landed = [] }) {
  const cand = sha("cand");
  return renderDashboard({
    base: BASE,
    state: {
      ...initialState(BASE, "2026-11-29T10:00:00Z"),
      history,
      inFlight: {
        batchId: "b9",
        kind: "batch",
        candidateRef: `omni-queue/release-v3.8.55/b9-${cand.slice(0, 12)}`,
        candidateSha: cand,
        baseSha: sha("base"),
        treeSha: null,
        prs: [pr(21)],
        stage: "testing",
        startedAt: "2026-11-29T10:40:00Z",
        attempts: 0,
        bisect: bisect
          ? {
              rootBatchId: "b8",
              segments: [[pr(21)], [pr(22)]],
              culprits: [],
              landed,
              steps: 1,
            }
          : null,
      },
    },
    queue: [],
    config: live,
    now: NOW,
    runUrl: null,
  });
}

const at = (minute) => `2026-11-29T10:${String(minute).padStart(2, "0")}:00Z`;
const started = (batchId, extra = {}) => ({ at: at(1), type: "batch-started", batchId, ...extra });
const red = (batchId, suspects) => ({
  at: at(2),
  type: "checks-red",
  batchId,
  prs: [21, 22],
  ...(suspects ? { suspects } : {}),
});

test("a bisection in flight shows the suspects of its root batch's checks-red, on one line", () => {
  const body = render({
    history: [
      started("b8", { kind: "root" }),
      red("b8", [SUSPECT]),
      started("b9", { kind: "segment", root: "b8" }),
    ],
  });
  assert.ok(body.includes(`\n${LINE}\n`), body);
  assert.ok(body.indexOf(LINE) > body.indexOf("**Bisection** of `b8`"));
});

test("the newest checks-red of the bisection decides: a segment red that names nobody hides the line", () => {
  const body = render({
    history: [
      started("b8", { kind: "root" }),
      red("b8", [SUSPECT]),
      started("b9", { kind: "segment", root: "b8" }),
      red("b9", []),
    ],
  });
  assert.doesNotMatch(body, /Suspects:/);
  const segment = render({
    history: [
      started("b8", { kind: "root" }),
      red("b8", []),
      started("b9", { kind: "segment", root: "b8" }),
      red("b9", [{ ...SUSPECT, prs: [21], rule: "R1", evidence: "cited: AGENTS.md" }]),
    ],
  });
  assert.match(
    segment,
    /^- Suspects: #21 \(rule R1: cited: AGENTS\.md\) in Unit Tests \\\(3\/8\\\)$/m
  );
});

test("no line without a bisection, for another bisection's red, or for a red without suspects", () => {
  const history = [started("b8", { kind: "root" }), red("b8", [SUSPECT])];
  assert.doesNotMatch(render({ history, bisect: false }), /Suspects:/);
  assert.doesNotMatch(render({ history: [started("b5"), red("b5", [SUSPECT])] }), /Suspects:/);
  assert.doesNotMatch(render({ history: [started("b8"), red("b8")] }), /Suspects:/);
});

test("the line mentions nobody and carries no markup: job, rule and evidence are escaped", () => {
  const body = render({
    history: [
      started("b8", { kind: "root" }),
      red("b8", [
        {
          job: "Lint @team",
          rule: "R1 <b>",
          prs: [22, 23],
          evidence: "cited: @octocat/[x](https://evil.example) <img>",
        },
      ]),
    ],
  });
  const line = body.split("\n").find((l) => l.startsWith("- Suspects:"));
  assert.ok(line, body);
  assert.ok(line.startsWith("- Suspects: #22, #23 (rule R1 &lt;b&gt;: cited: "), line);
  assert.doesNotMatch(line, /@(?!&#8203;)/);
  assert.doesNotMatch(line, /<|https:\/\//);
});

test("a PR that landed already in the bisection (a green segment) is left out of the line", () => {
  const history = [
    started("b8", { kind: "root" }),
    red("b8", [{ ...SUSPECT, prs: [21, 22] }]),
    started("b9", { kind: "segment", root: "b8" }),
  ];
  const both = render({ history });
  assert.match(both, /^- Suspects: #21, #22 \(rule R2/m);
  const one = render({ history, landed: [21] });
  assert.match(one, /^- Suspects: #22 \(rule R2/m);
  assert.doesNotMatch(render({ history, landed: [21, 22] }), /Suspects:/);
});
