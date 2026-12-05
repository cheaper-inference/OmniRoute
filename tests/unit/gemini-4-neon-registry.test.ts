import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Gemini 4 Neon (2026-11-18) is served to Google AI Pro and Ultra plans by the live
// Antigravity `:fetchAvailableModels` catalog at its -low/-medium/-high/-xhigh tier
// ids, and to paid Gemini API keys as `gemini-4-neon`. Without registry entries the
// tiers routed but were unpriced ($0), the bare id was rejected, and the output cap
// fell back to the 16384 default (#20665).
// Source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon

const previousDataDir = process.env.DATA_DIR;
const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-gemini-4-neon-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { calculateCostDetailed } = await import("../../src/lib/usage/costCalculator.ts");
const { GEMINI_4_NEON_PRICING } =
  await import("../../src/shared/constants/pricing/shared-tiers.ts");
const { getModelSpec } = await import("../../src/shared/constants/modelSpecs.ts");
const { ANTIGRAVITY_SHARED_MODELS } =
  await import("../../open-sse/config/antigravitySharedModels.ts");
const { resolveAntigravityModelId, isUserCallableAntigravityModelId } =
  await import("../../open-sse/config/antigravityModelAliases.ts");
const { withAntigravityClientEffortModels } =
  await import("../../open-sse/config/antigravityClientEffort.ts");
const { resolveAntigravityOutputCap } =
  await import("../../open-sse/executors/antigravityOutputCap.ts");
const { geminiProvider } = await import("../../open-sse/config/providers/registry/gemini/index.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

const TIERS = [
  "gemini-4-neon-low",
  "gemini-4-neon-medium",
  "gemini-4-neon-high",
  "gemini-4-neon-xhigh",
];
const ONE_M = { input: 1_000_000, output: 1_000_000 };

test("Neon pricing is the published $3 / $15 rate with $0.15 cached input", () => {
  assert.equal(GEMINI_4_NEON_PRICING.input, 3);
  assert.equal(GEMINI_4_NEON_PRICING.output, 15);
  assert.equal(GEMINI_4_NEON_PRICING.cached, 0.15);
});

for (const provider of ["antigravity", "agy"]) {
  for (const id of [...TIERS, "gemini-4-neon"]) {
    test(`${provider}/${id} is priced at the Neon rate`, async () => {
      const result = await calculateCostDetailed(provider, id, ONE_M);
      assert.equal(result.priced, true);
      assert.equal(result.costUsd, 18);
    });
  }
}

test("the Gemini API-key provider lists gemini-4-neon and prices it", async () => {
  const neon = geminiProvider.models.find((model) => model.id === "gemini-4-neon");
  assert.ok(neon, "gemini registry must include gemini-4-neon");
  assert.equal(neon.toolCalling, true);
  assert.equal(neon.supportsVision, true);

  const result = await calculateCostDetailed("gemini", "gemini-4-neon", ONE_M);
  assert.equal(result.priced, true);
  assert.equal(result.costUsd, 18);
});

test("the shared Antigravity catalog lists the four Neon tiers", () => {
  for (const id of TIERS) {
    const model = ANTIGRAVITY_SHARED_MODELS.find((entry) => entry.id === id);
    assert.ok(model, `${id} must be in ANTIGRAVITY_SHARED_MODELS`);
    assert.equal(model.contextLength, 1048576);
    assert.equal(model.maxOutputTokens, 65535);
    assert.equal(model.supportsReasoning, true);
    assert.equal(model.supportsVision, true);
    assert.equal(model.toolCalling, true);
  }
});

test("Antigravity resolves bare gemini-4-neon to the high tier and keeps tier ids verbatim", () => {
  assert.equal(resolveAntigravityModelId("gemini-4-neon"), "gemini-4-neon-high");
  assert.equal(isUserCallableAntigravityModelId("gemini-4-neon"), true);
  for (const id of TIERS) {
    assert.equal(resolveAntigravityModelId(id), id);
    assert.equal(isUserCallableAntigravityModelId(id), true);
  }
});

test("Neon tiers use their declared output cap, not the 16384 fallback", () => {
  for (const id of TIERS) assert.equal(resolveAntigravityOutputCap(id), 65535, id);
});

test("gemini-4-neon has a model spec with the four thinking levels, default high", () => {
  for (const id of ["gemini-4-neon", "gemini/gemini-4-neon", "agy/gemini-4-neon-high"]) {
    const spec = getModelSpec(id);
    assert.ok(spec, `${id} must resolve a spec`);
    assert.equal(spec.maxOutputTokens, 65536);
    assert.equal(spec.contextWindow, 1048576);
    assert.deepEqual(spec.geminiThinkingLevels, ["low", "medium", "high", "xhigh"]);
    assert.equal(spec.defaultGeminiThinkingLevel, "high");
  }
});

test("the opt-in client-effort alias covers Neon, xhigh included", () => {
  const expanded = withAntigravityClientEffortModels(
    TIERS.map((id) => ({ id })),
    true
  );
  const alias = expanded.find((row) => row.id === "gemini-4-neon");
  assert.ok(alias, "gemini-4-neon alias must be offered when its tiers are advertised");
  assert.equal(alias.name, "Gemini 4 Neon");
  assert.deepEqual((alias as { supportedThinkingEfforts?: string[] }).supportedThinkingEfforts, [
    "low",
    "medium",
    "high",
    "xhigh",
  ]);
});
