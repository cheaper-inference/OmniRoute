/**
 * Upstream Pydantic validators reject oversized request bodies with
 * "List should have at most N items after validation". Combo routing has a much larger
 * default messages budget than upstream gateways (e.g. aethercomputee caps the `messages`
 * list at 500 items for glm-5.4 / mimo-2.6-flash), so a combo target reaching that upstream
 * cap must fall over to a target with a higher limit instead of being treated as a
 * malformed request and abandoned.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "context-overflow-message-count-limit-"));

const {
  isContextOverflowText,
  checkFallbackError,
  isMessageCountLimitText,
  isMessageCountOnlyOverflowText,
} = await import("../../open-sse/services/accountFallback.ts");
const { isRequestScoped400 } =
  await import("../../open-sse/services/accountFallback/requestScoped400.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");

const CANONICAL_TEXT =
  "Invalid request parameter 'messages': List should have at most 500 items after validation, not 644";
const CANONICAL_BODY = JSON.stringify({
  error: {
    type: "invalid_request_error",
    message: CANONICAL_TEXT,
  },
});

test("the canonical Pydantic message-count error is read as a context overflow", () => {
  assert.equal(isContextOverflowText(CANONICAL_TEXT), true);
  const decision = checkFallbackError(400, CANONICAL_TEXT, 0, "openai-compat", "glm-5.4");
  assert.equal(decision.shouldFallback, true);
  assert.equal(decision.cooldownMs, 0);
  assert.equal(decision.reason, RateLimitReason.MODEL_CAPACITY);
});

test("a JSON error body with the same wording is read the same way", () => {
  assert.equal(isContextOverflowText(CANONICAL_BODY), true);
  const decision = checkFallbackError(400, CANONICAL_BODY, 0, "openai-compat", "glm-5.4");
  assert.equal(decision.shouldFallback, true);
  assert.equal(decision.cooldownMs, 0);
  assert.equal(decision.reason, RateLimitReason.MODEL_CAPACITY);
});

test("the wording matches whatever count the upstream cap uses", () => {
  const text = "List should have at most 100 items after validation, not 150";
  assert.equal(isContextOverflowText(text), true);
  const decision = checkFallbackError(400, text, 0, "openai-compat", "glm-5.4");
  assert.equal(decision.shouldFallback, true);
  assert.equal(decision.cooldownMs, 0);
  assert.equal(decision.reason, RateLimitReason.MODEL_CAPACITY);
});

test("the bare wording still matches and the 400 is request-scoped", () => {
  assert.equal(isContextOverflowText("List should have at most 500 items"), true);
  assert.equal(isRequestScoped400(400, CANONICAL_TEXT), true);
});

test("rate-limit wording that mentions list or items is not reclassified as overflow", () => {
  const rateLimitTexts = [
    "Rate limit reached for requests per minute: 60",
    "tokens per minute (TPM): Limit 30000, Used 29000, Requested 5000",
  ];
  for (const text of rateLimitTexts) {
    assert.equal(isContextOverflowText(text), false, text);
  }
});

test("parameter-validation wording that mentions items is not reclassified as overflow", () => {
  assert.equal(isContextOverflowText("max_items parameter must be between 1 and 100"), false);
});

test("isMessageCountLimitText recognizes the Pydantic list-cap wording", () => {
  assert.equal(isMessageCountLimitText(CANONICAL_TEXT), true);
  assert.equal(
    isMessageCountLimitText("This model's maximum context length is 4096 tokens"),
    false
  );
});

test("isMessageCountOnlyOverflowText is true only for message-count-only overflow texts", () => {
  assert.equal(isMessageCountOnlyOverflowText(CANONICAL_TEXT), true);
  assert.equal(
    isMessageCountOnlyOverflowText("prompt is too long: 210724 tokens > 200000 maximum"),
    false
  );
  assert.equal(
    isMessageCountOnlyOverflowText("Rate limit reached for requests per minute: 60"),
    false
  );
});
