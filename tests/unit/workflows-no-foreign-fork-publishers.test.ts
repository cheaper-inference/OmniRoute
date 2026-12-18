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
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const workflowDir = path.join(repoRoot, ".github/workflows");

/**
 * The GitHub owner of this repository (transferred to the organization on 2026-10-21): every
 * `github.repository` guard and every GHCR namespace must name it.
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
/**
 * Third-party images a workflow only pulls and runs, never publishes to. This guard is about
 * publishing to another owner's namespace; pulling a tool image pinned by digest is not that.
 * An entry exempts only this exact reference (host/owner/image@sha256:digest): the same image
 * under a tag, under another digest, or any other image of that owner still fails.
 */
const PULL_ONLY_PINNED_IMAGES = [
  // ci.yml, Lint job, step "hadolint (Dockerfile)": ghcr.io because anonymous Docker Hub pulls
  // hit 429 on the runners (2026-12-16). Same digest as the Docker Hub image it replaced.
  "ghcr.io/hadolint/hadolint@sha256:27086352fd5e1907ea2b934eb1023f217c5ae087992eb59fde121dce9c9ff21e",
];

/** Registry references in a workflow's text whose owner is not ours, minus the pull-only pins. */
function foreignRegistryRefs(text: string): string[] {
  const offenders: string[] = [];
  // ghcr.io/<owner>/... and index.docker.io/<owner>/... — the owner is the segment
  // right after the registry host.
  for (const m of text.matchAll(/\b(ghcr\.io|(?:index\.)?docker\.io)\/([A-Za-z0-9_.-]+)/g)) {
    const [, host, owner] = m;
    if (REGISTRY_OWNERS[host].includes(owner.toLowerCase())) continue;
    const fullRef = text.slice(m.index ?? 0).match(/^[A-Za-z0-9_.\/:@-]+/)?.[0] ?? m[0];
    if (PULL_ONLY_PINNED_IMAGES.includes(fullRef)) continue;
    offenders.push(m[0]);
  }
  return offenders;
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
    for (const ref of foreignRegistryRefs(text)) {
      offenders.push(`${path.basename(file)} → ${ref}`);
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

test("a pull-only pin is exempt only as its exact digest reference", () => {
  const [pinned] = PULL_ONLY_PINNED_IMAGES;
  const otherDigest =
    "ghcr.io/hadolint/hadolint@sha256:0000000000000000000000000000000000000000000000000000000000000000";

  assert.deepEqual(foreignRegistryRefs(`run: docker run --rm -i ${pinned} hadolint -`), []);
  assert.deepEqual(foreignRegistryRefs("image: ghcr.io/cheaper-inference/omniroute:next"), []);

  // The same image without the digest, under a tag, or under another digest still fails.
  assert.deepEqual(
    foreignRegistryRefs("run: docker run --rm -i ghcr.io/hadolint/hadolint hadolint -"),
    ["ghcr.io/hadolint"]
  );
  assert.deepEqual(foreignRegistryRefs("run: docker run ghcr.io/hadolint/hadolint:latest-debian"), [
    "ghcr.io/hadolint",
  ]);
  assert.deepEqual(foreignRegistryRefs(`run: docker run ${otherDigest}`), ["ghcr.io/hadolint"]);
  // A longer reference that only starts with the pin is not the pin.
  assert.deepEqual(foreignRegistryRefs(`run: docker run ${pinned}0`), ["ghcr.io/hadolint"]);
  // Another owner on ghcr.io, and the pinned path on another host, still fail.
  assert.deepEqual(foreignRegistryRefs("tags: ghcr.io/someone-else/omniroute:latest"), [
    "ghcr.io/someone-else",
  ]);
  assert.deepEqual(foreignRegistryRefs(`image: ${pinned.replace("ghcr.io", "docker.io")}`), [
    "docker.io/hadolint",
  ]);
});

test("no workflow job is gated on a different repository", () => {
  const offenders: string[] = [];

  for (const file of workflowFiles()) {
    const text = fs.readFileSync(file, "utf-8");
    // `if: github.repository == 'owner/name'` — a guard naming someone else's repo means
    // the workflow was written for a fork.
    for (const m of text.matchAll(/github\.repository\s*[=!]=\s*['"]([^'"]+)['"]/g)) {
      const [owner] = m[1].split("/");
      if (owner.toLowerCase() !== OWNER) {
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
