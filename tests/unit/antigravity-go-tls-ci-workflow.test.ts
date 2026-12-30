import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "js-yaml";

const WORKFLOW = ".github/workflows/antigravity-go-tls-ci.yml";
const SIDECAR = "open-sse/native/antigravity-go-tls";

type Step = { uses?: string; run?: string; if?: string; with?: Record<string, unknown> };
type Workflow = {
  on: Record<string, { paths?: string[] } | null>;
  permissions: Record<string, string>;
  jobs: Record<string, { env?: Record<string, string>; steps: Step[] }>;
};

const workflow = load(readFileSync(WORKFLOW, "utf8")) as Workflow;
const job = workflow.jobs.go;

test("the Go sidecar workflow runs when the sidecar or the workflow changes", () => {
  for (const event of ["push", "pull_request"]) {
    const paths = workflow.on[event]?.paths ?? [];
    assert.ok(paths.includes(`${SIDECAR}/**`), event);
    assert.ok(paths.includes(WORKFLOW), event);
  }
  assert.deepEqual(workflow.permissions, { contents: "read" });
});

test("the Go sidecar workflow pins its actions and keeps no checkout credential", () => {
  for (const step of job.steps.filter((s) => s.uses)) {
    assert.match(step.uses ?? "", /@[0-9a-f]{40}$/, step.uses);
  }
  const checkout = job.steps.find((s) => s.uses?.startsWith("actions/checkout@"));
  assert.equal(checkout?.with?.["persist-credentials"], false);
});

test("the Go sidecar workflow vets and tests with the build's offline toolchain settings", () => {
  const runs = job.steps.map((s) => s.run ?? "").join("\n");
  assert.match(runs, /^go vet \.\/\.\.\.$/m);
  assert.match(runs, /^go test -count=1 \.\/\.\.\.$/m);
  assert.equal(job.env?.GOTOOLCHAIN, "local");
  assert.equal(job.env?.GOPROXY, "off");
  assert.equal(job.env?.GOFLAGS, "-mod=readonly");
});
