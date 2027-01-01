import assert from "node:assert/strict";
import test from "node:test";

import {
  CODEX_FAST_TIER_DEFAULT_SUPPORTED_MODELS,
  resolveCodexGlobalFastServiceTier,
} from "../../src/lib/providers/codexFastTier.ts";

function models(tier: string, supportedModels: unknown) {
  return resolveCodexGlobalFastServiceTier({
    codexServiceTier: { enabled: true, tier, supportedModels },
  }).supportedModels;
}

test("tier model lists ignore non-strings and retain trimmed duplicates in order", () => {
  const values = [null, " first ", ["nested"], 42, " ", { name: "ignored" }, "second", "first"];
  assert.deepEqual(models("priority", values), ["first", "second", "first"]);
});

test("empty filtered model lists retain tier-specific defaults", () => {
  const invalid = [null, false, " "];
  assert.deepEqual(models("priority", invalid), CODEX_FAST_TIER_DEFAULT_SUPPORTED_MODELS);
  assert.deepEqual(models("ultrafast", invalid), []);
  assert.deepEqual(
    models("priority", { 0: "first", length: 1 }),
    CODEX_FAST_TIER_DEFAULT_SUPPORTED_MODELS
  );
});
