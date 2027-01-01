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
const jobs = (...statuses) => ({
  jobs: statuses.map((status, index) => ({ id: index + 1, status })),
});
const completeJobs = (...statuses) => ({ ...jobs(...statuses), total_count: statuses.length });
const ordinaryRuns = (count, status, firstId = 100) =>
  Array.from({ length: count }, (_, index) => ({
    id: firstId + index,
    head_branch: `feat/other-${firstId + index}`,
    status,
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
        [path]: list([candidate(1, status)]),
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
    unlistedRuns: 0,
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

test("counts a run missing from a list as a queued run", async (t) => {
  const go = (queued, active, unlisted) =>
    `go: ${queued} queued runs, ${active} in progress, 0 candidate runs, 0 candidate jobs queued, ${unlisted} runs missing from the lists`;
  const cases = [
    ["queued", queuedPath, 9, 6, 0, go(9, 0, 3)],
    ["in_progress", activePath, 28, 27, 0, go(0, 28, 1)],
    ["in_progress", activePath, 28, 19, 0, go(0, 28, 9)],
    ["queued", queuedPath, 10, 6, 3, "wait: 10 queued runs (limit 10)"],
    [
      "in_progress",
      activePath,
      28,
      18,
      3,
      "wait: 0 queued runs and 10 in-progress runs missing from the list (limit 10)",
    ],
  ];
  for (const [status, path, total, length, exit, message] of cases) {
    await t.test(`${status} reports ${total} and returns ${length}`, async () => {
      const result = await invoke(repoArgs, { [path]: list(ordinaryRuns(length, status), total) });
      assert.deepEqual(result.out, [message]);
      assert.equal(result.exit, exit);
    });
  }
  await t.test("queued runs and missing in-progress runs add up", async () => {
    const result = await invoke([...repoArgs, "--json"], {
      [queuedPath]: list(ordinaryRuns(6, "queued"), 8),
      [activePath]: list(ordinaryRuns(20, "in_progress", 300), 22),
    });
    assert.equal(result.exit, 3);
    const { queuedRuns, inProgressRuns, unlistedRuns, reason } = JSON.parse(result.out[0]);
    assert.deepEqual([queuedRuns, inProgressRuns, unlistedRuns], [8, 22, 4]);
    assert.equal(reason, "8 queued runs and 2 in-progress runs missing from the list (limit 10)");
  });
});

test("uses the length of a run list that is longer than its total", async () => {
  const below = await invoke(repoArgs, { [queuedPath]: list(ordinaryRuns(9, "queued"), 8) });
  assert.deepEqual(below.out, [
    "go: 9 queued runs, 0 in progress, 0 candidate runs, 0 candidate jobs queued",
  ]);
  const at = await invoke(repoArgs, { [queuedPath]: list(ordinaryRuns(10, "queued"), 0) });
  assert.equal(at.exit, 3);
  assert.deepEqual(at.out, ["wait: 10 queued runs (limit 10)"]);
});

test("still waits for a listed candidate when its list is missing a run", async () => {
  const result = await invoke(repoArgs, {
    [activePath]: list([candidate(1, "in_progress")], 2),
    [jobsPath(1)]: completeJobs("queued"),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: 1 candidate jobs queued in omni-queue/candidate-1"]);
});

test("rejects run lists that are larger than the page size or cut at it", async (t) => {
  await t.test("larger than the page size", async () => {
    const result = await invoke(repoArgs, {
      [activePath]: list(ordinaryRuns(101, "in_progress")),
    });
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [
      "wait: could not read in_progress workflow runs: runs page is larger than the page size",
    ]);
  });
  await t.test("cut at the page size with a run missing", async () => {
    const result = await invoke(repoArgs, {
      [activePath]: list(ordinaryRuns(99, "in_progress"), 150),
    });
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [
      "wait: could not read all in_progress workflow runs: only the first 100 requested",
    ]);
  });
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

test("rejects a jobs page larger than the page size", async () => {
  const { exit, out } = await invoke(repoArgs, {
    [activePath]: list([candidate(1, "in_progress")]),
    [jobsPath(1)]: completeJobs(...Array(101).fill("completed")),
  });
  assert.deepEqual(
    { exit, out },
    {
      exit: 3,
      out: [
        "wait: could not read jobs for candidate run 1: jobs page is larger than the page size",
      ],
    }
  );
});

test("rejects a repeated job ID within one jobs page", async () => {
  const job = { id: 42, status: "completed" };
  const { exit, out } = await invoke(repoArgs, {
    [activePath]: list([candidate(1, "in_progress")]),
    [jobsPath(1)]: { total_count: 2, jobs: [job, job] },
  });
  assert.deepEqual(
    { exit, out },
    {
      exit: 3,
      out: ["wait: could not read jobs for candidate run 1: job 42 listed twice"],
    }
  );
});

test("rejects jobs without a positive safe integer ID", async (t) => {
  const cases = [
    ["missing job ID", { status: "completed" }],
    ["non-integer job ID", { id: 1.5, status: "completed" }],
  ];
  for (const [label, job] of cases) {
    await t.test(label, async () => {
      const { exit, out } = await invoke(repoArgs, {
        [activePath]: list([candidate(1, "in_progress")]),
        [jobsPath(1)]: { total_count: 1, jobs: [job] },
      });
      assert.deepEqual(
        { exit, out },
        {
          exit: 3,
          out: ["wait: could not read jobs for candidate run 1: missing or invalid job id"],
        }
      );
    });
  }
});

test("returns go for a full page of 100 distinct completed jobs", async () => {
  const result = await invoke(repoArgs, {
    [activePath]: list([candidate(1, "in_progress")]),
    [jobsPath(1)]: completeJobs(...Array(100).fill("completed")),
  });
  assert.equal(result.exit, 0);
  assert.deepEqual(result.out, [
    "go: 0 queued runs, 1 in progress, 1 candidate runs, 0 candidate jobs queued",
  ]);
});

test("requires a readable branch and identifies candidates by branch prefix", async (t) => {
  for (const branch of [null, undefined, "", 1]) {
    await t.test(`head_branch is ${JSON.stringify(branch)}`, async () => {
      const result = await invoke(repoArgs, {
        [activePath]: list([{ id: 1, head_branch: branch, status: "in_progress" }]),
      });
      assert.equal(result.exit, 3);
      assert.deepEqual(result.out, [
        "wait: could not read candidate workflow runs: run 1 has no readable head_branch",
      ]);
    });
  }
  const run = { ...candidate(1, "in_progress"), head_branch: "omni-queue/x" };
  const cases = [
    ["a fork still identifies a candidate", { full_name: "fork/repo" }, 3, true],
    ["repository name casing still identifies a candidate", { full_name: "Owner/REPO" }, 3, true],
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

test("keeps a candidate when the same run is later listed on another branch", async () => {
  const repository = { full_name: "owner/repo" };
  const run = { ...candidate(1), head_branch: "omni-queue/x1", head_repository: repository };
  const result = await invoke(repoArgs, {
    [queuedPath]: list([run]),
    [activePath]: list([{ ...run, head_branch: "feat/x1", status: "in_progress" }]),
    [jobsPath(1)]: completeJobs("queued"),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: 1 candidate jobs queued in omni-queue/x1"]);
  assert.deepEqual(result.calls, [...listCalls, ["api", jobsPath(1)]]);
});

test("keeps a candidate when --repo is an alias for its repository", async () => {
  const alias = "diegosouzapw/OmniRoute";
  const repository = { id: 42, full_name: "cheaper-inference/OmniRoute" };
  const activeAliasPath = activePath.replace("owner/repo", alias);
  const jobsAliasPath = jobsPath(1).replace("owner/repo", alias);
  const listResponses = Object.fromEntries(
    listCalls.map(([, path]) => [path.replace("owner/repo", alias), list()])
  );
  const result = await invoke(["--repo", alias], {
    ...listResponses,
    [activeAliasPath]: list([
      { ...candidate(1, "in_progress"), repository, head_repository: repository },
    ]),
    [jobsAliasPath]: completeJobs("queued"),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: 1 candidate jobs queued in omni-queue/candidate-1"]);
  assert.deepEqual(result.calls, [
    ...listCalls.map(([command, path]) => [command, path.replace("owner/repo", alias)]),
    ["api", jobsAliasPath],
  ]);
});

test("rejects runs whose reported status does not match the list", async (t) => {
  const cases = [
    ["candidate reports queued in in_progress", candidate(1), "1"],
    ["ordinary run reports queued in in_progress", ordinaryRuns(1, "queued")[0], "100"],
    ["candidate has no status", { ...candidate(1), status: undefined }, "1"],
    [
      "ordinary run has a non-string status and invalid ID",
      { id: "unreadable-id", head_branch: "feat/other", status: 42 },
      "<unknown>",
    ],
  ];
  for (const [label, run, id] of cases) {
    await t.test(label, async () => {
      const result = await invoke(repoArgs, {
        [activePath]: list([run]),
        [jobsPath(1)]: completeJobs(),
      });
      assert.equal(result.exit, 3);
      assert.deepEqual(result.out, [
        `wait: could not read in_progress workflow runs: run ${id} reports another status`,
      ]);
      assert.deepEqual(result.calls, listCalls);
    });
  }
});

test("rejects a repeated run ID within one list page", async () => {
  const [run] = ordinaryRuns(1, "queued");
  const result = await invoke(repoArgs, { [queuedPath]: list([run, run]) });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: could not read queued workflow runs: run 100 listed twice"]);
  assert.deepEqual(result.calls, listCalls);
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
      [requestedPath]: list(ordinaryRuns(4, "requested")),
      [pendingPath]: list(ordinaryRuns(3, "pending", 200)),
      [queuedPath]: list(ordinaryRuns(3, "queued", 300)),
    });
    assert.equal(result.exit, 3);
    const verdict = JSON.parse(result.out[0]);
    assert.equal(verdict.queuedRuns, 10);
    assert.equal(verdict.reason, "10 queued runs (limit 10)");
  });
  await t.test("9 runs across four statuses is below the limit", async () => {
    const result = await invoke(repoArgs, {
      [requestedPath]: list(ordinaryRuns(4, "requested")),
      [pendingPath]: list(ordinaryRuns(3, "pending", 200)),
      [waitingPath]: list(ordinaryRuns(1, "waiting", 300)),
      [queuedPath]: list(ordinaryRuns(1, "queued", 400)),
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
    [queuedPath]: list([...ordinaryRuns(8, "queued"), candidate(1)]),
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
    const result = await invoke(repoArgs, { [queuedPath]: list(ordinaryRuns(count, "queued")) });
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [`wait: ${count} queued runs (limit 10)`]);
    assert.deepEqual(result.calls, listCalls);
  });
}

test("honors a custom limit", async () => {
  const args = [...repoArgs, "--max-queued-runs", "12"];
  assert.equal(parseArgs(args).maxQueuedRuns, 12);
  const below = await invoke(args, { [queuedPath]: list(ordinaryRuns(11, "queued")) });
  assert.equal(below.exit, 0);
  const atLimit = await invoke(args, { [queuedPath]: list(ordinaryRuns(12, "queued")) });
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
  const result = await invoke(repoArgs, {
    [activePath]: list(ordinaryRuns(100, "in_progress"), 101),
  });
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
    unlistedRuns: 0,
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
    unlistedRuns: null,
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
