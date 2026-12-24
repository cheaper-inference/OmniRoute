import test from "node:test";
import assert from "node:assert/strict";

import {
  getModelCatalogSourceLabel,
  matchesModelCatalogQuery,
  normalizeModelCatalogSource,
} from "../../src/shared/utils/modelCatalogSearch.ts";

test("model catalog source normalization groups manual and synced rows separately", () => {
  assert.equal(normalizeModelCatalogSource("manual"), "custom");
  assert.equal(normalizeModelCatalogSource("imported"), "imported");
  assert.equal(normalizeModelCatalogSource("api-sync"), "imported");
  assert.equal(normalizeModelCatalogSource("fallback"), "fallback");
  assert.equal(normalizeModelCatalogSource("alias"), "alias");
  assert.equal(normalizeModelCatalogSource(undefined), "system");
});

test("model catalog source labels stay user-facing", () => {
  assert.equal(getModelCatalogSourceLabel("system"), "Built-in");
  assert.equal(getModelCatalogSourceLabel("custom"), "Custom");
  assert.equal(getModelCatalogSourceLabel("imported"), "Imported");
  assert.equal(getModelCatalogSourceLabel("fallback"), "Fallback");
  assert.equal(getModelCatalogSourceLabel("alias"), "Alias");
});

test("model catalog query matches id, display name, alias and source label", () => {
  const target = {
    modelId: "qwen/qwen3-coder-480b-a35b-instruct",
    modelName: "Qwen3 Coder 480B",
    alias: "best-qwen",
    source: "imported",
  };

  assert.equal(matchesModelCatalogQuery("", target), true);
  assert.equal(matchesModelCatalogQuery("coder-480b", target), true);
  assert.equal(matchesModelCatalogQuery("best-qwen", target), true);
  assert.equal(matchesModelCatalogQuery("synced", target), true);
  assert.equal(matchesModelCatalogQuery("built-in", target), false);
});

test("model catalog query treats space, dot and hyphen as the same separator", () => {
  const hyphenId = { modelId: "claude-opus-5-5" };
  const dotId = { modelId: "claude-opus-5.5" };
  const spacedName = { modelId: "x", modelName: "Claude Opus 5.5" };
  const mini = { modelId: "gpt-4.1-mini" };

  assert.equal(matchesModelCatalogQuery("opus 5.5", hyphenId), true);
  assert.equal(matchesModelCatalogQuery("opus 5.5", dotId), true);
  assert.equal(matchesModelCatalogQuery("opus-5-5", spacedName), true);
  assert.equal(matchesModelCatalogQuery("opus.5.5", spacedName), true);
  assert.equal(matchesModelCatalogQuery("gpt 4.1", mini), true);
  assert.equal(matchesModelCatalogQuery("GPT  4-1 Mini", mini), true);
  assert.equal(matchesModelCatalogQuery("best qwen", { alias: "best-qwen" }), true);
  assert.equal(matchesModelCatalogQuery("built in", { modelId: "x", source: "system" }), true);
});

test("model catalog query separators do not widen the match beyond the typed tokens", () => {
  assert.equal(matchesModelCatalogQuery("opus 5.5", { modelId: "claude-opus-5" }), false);
  assert.equal(matchesModelCatalogQuery("opus 5.5", { modelId: "claude-opus-55" }), false);
  assert.equal(matchesModelCatalogQuery("opus 5.5", { modelName: "Claude Opus 5" }), false);
  assert.equal(matchesModelCatalogQuery("gpt 4.1", { modelId: "gpt-41-mini" }), false);
});

test("model catalog query keeps the exact-phrase matches it had before", () => {
  assert.equal(matchesModelCatalogQuery("claude-opus-5-5", { modelId: "claude-opus-5-5" }), true);
  assert.equal(matchesModelCatalogQuery("claude opus 5.5", { modelName: "Claude Opus 5.5" }), true);
  assert.equal(matchesModelCatalogQuery("best-qwen", { alias: "best-qwen" }), true);
  assert.equal(matchesModelCatalogQuery("synced", { modelId: "x", source: "imported" }), true);
  assert.equal(matchesModelCatalogQuery("built-in", { modelId: "x", source: "system" }), true);
  assert.equal(matchesModelCatalogQuery("a_b", { modelId: "a_b" }), true);
  assert.equal(matchesModelCatalogQuery("a b", { modelId: "a_b" }), false);
  assert.equal(matchesModelCatalogQuery("a/b", { modelId: "a_b" }), false);
  assert.equal(matchesModelCatalogQuery("a:b", { modelId: "a-b" }), false);
});

test("model catalog query made only of separators behaves as an exact substring", () => {
  // source "custom" has a search text without hyphen or dot, so only the id decides.
  const plain = { modelId: "gpt4", source: "custom" };
  assert.equal(matchesModelCatalogQuery("-", { modelId: "claude-opus-5", source: "custom" }), true);
  assert.equal(matchesModelCatalogQuery("-", plain), false);
  assert.equal(
    matchesModelCatalogQuery(".", { modelId: "claude-opus-5.5", source: "custom" }),
    true
  );
  assert.equal(
    matchesModelCatalogQuery(".", { modelId: "claude-opus-5-5", source: "custom" }),
    false
  );
  assert.equal(
    matchesModelCatalogQuery("--", { modelId: "claude-opus-5-5", source: "custom" }),
    false
  );
  assert.equal(matchesModelCatalogQuery(" - ", plain), false);
  assert.equal(matchesModelCatalogQuery("   ", plain), true);
  assert.equal(matchesModelCatalogQuery("", plain), true);
});
