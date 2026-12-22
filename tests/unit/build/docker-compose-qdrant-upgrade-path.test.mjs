import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse } from "yaml";

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");

const pin = parse(read("docker-compose.yml")).services.qdrant.image.split(":").at(-1);
const steps =
  /for version in ([^;]+); do/.exec(read("docs/guides/DOCKER_GUIDE.md"))?.[1].trim().split(/\s+/) ??
  [];

test("the documented Qdrant upgrade ends at the version the compose file runs", () => {
  assert.equal(steps.at(-1), pin);
});

test("the documented Qdrant upgrade starts at v1.17 and skips no minor version", () => {
  // Qdrant migrates single-node storage one minor at a time.
  const minors = steps.map((version) => Number(/^v1\.(\d+)\.\d+$/.exec(version)?.[1]));
  assert.equal(minors[0], 17);
  assert.deepEqual(
    minors,
    minors.map((_, index) => 17 + index)
  );
});

test("the cluster decision record names the Qdrant version the compose file runs", () => {
  assert.ok(read("docs/architecture/cluster-decisions.md").includes(`qdrant/qdrant:${pin}`));
});
