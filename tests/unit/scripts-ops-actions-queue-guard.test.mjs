import assert from "node:assert/strict";
import { test } from "node:test";

import { parseArgs, runGuard } from "../../scripts/ops/actions-queue-guard.mjs";

const repoArgs = ["--repo", "owner/repo"];
const queuedPath = "repos/owner/repo/actions/runs?status=queued&per_page=100";
const activePath = "repos/owner/repo/actions/runs?status=in_progress&per_page=100";
const jobsPath = (id) => `repos/owner/repo/actions/runs/${id}/jobs?per_page=100`;
const list = (runs = [], count = runs.length) => ({ total_count: count, workflow_runs: runs });
const jobs = (...statuses) => ({ jobs: statuses.map((status) => ({ status })) });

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

test("returns go below the default limit and uses exact gh argument arrays", async () => {
  const result = await invoke([], {
    [queuedPath]: list([{ head_branch: "feat/other" }, candidate(1)], 9),
    [activePath]: list([{ head_branch: null }]),
    [jobsPath(1)]: jobs("in_progress", "completed"),
  });
  assert.equal(result.exit, 0);
  assert.deepEqual(result.out, [
    "go: 9 queued runs, 1 in progress, 1 candidate runs, 0 candidate jobs queued",
  ]);
  assert.deepEqual(result.err, []);
  assert.deepEqual(result.calls, [
    ["repo", "view", "--json", "nameWithOwner"],
    ["api", "repos/owner/repo/actions/runs?status=queued&per_page=100"],
    ["api", "repos/owner/repo/actions/runs?status=in_progress&per_page=100"],
    ["api", "repos/owner/repo/actions/runs/1/jobs?per_page=100"],
  ]);
});

for (const count of [10, 11]) {
  test(`returns wait with ${count} queued runs at or above the default limit`, async () => {
    const result = await invoke(repoArgs, { [queuedPath]: list([], count) });
    assert.equal(result.exit, 3);
    assert.deepEqual(result.out, [`wait: ${count} queued runs (limit 10)`]);
    assert.deepEqual(result.calls, [
      ["api", queuedPath],
      ["api", activePath],
    ]);
  });
}

test("honors a custom limit", async () => {
  const args = [...repoArgs, "--max-queued-runs", "12"];
  assert.equal(parseArgs(args).maxQueuedRuns, 12);
  const below = await invoke(args, { [queuedPath]: list([], 11) });
  assert.equal(below.exit, 0);
  const atLimit = await invoke(args, { [queuedPath]: list([], 12) });
  assert.equal(atLimit.exit, 3);
  assert.deepEqual(atLimit.out, ["wait: 12 queued runs (limit 12)"]);
});

test("names the branch when a candidate only in the in_progress list has queued jobs", async () => {
  const result = await invoke(repoArgs, {
    [activePath]: list([candidate(2, "in_progress")]),
    [jobsPath(2)]: jobs("queued", "completed", "queued"),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: 2 candidate jobs queued in omni-queue/candidate-2"]);
  assert.deepEqual(result.calls, [
    ["api", queuedPath],
    ["api", activePath],
    ["api", jobsPath(2)],
  ]);
});

test("reads only the six oldest candidates and returns wait when a seventh is unread", async () => {
  const result = await invoke([], {
    [queuedPath]: list([candidate(7), candidate(3), candidate(5), candidate(1)]),
    [activePath]: list([
      candidate(6, "in_progress"),
      candidate(4, "in_progress"),
      candidate(2, "in_progress"),
    ]),
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((id) => [jobsPath(id), jobs("completed")])),
  });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, ["wait: 7 candidate runs, only 6 read"]);
  assert.deepEqual(result.calls, [
    ["repo", "view", "--json", "nameWithOwner"],
    ["api", queuedPath],
    ["api", activePath],
    ...[1, 2, 3, 4, 5, 6].map((id) => ["api", jobsPath(id)]),
  ]);
});

test("waits when the run count shows candidates could be hidden beyond the first page", async () => {
  const result = await invoke(repoArgs, { [activePath]: list([], 101) });
  assert.equal(result.exit, 3);
  assert.deepEqual(result.out, [
    "wait: could not read all in_progress workflow runs: only the first 100 requested",
  ]);
  assert.deepEqual(result.calls, [
    ["api", queuedPath],
    ["api", activePath],
  ]);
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
      [jobsPath(1)]: { jobs: {} },
    },
    "jobs for candidate run 1: missing or invalid jobs array",
  ],
  [
    "jobs page is incomplete",
    {
      [queuedPath]: list([candidate(1)]),
      [jobsPath(1)]: { total_count: 101, ...jobs("completed") },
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
    [queuedPath]: list([candidate(1)]),
    [activePath]: list([candidate(1, "in_progress")]),
    [jobsPath(1)]: jobs("completed", "in_progress", "waiting"),
  });
  assert.equal(result.exit, 0);
  assert.deepEqual(result.calls, [
    ["api", queuedPath],
    ["api", activePath],
    ["api", jobsPath(1)],
  ]);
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
      assert.match(result.err[0], /3 \+ 6 requests \(9 total/);
    }
  });
}
