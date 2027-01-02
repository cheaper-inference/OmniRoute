// The detailed request log captures the headers of the client request, of the provider request and
// of the provider response. A header named like a credential keeps its name and none of its value.

import { test } from "node:test";
import assert from "node:assert/strict";

const { createRequestLogger } = await import("../../open-sse/utils/requestLogger.ts");

const VALUE = "FAKE-start-0123456789-abcdefghij-end42";

const CREDENTIAL_HEADERS = [
  "authorization",
  "Authorization",
  "proxy-authorization",
  "x-api-key",
  "api-key",
  "xi-api-key",
  "x-goog-api-key",
  "cookie",
  "set-cookie",
  "token",
  "x-auth-token",
  "x-amz-security-token",
  "x-omniroute-cli-token",
  "x-client-secret",
  // Names that a gateway or a connection's own headers use.
  "Ocp-Apim-Subscription-Key",
  "x-auth-key",
  "x-signature",
  "x-access-credential",
];

type Captured = Record<string, unknown>;

async function capture(headers: Record<string, unknown> | Headers): Promise<Captured[]> {
  const logger = await createRequestLogger("openai", "openai", "gpt-4o", {});
  logger.logClientRawRequest("/v1/chat/completions", {}, headers as Record<string, string>);
  logger.logTargetRequest("https://api.example.test/v1", headers as Record<string, string>, {});
  logger.logProviderResponse(200, "OK", headers as Record<string, string>, {});
  const payloads = logger.getPipelinePayloads();
  return [payloads?.clientRawRequest, payloads?.providerRequest, payloads?.providerResponse].map(
    (part) => part?.headers as Captured
  );
}

test("a credential header keeps its name and none of its value", async () => {
  for (const name of CREDENTIAL_HEADERS) {
    for (const headers of await capture({ [name]: VALUE })) {
      assert.equal(headers[name], "[REDACTED]", name);
    }
  }
});

test("the scheme of an authorization header goes with the value", async () => {
  for (const headers of await capture({ authorization: `Bearer ${VALUE}` })) {
    assert.equal(headers.authorization, "[REDACTED]");
  }
});

test("a Headers object and a list of cookies are captured the same way", async () => {
  for (const headers of await capture(new Headers({ "x-auth-token": VALUE }))) {
    assert.equal(headers["x-auth-token"], "[REDACTED]");
  }
  for (const headers of await capture({ "set-cookie": [VALUE, VALUE] })) {
    assert.equal(headers["set-cookie"], "[REDACTED]");
  }
});

test("the marks that OmniRoute adds to its own requests are captured the same way", async () => {
  const own = [
    "x-omniroute-lease-owner",
    "x-omniroute-self-hop",
    "x-opencode-relay-proxy",
    "x-opencode-relay-auth",
  ];
  for (const name of own) {
    for (const headers of await capture({ [name]: VALUE })) {
      assert.equal(headers[name], "[REDACTED]", name);
    }
  }
});

test("headers that carry no credential are captured as they came", async () => {
  const plain = {
    "content-type": "application/json",
    "x-request-id": VALUE,
    "x-ratelimit-remaining-tokens": "149984",
    "x-ratelimit-reset-tokens": "2026-12-26T18:00:00.000000000Z",
  };
  for (const headers of await capture(plain)) assert.deepEqual(headers, plain);
});
