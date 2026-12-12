import test from "node:test";
import assert from "node:assert/strict";
import { enforceFinalOutputTokenBudget } from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";

// #21840: a context-guard rejection reported only the final number ("estimated 694503 input
// tokens, limit 512000"), 6x above what the estimator chain can produce for the same body, so
// the operator could not tell which section it measured. The rejection warning now logs the
// per-section breakdown and the calibrated/raw ratio; the client-facing message is unchanged.

function capture() {
  const warnings: string[] = [];
  return {
    warnings,
    log: {
      warn: (_scope: string, message: string) => warnings.push(message),
      info: () => {},
    },
  };
}

const OVERSIZED_BODY = {
  model: "glm-5.3",
  messages: [
    { role: "system", content: "s".repeat(4_000) },
    { role: "user", content: "u".repeat(8_000) },
  ],
  tools: [{ type: "function", function: { name: "read_file", parameters: { type: "object" } } }],
};

test("a guard rejection logs the per-section breakdown next to the guard's total", () => {
  const { warnings, log } = capture();
  const result = enforceFinalOutputTokenBudget({
    body: OVERSIZED_BODY as unknown as Record<string, unknown>,
    finalEstimatedInputTokens: 694_503,
    finalContextLimit: 512_000,
    contextWindowChecksDisabled: false,
    modelOutputCap: null,
    effectiveInputCap: null,
    provider: "openai-compatible-chat",
    effectiveModel: "glm-5.3",
    sourceFormat: "openai",
    targetFormat: "openai",
    log,
  });

  assert.equal(result.ok, false);
  assert.equal(warnings.length, 1, "one warning for the rejection");
  const warning = warnings[0];
  assert.match(warning, /estimated 694503 input tokens/, "keeps the existing message");
  assert.match(warning, /breakdown: messages=\d+ tools=\d+ system=\d+ instructions=\d+/);
  assert.match(warning, /rawTotal=\d+/);
  assert.match(warning, /guardTotal=694503/);
  // The reported 694503 against this body is what the issue called impossible; the ratio is the
  // number that makes it visible without a repro.
  assert.match(warning, /factor=\d+\.\d{2}|factor=n\/a/);
});

test("the client-facing rejection message stays clean (no diagnostic payload)", () => {
  const { log } = capture();
  const result = enforceFinalOutputTokenBudget({
    body: OVERSIZED_BODY as unknown as Record<string, unknown>,
    finalEstimatedInputTokens: 694_503,
    finalContextLimit: 512_000,
    contextWindowChecksDisabled: false,
    modelOutputCap: null,
    effectiveInputCap: null,
    provider: "openai-compatible-chat",
    effectiveModel: "glm-5.3",
    sourceFormat: "openai",
    targetFormat: "openai",
    log,
  });

  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.doesNotMatch(result.message, /breakdown|rawTotal|guardTotal|factor=/);
});

test("an accepted request logs no breakdown warning", () => {
  const { warnings, log } = capture();
  const result = enforceFinalOutputTokenBudget({
    body: OVERSIZED_BODY as unknown as Record<string, unknown>,
    finalEstimatedInputTokens: 1_000,
    finalContextLimit: 512_000,
    contextWindowChecksDisabled: false,
    modelOutputCap: null,
    effectiveInputCap: null,
    provider: "openai-compatible-chat",
    effectiveModel: "glm-5.3",
    sourceFormat: "openai",
    targetFormat: "openai",
    log,
  });

  assert.equal(result.ok, true);
  assert.deepEqual(warnings, []);
});
