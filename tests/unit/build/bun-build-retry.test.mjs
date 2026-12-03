// Dockerfile.bun runs `bun run build` through scripts/docker/bun-build-retry.sh. Next 16 reads
// its tsconfig by running `tsc --showConfig` as a child process and parsing its stdout; under Bun
// on linux/arm64 that stdout is sometimes cut short, and the build stops with "Could not parse
// output from TypeScript's --showConfig." (2 of 12 publishes on 2026-12-02). The wrapper retries
// once for exactly that message and passes every other failure through unchanged.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const wrapper = join(root, "scripts/docker/bun-build-retry.sh");
const SHOWCONFIG = "Error: Could not parse output from TypeScript's --showConfig.";

/**
 * Runs the wrapper around a fake build that prints `outputs[n]` on attempt n and exits with
 * `codes[n]`. Returns the wrapper's status, its combined output and how many attempts ran.
 */
function runWrapper(outputs, codes) {
  const dir = mkdtempSync(join(tmpdir(), "bun-build-retry-"));
  try {
    const counter = join(dir, "attempts");
    writeFileSync(counter, "0");
    const fake = join(dir, "fake-build.sh");
    const cases = outputs
      .map((out, i) => `  ${i + 1}) printf '%s\\n' ${JSON.stringify(out)}; exit ${codes[i]} ;;`)
      .join("\n");
    writeFileSync(
      fake,
      [
        "#!/bin/sh",
        `n=$(( $(cat "${counter}") + 1 ))`,
        `echo "$n" > "${counter}"`,
        'case "$n" in',
        cases,
        "  *) echo 'unexpected extra attempt'; exit 99 ;;",
        "esac",
        "",
      ].join("\n")
    );
    const res = spawnSync("sh", [wrapper, "sh", fake], { encoding: "utf8" });
    return {
      status: res.status,
      output: `${res.stdout}${res.stderr}`,
      attempts: Number(readFileSync(counter, "utf8").trim()),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("a successful build runs once", () => {
  const r = runWrapper(["built"], [0]);
  assert.equal(r.status, 0);
  assert.equal(r.attempts, 1);
  assert.match(r.output, /built/);
});

test("the --showConfig parse failure is retried once and the retry's success wins", () => {
  const r = runWrapper([SHOWCONFIG, "built"], [1, 0]);
  assert.equal(r.status, 0);
  assert.equal(r.attempts, 2);
  assert.match(r.output, /retrying once/);
});

test("a second --showConfig failure is not retried again and keeps its exit code", () => {
  const r = runWrapper([SHOWCONFIG, SHOWCONFIG], [1, 7]);
  assert.equal(r.status, 7);
  assert.equal(r.attempts, 2);
});

test("any other build failure fails at once with its own exit code", () => {
  for (const out of [
    "Type error: Property 'x' does not exist on type 'Y'.",
    'error: script "build" exited with code 1',
    "Could not parse output from TypeScript's --listFiles.",
  ]) {
    const r = runWrapper([out], [3]);
    assert.equal(r.status, 3, out);
    assert.equal(r.attempts, 1, out);
    assert.doesNotMatch(r.output, /retrying once/, out);
  }
});

test("Dockerfile.bun runs the build through the wrapper, after the source copy", () => {
  const dockerfile = readFileSync(join(root, "Dockerfile.bun"), "utf8");
  const builder = dockerfile.split(/^FROM base AS builder$/m)[1]?.split(/^FROM /m)[0];
  assert.ok(builder, "Dockerfile.bun must have a builder stage");
  const build = builder.search(
    /^RUN sh scripts\/docker\/bun-build-retry\.sh bun run --quiet build$/m
  );
  assert.ok(build > builder.indexOf("COPY . ."), "the wrapped build must run after COPY . .");
  assert.doesNotMatch(
    builder,
    /^RUN bun run (?:--quiet )?build\b/m,
    "no unwrapped bun build may remain"
  );
});
