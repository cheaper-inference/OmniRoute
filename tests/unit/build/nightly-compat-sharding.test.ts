import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse } from "yaml";
import { detectGateMode, resolveGateModeInfo } from "../../../scripts/check/lib/gateMode.mjs";

type Shard = { node: number; shard: number; shardTotal: number };
type CompatTests = {
  name: string;
  env: { TEST_SHARD: string; OMNIROUTE_GATE_MODE?: string };
  strategy: { matrix: { include: Shard[] } };
};

const workflow = parse(
  readFileSync(new URL("../../../.github/workflows/nightly-compat.yml", import.meta.url), "utf8")
) as { jobs: { "compat-tests": CompatTests } };
const job = workflow.jobs["compat-tests"];

test("nightly compatibility runs complete, disjoint shards on each Node runtime", () => {
  const expected = [
    [24, 8],
    [26, 8],
  ].flatMap(([node, shardTotal]) =>
    Array.from({ length: shardTotal }, (_, index) => ({ node, shard: index + 1, shardTotal }))
  );

  assert.deepEqual(job.strategy.matrix, { include: expected });
  assert.equal(job.env.TEST_SHARD, "${{ matrix.shard }}/${{ matrix.shardTotal }}");
  assert.equal(
    job.name,
    "Node ${{ matrix.node }} Compat Tests (${{ matrix.shard }}/${{ matrix.shardTotal }})"
  );
});

test("nightly compatibility leaves translation parity and generated files to the release", () => {
  // A scheduled run counts as release mode, where the unit suite also compares the locales and
  // the generated files with their sources. Between releases those are behind on purpose, so the
  // job failed every night for a reason that has nothing to do with the Node version (#23989).
  assert.equal(detectGateMode({ GITHUB_EVENT_NAME: "schedule" }).mode, "release");
  assert.equal(job.env.OMNIROUTE_GATE_MODE, "pr");
  assert.equal(
    resolveGateModeInfo({ argv: [], env: { ...job.env, GITHUB_EVENT_NAME: "schedule" } }).mode,
    "pr"
  );
});
