import test from "node:test";
import assert from "node:assert/strict";

// KEA-10845: /v1beta generateContent dropped generationConfig.stopSequences.
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");

test("KEA-10845: generationConfig.stopSequences becomes the OpenAI stop list", () => {
  const out = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "Count to 40." }] }],
      generationConfig: { stopSequences: ["7"], maxOutputTokens: 50 },
    },
    "cheaperinference/gemini-3.1-flash-lite",
    false
  );
  assert.deepEqual((out as { stop?: unknown }).stop, ["7"]);
});

test("generationConfig maps sampling penalties and seed", () => {
  const out = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "Count to 40." }] }],
      generationConfig: { presencePenalty: -0.5, frequencyPenalty: 0, seed: 0, topK: 20 },
    },
    "cheaperinference/gemini-3.1-flash-lite",
    false
  );

  assert.equal(out.presence_penalty, -0.5);
  assert.equal(out.frequency_penalty, 0);
  assert.equal(out.seed, 0);
  assert.equal("top_k" in out, false);
});
