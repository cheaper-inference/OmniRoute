import { execFile } from "node:child_process";
import { realpathSync } from "node:fs";
import { promisify } from "node:util";

const DEFAULT_LIMIT = 10;
const PAGE_SIZE = 100;
const CANDIDATE_LIMIT = 6;
const NOT_STARTED_STATUSES = ["requested", "pending", "waiting", "queued"];
const RUN_STATUSES = [...NOT_STARTED_STATUSES, "in_progress"];
const REPO_PATTERN = /^[a-z\d](?:[a-z\d-]*[a-z\d])?\/(?!\.{1,2}$)[a-z\d_.-]+$/i;
const USAGE = [
  "Usage: node scripts/ops/actions-queue-guard.mjs [--repo owner/repo] [--max-queued-runs N] [--json]",
  "Default limit: 10 queued runs. At most 5 list requests + 6 job pages + 1 repository lookup (12 total, or 11 with --repo).",
].join("\n");

function isRepository(repo) {
  return typeof repo === "string" && repo === repo.trim() && REPO_PATTERN.test(repo);
}

export function parseArgs(args) {
  const options = { repo: null, maxQueuedRuns: DEFAULT_LIMIT, json: false };
  for (let index = 0; index < args.length; index++) {
    switch (args[index]) {
      case "--repo": {
        const repo = args[++index];
        if (!isRepository(repo)) throw new Error("--repo must be owner/repo");
        options.repo = repo;
        break;
      }
      case "--max-queued-runs": {
        const value = args[++index];
        const limit = Number(value);
        if (
          !value ||
          value !== value.trim() ||
          !/^\d+$/.test(value) ||
          !Number.isSafeInteger(limit) ||
          limit <= 0
        ) {
          throw new Error("--max-queued-runs must be a positive integer");
        }
        options.maxQueuedRuns = limit;
        break;
      }
      case "--json":
        options.json = true;
        break;
      default:
        throw new Error("unknown argument");
    }
  }
  return options;
}

export function decideVerdict(
  {
    queuedRuns,
    inProgressRuns,
    unlistedRuns,
    unlistedActiveRuns,
    candidateCount,
    candidateRuns,
    truncatedStatus,
    unread,
  },
  limit
) {
  const blocked = candidateRuns.filter(({ jobs }) => jobs.queued > 0);
  const queuedJobs = blocked.reduce((total, { jobs }) => total + jobs.queued, 0);
  const notStarted = candidateRuns.find(({ status }) => status !== "in_progress");
  let reason = unread;

  if (reason === null) {
    if (candidateCount > CANDIDATE_LIMIT) {
      reason = `at least ${candidateCount} candidate runs seen, only ${CANDIDATE_LIMIT} read`;
    } else if (queuedRuns + unlistedActiveRuns >= limit) {
      const missing =
        unlistedActiveRuns > 0
          ? ` and ${unlistedActiveRuns} in-progress runs missing from the list`
          : "";
      reason = `${queuedRuns} queued runs${missing} (limit ${limit})`;
    } else if (notStarted) {
      const { id, branch, status } = notStarted;
      reason = `candidate run ${id} on ${branch} is ${status}`;
    } else if (queuedJobs > 0) {
      const branches = [...new Set(blocked.map(({ branch }) => branch))];
      reason = `${queuedJobs} candidate jobs queued in ${branches.join(", ")}`;
    } else if (truncatedStatus) {
      reason = `could not read all ${truncatedStatus} workflow runs: only the first ${PAGE_SIZE} requested`;
    }
  }

  return {
    verdict: reason === null ? "go" : "wait",
    queuedRuns,
    inProgressRuns,
    unlistedRuns,
    candidateRuns,
    reason,
  };
}

async function readJson(run, args) {
  let response;
  try {
    response = await run(args);
  } catch (error) {
    // Child process errors can include raw stderr, URLs, and response bodies.
    const code = error?.code;
    if (code === "ENOENT") throw new Error("gh executable unavailable");
    if (Number.isInteger(code)) throw new Error(`gh exited with status ${code}`);
    throw new Error("gh command failed");
  }
  try {
    return JSON.parse(response);
  } catch {
    throw new Error("invalid JSON");
  }
}

function readRunList(payload, status) {
  if (!Number.isSafeInteger(payload?.total_count) || payload.total_count < 0) {
    throw new Error("missing or invalid total_count");
  }
  if (!Array.isArray(payload.workflow_runs)) {
    throw new Error("missing or invalid workflow_runs array");
  }
  const listed = payload.workflow_runs.length;
  if (listed > PAGE_SIZE) throw new Error("runs page is larger than the page size");
  const ids = new Set();
  for (const run of payload.workflow_runs) {
    const id = run?.id;
    const label = Number.isSafeInteger(id) && id > 0 ? id : "<unknown>";
    if (run?.status !== status) {
      throw new Error(`run ${label} reports another status`);
    }
    if (ids.has(id)) {
      throw new Error(`run ${label} listed twice`);
    }
    ids.add(id);
  }
  // The count and the page disagree for a while when a run changes status. Trust the higher
  // number, and let the caller treat each run missing from the page as a queued one.
  return {
    runs: payload.workflow_runs,
    count: Math.max(payload.total_count, listed),
    unlisted: Math.max(Math.min(payload.total_count, PAGE_SIZE) - listed, 0),
  };
}

function findCandidates(lists) {
  const candidates = new Map();
  for (const { runs } of lists.values()) {
    for (const run of runs) {
      const { id, head_branch: branch } = run ?? {};
      const validId = Number.isSafeInteger(id) && id > 0;
      if (typeof branch !== "string" || branch.length === 0) {
        throw new Error(`run ${validId ? id : "<unknown>"} has no readable head_branch`);
      }
      const candidateBranch = branch.startsWith("omni-queue/")
        ? branch
        : candidates.get(id)?.branch;
      if (candidateBranch === undefined) continue;

      const { name: workflow, status, created_at: created } = run;
      const createdAt = typeof created === "string" ? Date.parse(created) : Number.NaN;
      if (!validId || !Number.isFinite(createdAt)) {
        throw new Error("invalid candidate id or created_at");
      }
      if (typeof workflow !== "string") {
        throw new Error("invalid candidate workflow name or status");
      }
      candidates.set(id, { id, branch: candidateBranch, workflow, status, createdAt });
    }
  }
  return [...candidates.values()].sort((a, b) => a.createdAt - b.createdAt || a.id - b.id);
}

function countJobs(payload) {
  if (!Array.isArray(payload?.jobs)) throw new Error("missing or invalid jobs array");
  if (!Number.isSafeInteger(payload.total_count) || payload.total_count < 0) {
    throw new Error("missing or invalid total_count");
  }
  if (payload.total_count > payload.jobs.length) throw new Error("jobs page is incomplete");
  if (payload.total_count < payload.jobs.length) {
    throw new Error("total_count is smaller than jobs array length");
  }
  if (payload.jobs.length > PAGE_SIZE) {
    throw new Error("jobs page is larger than the page size");
  }

  const counts = { queued: 0, in_progress: 0, completed: 0 };
  const ids = new Set();
  for (const job of payload.jobs) {
    const id = job?.id;
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error("missing or invalid job id");
    }
    if (ids.has(id)) {
      throw new Error(`job ${id} listed twice`);
    }
    ids.add(id);
    const status = job?.status;
    if (typeof status !== "string") {
      throw new Error("missing or invalid job status");
    }
    if (NOT_STARTED_STATUSES.includes(status)) {
      counts.queued++;
    } else if (status === "in_progress" || status === "completed") {
      counts[status]++;
    } else {
      throw new Error("unknown job status");
    }
  }
  return counts;
}

async function readQueue(repo, run) {
  const data = {
    queuedRuns: null,
    inProgressRuns: null,
    unlistedRuns: null,
    unlistedActiveRuns: 0,
    candidateCount: 0,
    candidateRuns: [],
    truncatedStatus: null,
    unread: null,
  };
  let what = "repository";
  try {
    if (repo === null) {
      const payload = await readJson(run, ["repo", "view", "--json", "nameWithOwner"]);
      repo = payload?.nameWithOwner;
      if (!isRepository(repo)) {
        throw new Error("missing or invalid nameWithOwner");
      }
    }

    const actions = `repos/${repo}/actions/runs`;
    const lists = new Map();
    for (const status of RUN_STATUSES) {
      what = `${status} workflow runs`;
      try {
        const list = readRunList(
          await readJson(run, ["api", `${actions}?status=${status}&per_page=${PAGE_SIZE}`]),
          status
        );
        lists.set(status, list);
        if (list.count > PAGE_SIZE) data.truncatedStatus ??= status;
      } catch (error) {
        data.unread ??= `could not read ${what}: ${error.message}`;
      }
    }
    if (NOT_STARTED_STATUSES.every((status) => lists.has(status))) {
      data.queuedRuns = NOT_STARTED_STATUSES.reduce(
        (sum, status) => sum + lists.get(status).count,
        0
      );
    }
    data.inProgressRuns = lists.get("in_progress")?.count ?? null;
    if (data.unread !== null) return data;
    data.unlistedRuns = [...lists.values()].reduce((sum, { unlisted }) => sum + unlisted, 0);
    data.unlistedActiveRuns = lists.get("in_progress").unlisted;

    what = "candidate workflow runs";
    const candidates = findCandidates(lists);
    data.candidateCount = candidates.length;

    for (const { id, branch, workflow, status } of candidates.slice(0, CANDIDATE_LIMIT)) {
      what = `jobs for candidate run ${id}`;
      const payload = await readJson(run, ["api", `${actions}/${id}/jobs?per_page=${PAGE_SIZE}`]);
      data.candidateRuns.push({ id, branch, workflow, status, jobs: countJobs(payload) });
    }
  } catch (error) {
    data.unread = `could not read ${what}: ${error.message}`;
  }
  return data;
}

export async function runGuard(args, run, { stdout = console.log, stderr = console.error } = {}) {
  let options;
  try {
    options = parseArgs(args);
  } catch (error) {
    stderr(`${error.message}\n${USAGE}`);
    return 2;
  }

  const data = await readQueue(options.repo, run);
  const result = decideVerdict(data, options.maxQueuedRuns);
  if (options.json) {
    stdout(JSON.stringify(result));
  } else if (result.verdict === "wait") {
    stdout(`wait: ${result.reason}`);
  } else {
    const { queuedRuns, inProgressRuns, unlistedRuns, candidateRuns } = result;
    const missing = unlistedRuns > 0 ? `, ${unlistedRuns} runs missing from the lists` : "";
    stdout(
      `go: ${queuedRuns} queued runs, ${inProgressRuns} in progress, ${candidateRuns.length} candidate runs, 0 candidate jobs queued${missing}`
    );
  }
  return result.verdict === "go" ? 0 : 3;
}

const isEntryPoint =
  import.meta.main ?? (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename);
if (isEntryPoint) {
  const execFileAsync = promisify(execFile);
  process.exitCode = await runGuard(process.argv.slice(2), async (args) => {
    const { stdout } = await execFileAsync("gh", args, {
      encoding: "utf8",
      timeout: 15_000,
      maxBuffer: 16 * 1024 * 1024,
    });
    return stdout;
  });
}
