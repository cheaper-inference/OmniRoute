import { test } from "node:test";
import assert from "node:assert/strict";
import { getModelsByProviderId } from "../../open-sse/config/providerModels.ts";

test("claude-web registry matches the current selectable model set", () => {
  const ids = getModelsByProviderId("claude-web")
    .map((model) => model.id)
    .sort();
  assert.deepEqual(
    ids,
    // contract changed: the registry lists what a free claude.ai account can pick, plus Opus 3,
    // which Claude Code does not offer (claude.ai bootstrap, 2026-12-07).
    ["claude-3-opus-20240229", "claude-sonnet-5-5", "claude-sonnet-5", "claude-haiku-5-5"].sort()
  );
});

test("claude-web registry keeps Opus 3 and excludes the other legacy Opus models", () => {
  const ids = new Set(getModelsByProviderId("claude-web").map((model) => model.id));

  // contract changed: Opus 3 is listed because claude.ai still offers it and Claude Code does not.
  assert.equal(ids.has("claude-3-opus-20240229"), true);
  assert.equal(ids.has("claude-opus-4-1-20250805-claude-ai"), false);
  assert.equal(ids.has("claude-opus-4-5-20251101"), false);
});
