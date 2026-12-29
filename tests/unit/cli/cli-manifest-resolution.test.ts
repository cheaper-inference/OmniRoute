import assert from "node:assert/strict";
import test from "node:test";

import { manifestModelArgs, resolveManifestTarget } from "../../../bin/cli/cli-manifest.mjs";

test("normalized aliases obey the same capability limits as canonical CLI targets", () => {
  for (const target of [" Continue ", " CN "]) {
    assert.equal(resolveManifestTarget(target, "configure"), "continue");
    assert.equal(resolveManifestTarget(target, "launch"), "continue");
    assert.equal(resolveManifestTarget(target, "run"), undefined);
  }
});

test("blank and unknown inputs do not resolve to a default CLI target", () => {
  for (const target of ["", "   ", "missing-cli-target"]) {
    assert.equal(resolveManifestTarget(target, "run"), undefined);
  }
});

test("Aider receives exactly one provider prefix and no model flag for an empty selection", () => {
  assert.deepEqual(manifestModelArgs("aider", ""), []);
  assert.deepEqual(manifestModelArgs("aider", "openai/group/model"), [
    "--model",
    "openai/group/model",
  ]);
  assert.deepEqual(manifestModelArgs("aider", "group/model"), ["--model", "openai/group/model"]);
});
