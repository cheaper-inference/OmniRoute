#!/usr/bin/env node
// The hosted suite matrix nightly-release-green.yml runs for a commit, read from that commit's
// ci.yml: one unit job per ci.yml unit shard, one integration job per integration shard, and
// vitest. main-green validates main with main's own ci.yml (shardCountFromCi), so main's
// hosted suites must run main's shard counts, not those of the branch the workflow runs from.
//
//   node scripts/ci/release-green-suite-matrix.mjs < ci.yml   -> JSON array on stdout
//
// The ci.yml comes on stdin, never as a path argument: the script opens no file it is told to.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { shardCountFromCi } from "../quality/validate-release-green.mjs";

/** The matrix `include` list for a ci.yml, or null when its shard counts cannot be read. */
export function suiteMatrix(yamlText) {
  const unit = shardCountFromCi(yamlText, "test-unit");
  const integration = shardCountFromCi(yamlText, "test-integration");
  if (!unit || !integration) return null;
  const sharded = (prefix, script, total) =>
    Array.from({ length: total }, (_, offset) => ({
      name: prefix + "-" + (offset + 1),
      script,
      shard: offset + 1 + "/" + total,
    }));
  return [
    ...sharded("unit", "test:unit:ci:shard", unit),
    ...sharded("integration", "test:integration:ci", integration),
    { name: "vitest", script: "test:vitest", shard: "" },
  ];
}

function main() {
  const matrix = suiteMatrix(readFileSync(0, "utf8"));
  if (!matrix) {
    console.error("release-green-suite-matrix: no readable unit and integration shards on stdin");
    return 1;
  }
  process.stdout.write(JSON.stringify(matrix) + "\n");
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = main();
}
