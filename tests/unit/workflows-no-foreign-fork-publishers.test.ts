/**
 * Policy guard: no workflow in this repository may publish to — or be gated on — a
 * DIFFERENT repository's namespace.
 *
 * Twice now a contributor's own fork CI has ridden into the canonical repo as an
 * unrelated extra file in an otherwise on-topic PR:
 *
 *   .github/workflows/build-fork.yml           added by #1528 (scope: SSE translator)
 *     env: IMAGE_NAME: ghcr.io/kang-heewon/omniroute
 *     if:  github.repository == 'kang-heewon/OmniRoute'
 *     → the guard sits on the JOB, not the workflow, so GitHub instantiated a run on
 *       every push to main and every v* tag and skipped the job: 100+ runs, zero
 *       runner cost, and a permanently noisy check board on every release.
 *
 *   .github/workflows/build-rinseaid-image.yml added by #8729 (scope: SSE reasoning)
 *     tags: ghcr.io/rinseaid/omniroute:...
 *     → no repository guard at all; it simply never fires because its trigger branch
 *       (`build-k3-reasoning-image`) does not exist here. 0 runs.
 *
 * Neither can succeed: this repo's GITHUB_TOKEN cannot write to another owner's GHCR
 * namespace. So the cost is not a breach, it is dead configuration that review keeps
 * waving through because the PR it arrives in is about something else entirely.
 *
 * This test is the cheap check that review is not: it reads the workflow directory and
 * fails on any foreign owner, so the next accidental inclusion is caught by CI instead
 * of surviving until someone wonders why a release board shows a skipped fork job.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const workflowDir = path.join(repoRoot, ".github/workflows");

/**
 * The upstream GitHub organization. Its workflows also run in forks.
 */
const OWNER = "cheaper-inference";
/**
 * Docker Hub cannot move a repository between namespaces: the legacy personal repository keeps
 * its pull history and receives every release, and the organization repository is published in
 * parallel (docker-org-mirror.yml).
 */
const DOCKERHUB_OWNERS = ["diegosouzapw", "cheaperinference"];
/**
 * GHCR: the organization package, plus the legacy personal package ghcr.io/diegosouzapw/omniroute
 * that keeps receiving releases until 2027-06-30 (docker-org-mirror.yml, mirror-legacy-ghcr).
 */
const REGISTRY_OWNERS: Record<string, string[]> = {
  "ghcr.io": [OWNER, "diegosouzapw"],
  "docker.io": DOCKERHUB_OWNERS,
  "index.docker.io": DOCKERHUB_OWNERS,
};

const MANUAL_VALIDATION_TRIGGERS = new Map([
  ["manual-contribution-validation.yml", "workflow_dispatch"],
  ["manual-image-validation.yml", "workflow_call"],
  ["manual-sol-validation.yml", "workflow_call"],
]);

function checkoutRepository(): string | undefined {
  if (process.env.GITHUB_REPOSITORY) return process.env.GITHUB_REPOSITORY.toLowerCase();
  try {
    const origin = execFileSync("git", ["config", "--get", "remote.origin.url"], {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^(?:https:\/\/github\.com\/|ssh:\/\/git@github\.com\/|git@github\.com:)([\w.-]+\/[\w.-]+)$/i
      .exec(origin)?.[1]
      ?.replace(/\.git$/i, "")
      .toLowerCase();
  } catch {
    return undefined;
  }
}

function isOwnManualValidation(
  file: string,
  text: string,
  repository: string | undefined,
  target: string
): boolean {
  const trigger = MANUAL_VALIDATION_TRIGGERS.get(path.basename(file));
  if (!trigger || target.toLowerCase() !== repository) return false;
  const workflow = load(text) as {
    on?: Record<string, unknown>;
    permissions?: Record<string, string>;
    jobs?: Record<string, { permissions?: unknown }>;
  };
  const triggers = Object.keys(workflow.on ?? {});
  const permissions = workflow.permissions ?? {};
  return (
    triggers.length === 1 &&
    triggers[0] === trigger &&
    Object.keys(permissions).length === 1 &&
    permissions.contents === "read" &&
    Object.values(workflow.jobs ?? {}).every((job) => job.permissions === undefined)
  );
}

function workflowFiles(): string[] {
  return fs
    .readdirSync(workflowDir)
    .filter((f) => f.endsWith(".yml") || f.endsWith(".yaml"))
    .map((f) => path.join(workflowDir, f));
}

test("no workflow publishes to another owner's container registry", () => {
  const offenders: string[] = [];

  for (const file of workflowFiles()) {
    const text = fs.readFileSync(file, "utf-8");
    // ghcr.io/<owner>/... and index.docker.io/<owner>/... — the owner is the segment
    // right after the registry host.
    for (const m of text.matchAll(/\b(ghcr\.io|(?:index\.)?docker\.io)\/([A-Za-z0-9_.-]+)/g)) {
      const [, host, owner] = m;
      if (!REGISTRY_OWNERS[host].includes(owner.toLowerCase())) {
        offenders.push(`${path.basename(file)} → ${m[0]}`);
      }
    }
  }

  assert.deepEqual(
    offenders,
    [],
    `workflow(s) target a registry namespace that is not ours (${JSON.stringify(REGISTRY_OWNERS)}):\n  ${offenders.join("\n  ")}\n` +
      `A fork's publish workflow does not belong in the canonical repository — it cannot ` +
      `authenticate anyway, and it pollutes every release check board.`
  );
});

test("no workflow job is gated on a different repository", () => {
  const repository = checkoutRepository();
  const offenders: string[] = [];

  for (const file of workflowFiles()) {
    const text = fs.readFileSync(file, "utf-8");
    // `if: github.repository == 'owner/name'` — a guard naming someone else's repo means
    // the workflow was written for a fork.
    for (const m of text.matchAll(/github\.repository\s*[=!]=\s*['"]([^'"]+)['"]/g)) {
      const [owner] = m[1].split("/");
      if (owner.toLowerCase() !== OWNER && !isOwnManualValidation(file, text, repository, m[1])) {
        offenders.push(`${path.basename(file)} → ${m[0]}`);
      }
    }
  }

  assert.deepEqual(
    offenders,
    [],
    `workflow(s) gate on a foreign repository:\n  ${offenders.join("\n  ")}\n` +
      `Note the failure mode: a job-level guard still instantiates a run on every ` +
      `matching trigger, so the workflow shows up as a skipped check forever.`
  );
});

test("manual validation may name only the checkout repository and must stay read-only", () => {
  const file = "manual-contribution-validation.yml";
  const fork = "example/omniroute";
  const manual = "on: {workflow_dispatch: {}}\npermissions: {contents: read}";

  assert(isOwnManualValidation(file, manual, fork, fork));
  assert(!isOwnManualValidation(file, manual, `${OWNER}/omniroute`, fork));
  assert(!isOwnManualValidation(file, manual, "another/omniroute", fork));
  assert(!isOwnManualValidation("docker-publish.yml", manual, fork, fork));
  assert(!isOwnManualValidation(file, manual.replace("workflow_dispatch", "push"), fork, fork));
  assert(
    !isOwnManualValidation(file, manual.replace("contents: read", "contents: write"), fork, fork)
  );
  assert(
    !isOwnManualValidation(
      file,
      `${manual}\njobs: {publish: {permissions: {packages: write}}}`,
      fork,
      fork
    )
  );
});
