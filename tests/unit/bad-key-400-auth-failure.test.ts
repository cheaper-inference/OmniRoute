import assert from "node:assert/strict";
import test from "node:test";
import {
  classifyProviderError,
  PROVIDER_ERROR_TYPES,
} from "../../open-sse/services/errorClassifier.ts";
import { checkFallbackError } from "../../open-sse/services/accountFallback.ts";
import { resolveTerminalConnectionStatus } from "../../src/sse/services/authTerminalStatus.ts";

// xAI and the Gemini API answer a bad key with HTTP 400, not 401.
const XAI_BAD_KEY = JSON.stringify({
  code: "Client specified an invalid argument",
  error: "Incorrect API key provided: xa***. You can obtain an API key from https://console.x.ai.",
});
const GEMINI_BAD_KEY = JSON.stringify({
  error: {
    code: 400,
    message: "API key not valid. Please pass a valid API key.",
    status: "INVALID_ARGUMENT",
    details: [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason: "API_KEY_INVALID" }],
  },
});

test("a 400 bad-key answer from xAI and Gemini is an auth failure", () => {
  for (const [provider, body] of [
    ["xai", XAI_BAD_KEY],
    ["xai-oauth", XAI_BAD_KEY],
    ["gemini", GEMINI_BAD_KEY],
  ] as const) {
    assert.equal(
      classifyProviderError(400, body, provider),
      PROVIDER_ERROR_TYPES.UNAUTHORIZED,
      provider
    );
  }
});

test("a 400 bad-key answer parks the connection as expired", () => {
  const type = classifyProviderError(400, XAI_BAD_KEY, "xai");
  assert.equal(
    resolveTerminalConnectionStatus(400, {}, type, "xai", false, XAI_BAD_KEY, "c1"),
    "expired"
  );
});

test("other 400 answers from the same providers stay unclassified", () => {
  for (const [provider, body] of [
    ["xai", JSON.stringify({ error: "Invalid argument: messages must not be empty" })],
    ["gemini", JSON.stringify({ error: { code: 400, message: "Invalid JSON payload received." } })],
    ["xai", JSON.stringify({ error: "The model grok-9 does not exist" })],
  ] as const) {
    assert.equal(classifyProviderError(400, body, provider), null, body);
  }
});

test("the same bad-key wording from another provider is not reclassified", () => {
  for (const provider of ["openai", "deepseek", "groq", "mistral"]) {
    assert.equal(classifyProviderError(400, XAI_BAD_KEY, provider), null, provider);
    assert.equal(classifyProviderError(400, GEMINI_BAD_KEY, provider), null, provider);
  }
});

test("the fallback decision rotates to the next account with no cooldown and an auth reason", () => {
  for (const [provider, body] of [
    ["xai", XAI_BAD_KEY],
    ["gemini", GEMINI_BAD_KEY],
  ] as const) {
    const result = checkFallbackError(400, body, 0, "m", provider);
    assert.equal(result.shouldFallback, true, provider);
    assert.equal(result.cooldownMs, 0, provider);
    assert.equal(result.reason, "auth_error", provider);
  }
  const other = checkFallbackError(400, XAI_BAD_KEY, 0, "m", "openai");
  assert.equal(other.shouldFallback, false);
});
