import test from "node:test";
import assert from "node:assert/strict";

const { normalizeOpenAiLikeModelsResponse } =
  await import("../../src/app/api/providers/[id]/models/discovery/normalizers.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");

test("normalizeOpenAiLikeModelsResponse keeps reasoning effort declarations (#15762)", () => {
  const out = normalizeOpenAiLikeModelsResponse(
    {
      data: [
        {
          id: "GLM-5.3",
          reasoning: { supported: true, supported_efforts: ["max", "high", "low"] },
          context_length: 1234,
          pricing: { prompt: "1" },
        },
        { id: "plain" },
      ],
    },
    "owner"
  ) as Array<Record<string, unknown>>;
  assert.deepEqual((out[0].reasoning as { supported_efforts: string[] }).supported_efforts, [
    "max",
    "high",
    "low",
  ]);
  assert.equal(out[0].owned_by, "owner");
  assert.equal(out[0].context_length, 1234);
  // Positive pricing must survive discovery so free-only import retains its paid veto.
  assert.deepEqual(out[0].pricing, { prompt: "1" });
  assert.deepEqual(Object.keys(out[1]).sort(), ["id", "name", "owned_by"]);
});

test("the limits of a model survive the model sync", () => {
  const out = normalizeOpenAiLikeModelsResponse(
    {
      data: [
        { id: "served", max_model_len: 250000, max_output_tokens: 32000 },
        { id: "bad", context_length: 0, max_model_len: -1, max_output_tokens: "32000" },
        {
          id: "worse",
          context_length: Infinity,
          max_model_len: Number.NaN,
          max_output_tokens: null,
        },
      ],
    },
    "owner"
  ) as Array<Record<string, unknown>>;
  assert.equal(out[0].max_model_len, 250000);
  assert.equal(out[0].max_output_tokens, 32000);
  // Only a positive finite number is a limit.
  assert.deepEqual(Object.keys(out[1]).sort(), ["id", "name", "owned_by"]);
  assert.deepEqual(Object.keys(out[2]).sort(), ["id", "name", "owned_by"]);

  const [stored] = normalizeDiscoveredModels(out, "openference");
  assert.equal(stored.inputTokenLimit, 250000);
  assert.equal(stored.outputTokenLimit, 32000);
});
