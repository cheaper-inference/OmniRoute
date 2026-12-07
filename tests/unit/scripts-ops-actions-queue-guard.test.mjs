import assert from "node:assert/strict";
import { test } from "node:test";

import { parseArgs, runGuard } from "../../scripts/ops/actions-queue-guard.mjs";

const repoArgs = ["--repo", "owner/repo"];
const requestedPath = "repos/owner/repo/actions/runs?status=requested&per_page=100";
const pendingPath = "repos/owner/repo/actions/runs?status=pending&per_page=100";
const waitingPath = "repos/owner/repo/actions/runs?status=waiting&per_page=100";
const queuedPath = "repos/owner/repo/actions/runs?status=queued&per_page=100";
const activePath = "repos/owner/repo/actions/runs?status=in_progress&per_page=100";
const listCalls = [
  ["api", requestedPath],
  ["api", pendingPath],
  ["api", waitingPath],
  ["api", queuedPath],
  ["api", activePath],
];
const jobsPath = (id) => `repos/owner/repo/actions/runs/${id}/jobs?per_page=100`;
const list = (runs = [], count = runs.length) => ({ total_count: count, workflow_runs: runs });
const jobs = (...statuses) => ({ jobs: statuses.map((status) => ({ status })) });
const completeJobs = (...statuses) => ({ ...jobs(...statuses), total_count: statuses.length });
const ordinaryRuns = (count, firstId = 100) =>
  Array.from({ length: count }, (_, index) => ({
    id: firstId + index,
    head_branch: `feat/other-${firstId + index}`,
  }));

function candidate(id, status = "queued") {
  return {
    id,
    head_branch: `omni-queue/candidate-${id}`,
    name: "CI",
    status,
    created_at: new Date(Date.UTC(2026, 11, 6, 0, id)).toISOString(),
  };
}

async function invoke(args, responses = {}) {
  const calls = [];
  const out = [];
  const err = [];
  const fixtures = {
    view: { nameWithOwner: "owner/repo" },
    [requestedPath]: list(),
    [pendingPath]: list(),
    [waitingPath]: list(),
    [queuedPath]: list(),
    [activePath]: list(),
    ...responses,
  };
  const run = async (argv) => {
    calls.push(argv);
    const response = fixtures[argv[1]];
    if (response instanceof Error) throw response;
    return typeof response === "string" ? response : JSON.stringify(response);
  };
  const exit = await runGuard(args, run, {
    stdout: (message) => out.push(message),
    stderr: (message) => err.push(message),
  });
  return { calls, out, err, exit };
}

test("requests all five statuses in life-cycle order within the request budget", async (t) => {
  const ids = [1, 2, 3, 4, 5, 6, 7];
  const responses = {
    [activePath]: list(ids.map((id) => candidate(id, "in_progress"))),
    ...Object.fromEntries(ids.map((id) => [jobsPath(id), completeJobs("completed")])),
  };
  const actionsCalls = [...listCalls, ...ids.slice(0, 6).map((id) => ["api", jobsPath(id)])];
  await t.test("12 calls with repository lookup", async () => {
    const { calls } = await invoke([], responses);
    assert.equal(calls.length, 12);
    assert.deepEqual(calls, [["repo", "view", "--json", "nameWithOwner"], ...actionsCalls]);
  });
  await t.test("11 calls with an explicit repository", async () => {
    const { calls } = await invoke(repoArgs, responses);
    assert.equal(calls.length, 11);
    assert.deepEqual(calls, actionsCalls);
  });
});

test("waits for candidates seen only in an earlier not-started list", async (t) => {
  const cases = [
    ["requested", requestedPath],
    ["pending", pendingPath],
    ["waiting", waitingPath],
  ];
  for (const [status, path] of cases) {
    await t.test(status, async () => {
      const result = await invoke(repoArgs, {
        [path]: list([candidate(1)]),
        [jobsPath(1)]: completeJobs(),
      });
      assert.equal(result.exit, 3);
      assert.deepEqual(result.out, [
        `wait: candidate run 1 on omni-queue/candidate-1 is ${status}`,
      ]);
      assert.deepEqual(result.calls, [...listCalls, ["api", jobsPath(1)]]);
    });
  }
});

test("waits for a queued candidate with an empty jobs page and includes its jobs in JSON", async () => {
  const result = await invoke([...repoArgs, "--json"], {
    [queuedPath]: list([candidate(1)]),
    [jobsPath(1)]: completeJobs(),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(JSON.parse(result.out[0]), {
    verdict: "wait",
    queuedRuns: 1,
    inProgressRuns: 0,
    candidateRuns: [
      {
        id: 1,
        branch: "omni-queue/candidate-1",
        workflow: "CI",
        status: "queued",
        jobs: { queued: 0, in_progress: 0, completed: 0 },
      },
    ],
    reason: "candidate run 1 on omni-queue/candidate-1 is queued",
  });
});

test("rejects run lists whose length disagrees with the total or page size", async (t) => {
  const cases = [
    ["queued", queuedPath, 9, 1, 9],
    ["in_progress", activePath, 1, 0, 1],
    ["queued", queuedPath, 0, 10, 0],
    ["in_progress", activePath, 150, 99, 100],
  ];
  for (const [status, path, total, length, expected] of cases) {
    await t.test(`${status} reports ${total} and returns ${length}`, async () => {
      const result = await invoke(repoArgs, { [path]: list(ordinaryRuns(length), total) });
      assert.equal(result.exit, 3);
      assert.deepEqual(result.out, [
        `wait: could not read ${status} workflow runs: expected ${expected} workflow runs, received ${length}`,
      ]);
    });
  }
});

test("rejects jobs pages with missing, invalid or understated totals", async (t) => {
  const invalidTotal = "missing or invalid total_count";
  const cases = [
    ["missing", jobs("completed"), invalidTotal],
    ["null", { ...jobs("completed"), total_count: null }, invalidTotal],
    ["string", { ...jobs("completed"), total_count: "1" }, invalidTotal],
    ["false", { ...jobs("completed"), total_count: false }, invalidTotal],
    ["negative", { ...jobs("completed"), total_count: -1 }, invalidTotal],
    [
      "smaller than the array",
      { ...jobs("completed"), total_count: 0 },
      "total_count is smaller than jobs array length",
    ],
  ];
  for (const [label, payload, reason] of cases) {
    await t.test(label, async () => {
      const result = await invoke(repoArgs, {
        [activePath]: list([candidate(1, "in_progress")]),
        [jobsPath(1)]: payload,
      });
      assert.equal(result.exit, 3);
      assert.deepEqual(result.out, [`wait: could not read jobs for candidate run 1: ${reason}`]);
    });
  }
});

test("requires a readable branch and identifies candidates by their repository", async (t) => {
  for (const branch of [null, undefined, "", 1]) {
    await t.test(`head_branch is ${JSON.stringify(branch)}`, async () => {
      const result = await invoke(repoArgs, {
        [activePath]: list([{ id: 1, head_branch: branch }]),
      });
      assert.equal(result.exit, 3);
      assert.deepEqual(result.out, [
        "wait: could not read candidate workflow runs: run 1 has no readable head_branch",
      ]);
    });
  }
  const run = { ...candidate(1, "in_progress"), head_branch: "omni-queue/x" };
  const cases = [
    ["a fork is skipped", { full_name: "fork/repo" }, 0, false],
    ["the same repository is matched case-insensitively", { full_name: "Owner/REPO" }, 3, true],
    ["missing repository metadata still identifies a candidate", undefined, 3, true],
  ];
  for (const [label, headRepository, exit, isCandidate] of cases) {
    await t.test(label, async () => {
      const result = await invoke([...repoArgs, "--json"], {
        [activePath]: list([{ ...run, head_repository: headRepository }]),
        [jobsPath(1)]: completeJobs("queued"),
      });
      assert.equal(result.exit, exit);
      const verdict = JSON.parse(result.out[0]);
      assert.equal(verdict.reason, isCandidate ? "1 candidate jobs queued in omni-queue/x" : null);
      assert.equal(verdict.candidateRuns.length, isCandidate ? 1 : 0);
      assert.equal(
        result.calls.some(([, path]) => path === jobsPath(1)),
        isCandidate
      );
    });
  }
});

test("counts all not-started jobs as queued and rejects unknown job statuses", async (t) => {
  for (const status of ["waiting", "pending", "requested"]) {
    await t.test(status, async () => {
      const result = await invoke([...repoArgs, "--json"], {
        [activePath]: list([candidate(1, "in_progress")]),
        [jobsPath(1)]: completeJobs(status),
      });
      assert.equal(result.exit, 3);
      const verdict = JSON.parse(result.out[0]);
      assert.equal(verdict.reason, "1 candidate jobs queued in omni-queue/candidate-1");
      assert.deepEqual(verdict.candidateRuns[0].jobs, { queued: 1, in_progress: 0, completed: 0 });
    });
  }
  await t.test("unknown status is omitted from the error", async () => {
    const unknown = "unexpected-job-status";
    const result = await invoke(repoArgs, {
      [activePath]: list([candidate(1, "in_progress")]),
      [jobsPath(1)]: completeJobs(unknown),
    });
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [
      "wait: could not read jobs for candidate run 1: unknown job status",
    ]);
    assert.ok(![...result.out, ...result.err].join("\n").includes(unknown));
  });
});

test("applies the limit to the sum of the not-started lists", async (t) => {
  await t.test("10 runs across three statuses blocks the batch", async () => {
    const result = await invoke([...repoArgs, "--max-queued-runs", "10", "--json"], {
      [requestedPath]: list(ordinaryRuns(4)),
      [pendingPath]: list(ordinaryRuns(3, 200)),
      [queuedPath]: list(ordinaryRuns(3, 300)),
    });
    assert.equal(result.exit, 3);
    const verdict = JSON.parse(result.out[0]);
    assert.equal(verdict.queuedRuns, 10);
    assert.equal(verdict.reason, "10 queued runs (limit 10)");
  });
  await t.test("9 runs across four statuses is below the limit", async () => {
    const result = await invoke(repoArgs, {
      [requestedPath]: list(ordinaryRuns(4)),
      [pendingPath]: list(ordinaryRuns(3, 200)),
      [waitingPath]: list(ordinaryRuns(1, 300)),
      [queuedPath]: list(ordinaryRuns(1, 400)),
    });
    assert.equal(result.exit, 0);
    assert.deepEqual(result.out, [
      "go: 9 queued runs, 0 in progress, 0 candidate runs, 0 candidate jobs queued",
    ]);
  });
});

test("reports the number of candidate runs seen as a lower bound", async () => {
  const ids = [1, 2, 3, 4, 5, 6, 7];
  const result = await invoke(repoArgs, {
    [activePath]: list(ids.map((id) => candidate(id, "in_progress"))),
    ...Object.fromEntries(ids.slice(0, 6).map((id) => [jobsPath(id), completeJobs("completed")])),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: at least 7 candidate runs seen, only 6 read"]);
});

test("returns go below the default limit and uses exact gh argument arrays", async () => {
  const result = await invoke([], {
    [queuedPath]: list([...ordinaryRuns(8), candidate(1)]),
    [activePath]: list([candidate(1, "in_progress")]),
    [jobsPath(1)]: completeJobs("in_progress", "completed"),
  });
  assert.equal(result.exit, 0);
  assert.deepEqual(result.out, [
    "go: 9 queued runs, 1 in progress, 1 candidate runs, 0 candidate jobs queued",
  ]);
  assert.deepEqual(result.err, []);
  assert.deepEqual(result.calls, [
    ["repo", "view", "--json", "nameWithOwner"],
    ["api", "repos/owner/repo/actions/runs?status=requested&per_page=100"],
    ["api", "repos/owner/repo/actions/runs?status=pending&per_page=100"],
    ["api", "repos/owner/repo/actions/runs?status=waiting&per_page=100"],
    ["api", "repos/owner/repo/actions/runs?status=queued&per_page=100"],
    ["api", "repos/owner/repo/actions/runs?status=in_progress&per_page=100"],
    ["api", "repos/owner/repo/actions/runs/1/jobs?per_page=100"],
  ]);
});

for (const count of [10, 11]) {
  test(`returns wait with ${count} queued runs at or above the default limit`, async () => {
    const result = await invoke(repoArgs, { [queuedPath]: list(ordinaryRuns(count)) });
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [`wait: ${count} queued runs (limit 10)`]);
    assert.deepEqual(result.calls, listCalls);
  });
}

test("honors a custom limit", async () => {
  const args = [...repoArgs, "--max-queued-runs", "12"];
  assert.equal(parseArgs(args).maxQueuedRuns, 12);
  const below = await invoke(args, { [queuedPath]: list(ordinaryRuns(11)) });
  assert.equal(below.exit, 0);
  const atLimit = await invoke(args, { [queuedPath]: list(ordinaryRuns(12)) });
  assert.equal(atLimit.exit, 3);
  assert.deepEqual(atLimit.out, ["wait: 12 queued runs (limit 12)"]);
});

test("names the branch when a candidate only in the in_progress list has queued jobs", async () => {
  const result = await invoke(repoArgs, {
    [activePath]: list([candidate(2, "in_progress")]),
    [jobsPath(2)]: completeJobs("queued", "completed", "queued"),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: 2 candidate jobs queued in omni-queue/candidate-2"]);
  assert.deepEqual(result.calls, [...listCalls, ["api", jobsPath(2)]]);
});

test("reads only the six oldest candidates and returns wait when a seventh is unread", async () => {
  const result = await invoke([], {
    [queuedPath]: list([candidate(7), candidate(3), candidate(5), candidate(1)]),
    [activePath]: list([
      candidate(6, "in_progress"),
      candidate(4, "in_progress"),
      candidate(2, "in_progress"),
    ]),
    ...Object.fromEntries(
      [1, 2, 3, 4, 5, 6].map((id) => [jobsPath(id), completeJobs("completed")])
    ),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: at least 7 candidate runs seen, only 6 read"]);
  assert.deepEqual(result.calls, [
    ["repo", "view", "--json", "nameWithOwner"],
    ...listCalls,
    ...[1, 2, 3, 4, 5, 6].map((id) => ["api", jobsPath(id)]),
  ]);
});

test("waits when the run count shows candidates could be hidden beyond the first page", async () => {
  const result = await invoke(repoArgs, { [activePath]: list(ordinaryRuns(100), 101) });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, [
    "wait: could not read all in_progress workflow runs: only the first 100 requested",
  ]);
  assert.deepEqual(result.calls, listCalls);
});

const unreadable = [
  [
    "gh throws",
    { [queuedPath]: new Error("raw stderr with sensitive content") },
    "queued workflow runs: gh command failed",
  ],
  [
    "bad JSON",
    { [activePath]: "<html>sensitive content</html>" },
    "in_progress workflow runs: invalid JSON",
  ],
  [
    "missing total_count",
    { [queuedPath]: { workflow_runs: [] } },
    "queued workflow runs: missing or invalid total_count",
  ],
  [
    "workflow_runs is not an array",
    { [activePath]: { total_count: 0, workflow_runs: {} } },
    "in_progress workflow runs: missing or invalid workflow_runs array",
  ],
  [
    "jobs is not an array",
    {
      [queuedPath]: list([candidate(1)]),
      [jobsPath(1)]: { total_count: 0, jobs: {} },
    },
    "jobs for candidate run 1: missing or invalid jobs array",
  ],
  [
    "jobs page is incomplete",
    {
      [queuedPath]: list([candidate(1)]),
      [jobsPath(1)]: { ...completeJobs(...Array(100).fill("completed")), total_count: 101 },
    },
    "jobs for candidate run 1: jobs page is incomplete",
  ],
];

for (const [label, responses, reason] of unreadable) {
  test(`returns wait with a sanitized reason when ${label}`, async () => {
    const result = await invoke(repoArgs, responses);
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [`wait: could not read ${reason}`]);
    assert.deepEqual(result.err, []);
  });
}

test("outputs one JSON object and deduplicates a run seen in both statuses", async () => {
  const result = await invoke([...repoArgs, "--json"], {
    [queuedPath]: list([{ ...candidate(1), name: "Earlier CI" }]),
    [activePath]: list([candidate(1, "in_progress")]),
    [jobsPath(1)]: completeJobs("completed", "in_progress"),
  });
  assert.equal(result.exit, 0);
  assert.deepEqual(result.calls, [...listCalls, ["api", jobsPath(1)]]);
  assert.equal(result.out.length, 1);
  assert.deepEqual(JSON.parse(result.out[0]), {
    verdict: "go",
    queuedRuns: 1,
    inProgressRuns: 1,
    candidateRuns: [
      {
        id: 1,
        branch: "omni-queue/candidate-1",
        workflow: "CI",
        status: "in_progress",
        jobs: { queued: 0, in_progress: 1, completed: 1 },
      },
    ],
    reason: null,
  });
});

test("outputs null for unread counts and retains the sanitized reason in JSON", async () => {
  const result = await invoke([...repoArgs, "--json"], { [activePath]: "{bad json" });
  assert.equal(result.exit, 3);
  assert.equal(result.out.length, 1);
  assert.deepEqual(JSON.parse(result.out[0]), {
    verdict: "wait",
    queuedRuns: 0,
    inProgressRuns: null,
    candidateRuns: [],
    reason: "could not read in_progress workflow runs: invalid JSON",
  });
});

for (const [label, inputs, error] of [
  ["an unknown flag", [["--unknown"]], /^unknown argument/],
  [
    "an invalid limit",
    [
      ["--max-queued-runs", "0"],
      ["--max-queued-runs", "-1"],
      ["--max-queued-runs", "1.5"],
      ["--max-queued-runs", "1e2"],
      ["--max-queued-runs", "10\n"],
      ["--max-queued-runs"],
    ],
    /^--max-queued-runs must be a positive integer/,
  ],
  [
    "an invalid repository",
    [
      ["--repo", "owner/no/slash"],
      ["--repo", "owner/repo;printf"],
      ["--repo", "owner/repo\n"],
      ["--repo"],
    ],
    /^--repo must be owner\/repo/,
  ],
]) {
  test(`returns usage error 2 for ${label} without calling gh`, async () => {
    for (const args of inputs) {
      const result = await invoke(args);
      assert.equal(result.exit, 2);
      assert.deepEqual(result.calls, []);
      assert.deepEqual(result.out, []);
      assert.equal(result.err.length, 1);
      assert.match(result.err[0], error);
      assert.match(result.err[0], /Usage: node scripts\/ops\/actions-queue-guard\.mjs/);
      assert.match(
        result.err[0],
        /At most 5 list requests \+ 6 job pages \+ 1 repository lookup \(12 total, or 11 with --repo\)/
      );
    }
  });
}
