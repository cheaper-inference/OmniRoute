import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse } from "yaml";

const workflow = parse(
  readFileSync(new URL("../../../.github/workflows/ci.yml", import.meta.url), "utf8")
);

test("the final coverage report merges incrementally without dropping the gate", () => {
  const runs: string[] = Object.values(workflow.jobs).flatMap(
    (job: { steps?: { run?: string }[] }) =>
      (job.steps || [])
        .map((step) => step.run || "")
        .filter((run) => /npx c8(?: report)?\s/.test(run))
  );
  // The shards only write raw V8 coverage. Two steps render a report: the one that decides,
  // and the shadow of the per-shard merge, which reports the same way but gates nothing.
  assert.equal(runs.length, 2);
  for (const run of runs) assert.match(run, /--merge-async\b/);
  assert.ok(runs.every((run) => !run.includes("npm run test:unit:ci:shard")));
  const gated = runs.filter((run) => run.includes("--check-coverage"));
  assert.equal(gated.length, 1, "exactly one report enforces the thresholds");
  const [aggregate] = gated;
  assert.match(aggregate, /npx c8 report/);
  assert.match(aggregate, /--check-coverage\b/);
  assert.match(aggregate, /--statements 60 --lines 60 --functions 60 --branches 60/);
});
