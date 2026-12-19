import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-21250-"));
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "21250-test-secret";

const { RateLimitReason } = await import("../../open-sse/config/constants.ts");
const { checkFallbackError } = await import("../../open-sse/services/accountFallback.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { isCreditsExhaustedForStatus } =
  await import("../../open-sse/services/accountFallback/creditsExhaustedForStatus.ts");
const { resolveTerminalConnectionStatus } =
  await import("../../src/sse/services/authTerminalStatus.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance?.();
});

test("#21250 Anthropic 400: credit balance too low parks connection as credits_exhausted", () => {
  const jsonBody = JSON.stringify({
    type: "error",
    error: {
      type: "invalid_request_error",
      message:
        "Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.",
    },
  });
  const rawPrefixText =
    "[400]: Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.";

  for (const body of [jsonBody, rawPrefixText]) {
    assert.equal(isCreditsExhaustedForStatus(400, "anthropic", body), true);
    assert.equal(
      classifyProviderError(400, body, "anthropic"),
      PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED
    );

    const r = checkFallbackError(400, body, 0, "claude-sonnet-4-6", "anthropic");
    assert.equal(r.shouldFallback, true);
    assert.equal(r.reason, RateLimitReason.QUOTA_EXHAUSTED);
    assert.equal(r.creditsExhausted, true);

    const terminal = resolveTerminalConnectionStatus(
      400,
      r,
      classifyProviderError(400, body, "anthropic"),
      "anthropic",
      false,
      body
    );
    assert.equal(terminal, "credits_exhausted");
  }
});

test("#21250 HTTP 403: free quota exhausted routes to terminal quota exhaustion", () => {
  const text =
    '[403]: The free quota has been exhausted. To continue accessing the model on a paid basis, please complete your payment information （or disable the "use free tier only" mode in the management console if already completed）.';

  assert.equal(isCreditsExhaustedForStatus(403, "siliconflow", text), true);
  assert.equal(
    classifyProviderError(403, text, "siliconflow"),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED
  );

  const r = checkFallbackError(403, text, 0, "deepseek-ai/DeepSeek-V3", "siliconflow");
  assert.equal(r.shouldFallback, true);
  assert.equal(r.reason, RateLimitReason.QUOTA_EXHAUSTED);
  assert.equal(r.creditsExhausted, true);

  const terminal = resolveTerminalConnectionStatus(
    403,
    r,
    classifyProviderError(403, text, "siliconflow"),
    "siliconflow",
    false,
    text
  );
  assert.equal(terminal, "credits_exhausted");
});

test("#21250 Anthropic 400: specified API usage limits retains reset timestamp", () => {
  const futureDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  const yyyy = futureDate.getUTCFullYear();
  const mm = String(futureDate.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(futureDate.getUTCDate()).padStart(2, "0");
  const hh = String(futureDate.getUTCHours()).padStart(2, "0");
  const min = String(futureDate.getUTCMinutes()).padStart(2, "0");
  const text = `[400]: You have reached your specified API usage limits. You will regain access on ${yyyy}-${mm}-${dd} at ${hh}:${min} UTC.`;

  assert.equal(isCreditsExhaustedForStatus(400, "anthropic", text), true);
  assert.equal(classifyProviderError(400, text, "anthropic"), PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED);

  const r = checkFallbackError(400, text, 0, "claude-sonnet-4-6", "anthropic");
  assert.equal(r.shouldFallback, true);
  assert.equal(r.reason, RateLimitReason.QUOTA_EXHAUSTED);
  assert.equal(r.creditsExhausted, true);
  assert.ok(
    typeof r.quotaResetHintMs === "number" && r.quotaResetHintMs > 0,
    `expected reset hint > 0, got ${r.quotaResetHintMs}`
  );
  assert.equal(r.cooldownMs, r.quotaResetHintMs);

  const terminal = resolveTerminalConnectionStatus(
    400,
    r,
    classifyProviderError(400, text, "anthropic"),
    "anthropic",
    false,
    text
  );
  assert.equal(terminal, "credits_exhausted");
});

test("#21250 Unrelated 400/403 validation or permission errors are NOT classified as quota exhaustion", () => {
  const invalidParam400 = JSON.stringify({
    type: "error",
    error: {
      type: "invalid_request_error",
      message: "Unknown parameter: 'top_k'.",
    },
  });
  const forbidden403 = JSON.stringify({
    type: "error",
    error: {
      type: "permission_error",
      message: "Your organization does not have access to this feature.",
    },
  });

  for (const [status, body] of [
    [400, invalidParam400],
    [403, forbidden403],
  ] as const) {
    assert.equal(isCreditsExhaustedForStatus(status, "anthropic", body), false);
    assert.notEqual(
      classifyProviderError(status, body, "anthropic"),
      PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED
    );

    const r = checkFallbackError(status, body, 0, "claude-sonnet-4-6", "anthropic");
    assert.notEqual(r.creditsExhausted, true);
  }
});
