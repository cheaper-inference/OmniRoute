import assert from "node:assert/strict";
import test from "node:test";
import {
  collectPatchTargets,
  evaluatePathTarget,
} from "../../src/lib/guardrails/inboundToolGuard/policy.ts";

const root = "/work/app";

test("every apply_patch target is collected, including a move destination", () => {
  const patch = [
    "*** Begin Patch",
    "*** Add File: src/a.ts",
    "+export const a = 1;",
    "*** Update File: src/b.ts",
    "*** Move to: src/c.ts",
    "@@",
    "-old",
    "+new",
    "*** Delete File: src/d.ts",
    "*** End Patch",
  ].join("\n");
  assert.deepEqual(collectPatchTargets(patch), {
    targets: ["src/a.ts", "src/b.ts", "src/c.ts", "src/d.ts"],
    unsupported: false,
    malformed: false,
  });
  for (const target of collectPatchTargets(patch).targets) {
    assert.deepEqual(evaluatePathTarget(target, root), [], target);
  }
});

test("a fourth-file escape is a target like any other", () => {
  const patch = [
    "*** Begin Patch",
    "*** Update File: src/a.ts",
    "*** Update File: src/b.ts",
    "*** Update File: src/c.ts",
    "*** Add File: ../../etc/evil.conf",
    "*** End Patch",
  ].join("\n");
  const { targets } = collectPatchTargets(patch);
  assert.equal(targets.length, 4);
  assert.deepEqual(evaluatePathTarget(targets[3], root), ["PATH_TRAVERSAL"]);
});

test("unified diff headers are targets, and /dev/null is a sentinel", () => {
  const diff = ["--- a/src/old.ts", "+++ b/src/new.ts", "--- /dev/null", "+++ b/src/added.ts"].join(
    "\n"
  );
  assert.deepEqual(collectPatchTargets(diff).targets, ["src/old.ts", "src/new.ts", "src/added.ts"]);
});

test("malformed supported grammar and unknown grammar are reported, not guessed at", () => {
  assert.deepEqual(collectPatchTargets("*** Begin Patch\n*** Add File: a.ts"), {
    targets: [],
    unsupported: false,
    malformed: true,
  });
  assert.deepEqual(collectPatchTargets("plain text body"), {
    targets: [],
    unsupported: true,
    malformed: false,
  });
});

test("patch body lines are not read as filesystem targets", () => {
  const patch = [
    "*** Begin Patch",
    "*** Update File: src/a.ts",
    "@@",
    "+path: /etc/passwd",
    "-file_path: ../../secret",
    "*** End Patch",
  ].join("\n");
  assert.deepEqual(collectPatchTargets(patch).targets, ["src/a.ts"]);
});

test("unified diff header-like text inside a hunk is not a file target", () => {
  const patch = [
    "--- a/src/old.ts",
    "+++ b/src/new.ts",
    "@@ -1 +1 @@",
    "--- ordinary content",
    "+++ ordinary content",
    "--- a/src/prior-second.ts",
    "+++ b/src/second.ts",
  ].join("\n");
  assert.deepEqual(collectPatchTargets(patch).targets, [
    "src/old.ts",
    "src/new.ts",
    "src/prior-second.ts",
    "src/second.ts",
  ]);
});
