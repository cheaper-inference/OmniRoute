// Regression test: client credentials can arrive in an "acl-token" header (and in
// body fields spelled acl_token/aclToken, e.g. when a gateway or auth bridge hands
// its client JWT to the proxy under that name). The header pass
// (maskSensitiveHeaders in open-sse/utils/requestLogger.ts) substring-matches
// "token", so such headers only got the partial middle-mask (first 10 + last 5
// characters of the credential verbatim on disk). The payload pass
// (protectPayloadForLog → redactPayload → isSensitivePayloadKey) is exact-key over
// the normalized name, and "acltoken" was in neither SENSITIVE_KEYS nor
// SENSITIVE_CHALLENGE_KEYS, so nothing fully redacted the value before it reached
// persisted call-log artifacts. Adding "acltoken" to SENSITIVE_CHALLENGE_KEYS
// gives every spelling the same "[REDACTED]" treatment as authorization.

import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const { protectPayloadForLog } = await import("../../src/lib/logPayloads.ts");

test("protectPayloadForLog redacts acl-token headers like authorization", () => {
  const jwt = [{ alg: "HS256", typ: "JWT" }, { sub: "gateway-client-12345" }]
    .map((part) => Buffer.from(JSON.stringify(part)).toString("base64url"))
    .concat(randomBytes(32).toString("base64url"))
    .join(".");
  const protectedPayload = protectPayloadForLog({
    headers: {
      "acl-token": jwt,
      authorization: `Bearer ${jwt}`,
      "x-api-key": "anthropic-key-xyz",
    },
  }) as Record<string, unknown>;

  const headers = protectedPayload.headers as Record<string, unknown>;
  assert.equal(
    headers["acl-token"],
    "[REDACTED]",
    "acl-token must be redacted like authorization, not middle-masked"
  );
  assert.equal(headers.authorization, "[REDACTED]");
  assert.equal(headers["x-api-key"], "[REDACTED]");
});

test("protectPayloadForLog redacts acl_token/aclToken spellings via normalization", () => {
  const protectedPayload = protectPayloadForLog({
    headers: {
      acl_token: "underscore-spelling-secret",
      aclToken: "camel-spelling-secret",
    },
  }) as Record<string, unknown>;

  const headers = protectedPayload.headers as Record<string, unknown>;
  assert.equal(headers["acl_token"], "[REDACTED]");
  assert.equal(headers.aclToken, "[REDACTED]");
});

test("protectPayloadForLog keeps non-credential token-ish keys intact", () => {
  // The exact-key semantics must not over-redact diagnostic fields that merely
  // contain "token" as a substring of a different word.
  const protectedPayload = protectPayloadForLog({
    headers: { "content-type": "application/json" },
    body: { tokenizeMode: "aggressive", maxTokens: 4096 },
  }) as Record<string, unknown>;

  assert.equal(
    (protectedPayload.headers as Record<string, unknown>)["content-type"],
    "application/json"
  );
  assert.equal((protectedPayload.body as Record<string, unknown>).tokenizeMode, "aggressive");
  assert.equal((protectedPayload.body as Record<string, unknown>).maxTokens, 4096);
});
