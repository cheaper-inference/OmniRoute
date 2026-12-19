import assert from "node:assert/strict";
import test from "node:test";

import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { normalizeDiscoveredModels } from "../../src/lib/providerModels/modelDiscovery.ts";
import { normalizeSyncedAvailableModels } from "../../src/lib/db/models/synced.ts";

const opus = {
  id: "anthropic/claude-opus-5-5",
  name: " Claude Opus 5.5 ",
  available: true,
  contextWindow: 1_000_000,
  capabilities: ["streaming", "reasoning", "vision", "tools", "audio", "fast", "compaction"],
};
const textOnly = { id: "openai/GPT-5.5", capabilities: ["streaming"] };

function discover(provider: string, data: unknown) {
  const config = deriveConfigFromRegistryModelsUrl(provider);
  assert.ok(config);
  return config.parseResponse(data);
}

test("Stencil discovery preserves the upstream id, window and advertised chat capabilities", () => {
  assert.deepEqual(discover("stencil", { data: [opus] }), [
    {
      id: "anthropic/claude-opus-5-5",
      name: "Claude Opus 5.5",
      contextWindow: 1_000_000,
      supportsThinking: true,
      supportsVision: true,
      supportsTools: true,
      supportedInputTypes: ["text", "image", "audio"],
      supportedEndpoints: ["chat"],
    },
  ]);
});

test("OMP Pass discovery drops unavailable, non-streaming and malformed rows without losing valid rows", () => {
  const parsed = discover("omp-pass", {
    data: [
      null,
      { ...opus, id: "anthropic/unavailable", available: false },
      { ...opus, id: "anthropic/unknown-availability", available: "true" },
      { ...opus, id: "stencil/spotlight-ranker", capabilities: ["reranking"] },
      { ...opus, id: "anthropic/missing-capabilities", capabilities: undefined },
      { ...opus, id: "anthropic/string-capabilities", capabilities: "streaming" },
      { ...opus, id: "anthropic/bad-capability", capabilities: ["streaming", 1] },
      { ...opus, id: "claude-opus-5-5" },
      { ...opus, id: "anthropic/" },
      { ...opus, id: "anthropic//claude" },
      { ...opus, id: " anthropic/claude" },
      { ...opus, id: "anthropic/claude\n" },
      { ...opus, id: "anthropic/claude\0" },
      { ...opus, id: "anthropic/.." },
      { ...opus, id: "anthropic/claude?version=2" },
      textOnly,
    ],
  });
  assert.deepEqual(parsed, [
    {
      id: "openai/GPT-5.5",
      name: "openai/GPT-5.5",
      supportsThinking: false,
      supportsVision: false,
      supportsTools: false,
      supportedInputTypes: ["text"],
      supportedEndpoints: ["chat"],
    },
  ]);
});

test("Stencil discovery yields no models for a malformed envelope and ignores invalid optional metadata", () => {
  assert.deepEqual(discover("stencil", { data: {} }), []);
  assert.deepEqual(discover("stencil", { models: [opus] }), []);
  const [model] = discover("stencil", {
    data: [{ ...textOnly, name: "   ", contextWindow: "1000000" }],
  });
  assert.equal(model.name, "openai/GPT-5.5");
  assert.equal(model.contextWindow, undefined);
});

test("Stencil discovery retains exact ids and capability verdicts through synced catalog normalization", () => {
  for (const provider of ["stencil", "omp-pass"]) {
    const parsed = discover(provider, { data: [opus, textOnly] });
    const synced = normalizeSyncedAvailableModels(
      normalizeDiscoveredModels(parsed, provider),
      provider
    );
    assert.deepEqual(synced, [
      {
        id: "anthropic/claude-opus-5-5",
        name: "Claude Opus 5.5",
        source: "imported",
        supportedEndpoints: ["chat"],
        inputTokenLimit: 1_000_000,
        supportsThinking: true,
        supportsTools: true,
        supportsVision: true,
        supportedInputTypes: ["text", "image", "audio"],
      },
      {
        id: "openai/GPT-5.5",
        name: "openai/GPT-5.5",
        source: "imported",
        supportedEndpoints: ["chat"],
        supportsThinking: false,
        supportsTools: false,
        supportsVision: false,
        supportedInputTypes: ["text"],
      },
    ]);
  }
});
