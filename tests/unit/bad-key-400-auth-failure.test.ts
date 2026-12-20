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

// The request path does not hand over the raw body as text. It hands over the extracted upstream
// message, and the parsed upstream body next to it.
const geminiError = (message: string, reason?: string) => ({
  error: {
    code: 400,
    message,
    status: "INVALID_ARGUMENT",
    ...(reason
      ? {
          details: [
            {
              "@type": "type.googleapis.com/google.rpc.LocalizedMessage",
              locale: "en-US",
              message,
            },
            {
              "@type": "type.googleapis.com/google.rpc.ErrorInfo",
              reason,
              domain: "googleapis.com",
            },
          ],
        }
      : {}),
  },
});
const GEMINI_EXPIRED = "API key expired. Please renew the API key.";
const XAI_BAD_KEY_BODY = JSON.parse(XAI_BAD_KEY) as { code: string; error: string };
const GEMINI_BAD_KEY_BODY = JSON.parse(GEMINI_BAD_KEY) as { error: { message: string } };
const fallbackFor = (provider: string, message: string, upstreamBody: unknown) =>
  checkFallbackError(400, message, 0, "m", provider, null, null, { upstreamBody });

test("the extracted message plus the parsed body is recognised from the body's own fields", () => {
  for (const [provider, message, body] of [
    ["gemini", GEMINI_BAD_KEY_BODY.error.message, GEMINI_BAD_KEY_BODY],
    ["gemini", GEMINI_EXPIRED, geminiError(GEMINI_EXPIRED, "API_KEY_INVALID")],
    ["gemini", GEMINI_EXPIRED, geminiError(GEMINI_EXPIRED, "API_KEY_EXPIRED")],
    // Some Gemini endpoints wrap the error in an array.
    ["gemini", GEMINI_EXPIRED, [geminiError(GEMINI_EXPIRED, "API_KEY_INVALID")]],
    ["xai", XAI_BAD_KEY_BODY.error, XAI_BAD_KEY_BODY],
    ["xai-oauth", XAI_BAD_KEY_BODY.error, XAI_BAD_KEY_BODY],
  ] as const) {
    const label = `${provider}: ${message}`;
    assert.equal(
      classifyProviderError(400, message, provider, body),
      PROVIDER_ERROR_TYPES.UNAUTHORIZED,
      label
    );
    const result = fallbackFor(provider, message, body);
    assert.deepEqual(
      [result.shouldFallback, result.cooldownMs, result.reason],
      [true, 0, "auth_error"],
      label
    );
  }
});

test("a 400 that only mentions a bad key in its text is not an auth failure", () => {
  // Synthetic answers: the bad-key wording sits inside the message, as when a request field is
  // echoed back. Nothing in the error's own fields says the key is bad.
  const geminiMention =
    "Invalid JSON payload received. Unknown name \"API key not valid\" at 'contents[0]': Cannot find field.";
  const xaiMention =
    'Invalid request content: the field "Incorrect API key provided" is not supported.';
  for (const [provider, message, body] of [
    ["gemini", geminiMention, geminiError(geminiMention)],
    ["gemini", geminiMention, geminiError(geminiMention, "FIELD_NOT_FOUND")],
    ["xai", xaiMention, { code: "Client specified an invalid argument", error: xaiMention }],
    ["xai-oauth", xaiMention, { code: "Client specified an invalid argument", error: xaiMention }],
  ] as const) {
    assert.equal(classifyProviderError(400, message, provider, body), null, message);
    assert.equal(classifyProviderError(400, JSON.stringify(body), provider), null, message);
    assert.notEqual(fallbackFor(provider, message, body).reason, "auth_error", message);
    assert.notEqual(
      checkFallbackError(400, JSON.stringify(body), 0, "m", provider).reason,
      "auth_error",
      message
    );
  }
});

test("the bad-key wording alone, with no upstream error fields, is not enough", () => {
  for (const [provider, message] of [
    ["gemini", GEMINI_BAD_KEY_BODY.error.message],
    ["xai", XAI_BAD_KEY_BODY.error],
  ] as const) {
    assert.equal(classifyProviderError(400, message, provider), null, provider);
    assert.notEqual(
      checkFallbackError(400, message, 0, "m", provider).reason,
      "auth_error",
      provider
    );
  }
});

test("the upstream body inside the caller's structured error is read too", () => {
  // markAccountUnavailable hands the body over this way, next to the extracted message.
  const structured = (upstreamBody: unknown) => ({
    code: undefined,
    type: undefined,
    upstreamBody,
  });
  for (const reason of ["API_KEY_INVALID", "API_KEY_EXPIRED"]) {
    assert.equal(
      classifyProviderError(
        400,
        GEMINI_EXPIRED,
        "gemini",
        undefined,
        structured(geminiError(GEMINI_EXPIRED, reason))
      ),
      PROVIDER_ERROR_TYPES.UNAUTHORIZED,
      reason
    );
  }
  const mention =
    "Invalid JSON payload received. Unknown name \"API key not valid\" at 'contents[0]': Cannot find field.";
  assert.equal(
    classifyProviderError(400, mention, "gemini", undefined, structured(geminiError(mention))),
    null
  );
  assert.equal(
    classifyProviderError(400, GEMINI_EXPIRED, "gemini", undefined, structured(undefined)),
    null
  );
});
