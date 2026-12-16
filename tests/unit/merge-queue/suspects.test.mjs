// M14: suspected culprits of a red candidate, as a hint (scripts/merge-queue/suspects.mjs).
// The fixture holds the 12 red jobs of the offline measurement (2026-11-25..29): 8 jobs of 6
// culprit PRs and 4 controls (b36 flaky, b37 base red twice, b80 infrastructure). The ladder
// R1 → R2 → R3s → R4 must give the measured verdict on each: 7 culprits named alone, b58/integ
// silent, the controls silent, nobody accused wrongly.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  EVIDENCE_MAX_CHARS,
  EXCERPT_MAX_CHARS,
  SUSPECT_BUDGET,
  SuspectBudgetError,
  buildRouteIndex,
  collectSuspects,
  extractExcerpt,
  isRepoTestPath,
  literalTargets,
  parseFailure,
  routeLiterals,
  scopedSource,
  suspectsForJob,
} from "../../../scripts/merge-queue/suspects.mjs";

const FIXTURE = JSON.parse(
  readFileSync(new URL("./fixtures/suspects-cases.json", import.meta.url), "utf8")
);

/** A fixture source back to its text: the segments at their lines, every other line blank. */
function sourceText({ lines, segments }) {
  const out = new Array(lines).fill("");
  for (const segment of segments) {
    segment.text.split("\n").forEach((line, i) => {
      out[segment.line - 1 + i] = line;
    });
  }
  return out.join("\n");
}

function batchOf(id) {
  const batch = FIXTURE.batches[id];
  return {
    prs: batch.prs,
    sources: new Map(Object.entries(batch.sources).map(([file, s]) => [file, sourceText(s)])),
    appFiles: batch.appRoutes ?? [],
  };
}

function verdict(result, culprit) {
  const accused = result?.prs ?? [];
  if (!accused.length) return "silence";
  if (culprit === null) return "accuses";
  if (!accused.includes(culprit)) return "wrong";
  return accused.length === 1 ? "hit" : "ambiguous";
}

function ladderOf(job) {
  const batch = batchOf(job.batch);
  const parsed = parseFailure(job.excerpt);
  return suspectsForJob({ job: job.job, parsed }, batch.prs, {
    sources: batch.sources,
    routes: buildRouteIndex(batch.appFiles),
  });
}

test("the fixture holds the 12 measured jobs: 8 of culprits, 4 controls", () => {
  assert.equal(FIXTURE.jobs.length, 12);
  assert.equal(FIXTURE.jobs.filter((j) => j.culprit !== null).length, 8);
  assert.deepEqual(
    FIXTURE.jobs.filter((j) => j.culprit === null).map((j) => j.id),
    ["b36/unit", "b37/unit1", "b37/unit5", "b80/fqg"]
  );
});

for (const job of FIXTURE.jobs) {
  test(`${job.id}: the ladder gives the measured verdict (${job.expected?.rule ?? "silence"})`, () => {
    const result = ladderOf(job);
    if (job.expected === null) {
      assert.equal(result, null);
      return;
    }
    assert.equal(result.rule, job.expected.rule);
    assert.deepEqual(result.prs, job.expected.prs);
    assert.equal(result.job, job.job);
    assert.ok(result.evidence.length > 0 && result.evidence.length <= EVIDENCE_MAX_CHARS);
  });
}

test("over the 12 jobs: 7 culprits named alone, b58/integ and the 4 controls silent, 0 wrong", () => {
  const verdicts = Object.fromEntries(
    FIXTURE.jobs.map((j) => [j.id, verdict(ladderOf(j), j.culprit)])
  );
  assert.deepEqual(verdicts, {
    "b43/unit": "hit",
    "b43/fqg": "hit",
    "b58/unit": "hit",
    "b58/integ": "silence",
    "b64/lint": "hit",
    "b64/fqg": "hit",
    "b75/integ": "hit",
    "b89/e2e": "hit",
    "b36/unit": "silence",
    "b37/unit1": "silence",
    "b37/unit5": "silence",
    "b80/fqg": "silence",
  });
  const rules = Object.fromEntries(FIXTURE.jobs.map((j) => [j.id, ladderOf(j)?.rule ?? null]));
  assert.deepEqual(rules, {
    "b43/unit": "R2",
    "b43/fqg": "R2",
    "b58/unit": "R1",
    "b58/integ": null,
    "b64/lint": "R1",
    "b64/fqg": "R2",
    "b75/integ": "R3s",
    "b89/e2e": "R4",
    "b36/unit": null,
    "b37/unit1": null,
    "b37/unit5": null,
    "b80/fqg": null,
  });
});

test("the evidence says what matched, in a few words", () => {
  const evidence = (id) => ladderOf(FIXTURE.jobs.find((j) => j.id === id)).evidence;
  assert.equal(evidence("b58/unit"), "cited: AGENTS.md");
  assert.equal(evidence("b43/unit"), "changes the test: tests/unit/merge-queue/workflows.test.mjs");
  assert.equal(
    evidence("b75/integ"),
    "tests/integration/integration-wiring.test.ts names " +
      "src/app/(dashboard)/dashboard/combos/page.tsx"
  );
  assert.match(
    evidence("b89/e2e"),
    /^tests\/e2e\/api-keys-flow\.spec\.ts opens \/dashboard\/api-manager: src\/app\//
  );
});

// ───────────────────────────── the job log ─────────────────────────────

test("extractExcerpt keeps the failure, its error lines and the ##[error] tail, not the passes", () => {
  const ts = "2026-11-26T00:00:54.2514486Z ";
  const log = [
    `${ts}▶ suite`,
    `${ts}  ✔ passes (1ms)`,
    `${ts}  ✖ widget renders its label (2.1ms)`,
    `${ts}    AssertionError: expected 'a' to equal 'b'`,
    `${ts}        at file:///home/runner/work/OmniRoute/OmniRoute/tests/unit/widget.test.ts:12:3`,
    `${ts}  ✔ another pass (1ms)`,
    `${ts}\u001b[31m✖ failing tests:\u001b[0m`,
    `${ts}test at tests/unit/widget.test.ts:1:1`,
    `${ts}✖ widget renders its label (2.1ms)`,
    `${ts}##[error]Process completed with exit code 1.`,
  ].join("\n");
  const excerpt = extractExcerpt(log);
  assert.doesNotMatch(excerpt, /passes|another pass|2026-11-26T/);
  assert.match(excerpt, /✖ widget renders its label/);
  assert.match(excerpt, /AssertionError/);
  assert.match(excerpt, /##\[error\]Process completed/);
  const parsed = parseFailure(excerpt);
  assert.deepEqual(parsed.tests, [
    { file: "tests/unit/widget.test.ts", titles: ["widget renders its label"], lines: [12] },
  ]);
});

test("extractExcerpt: an Azure error document (log gone) gives nothing; the excerpt is capped from its end", () => {
  assert.equal(extractExcerpt('<?xml version="1.0"?><Error><Code>BlobNotFound</Code></Error>'), "");
  const many = Array.from({ length: 5000 }, (_, i) => `✖ test number ${i} failed here (1ms)`).join(
    "\n"
  );
  const excerpt = extractExcerpt(many);
  assert.ok(excerpt.length <= EXCERPT_MAX_CHARS);
  assert.match(excerpt, /test number 4999/);
});

test("parseFailure reads a Playwright failure: spec, line and title (retry dropped), not the passing progress lines", () => {
  const parsed = parseFailure(
    [
      "[3/9] [chromium] › tests/e2e/ok.spec.ts:5:3 › passes",
      "  1) [chromium] › tests/e2e/keys.spec.ts:205:7 › API keys › opens the modal (retry #1) ",
      "    Error: expect(locator).toBeVisible() failed",
    ].join("\n")
  );
  assert.deepEqual(parsed.tests, [
    { file: "tests/e2e/keys.spec.ts", titles: ["API keys › opens the modal"], lines: [205] },
  ]);
});

test("parseFailure cites repository paths and root files, never the failing test itself", () => {
  const parsed = parseFailure(
    [
      "✖ tests/unit/docs.test.ts (3ms)",
      "  Error: docs/diagrams/a.svg is stale (run scripts/docs/gen.mjs); see AGENTS.md.",
      "    at (file:///home/runner/work/OmniRoute/OmniRoute/tests/unit/docs.test.ts:9:1)",
      "    at node:internal/test_runner/harness:124",
    ].join("\n")
  );
  assert.deepEqual(
    parsed.tests.map((t) => t.file),
    ["tests/unit/docs.test.ts"]
  );
  for (const cited of ["docs/diagrams/a.svg", "scripts/docs/gen.mjs", "AGENTS.md"]) {
    assert.ok(parsed.cited.includes(cited), `${cited} in ${parsed.cited}`);
  }
  assert.ok(!parsed.cited.includes("tests/unit/docs.test.ts"));
  assert.ok(!parsed.cited.some((c) => c.startsWith("node")));
});

test("the text readers stay linear on hostile input (no backtracking blow-up)", () => {
  const hostile = [
    "a".repeat(200_000),
    "/".repeat(200_000),
    ".".repeat(200_000),
    ":1".repeat(100_000),
    `✖ ${" ".repeat(100_000)}x`,
    `"/${"a/".repeat(50_000)}`,
    `test at ${"a:".repeat(50_000)}1:1`,
  ].join("\n");
  const started = Date.now();
  parseFailure(extractExcerpt(hostile));
  parseFailure(hostile);
  routeLiterals(hostile);
  literalTargets("tests/x.test.ts", hostile);
  assert.ok(Date.now() - started < 5000, "parsed within 5 s");
});

// ───────────────────────────── literals and routes ─────────────────────────────

test("literalTargets reads path literals, import specifiers (aliases) and template directories", () => {
  const code = [
    'import { x } from "@/lib/x";',
    'const doc = readFileSync(join(root, "docs", "ops/OMNI_QUEUE.md"), "utf8");',
    "const each = `docs/i18n/${locale}/README.md`;",
    'const sibling = new URL("../fixtures/a.json", import.meta.url);',
  ].join("\n");
  const targets = literalTargets("tests/unit/a.test.ts", code);
  for (const t of ["src/lib/x", "docs/ops/OMNI_QUEUE.md", "docs/i18n", "tests/fixtures/a.json"]) {
    assert.ok(targets.has(t), `${t} in ${[...targets]}`);
  }
});

test("routeLiterals: a URL path after a quote, a backtick or }, up to its longest valid prefix", () => {
  const code = [
    'await page.goto("/dashboard/api-manager");',
    "await page.goto(`${base}/dashboard/combos?tab=1`);",
    'const api = "/api/v1.json";',
    'const none = "/ x";',
    'fetch("/api/keys/");',
  ].join("\n");
  assert.deepEqual(routeLiterals(code), [
    "/dashboard/api-manager",
    "/dashboard/combos",
    "/api",
    "/api/keys",
  ]);
});

test("buildRouteIndex skips route groups and matches dynamic segments", () => {
  const index = buildRouteIndex([
    "src/app/(dashboard)/dashboard/api-manager/page.tsx",
    "src/app/api/webhooks/[id]/route.ts",
    "src/app/(dashboard)/dashboard/api-manager/KeyModal.tsx",
  ]);
  assert.deepEqual(index.resolve("/dashboard/api-manager"), [
    "src/app/(dashboard)/dashboard/api-manager",
  ]);
  assert.deepEqual(index.resolve("/api/webhooks/42"), ["src/app/api/webhooks/[id]"]);
  assert.equal(
    index.nearest("src/app/(dashboard)/dashboard/api-manager/parts/Row.tsx"),
    "src/app/(dashboard)/dashboard/api-manager"
  );
  assert.equal(index.nearest("src/lib/x.ts"), null);
});

// ───────────────────────────── collectSuspects: reads and budget ─────────────────────────────

/** Readers over one fixture batch that count every call. */
function readersFor(batchId, logs) {
  const batch = batchOf(batchId);
  const calls = { logs: [], sources: [], appTree: 0 };
  return {
    calls,
    prs: batch.prs,
    readLog: async (job) => {
      calls.logs.push(job.id);
      return logs.get(job.id);
    },
    readSource: async (file) => {
      calls.sources.push(file);
      return batch.sources.get(file) ?? null;
    },
    readAppFiles: async () => {
      calls.appTree += 1;
      return batch.appFiles;
    },
  };
}

function jobsOf(batchId) {
  const jobs = FIXTURE.jobs.filter((j) => j.batch === batchId);
  return {
    jobs: jobs.map((j, i) => ({ id: 1000 + i, name: j.job })),
    logs: new Map(jobs.map((j, i) => [1000 + i, j.excerpt])),
  };
}

test("collectSuspects over each measured batch gives the ladder's verdicts, reading only what it needs", async () => {
  for (const batchId of Object.keys(FIXTURE.batches)) {
    const { jobs, logs } = jobsOf(batchId);
    const r = readersFor(batchId, logs);
    const { suspects, reads } = await collectSuspects({ jobs, ...r });
    const expected = FIXTURE.jobs
      .filter((j) => j.batch === batchId && j.expected)
      .map((j) => ({ job: j.job, rule: j.expected.rule, prs: j.expected.prs }));
    assert.deepEqual(
      suspects.map(({ job, rule, prs }) => ({ job, rule, prs })),
      expected,
      batchId
    );
    assert.equal(reads.logs, jobs.length, batchId);
    assert.equal(r.calls.logs.length, jobs.length, batchId);
    assert.equal(reads.sources, r.calls.sources.length, batchId);
    assert.equal(reads.appTree, r.calls.appTree, batchId);
  }
});

test("collectSuspects reads no source when R1 or R2 already answers, and the src/app tree only for a silent spec", async () => {
  const b64 = jobsOf("b64");
  const r64 = readersFor("b64", b64.logs);
  await collectSuspects({ jobs: b64.jobs, ...r64 });
  assert.deepEqual(r64.calls.sources, []);
  assert.equal(r64.calls.appTree, 0);

  const b89 = jobsOf("b89");
  const r89 = readersFor("b89", b89.logs);
  const { suspects } = await collectSuspects({ jobs: b89.jobs, ...r89 });
  assert.deepEqual(r89.calls.sources, ["tests/e2e/api-keys-flow.spec.ts"]);
  assert.equal(r89.calls.appTree, 1);
  assert.equal(suspects[0].rule, "R4");
});

test("collectSuspects: the job's annotations are read with its log", async () => {
  const r = readersFor("b58", new Map([[1, ""]]));
  const { suspects } = await collectSuspects({
    jobs: [
      { id: 1, name: "Unit Tests (3/8)", annotations: "Test failed twice::AGENTS.md is stale" },
    ],
    ...r,
  });
  assert.deepEqual(
    suspects.map((s) => [s.rule, s.prs]),
    [["R1", [21358]]]
  );
});

test("collectSuspects refuses more jobs or more sources than the budget, before reading them", async () => {
  const r = readersFor("b58", new Map());
  const jobs = Array.from({ length: SUSPECT_BUDGET.jobs + 1 }, (_, i) => ({
    id: i + 1,
    name: `J${i}`,
  }));
  await assert.rejects(collectSuspects({ jobs, ...r }), SuspectBudgetError);
  assert.deepEqual(r.calls.logs, []);

  const failing = Array.from({ length: 3 }, (_, i) => `✖ tests/unit/t${i}.test.ts (1ms)`).join(
    "\n"
  );
  const r2 = readersFor("b58", new Map([[1, failing]]));
  await assert.rejects(
    collectSuspects({ jobs: [{ id: 1, name: "Unit Tests (1/8)" }], ...r2, budget: { sources: 2 } }),
    /3 test sources, more than 2/
  );
  assert.deepEqual(r2.calls.sources, []);
});

test("collectSuspects throws when a reader throws, and when the time limit passes", async () => {
  const r = readersFor("b58", new Map());
  await assert.rejects(
    collectSuspects({
      jobs: [{ id: 1, name: "Unit Tests (1/8)" }],
      ...r,
      readLog: async () => {
        throw new Error("GET /actions/jobs/1/logs → 404");
      },
    }),
    /404/
  );
  await assert.rejects(
    collectSuspects({
      jobs: [{ id: 1, name: "Unit Tests (1/8)" }],
      ...r,
      readLog: () => new Promise(() => {}),
      budget: { timeoutMs: 20 },
    }),
    /no answer within 20 ms/
  );
});

// ───────────────────────────── bounded work (review of M14) ─────────────────────────────

const MIB = 1024 * 1024;
const fill = (unit, bytes) => unit.repeat(Math.ceil(bytes / unit.length)).slice(0, bytes);

/**
 * Runs `fn` and fails when it costs 1 s of CPU or more (the deadline cannot stop synchronous
 * work). CPU time, not wall time, and the best of up to 3 runs: other test files running at the
 * same time must not fail it, while a quadratic blow-up (seconds to minutes) still does.
 */
function underOneSecond(name, fn) {
  let best = Number.POSITIVE_INFINITY;
  let value;
  for (let run = 0; run < 3 && best >= 1000; run++) {
    const started = process.cpuUsage();
    value = fn();
    const used = process.cpuUsage(started);
    best = Math.min(best, (used.user + used.system) / 1000);
  }
  assert.ok(best < 1000, `${name}: ${best.toFixed(0)} ms of CPU`);
  return value;
}

test("hostile text: every reader stays under a second on the largest input it can get", () => {
  const log = (unit) => fill(unit, MIB); // the tail readJobLogTail keeps
  for (const [name, unit] of [
    ["fail lines", "✖ x (1ms)\n"],
    ["##[error] lines", "##[error]x\n"],
    ["playwright failure lines", "  1) [c] › a\n"],
    ["ansi soup", "\u001b[1;2;3 "],
  ]) {
    underOneSecond(`excerpt: ${name}`, () => extractExcerpt(log(unit)));
  }
  for (const [name, unit] of [
    ["one › line", " a.spec.ts:1:1 › "],
    ["location chain", "a.test.ts:1:"],
    ["test at lines", "test at a.test.ts:1:1\n✖ t (1ms)\n"],
    ["slashes", "a/"],
    ["root files", "A.md "],
  ]) {
    underOneSecond(`parse 1 MiB: ${name}`, () => parseFailure(fill(unit, MIB)));
  }
  const parsed = underOneSecond("parse: one 64 KiB › line", () =>
    parseFailure(fill(" a.spec.ts:1:1 › ", 64 * 1024))
  );
  assert.ok(parsed.tests[0].titles.length <= 20);
});

test("hostile annotations: 4 lines of 64 KiB go through collectSuspects within its time limit", async () => {
  const annotations = Array.from(
    { length: 4 },
    (_, i) => `${fill(" a.spec.ts:1:1 › ", 64 * 1024)} v${i}`
  ).join("\n");
  const started = performance.now();
  await collectSuspects({
    jobs: [{ id: 1, name: "E2E", annotations }],
    prs: [{ number: 1, files: ["x.ts"] }],
    readLog: async () => "",
    readSource: async () => null,
    readAppFiles: async () => [],
    budget: { timeoutMs: 1000 },
  });
  assert.ok(performance.now() - started < 1000);
});

test("the rules stay linear in the PRs' files: 10 PRs of 3,000 files against many citations and a large source", () => {
  const prs = Array.from({ length: 10 }, (_, k) => ({
    number: k + 1,
    files: Array.from({ length: 3000 }, (_, i) => `src/pr${k}/f${i}.ts`),
  }));
  let cited = "";
  for (let i = 0; cited.length < 64 * 1024; i++) cited += `src/x${i}/f.ts /home/w/src/y${i}.ts `;
  const many = parseFailure(cited);
  underOneSecond("R1", () => suspectsForJob({ job: "j", parsed: many }, prs, { only: ["R1"] }));
  let source = "";
  for (let i = 0; source.length < 256 * 1024; i++) source += `const x${i} = 'src/lib/m${i}.ts';\n`;
  const test1 = { tests: [{ file: "tests/unit/a.test.ts", titles: [], lines: [] }], cited: [] };
  const sources = new Map([["tests/unit/a.test.ts", source]]);
  underOneSecond("R3s, 256 KiB source", () =>
    suspectsForJob({ job: "j", parsed: test1 }, prs, { sources, only: ["R3s"] })
  );
  // realistic: a 119 KiB test that names a file of the last PR
  const realistic = source.slice(0, 119 * 1024) + "\nimport x from '../../src/pr9/f2999.ts';\n";
  const found = underOneSecond("R3s, 119 KiB test", () =>
    suspectsForJob({ job: "j", parsed: test1 }, prs, {
      sources: new Map([["tests/unit/a.test.ts", realistic]]),
      only: ["R3s"],
    })
  );
  assert.deepEqual(found.prs, [10]);
  // R1 still matches an absolute path by its repository tail
  const tail = parseFailure("Error at /home/runner/x/src/pr3/f7.ts:1:1");
  assert.deepEqual(suspectsForJob({ job: "j", parsed: tail }, prs, { only: ["R1"] }).prs, [4]);
});

// ───────────────────────────── what may be read ─────────────────────────────

test("isRepoTestPath: only a relative, normalized test path inside the repository", () => {
  for (const ok of ["tests/unit/a.test.ts", "tests/e2e/k.spec.ts", "src/x/__tests__/y.test.mjs"]) {
    assert.equal(isRepoTestPath(ok), true, ok);
  }
  for (const bad of [
    "../../../../orgs/cheaper-inference/x.test.ts",
    "tests/../../x.test.ts",
    "/abs/x.test.ts",
    "tests//a.test.ts",
    "./tests/a.test.ts",
    "tests\\a.test.ts",
    "tests/unit/a.ts",
    "",
    null,
  ]) {
    assert.equal(isRepoTestPath(bad), false, String(bad));
  }
});

test("collectSuspects never reads a test path from the log that leaves the repository", async () => {
  const log = [
    "✖ failing tests:",
    "",
    "test at ../../../../orgs/cheaper-inference/x.test.ts:1:1",
    "✖ t (1ms)",
    "  boom",
    "##[error]Process completed with exit code 1.",
  ].join("\n");
  const r = readersFor("b58", new Map([[1, log]]));
  const { suspects, skipped } = await collectSuspects({ jobs: [{ id: 1, name: "U" }], ...r });
  assert.deepEqual(r.calls.sources, []);
  assert.deepEqual(suspects, []);
  assert.match(skipped.join("; "), /1 test path\(s\) outside the repository not read/);
});

test("a src/app tree that cannot be read skips R4 only: what R1, R2 and R3s found is kept", async () => {
  const b89 = jobsOf("b89");
  const b64 = jobsOf("b64");
  const jobs = [...b89.jobs, { id: 2000, name: "Lint" }];
  const logs = new Map([...b89.logs, [2000, b64.logs.get(b64.jobs[0].id)]]);
  const r = readersFor("b89", logs);
  r.prs = [...r.prs, ...FIXTURE.batches.b64.prs];
  const { suspects, skipped } = await collectSuspects({
    jobs,
    ...r,
    readAppFiles: async () => {
      throw new Error("listTreeFiles: GitHub truncated the tree of src/app");
    },
  });
  assert.deepEqual(
    suspects.map((s) => [s.job, s.rule]),
    [["Lint", "R1"]]
  );
  assert.match(skipped.join("; "), /src\/app not read, R4 skipped: .*truncated/);
});

// ───────────────────────────── the deadline ends every read ─────────────────────────────

test("past the deadline: the read in flight is aborted and settles before collectSuspects returns; no read starts after", async () => {
  const events = [];
  const jobs = [
    { id: 1, name: "A" },
    { id: 2, name: "B" },
  ];
  const slowLog = (job, { signal, timeoutMs }) =>
    new Promise((resolve, reject) => {
      events.push(`start ${job.id} (${timeoutMs <= 40 ? "time left" : "too long"})`);
      const timer = setTimeout(() => {
        events.push(`end ${job.id}`);
        resolve("");
      }, 200);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        events.push(`aborted ${job.id}`);
        reject(signal.reason);
      });
    });
  await assert.rejects(
    collectSuspects({
      jobs,
      prs: [{ number: 1, files: [] }],
      readLog: slowLog,
      readSource: async () => null,
      readAppFiles: async () => [],
      budget: { timeoutMs: 40 },
    }),
    /no answer within 40 ms/
  );
  const atReturn = [...events];
  await new Promise((resolve) => setTimeout(resolve, 300));
  assert.deepEqual(atReturn, ["start 1 (time left)", "aborted 1"]);
  assert.deepEqual(events, atReturn, "nothing started or ended after the return");
});

test("hostile sources: literals, scoping and routes stay under a second of CPU on a 1 MiB source", () => {
  for (const [name, unit] of [
    ["quotes", "'a/b' "],
    ["join((((", "join("],
    ["join('a','b') many", "join('a','b');"],
    ["backticks", "\x60a/b/${x}"],
    ["escapes", "\\"],
  ]) {
    underOneSecond(`literals: ${name}`, () =>
      literalTargets("tests/unit/a.test.ts", fill(unit, MIB))
    );
  }
  underOneSecond("scopedSource: titles x blocks", () =>
    scopedSource(fill("test('a');\n", MIB), {
      lines: [],
      titles: Array.from({ length: 20 }, (_, i) => `nope${i}`),
    })
  );
  underOneSecond("routes: many openers", () => routeLiterals(fill("'/a", MIB)));
  underOneSecond("routes: '/a/a/a", () => routeLiterals(`'${fill("/a", MIB)}`));
});

test("collectSuspects leaves out a test source longer than it reads, rather than reading it cut", async () => {
  const r = readersFor("b75", jobsOf("b75").logs);
  const { jobs } = jobsOf("b75");
  const big = "x".repeat(256 * 1024 + 1);
  const { suspects, skipped } = await collectSuspects({
    jobs,
    ...r,
    readSource: async () => big,
  });
  assert.deepEqual(suspects, [], "no R3s on a source that is not read");
  assert.match(skipped.join("; "), /tests\/integration\/integration-wiring\.test\.ts over 262144/);
});
