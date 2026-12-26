import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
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

/**
 * Runs the upgrade loop as the guide prints it, with a fake `docker` whose `run` exits with
 * `runStatus`, and a fake `curl` that always finds something ready on port 6333.
 */
function runGuideLoop(runStatus) {
  const loop = /^ {3}for version in [\s\S]*?^ {3}done$/m.exec(
    read("docs/guides/DOCKER_GUIDE.md")
  )[0];
  const bin = mkdtempSync(path.join(tmpdir(), "qdrant-upgrade-"));
  try {
    const fake = (name, body) =>
      writeFileSync(path.join(bin, name), `#!/usr/bin/env bash\n${body}\n`, { mode: 0o755 });
    fake("docker", `echo "$*" >> "$FAKE_CALLS"\n[[ $1 != run ]] || exit ${runStatus}`);
    fake("curl", "exit 0");
    const calls = path.join(bin, "calls");
    const { stdout } = spawnSync("bash", ["-c", loop], {
      encoding: "utf8",
      env: { PATH: `${bin}:${process.env.PATH}`, FAKE_CALLS: calls },
    });
    const started = readFileSync(calls, "utf8").match(/^run .*$/gm);
    return { stdout, versions: started.map((call) => call.split(":").at(-1)) };
  } finally {
    rmSync(bin, { recursive: true, force: true });
  }
}

test("the documented Qdrant upgrade runs every version when each one starts", () => {
  assert.deepEqual(runGuideLoop(0).versions, steps);
});

test("the documented Qdrant upgrade stops when a container does not start", () => {
  // Another service on port 6333, or a leftover container, answers the readiness check.
  const { stdout, versions } = runGuideLoop(125);
  assert.deepEqual(versions, [steps[0]]);
  assert.match(stdout, /port 6333/);
  assert.match(stdout, /qdrant-upgrade/);
});
