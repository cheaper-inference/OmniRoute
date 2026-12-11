import assert from "node:assert/strict";
import test from "node:test";

import { parseModel } from "../../open-sse/services/model.ts";
import { resolveProviderAlias } from "../../open-sse/services/providerAlias.ts";
import {
  AI_PROVIDERS,
  getProviderAlias,
  resolveProviderId,
} from "../../src/shared/constants/providers.ts";

const knownAliasGaps = {
  zd: "zed", // Zed's hosted chat has a separate provider id.
  pi: "piapi", // Dashboard-only gateway entry with no chat registry entry.
  ggo: "getgoapi", // Dashboard-only gateway entry with no chat registry entry.
  lz: "laozhang", // Dashboard-only gateway entry with no chat registry entry.
  azure: "azure-openai", // Azure chat has deployment-specific routing.
  runway: "runwayml", // Video uses a dedicated registry.
  freepik: "magnific", // Image generation uses the legacy alias in its own registry.
  voyage: "voyage-ai", // Resolved by the embedding registry.
  jina: "jina-ai", // Embedding and search resolve this alias independently.
  fal: "fal-ai", // Image and video use dedicated registries.
  stability: "stability-ai", // Image generation uses a dedicated registry.
  bfl: "black-forest-labs", // Image generation uses a dedicated registry.
  mxbai: "mixedbread", // Embeddings use the canonical id in their own registry.
  jr: "jina-reader", // Registered as a scrape provider.
  tf: "tinyfish", // Registered as a scrape provider.
  ven: "venice-web", // The executor accepts this alias independently of chat model parsing.
  firefly: "adobe-firefly", // Image and video resolve this alias independently.
  ollama: "ollama-local", // TTS accepts this alias; search maps it to ollama-search.
  lmstudio: "lm-studio", // Local chat uses the connection id; embeddings use their own registry.
  dmr: "docker-model-runner", // Local chat is backed by a configured connection.
  ooba: "oobabooga", // Local chat is backed by a configured connection.
  codex_search: "codex-search", // Resolved by the search registry.
  "pplx-search": "perplexity-search", // Search is registered under its canonical id.
  anysearch: "anysearch-search", // Resolved by the search registry.
  fc: "firecrawl", // Registered under its canonical id in search and scrape.
  "google-pse": "google-pse-search", // Resolved by the search registry.
  nimble: "nimble-search", // Search is registered under its canonical id.
  parallel: "parallel-search", // Resolved by the search registry.
  keenable: "keenable-search", // Resolved by the search registry.
  linkup: "linkup-search", // Resolved by the search registry.
  searchapi: "searchapi-search", // Resolved by the search registry.
  searxng: "searxng-search", // Resolved by the search registry.
  x_search: "x-search", // Resolved by the search registry.
  xquik: "xquik-search", // Resolved by the search registry.
  dg: "deepgram", // Resolved by the audio registry.
  aai: "assemblyai", // Resolved by the audio registry.
  sx: "soniox", // Resolved by the audio registry.
  el: "elevenlabs", // Resolved by the audio registry.
  polly: "aws-polly", // Resolved by the audio registry.
  revai: "rev-ai", // Resolved by the audio registry.
  sm: "speechmatics", // Resolved by the audio registry.
  cpa: "cliproxyapi", // The embedded service exposes its models with the canonical id.
  nr: "9router", // Upstream proxy chat uses the 9Router executor.
};

// Covered by its own test in #22662 (tests/unit/aihorde-horde-alias.test.ts). Kept out of the
// parity check so this file passes whether or not that PR has landed.
const checkedElsewhere = new Set(["horde"]);

const chatPrefixes = {
  "mdl/x": "modal",
  "copilot/x": "copilot-web",
  "poe/x": "poe",
  "poe-web/x": "poe-web",
};

for (const [model, provider] of Object.entries(chatPrefixes)) {
  test(`${model} routes to ${provider}`, () => {
    assert.equal(parseModel(model).provider, provider);
  });
}

test("the dashboard publishes separate Poe API and Poe Web prefixes", () => {
  assert.equal(getProviderAlias("poe-web"), "poe-web");
  assert.equal(resolveProviderId("poe"), "poe");
});

test("dashboard aliases agree with the chat router except for the documented gaps", () => {
  const unresolvedAliases = Object.values(AI_PROVIDERS)
    .filter(({ alias }) => alias && !checkedElsewhere.has(alias))
    .filter(({ alias, id }) => alias !== id && resolveProviderAlias(alias) !== id)
    .map(({ alias, id }) => `${alias} -> ${id}`)
    .sort();
  const expectedGaps = Object.entries(knownAliasGaps)
    .map(([alias, id]) => `${alias} -> ${id}`)
    .sort();

  assert.deepEqual(unresolvedAliases, expectedGaps);
});
