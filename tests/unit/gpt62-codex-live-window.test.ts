/**
 * GPT-6.2 Sol and Astra on a ChatGPT-backed Codex connection keep the documented windows (500K and
 * 272K). One connection measured more on 2026-12-04: 450,018 and 880,018 input tokens completed on
 * Astra, 880,018 completed on Sol, and 1.06M was rejected with context_length_exceeded. An operator
 * whose account serves the larger window raises the cap with a per-model context override.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omni-gpt62-codex-window-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const contexts = await import("../../src/lib/db/modelContextOverrides.ts");
const { enforceFinalOutputTokenBudget } =
  await import("../../open-sse/handlers/chatCore/finalOutputBudget.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { getResolvedModelCapabilities, resolveInputTokenCapForGate } =
  await import("../../src/lib/modelCapabilities.ts");

const MEASURED_WINDOW = 872_000;
const DEFAULT_WINDOWS = { "gpt-6.2-sol": 500_000, "gpt-6.2-astra": 272_000 } as const;

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function admitsAstra(input: number) {
  const target = { provider: "codex", model: "gpt-6.2-astra" };
  const capabilities = getResolvedModelCapabilities(target);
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

for (const [model, window] of Object.entries(DEFAULT_WINDOWS)) {
  test(`codex/${model} keeps the documented Codex window by default`, () => {
    assert.equal(getResolvedModelCapabilities({ provider: "codex", model }).contextWindow, window);
    assert.equal(resolveInputTokenCapForGate({ provider: "codex", model }), window);
  });
}

test("the OpenAI API window for GPT-6.2 stays separate from the Codex window", () => {
  for (const model of Object.keys(DEFAULT_WINDOWS)) {
    assert.equal(
      getResolvedModelCapabilities({ provider: "openai", model }).contextWindow,
      1_050_000
    );
  }
});

test("direct Astra rejects the measured estimate until the operator raises the window", () => {
  assert.equal(admitsAstra(272_460), false);
});

test("a per-model context override admits the measured Codex window and still enforces it", (t) => {
  for (const model of Object.keys(DEFAULT_WINDOWS)) {
    contexts.setModelContextOverride("codex", model, MEASURED_WINDOW, "manual");
  }
  t.after(() => {
    for (const model of Object.keys(DEFAULT_WINDOWS)) {
      contexts.removeModelContextOverride("codex", model);
    }
  });
  for (const model of Object.keys(DEFAULT_WINDOWS)) {
    assert.equal(
      getResolvedModelCapabilities({ provider: "codex", model }).contextWindow,
      MEASURED_WINDOW
    );
    assert.equal(resolveInputTokenCapForGate({ provider: "codex", model }), MEASURED_WINDOW);
  }
  assert.equal(admitsAstra(272_460), true);
  assert.equal(admitsAstra(872_001), false);
});
