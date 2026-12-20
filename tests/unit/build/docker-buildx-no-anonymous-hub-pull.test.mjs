// The publish workflows must not pull moby/buildkit from Docker Hub anonymously. setup-buildx-action's
// default docker-container driver pulls that image before the builder starts, and on 2026-12-16
// anonymous Docker Hub pulls returned 429: the prepare job of run 49896766219 and the merge job of
// run 49880600319 failed in "Set up Docker Buildx", and :next stopped publishing for five hours.
//
// Rule for every job that sets up Buildx in these workflows:
//   - a job that builds an image keeps the docker-container driver (cache export and multi-platform
//     need it), and logs in to Docker Hub BEFORE the setup step, so the BuildKit pull is authenticated;
//     a login step with `if:` or `continue-on-error` may not run or may fail, so it does not count;
//   - any other job only runs `docker buildx imagetools`, which needs no BuildKit, and uses the
//     docker driver, which pulls nothing.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const root = fileURLToPath(new URL("../../../", import.meta.url));
// docker-install-validation.yml runs on fork PRs, which get no Docker Hub secret, and
// docker-candidate-image.yml is a manual dispatch; neither publishes, so neither is covered here.
const PUBLISH_WORKFLOWS = [
  ".github/workflows/docker-publish.yml",
  ".github/workflows/docker-org-mirror.yml",
];

const usesAction = (step, action) =>
  typeof step?.uses === "string" && step.uses.startsWith(`${action}@`);
const isBuildxSetup = (step) => usesAction(step, "docker/setup-buildx-action");
const isDockerHubLogin = (step) =>
  usesAction(step, "docker/login-action") &&
  ["", "docker.io", "index.docker.io", "registry-1.docker.io"].includes(
    String(step.with?.registry ?? "")
  ) &&
  step.if === undefined &&
  !step["continue-on-error"];
const buildsImage = (step) =>
  usesAction(step, "docker/build-push-action") ||
  usesAction(step, "docker/bake-action") ||
  /\bdocker\s+buildx\s+(build|bake)\b/.test(String(step?.run ?? ""));

/** Jobs of a parsed workflow that would pull BuildKit from Docker Hub without a login. */
export function anonymousBuildkitPulls(workflow) {
  const problems = [];
  for (const [jobId, job] of Object.entries(workflow?.jobs ?? {})) {
    const steps = Array.isArray(job?.steps) ? job.steps : [];
    const builds = steps.some(buildsImage);
    steps.forEach((step, index) => {
      if (!isBuildxSetup(step)) return;
      const driver = String(step.with?.driver ?? "docker-container");
      if (builds) {
        if (driver !== "docker-container") {
          problems.push(`${jobId}: builds an image but sets up Buildx with the ${driver} driver`);
        } else if (!steps.slice(0, index).some(isDockerHubLogin)) {
          problems.push(
            `${jobId}: builds an image but sets up Buildx before logging in to Docker Hub`
          );
        }
      } else if (driver !== "docker") {
        problems.push(`${jobId}: runs no build but sets up Buildx with the ${driver} driver`);
      }
    });
  }
  return problems;
}

for (const rel of PUBLISH_WORKFLOWS) {
  test(`${path.basename(rel)}: no job pulls BuildKit from Docker Hub anonymously`, () => {
    const workflow = parse(readFileSync(path.join(root, rel), "utf8"));
    const setups = Object.values(workflow.jobs).flatMap((job) =>
      (job.steps ?? []).filter(isBuildxSetup)
    );
    assert.ok(setups.length > 0, `${rel} sets up Buildx nowhere: this guard would check nothing`);
    assert.deepEqual(anonymousBuildkitPulls(workflow), []);
  });
}

const SETUP = { uses: "docker/setup-buildx-action@f87e5991a6d7451dcb8d9637bfbc97413f497069" };
const HUB_LOGIN = {
  uses: "docker/login-action@8aa5831fb8d48d8f76594c7ddde61ae58019f550",
  with: { username: "u" },
};
const GHCR_LOGIN = { uses: HUB_LOGIN.uses, with: { registry: "ghcr.io", username: "u" } };
const BUILD = {
  uses: "docker/build-push-action@c3c9e263c25d99ce0380d002d59b67737d91b0dc",
  with: { push: true },
};
const IMAGETOOLS = { run: 'docker buildx imagetools create -t "$A" "$B"' };
const one = (steps) => anonymousBuildkitPulls({ jobs: { job: { steps } } });

test("an imagetools-only job must use the docker driver", () => {
  assert.deepEqual(one([SETUP, HUB_LOGIN, IMAGETOOLS]), [
    "job: runs no build but sets up Buildx with the docker-container driver",
  ]);
  assert.deepEqual(
    one([HUB_LOGIN, { ...SETUP, with: { driver: "docker-container" } }, IMAGETOOLS]),
    ["job: runs no build but sets up Buildx with the docker-container driver"]
  );
  assert.deepEqual(one([{ ...SETUP, with: { driver: "docker" } }, IMAGETOOLS]), []);
});

test("a build job must log in to Docker Hub before setting up Buildx", () => {
  const late = "job: builds an image but sets up Buildx before logging in to Docker Hub";
  assert.deepEqual(one([SETUP, HUB_LOGIN, BUILD]), [late]);
  assert.deepEqual(one([GHCR_LOGIN, SETUP, HUB_LOGIN, BUILD]), [late]);
  assert.deepEqual(one([SETUP, { run: "docker buildx build --push ." }]), [late]);
  assert.deepEqual(one([HUB_LOGIN, SETUP, BUILD]), []);
  assert.deepEqual(one([{ ...HUB_LOGIN, with: { registry: "docker.io" } }, SETUP, BUILD]), []);
  assert.deepEqual(one([{ ...HUB_LOGIN, if: "github.event_name == 'push'" }, SETUP, BUILD]), [
    late,
  ]);
  assert.deepEqual(one([{ ...HUB_LOGIN, "continue-on-error": true }, SETUP, BUILD]), [late]);
});

test("a build job must keep the docker-container driver", () => {
  assert.deepEqual(one([HUB_LOGIN, { ...SETUP, with: { driver: "docker" } }, BUILD]), [
    "job: builds an image but sets up Buildx with the docker driver",
  ]);
});
