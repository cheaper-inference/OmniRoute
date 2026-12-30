import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { parse } from "yaml";

const root = new URL("../../../", import.meta.url);
const { on, jobs } = parse(
  readFileSync(new URL(".github/workflows/npm-publish.yml", root), "utf8")
);
const manifest = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
const publish = jobs.publish;
const publishStep = (name) => publish.steps.find((step) => step.name === name);
const live = "inputs.dry_run != true";
const liveWithVersion = `${live} && (github.event_name != 'workflow_dispatch' || inputs.version != '')`;
const publishReady = "steps.resolve.outputs.skip != 'true'";
const tarballReady = "needs.publish.outputs.skip != 'true'";

test("manual dry_run is a boolean that defaults to false and uses an optional version input", () => {
  const inputs = on.workflow_dispatch.inputs;
  assert.equal(inputs.dry_run?.type, "boolean");
  assert.equal(inputs.dry_run.default, false);
  assert.equal(inputs.version.required, false);
  assert.equal(on.workflow_call.inputs.dry_run, undefined);
});

test("every registry write is guarded by the job's boolean dry-run condition", () => {
  const registryWrites = Object.fromEntries(
    Object.entries(jobs)
      .map(([name, job]) => [
        name,
        job.steps.filter((step) => /^\s*(?:&& )?npm (?:stage )?publish\b/m.test(step.run ?? ""))
          .length,
      ])
      .filter(([, count]) => count > 0)
  );
  assert.deepEqual(registryWrites, {
    "publish-github-packages": 1,
    "stage-npm": 3,
    "publish-opencode-plugin": 1,
    "publish-opencode-plugin-v2": 1,
    "publish-opencode-provider": 1,
  });
  for (const name of Object.keys(registryWrites)) {
    const dependsOnTarball = name === "stage-npm" || name === "publish-github-packages";
    assert.equal(
      jobs[name].if,
      dependsOnTarball ? `${live} && ${tarballReady}` : liveWithVersion,
      name
    );
  }
});

test("the SBOM steps and every release write are guarded", () => {
  for (const name of ["Generate CycloneDX SBOM (npm)", "Upload SBOM (npm) as workflow artifact"]) {
    assert.equal(publishStep(name)?.if, `${live} && ${publishReady}`, name);
  }
  const releaseWrites = Object.values(jobs).flatMap((job) =>
    job.steps.filter((step) =>
      /^\s*gh release (?:upload|create|edit|delete)\b/m.test(step.run ?? "")
    )
  );
  assert.deepEqual(
    releaseWrites.map((step) => step.name),
    ["Attach SBOM to GitHub Release"]
  );
  assert.equal(
    releaseWrites[0].if,
    `${live} && ${publishReady} && (github.event_name == 'release' || github.event_name == 'workflow_dispatch')`
  );
});

test("dry-run builds, proves and hands off the tarball for every install matrix entry", () => {
  assert.equal(publish.if, undefined);
  for (const command of [
    "npm run build:cli-api",
    "npm run build:cli",
    "npm run check:pack-policy",
    "npm pack --ignore-scripts",
    "npm run check:pack-artifact",
    "npm run check:pack-boot",
    "npm run check:install-upgrade",
  ]) {
    const step = publish.steps.find((candidate) =>
      candidate.run
        ?.split("\n")
        .some((line) => line.trim() === command || line.trim().startsWith(`${command} -- `))
    );
    assert.equal(step?.if, publishReady, command);
  }
  assert.equal(publish.steps.find((step) => step.with?.name === "npm-tarball")?.if, publishReady);
  const matrix = jobs["validate-npm-install"];
  assert.equal(matrix.needs, "publish");
  assert.equal(matrix.if, tarballReady);
  for (const step of matrix.steps) assert.doesNotMatch(step.if ?? "", /dry_run/);
});

test("the dispatch checkout and provenance check use the triggering commit in a dry run", () => {
  assert.equal(publishStep("Checkout").with.ref, undefined);
  assert.equal(publishStep("Fetch main for the provenance probe").if, `${live} && ${publishReady}`);
  assert.equal(
    publishStep("Validate npm package artifact").env.OMNIROUTE_RELEASE_REF,
    "${{ inputs.dry_run == true && github.sha || 'origin/main' }}"
  );
});

test("the run summary identifies the dry run and reports the checksum of the proven tarball", () => {
  const summary = publish.steps.find((step) => step.run?.includes("GITHUB_STEP_SUMMARY"));
  assert.equal(summary?.if, `inputs.dry_run == true && ${publishReady}`);
  assert.equal(summary.env.TARBALL_SHA256, "${{ steps.pack.outputs.sha256 }}");
  assert.match(summary.run, /DRY RUN/);
  assert.match(summary.run, /SHA-256.*\$TARBALL_SHA256/);
  assert.ok(
    publish.steps.indexOf(summary) >
      publish.steps.findIndex((step) => step.with?.name === "npm-tarball")
  );
});

const resolve = publish.steps.find((step) => step.id === "resolve");

function runResolve(env) {
  const fixtures = `
exec 3>&2
git() {
  if [ "$EVENT_NAME" = release ]; then
    if [ "$1" = tag ]; then printf '%s\\n' "$REF_NAME"; fi
    return 0
  fi
  echo 'unexpected git lookup' >&2
  return 1
}
npm() {
  if [ "$EVENT_NAME" = release ]; then printf '%s' "$PUBLISHED_VERSION"; return 0; fi
  echo 'unexpected npm lookup' >&3
  return 1
}
`;
  const dir = mkdtempSync(join(tmpdir(), "omniroute-npm-publish-dry-run-"));
  try {
    const output = join(dir, "github-output");
    writeFileSync(output, "");
    const result = spawnSync("bash", ["-c", fixtures + resolve.run], {
      cwd: root,
      encoding: "utf8",
      env: { PATH: process.env.PATH, GITHUB_OUTPUT: output, ...env },
    });
    assert.ifError(result.error);
    return { ...result, outputs: readFileSync(output, "utf8") };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("dry run resolves the manifest version without tags or an npm lookup", () => {
  assert.equal(resolve.env.DRY_RUN, "${{ inputs.dry_run }}");
  for (const version of ["", "99.99.99"]) {
    const result = runResolve({
      EVENT_NAME: "workflow_dispatch",
      REF_NAME: "untagged-branch",
      INPUT_VERSION: version,
      INPUT_TAG: "latest",
      DRY_RUN: "true",
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, "");
    assert.equal(result.outputs, `version=${manifest.version}\ntag=\nskip=false\n`);
  }
});

test("a live manual dispatch without a version fails resolution before looking up tags or npm", () => {
  const result = runResolve({ EVENT_NAME: "workflow_dispatch", DRY_RUN: "false" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /^Refusing to publish unsafe VERSION value:/);
  assert.equal(result.outputs, "");
});

test("a release without dispatch inputs resolves its tag and reaches automatic publication", () => {
  assert.deepEqual(on.release, { types: ["released"] });
  const stage = jobs["stage-npm"];
  assert.equal(stage.if, `${live} && ${tarballReady}`);
  const automatic = stage.steps.find((step) => step.name.includes("OIDC — automatic"));
  assert.equal(
    automatic.if,
    "github.event_name != 'workflow_dispatch' || inputs.publish_mode == 'auto'"
  );
  const event = { EVENT_NAME: "release", REF_NAME: "v99.99.98", PUBLISHED_VERSION: "" };
  const result = runResolve(event);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.outputs, "version=99.99.98\ntag=latest\nskip=false\n");
  const published = runResolve({ ...event, PUBLISHED_VERSION: "99.99.98" });
  assert.equal(published.status, 0, published.stderr);
  assert.equal(published.outputs, "version=99.99.98\ntag=latest\nskip=true\n");
});
