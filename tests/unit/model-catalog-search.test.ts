import test from "node:test";
import assert from "node:assert/strict";

import {
  createModelSearch,
  getModelCatalogSourceLabel,
  matchesModelCatalogQuery,
  normalizeModelCatalogSource,
} from "../../src/shared/utils/modelCatalogSearch.ts";
import { filterGlobalModelList } from "../../src/lib/combos/builderDraft.ts";
import { filterCatalogModels } from "../../src/app/(dashboard)/dashboard/models/modelCatalogUtils.ts";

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
  // Words are matched one by one, so a space no longer needs a separator in the id.
  assert.equal(matchesModelCatalogQuery("a b", { modelId: "a_b" }), true);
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

const FLASH = { id: "deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash", provider: "Acme Cloud" };

// The model search boxes, each reduced to "does this query find this model". The API key
// model picker filters with createModelSearch([id, name, provider]) directly.
const MATCHERS: Record<string, (query: string, model: typeof FLASH) => boolean> = {
  "model picker": (query, model) =>
    matchesModelCatalogQuery(query, {
      modelId: model.id,
      modelName: model.name,
      provider: model.provider,
    }),
  "models page": (query, model) =>
    filterCatalogModels([{ ...model, type: "chat", providerId: "acme" }], {
      query,
      providerId: "all",
      type: "all",
    }).length === 1,
  "combo builder": (query, model) =>
    filterGlobalModelList(
      [
        {
          providerId: "acme",
          providerName: model.provider,
          modelId: model.id,
          modelName: model.name,
        } as Parameters<typeof filterGlobalModelList>[0][number],
      ],
      query
    ).length === 1,
  "API key model picker": (query, model) =>
    createModelSearch(query)([model.id, model.name, model.provider]),
};

const ISTANBUL = { id: "istanbul-large", name: "İSTANBUL IŞIK", provider: "Acme Cloud" };

const CASES: Array<[label: string, query: string, model: typeof FLASH, expected: boolean]> = [
  ["skips the words between", "DeepSeek Flash", FLASH, true],
  ["any word order", "flash deepseek", FLASH, true],
  ["partial words", "deep fla", FLASH, true],
  ["words split across name and provider", "acme flash", FLASH, true],
  ["punctuation for a space", "v4-1 flash", FLASH, true],
  ["space for punctuation", "deepseek v4 1", FLASH, true],
  ["extra spaces", "  deepseek   flash ", FLASH, true],
  ["one word missing", "deepseek pro", FLASH, false],
  ["a version that is not there", "deepseek 4.2", FLASH, false],
  ["no word matches", "claude opus", FLASH, false],
  ["empty query", "", FLASH, true],
  ["blank query", "   ", FLASH, true],
  ["Turkish dotted capital", "istanbul", ISTANBUL, true],
  ["Turkish dotless i", "ışık İstanbul", ISTANBUL, true],
  ["Turkish letters typed as ASCII", "isik istanbul", ISTANBUL, true],
];

for (const [matcherName, finds] of Object.entries(MATCHERS)) {
  for (const [label, query, model, expected] of CASES) {
    test(`${matcherName} search: ${label}`, () => {
      assert.equal(finds(query, model), expected);
    });
  }
}

test("a search word never matches across the end of one field and the start of the next", () => {
  assert.equal(createModelSearch("flash-deep")(["x-flash", "deepseek"]), false);
  assert.equal(createModelSearch("shde")(["flash", "deepseek"]), false);
});
