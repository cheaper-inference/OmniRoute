/**
 * An upstream that says "longer than the model's context length" (Kimi, and gateways in front of it)
 * is telling OmniRoute the prompt does not fit. If OmniRoute does not read that as a context
 * overflow, a combo does not fall over to a model with a larger window and the account is
 * treated as broken. Claude Code, Qwen Code and Kimi Code all read these wordings as overflow.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "context-overflow-wordings-"));

const { isContextOverflowText, checkFallbackError } =
  await import("../../open-sse/services/accountFallback.ts");
const { isRequestScoped400 } =
  await import("../../open-sse/services/accountFallback/requestScoped400.ts");
const { isContextOverflow400 } = await import("../../open-sse/services/combo/comboPredicates.ts");
const { isContextOverflowError } = await import("../../open-sse/services/modelFamilyFallback.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");

// Wordings that were not read as overflow before ...
const NEW_WORDINGS = [
  "The prompt is longer than the model's context length",
  "Invalid request: the input is longer than the model's context length (262144)",
  "Request exceeds the context length of the model",
  "The input exceeded the model's context-length of 8192 tokens",
  "Input exceeds model context_length",
];
// ... and wordings that were, which must keep matching.
const KNOWN_WORDINGS = [
  "This model's maximum context length is 4096 tokens",
  "context_length_exceeded",
  "Input is too long.",
  "prompt is too long: 210724 tokens > 200000 maximum",
  "Your request exceeded model token limit: 262144 (requested: 308458)",
];
const OVERFLOW_WORDINGS = [...NEW_WORDINGS, ...KNOWN_WORDINGS];

test("every overflow wording is read as a context overflow", () => {
  for (const text of OVERFLOW_WORDINGS) {
    assert.equal(isContextOverflowText(text), true, `isContextOverflowText: ${text}`);
    assert.equal(isContextOverflow400(text), true, `isContextOverflow400: ${text}`);
  }
});

test("a JSON error body with the wording is read the same way", () => {
  const body = JSON.stringify({
    error: {
      type: "invalid_request_error",
      message: "The prompt is longer than the model's context length",
    },
  });
  assert.equal(isContextOverflowText(body), true);
  assert.equal(isContextOverflow400(body), true);
});

test("rate-limit wording and parameter-validation echoes are still not overflow", () => {
  for (const text of [
    "Rate limit reached: maximum input tokens per minute exceeded",
    "tokens per minute (TPM): Limit 30000, Used 29000, Requested 5000",
    "Invalid value for max_tokens: maximum token count is 32768",
    "The max_tokens parameter is illegal: maximum token value exceeded",
    '{"error":{"code":"invalid_value","message":"context length must be an integer"}}',
    "context length must be a positive integer",
    "Unknown parameter: context_length",
    "The longer prompt option is not supported by this model",
    "Unknown parameter: context",
    "invalid api key",
    "The model does not support a context of that kind",
  ]) {
    assert.equal(isContextOverflowText(text), false, text);
  }
});

// A 400 that says the prompt does not fit is request-scoped: another account of the same model
// fails the same way, so the account must not be cooled down, and the combo may try a model with a
// larger window.
test("an overflow 400 is a zero-cooldown model-capacity fallback and request-scoped", () => {
  for (const text of OVERFLOW_WORDINGS) {
    const decision = checkFallbackError(400, text, 0, "m", "kimi");
    assert.equal(decision.shouldFallback, true, text);
    assert.equal(decision.cooldownMs, 0, text);
    assert.equal(isRequestScoped400(400, text), true, text);
  }
});

// The same 400 decides whether a sibling model with a larger window is tried. That check reads
// errorClassifier.ts, so it must know Anthropic's wording too.
test("Anthropic's 'prompt is too long' starts the larger-model fallback", () => {
  const body = JSON.stringify({
    type: "error",
    error: {
      type: "invalid_request_error",
      message: "prompt is too long: 210724 tokens > 200000 maximum",
    },
  });
  assert.equal(isContextOverflowError(400, body), true);
  assert.equal(
    classifyProviderError(400, body, "anthropic"),
    PROVIDER_ERROR_TYPES.CONTEXT_OVERFLOW
  );
  assert.equal(isContextOverflowError(429, body), false, "only a 400 is an overflow");
});
