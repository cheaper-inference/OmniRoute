import { execFile } from "node:child_process";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const DEFAULT_LIMIT = 10;
const PAGE_SIZE = 100;
const CANDIDATE_LIMIT = 6;
const REPO_PATTERN = /^[a-z\d](?:[a-z\d-]*[a-z\d])?\/(?!\.{1,2}$)[a-z\d_.-]+$/i;
const USAGE = [
  "Usage: node scripts/ops/actions-queue-guard.mjs [--repo owner/repo] [--max-queued-runs N] [--json]",
  "Default limit: 10 queued runs. At most 3 + 6 requests (9 total, or 8 with --repo).",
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
  { queuedRuns, inProgressRuns, candidateCount, candidateRuns, unread },
  limit
) {
  const blocked = candidateRuns.filter(({ jobs }) => jobs.queued > 0);
  const queuedJobs = blocked.reduce((total, { jobs }) => total + jobs.queued, 0);
  let reason = unread;

  if (reason === null) {
    if (candidateCount > CANDIDATE_LIMIT) {
      reason = `${candidateCount} candidate runs, only ${CANDIDATE_LIMIT} read`;
    } else if (queuedRuns >= limit) {
      reason = `${queuedRuns} queued runs (limit ${limit})`;
    } else if (queuedJobs > 0) {
      const branches = [...new Set(blocked.map(({ branch }) => branch))];
      reason = `${queuedJobs} candidate jobs queued in ${branches.join(", ")}`;
    } else if (queuedRuns > PAGE_SIZE || inProgressRuns > PAGE_SIZE) {
      const status = queuedRuns > PAGE_SIZE ? "queued" : "in_progress";
      reason = `could not read all ${status} workflow runs: only the first ${PAGE_SIZE} requested`;
    }
  }

  return {
    verdict: reason === null ? "go" : "wait",
    queuedRuns,
    inProgressRuns,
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

function readRunList(payload) {
  if (!Number.isSafeInteger(payload?.total_count) || payload.total_count < 0) {
    throw new Error("missing or invalid total_count");
  }
  if (!Array.isArray(payload.workflow_runs)) {
    throw new Error("missing or invalid workflow_runs array");
  }
  return payload;
}

function findCandidates(runs) {
  const candidates = new Map();
  for (const run of runs) {
    const branch = run?.head_branch;
    if (branch !== null && typeof branch !== "string") throw new Error("invalid head_branch");
    if (!branch?.startsWith("omni-queue/")) continue;

    const { id, name: workflow, status } = run;
    const createdAt = typeof run.created_at === "string" ? Date.parse(run.created_at) : NaN;
    if (!Number.isSafeInteger(id) || id <= 0 || !Number.isFinite(createdAt)) {
      throw new Error("invalid candidate id or created_at");
    }
    if (typeof workflow !== "string" || typeof status !== "string") {
      throw new Error("invalid candidate workflow name or status");
    }
    candidates.set(id, { id, branch, workflow, status, createdAt });
  }
  return [...candidates.values()].sort((a, b) => a.createdAt - b.createdAt || a.id - b.id);
}

function countJobs(payload) {
  if (!Array.isArray(payload?.jobs)) throw new Error("missing or invalid jobs array");
  if (payload.total_count > payload.jobs.length) throw new Error("jobs page is incomplete");

  const counts = { queued: 0, in_progress: 0, completed: 0 };
  for (const job of payload.jobs) {
    if (typeof job?.status !== "string" || job.status.length === 0) {
      throw new Error("missing or invalid job status");
    }
    if (Object.hasOwn(counts, job.status)) counts[job.status]++;
  }
  return counts;
}

async function readQueue(repo, run) {
  const data = {
    queuedRuns: null,
    inProgressRuns: null,
    candidateCount: 0,
    candidateRuns: [],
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
    what = "queued workflow runs";
    const queued = readRunList(
      await readJson(run, ["api", `${actions}?status=queued&per_page=${PAGE_SIZE}`])
    );
    data.queuedRuns = queued.total_count;

    what = "in_progress workflow runs";
    const active = readRunList(
      await readJson(run, ["api", `${actions}?status=in_progress&per_page=${PAGE_SIZE}`])
    );
    data.inProgressRuns = active.total_count;

    what = "candidate workflow runs";
    const candidates = findCandidates([...queued.workflow_runs, ...active.workflow_runs]);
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
    const { queuedRuns, inProgressRuns, candidateRuns } = result;
    stdout(
      `go: ${queuedRuns} queued runs, ${inProgressRuns} in progress, ${candidateRuns.length} candidate runs, 0 candidate jobs queued`
    );
  }
  return result.verdict === "go" ? 0 : 3;
}

const isEntryPoint =
  import.meta.main ?? (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href);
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
