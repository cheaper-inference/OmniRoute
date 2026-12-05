/**
 * GPT-6.2 Sol and Astra on a ChatGPT-backed Codex connection accept far more than the 500K and 272K
 * the catalog first pinned. Measured on 2026-12-04 against the Codex backend: 450,018 and
 * 880,018 input tokens completed on Astra, 880,018 completed on Sol, and 1.06M was rejected with
 * context_length_exceeded. The local gate must not reject a request the upstream serves.
 */
import { enforceFinalOutputTokenBudget } from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import assert from "node:assert/strict";
import test from "node:test";

import {
  getResolvedModelCapabilities,
  resolveInputTokenCapForGate,
} from "../../src/lib/modelCapabilities.ts";

const CODEX_WINDOW = 872_000;

for (const provider of ["codex", "cx"]) {
  for (const model of ["gpt-6.2-sol", "gpt-6.2-astra"]) {
    test(`${provider}/${model} admits the measured Codex input window`, () => {
      assert.equal(getResolvedModelCapabilities({ provider, model }).contextWindow, CODEX_WINDOW);
      assert.equal(resolveInputTokenCapForGate({ provider, model }), CODEX_WINDOW);
    });
  }
}

test("the OpenAI API window for GPT-6.2 stays separate from the Codex window", () => {
  for (const model of ["gpt-6.2-sol", "gpt-6.2-astra"]) {
    assert.equal(
      getResolvedModelCapabilities({ provider: "openai", model }).contextWindow,
      1_050_000
    );
  }
});

// Replay the estimate at the direct-route rejection boundary, not a customer payload.
test("direct Astra accepts the previously rejected estimate and still enforces the cap", () => {
  const target = { provider: "codex", model: "gpt-6.2-astra" };
  const capabilities = getResolvedModelCapabilities(target);
  function admits(input: number) {
    return enforceFinalOutputTokenBudget({
      body: { max_output_tokens: 64 },
      finalEstimatedInputTokens: input,
      finalContextLimit: capabilities.contextWindow,
      modelOutputCap: capabilities.maxOutputTokens,
      effectiveInputCap: resolveInputTokenCapForGate(target),
      contextWindowChecksDisabled: false,
      provider: target.provider,
      effectiveModel: target.model,
      sourceFormat: FORMATS.OPENAI_RESPONSES,
      targetFormat: FORMATS.OPENAI_RESPONSES,
    }).ok;
  }
  assert.equal(admits(272_460), true);
  assert.equal(admits(872_001), false);
});
