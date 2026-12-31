import assert from "node:assert/strict";
import { test } from "node:test";

import { getCompatibleProviderIcon } from "@/shared/utils/compatibleProviderIcon";

const src = "/providers/cli-generic.svg";

test("Claude Code nodes take precedence over the shared Anthropic prefix", () => {
  assert.deepEqual(getCompatibleProviderIcon("anthropic-compatible-cc-team"), {
    src,
    fallbackText: "CC",
  });
  assert.deepEqual(getCompatibleProviderIcon("anthropic-compatible-team-cc-west"), {
    src,
    fallbackText: "AC",
  });
});

test("OpenAI chat and responses nodes share the same fallback icon", () => {
  for (const id of ["openai-compatible-chat-team", "openai-compatible-responses-team"]) {
    assert.deepEqual(getCompatibleProviderIcon(id), { src, fallbackText: "OC" });
  }
});

test("built-in providers and embedded prefix lookalikes keep their own icon lookup", () => {
  for (const id of ["openai", "anthropic", "custom-openai-compatible-chat-team", ""]) {
    assert.equal(getCompatibleProviderIcon(id), undefined);
  }
});
