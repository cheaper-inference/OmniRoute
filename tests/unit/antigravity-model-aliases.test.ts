import test from "node:test";
import assert from "node:assert/strict";

import {
  ANTIGRAVITY_PUBLIC_MODELS,
  getClientVisibleAntigravityModelName,
  isDiscoverableAntigravityModelId,
  isUserCallableAntigravityModelId,
  resolveAntigravityModelId,
  sortByAntigravityCatalogOrder,
  toClientAntigravityModelId,
  toClientAntigravityQuotaModelId,
} from "../../open-sse/config/antigravityModelAliases.ts";
import {
  isDiscoverableAgyModelId,
  isUserVisibleAgyQuotaModelId,
} from "../../open-sse/config/agyModels.ts";
import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";
import { openaiToAntigravityRequest } from "../../open-sse/translator/request/openai-to-gemini.ts";

function getPublicModel(id: string) {
  return ANTIGRAVITY_PUBLIC_MODELS.find((model) => model.id === id) as any;
}

// Gemini 4 Hydrogen is served only at its tier ids; each tier is a directly-callable public
// model. Keep this list in sync with ANTIGRAVITY_PUBLIC_MODELS/ANTIGRAVITY_MODEL_ALIASES.
const EXPECTED_TIERS = [
  ["gemini-4-hydrogen-xhigh", "Gemini 4 Hydrogen (XHigh)"],
  ["gemini-4-hydrogen-high", "Gemini 4 Hydrogen (High)"],
  ["gemini-4-hydrogen-medium", "Gemini 4 Hydrogen (Medium)"],
  ["gemini-4-hydrogen-low", "Gemini 4 Hydrogen (Low)"],
] as const;

// Google removed these from the Antigravity roster: neither callable, discoverable, nor
// shown as a quota bucket.
const REMOVED_ROSTER_IDS = [
  "gemini-3.8-flash",
  "gemini-3.8-flash-tiered",
  "gemini-3.8-flash-high",
  "gemini-3.8-flash-medium",
  "gemini-3.8-flash-low",
  "gemini-3.7-flash-tiered",
  "gemini-pro-agent",
  "gemini-3.1-pro-high",
  "gemini-3.1-pro-low",
  "gemini-3.1-flash-lite",
  "claude-opus-4-6-thinking",
  "claude-sonnet-4-6",
  "gpt-oss-120b",
  "gpt-oss-120b-medium",
  "gemini-4-argon",
  "gemini-4-argon-high",
  "gemini-4-argon-medium",
  "gemini-4-argon-low",
  "gemini-4-hydrogen-tiered-xhigh",
  "gemini-4-hydrogen-tiered-high",
  "gemini-4-hydrogen-sonar",
] as const;

const RETIRED_FLASH_IDS = [
  "gemini-3.6-flash-low",
  "gemini-3.6-flash-medium",
  "gemini-3.6-flash-high",
  "gemini-3.5-flash",
  "gemini-3.5-flash-extra-low",
  "gemini-3.5-flash-low",
  "gemini-3-flash-agent",
  "gemini-3.5-flash-medium",
  "gemini-3.5-flash-high",
  "gemini-3.5-flash-preview",
  "gemini-3.1-flash-lite-preview",
] as const;

test("toClientAntigravityQuotaModelId preserves upstream tier bucket IDs", () => {
  for (const [modelId] of EXPECTED_TIERS) {
    assert.equal(toClientAntigravityQuotaModelId(modelId), modelId);
  }
  // Always-allowed bucket passes through unchanged.
  assert.equal(toClientAntigravityQuotaModelId("credits"), "credits");
  // Retired preview buckets are dropped (hidden from clients).
  assert.equal(toClientAntigravityQuotaModelId("gemini-3.5-flash-preview"), null);
  assert.equal(toClientAntigravityQuotaModelId("gemini-3-flash-preview"), null);
  for (const retiredId of [...RETIRED_FLASH_IDS, ...REMOVED_ROSTER_IDS]) {
    assert.equal(toClientAntigravityQuotaModelId(retiredId), null);
  }
  assert.equal(toClientAntigravityQuotaModelId(""), null);
});

test("resolveAntigravityModelId maps the documented Antigravity aliases to upstream IDs", () => {
  assert.equal(resolveAntigravityModelId("gemini-3-pro-image-preview"), "gemini-3-pro-image");
  for (const [modelId] of EXPECTED_TIERS) {
    assert.equal(resolveAntigravityModelId(modelId), modelId);
  }
  // Tier-only families: the bare id resolves to its default tier.
  assert.equal(resolveAntigravityModelId("gemini-4-carbon"), "gemini-4-carbon-medium");
  assert.equal(resolveAntigravityModelId("gemini-4-hydrogen"), "gemini-4-hydrogen-high");
  assert.equal(resolveAntigravityModelId("gemini-4-neon"), "gemini-4-neon-high");
  // Aliases of removed models are gone: the ids pass through unchanged.
  for (const removedAlias of [
    "gemini-3.7-flash",
    "gemini-3.7-flash-high",
    "gemini-3.8-flash",
    "gemini-3.8-flash-tiered",
    "gemini-4-argon",
    "gpt-oss-120b",
    "gemini-3.1-pro-high",
    "gemini-claude-sonnet-4-5",
    "gemini-claude-sonnet-4-5-thinking",
    "gemini-claude-opus-4-5-thinking",
  ]) {
    assert.equal(resolveAntigravityModelId(removedAlias), removedAlias);
  }
  assert.equal(resolveAntigravityModelId("unknown-model"), "unknown-model");
});

test("toClientAntigravityModelId preserves public upstream IDs", () => {
  for (const [modelId] of EXPECTED_TIERS) {
    assert.equal(toClientAntigravityModelId(modelId), modelId);
  }
  assert.equal(toClientAntigravityModelId("claude-sonnet-5-5-high"), "claude-sonnet-5-5-high");
  assert.equal(toClientAntigravityModelId("claude-opus-5-5-high"), "claude-opus-5-5-high");
  assert.equal(toClientAntigravityModelId("gemini-3-pro-image"), "gemini-3-pro-image-preview");
});

test("isUserCallableAntigravityModelId only allows public chat-capable model IDs", () => {
  // Retired ids and their former upstream targets are neither aliased nor callable.
  assert.equal(isUserCallableAntigravityModelId("gemini-3-pro-preview"), false);
  assert.equal(isUserCallableAntigravityModelId("gemini-3.1-pro"), false);
  for (const retiredId of [...RETIRED_FLASH_IDS, ...REMOVED_ROSTER_IDS]) {
    assert.equal(isUserCallableAntigravityModelId(retiredId), false, retiredId);
  }
  for (const [modelId] of EXPECTED_TIERS) {
    assert.equal(isUserCallableAntigravityModelId(modelId), true);
  }
  // Bare tier-only ids are callable through their default-tier alias.
  assert.equal(isUserCallableAntigravityModelId("gemini-4-hydrogen"), true);
  assert.equal(isUserCallableAntigravityModelId("gemini-4-carbon"), true);
  assert.equal(isUserCallableAntigravityModelId("gemini-4-neon"), true);
  assert.equal(isUserCallableAntigravityModelId("gemini-2.5-pro"), false);
  assert.equal(isUserCallableAntigravityModelId("gemini-2.5-flash"), false);
  assert.equal(isUserCallableAntigravityModelId("gemini-2.5-flash-lite"), false);
  assert.equal(isUserCallableAntigravityModelId("gemini-2.5-flash-thinking"), false);
  // #3184: Claude IS user-callable through the Antigravity OAuth provider (same backend as
  // `agy`, verified empirically).
  assert.equal(isUserCallableAntigravityModelId("claude-opus-5-5-high"), true);
  assert.equal(isUserCallableAntigravityModelId("claude-sonnet-5-5-low"), true);
  assert.equal(isUserCallableAntigravityModelId("claude-sonnet-5"), false);
  assert.equal(isUserCallableAntigravityModelId("tab_flash_lite_preview"), false);
  assert.equal(isUserCallableAntigravityModelId("unknown-model"), false);
});

test("isDiscoverableAntigravityModelId accepts new live chat models without a static catalog entry", () => {
  assert.equal(isDiscoverableAntigravityModelId("gemini-4-hydrogen-high"), true);
  assert.equal(isDiscoverableAntigravityModelId("claude-sonnet-5"), true);
  assert.equal(isDiscoverableAntigravityModelId("gemini-new-live-tier"), true);
  // Orchestrator is a client-side planner/executor mode, not a routable model. The
  // worker id is its executor half.
  for (const id of [
    "gemini-pro-orchestrator",
    "gemini-pro-orchestrator-neon",
    "gemini-pro-orchestrator-argon",
    "gemini-flash-worker-agy",
  ]) {
    assert.equal(isDiscoverableAntigravityModelId(id), false, id);
    assert.equal(isDiscoverableAgyModelId(id), false, id);
    assert.equal(isUserVisibleAgyQuotaModelId(id), false, id);
  }
  // Returned by the upstream but absent from the consumer model selector: not discoverable.
  assert.equal(isDiscoverableAntigravityModelId("gemini-3.5-flash-lite"), false);
  assert.equal(isDiscoverableAntigravityModelId("gemini-3-flash"), false);

  for (const retiredId of [...RETIRED_FLASH_IDS, ...REMOVED_ROSTER_IDS]) {
    assert.equal(isDiscoverableAntigravityModelId(retiredId), false, retiredId);
  }

  assert.equal(isDiscoverableAntigravityModelId("tab_flash_lite_preview"), false);
  assert.equal(isDiscoverableAntigravityModelId("gemini-3.1-flash-image"), false);
  assert.equal(isDiscoverableAntigravityModelId("gemini-3.1-flash-tts-preview"), false);
  assert.equal(isDiscoverableAntigravityModelId("gemini-2.5-flash-preview-tts"), false);
  assert.equal(isDiscoverableAntigravityModelId(""), false);
});

test("ANTIGRAVITY_PUBLIC_MODELS exposes current live names and capabilities", () => {
  // #3184: Claude is exposed in the antigravity catalog (same backend as `agy`, verified).
  assert.deepEqual(getPublicModel("claude-opus-5-5-high"), {
    id: "claude-opus-5-5-high",
    name: "Claude Opus 5.5 (High)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  });
  assert.equal(getPublicModel("claude-sonnet-5-5-medium").name, "Claude Sonnet 5.5 (Medium)");
  assert.equal(getPublicModel("claude-sonnet-5-5-medium").contextLength, 1000000);
  assert.equal(getPublicModel("claude-sonnet-5"), undefined);
  for (const [modelId, displayName] of EXPECTED_TIERS) {
    assert.deepEqual(getPublicModel(modelId), {
      id: modelId,
      name: displayName,
      contextLength: 1048576,
      maxOutputTokens: 262144,
      supportsReasoning: true,
      supportsVision: true,
      toolCalling: true,
    });
    assert.equal(getClientVisibleAntigravityModelName(modelId), displayName);
  }
  for (const retiredId of [...RETIRED_FLASH_IDS, ...REMOVED_ROSTER_IDS]) {
    assert.equal(getPublicModel(retiredId), undefined, retiredId);
  }
  assert.equal(getPublicModel("gemini-3-pro-image-preview"), undefined);
  assert.equal(getPublicModel("gemini-3.1-flash-image"), undefined);
  assert.equal(getPublicModel("gemini-2.5-computer-use-preview-10-2025"), undefined);
});

test("ANTIGRAVITY_PUBLIC_MODELS has no duplicate model IDs", () => {
  const ids = ANTIGRAVITY_PUBLIC_MODELS.map((model) => model.id);
  const seen = new Set<string>();
  const duplicates = ids.filter((id) => {
    if (seen.has(id)) return true;
    seen.add(id);
    return false;
  });
  assert.deepEqual(duplicates, [], `duplicate model IDs found: ${duplicates.join(", ")}`);
});

test("AntigravityExecutor.transformRequest preserves tier upstream IDs", async () => {
  const executor = new AntigravityExecutor();
  for (const [modelId] of EXPECTED_TIERS) {
    const result = await executor.transformRequest(
      `antigravity/${modelId}`,
      {
        request: {
          contents: [{ role: "user", parts: [{ text: "Hello" }] }],
        },
      },
      true,
      { projectId: "project-1" }
    );

    if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
    assert.equal(result.model, resolveAntigravityModelId(modelId));
    assert.deepEqual(result.request.contents, [{ role: "user", parts: [{ text: "Hello" }] }]);
  }
});

test("AntigravityExecutor.transformRequest sends Claude through Gemini-compatible Cloud Code schema", async () => {
  const executor = new AntigravityExecutor();
  const bridged = openaiToAntigravityRequest(
    "claude-opus-5-5-high",
    {
      messages: [{ role: "user", content: "Hello" }],
      max_completion_tokens: 32_000,
      temperature: 0.5,
      reasoning_effort: "high",
    },
    true,
    { projectId: "project-1" } as any
  );

  const result = await executor.transformRequest(
    "antigravity/claude-opus-5-5-high",
    bridged,
    true,
    {
      projectId: "project-1",
    }
  );

  if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
  const request = result.request as any;
  assert.deepEqual(request.contents, [{ role: "user", parts: [{ text: "Hello" }] }]);
  // The thinkingBudget+1 bump lands on 32769 and survives, because this model
  // declares a limit above it. Asserting the declared limit first means a
  // catalogue change fails here with the reason rather than with a bare number
  // mismatch. The old fallback of 16384 (#4636) now applies only to models the
  // catalogue does not know, which is the case the Antigravity 400 was about.
  const declared = ANTIGRAVITY_PUBLIC_MODELS.find(
    (m) => m.id === "claude-opus-5-5-high"
  )?.maxOutputTokens;
  assert.equal(declared, 128000, "claude-opus-5-5-high's declared output limit moved");
  assert.equal(request.generationConfig.maxOutputTokens, 32769);
  assert.equal(request.generationConfig.temperature, 0.5);
  assert.equal(request.generationConfig.topK, 40);
  assert.equal(request.generationConfig.topP, 1);
  assert.equal(request.messages, undefined);
  assert.equal(request.system, undefined);
  assert.equal(request.max_tokens, undefined);
  assert.equal(request.stream, undefined);
  assert.equal(request.temperature, undefined);
  assert.equal(request.thinking, undefined);
  assert.equal(request.generationConfig.thinkingConfig, undefined);
});

test("discovered models are ordered like the catalog, with unknown ids after it", () => {
  const upstreamOrder = [
    "claude-sonnet-5-5-high",
    "gemini-new-live-tier",
    "gemini-4-neon-low",
    "gemini-4-carbon-high",
    "gemini-another-live-tier",
    "gemini-4-neon-xhigh",
    "claude-opus-5-5-low",
  ].map((id) => ({ id }));

  assert.deepEqual(
    sortByAntigravityCatalogOrder(upstreamOrder).map((model) => model.id),
    [
      "gemini-4-carbon-high",
      "gemini-4-neon-xhigh",
      "gemini-4-neon-low",
      "claude-opus-5-5-low",
      "claude-sonnet-5-5-high",
      "gemini-new-live-tier",
      "gemini-another-live-tier",
    ]
  );
  // The whole catalog, shuffled, comes back in catalog order.
  const catalogIds = ANTIGRAVITY_PUBLIC_MODELS.map((model) => model.id);
  assert.deepEqual(
    sortByAntigravityCatalogOrder([...ANTIGRAVITY_PUBLIC_MODELS].reverse()).map(
      (model) => model.id
    ),
    catalogIds
  );
});
