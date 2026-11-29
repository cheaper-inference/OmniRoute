// Package Artifact's provenance ref (C8, 2026-11-29): the pack gate proves the stamped SHA is an
// ancestor of the ref under test, and the stamp is that ref's own tip, so one commit is enough.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";

const ci = load(
  readFileSync(new URL("../../../.github/workflows/ci.yml", import.meta.url), "utf8")
);

test("the provenance ref is fetched at depth 1 on both branches, never deeper", () => {
  const step = ci.jobs["package-artifact"].steps.find((s) => s.id === "provenance-ref");
  assert.ok(step, "Package Artifact resolves its provenance ref");
  const fetches = step.run.split("\n").filter((line) => /git fetch/.test(line));
  assert.equal(fetches.length, 2, step.run);
  for (const line of fetches) assert.match(line, /git fetch --no-tags --depth=1 origin/);
  assert.doesNotMatch(step.run, /--depth=(?!1\b)\d+/);
  // The stamp is the same commit the ref names: the PR head, or the pushed SHA.
  const stamp = ci.jobs["package-artifact"].steps.find((s) => s.env?.OMNIROUTE_BUILD_SHA);
  assert.equal(
    stamp.env.OMNIROUTE_BUILD_SHA,
    "${{ github.event.pull_request.head.sha || github.sha }}"
  );
});
