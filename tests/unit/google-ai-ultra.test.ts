/**
 * google-ai-ultra-hermes — Hermes' Google AI Ultra sign-in replayed in OmniRoute.
 *
 * Pins the parts Google would notice if they drifted: the pinned Desktop
 * client resolution (env override, Portal desktop-config, cache), the ES256
 * DPoP proof on every token request, the nonce retry, and refresh-token
 * rotation. Inference is a plain Bearer call, so only the auth half is mocked.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";

import {
  GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID,
  buildDpopProof,
  clearGoogleAiUltraClientCache,
  codeExchangeJti,
  generateDpopJwk,
  refreshGoogleAiUltraToken,
} from "../../open-sse/services/googleAiUltraAuth.ts";

const b64urlJson = (value: string) =>
  JSON.parse(Buffer.from(value.split(".")[0], "base64url").toString("utf8"));
const claimsOf = (proof: string) =>
  JSON.parse(Buffer.from(proof.split(".")[1], "base64url").toString("utf8"));
// A fake secret with the installed-app shape, built at run time.
const FAKE_SECRET = ["GOC", "SPX-"].join("") + "x".repeat(28);
const portalResponse = (headers: Record<string, string> = {}) =>
  new Response(
    JSON.stringify({ client_id: GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID, client_secret: FAKE_SECRET }),
    { status: 200, headers: { "content-type": "application/json", ...headers } }
  );

test.after(() => clearGoogleAiUltraClientCache());

test("the DPoP proof is a signed ES256 jwt carrying only public key material", () => {
  const jwk = generateDpopJwk();
  const proof = buildDpopProof(jwk, { nonce: "n-1" });
  const [header, claims, signature] = proof.split(".");
  assert.equal(header.split(".").length, 1);
  const head = b64urlJson(proof);
  assert.equal(head.typ, "dpop+jwt");
  assert.equal(head.alg, "ES256");
  assert.equal(head.jwk.kty, "EC");
  assert.equal(head.jwk.crv, "P-256");
  assert.equal("d" in head.jwk, false, "the private scalar never leaves the process");
  const payload = claimsOf(proof);
  assert.equal(payload.htm, "POST");
  assert.equal(payload.htu, "https://oauth2.googleapis.com/token");
  assert.equal(payload.nonce, "n-1");
  assert.ok(Number.isInteger(payload.iat));
  // P1363 signature: 32-byte r + 32-byte s, i.e. 64 bytes.
  assert.equal(Buffer.from(signature, "base64url").length, 64);
  assert.ok(claims.length > 0);
});

test("the code-exchange jti is the SHA-256 of the code", () => {
  const expected = createHashHex("abc");
  assert.equal(codeExchangeJti("abc"), expected);
  assert.notEqual(codeExchangeJti("abc"), codeExchangeJti("abd"));
});

function createHashHex(value: string): string {
  return createHash("sha256").update(value).digest("base64url");
}

test("an env client pair wins over the Portal", async () => {
  clearGoogleAiUltraClientCache();
  let fetched = 0;
  const client = await (
    await import("../../open-sse/services/googleAiUltraAuth.ts")
  ).resolveGoogleAiUltraClient(
    { GOOGLE_AI_ULTRA_CLIENT_ID: "env-id", GOOGLE_AI_ULTRA_CLIENT_SECRET: "env-secret" },
    (async () => {
      fetched++;
      return new Response("{}");
    }) as typeof fetch
  );
  assert.deepEqual(client, { clientId: "env-id", clientSecret: "env-secret" });
  assert.equal(fetched, 0);
});

test("the Portal secret is cached and reused with the pinned client id", async () => {
  clearGoogleAiUltraClientCache();
  const { resolveGoogleAiUltraClient } =
    await import("../../open-sse/services/googleAiUltraAuth.ts");
  let calls = 0;
  const fakeFetch = (async () => {
    calls++;
    return portalResponse({ "cache-control": "max-age=120" });
  }) as typeof fetch;
  const first = await resolveGoogleAiUltraClient({}, fakeFetch);
  const second = await resolveGoogleAiUltraClient({}, fakeFetch);
  assert.deepEqual(first, {
    clientId: GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID,
    clientSecret: FAKE_SECRET,
  });
  assert.deepEqual(second, first);
  assert.equal(calls, 1, "the second call reads the cache");
});

test("a failed Portal fetch falls back to the pinned client id", async () => {
  clearGoogleAiUltraClientCache();
  const { resolveGoogleAiUltraClient } =
    await import("../../open-sse/services/googleAiUltraAuth.ts");
  const client = await resolveGoogleAiUltraClient({}, (async () => {
    throw new Error("portal down");
  }) as typeof fetch);
  assert.equal(client.clientId, GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID);
  assert.equal(client.clientSecret, "");
});

test("a refresh retries once on use_dpop_nonce and persists the rotated token", async () => {
  clearGoogleAiUltraClientCache();
  process.env.GOOGLE_AI_ULTRA_CLIENT_ID = "cid";
  process.env.GOOGLE_AI_ULTRA_CLIENT_SECRET = "csecret";
  const jwk = generateDpopJwk();
  const seen: Array<Record<string, string>> = [];
  let call = 0;
  const fakeFetch = (async (_url: string, init: RequestInit) => {
    call++;
    const headers = init.headers as Record<string, string>;
    seen.push(headers);
    assert.ok(headers.DPoP, "every attempt carries a proof");
    if (call === 1) {
      return new Response(JSON.stringify({ error: "use_dpop_nonce" }), {
        status: 400,
        headers: { "dpop-nonce": "server-nonce" },
      });
    }
    return new Response(
      JSON.stringify({ access_token: "new-at", refresh_token: "rotated-rt", expires_in: 3599 }),
      { status: 200, headers: { "dpop-nonce": "next-nonce" } }
    );
  }) as typeof fetch;
  try {
    const result = await refreshGoogleAiUltraToken(
      { refreshToken: "old-rt", providerSpecificData: { dpopPrivateJwk: JSON.stringify(jwk) } },
      undefined,
      fakeFetch
    );
    assert.equal(call, 2, "one retry, then success");
    assert.equal(claimsOf(seen[1].DPoP).nonce, "server-nonce");
    assert.ok(result && "accessToken" in result);
    assert.equal(result.accessToken, "new-at");
    assert.equal(result.refreshToken, "rotated-rt", "the rotated refresh token is returned");
    assert.equal(result.providerSpecificData.dpopNonce, "next-nonce");
    assert.equal(typeof result.providerSpecificData.dpopPrivateJwk, "string");
  } finally {
    delete process.env.GOOGLE_AI_ULTRA_CLIENT_ID;
    delete process.env.GOOGLE_AI_ULTRA_CLIENT_SECRET;
  }
});

test("a legacy object DPoP JWK still refreshes and serializes to string, using proxyFetch for portal config", async () => {
  clearGoogleAiUltraClientCache();
  const jwk = generateDpopJwk();
  const urls: string[] = [];
  const fakeFetch = (async (input: string | URL | Request) => {
    const url = String(input);
    urls.push(url);
    if (url.includes("desktop-config")) {
      return portalResponse();
    }
    return new Response(JSON.stringify({ access_token: "at-2", expires_in: 3600 }), {
      status: 200,
    });
  }) as typeof fetch;

  const result = await refreshGoogleAiUltraToken(
    { refreshToken: "rt-2", providerSpecificData: { dpopPrivateJwk: jwk } },
    undefined,
    fakeFetch
  );
  assert.ok(
    urls.some((u) => u.includes("desktop-config")),
    "portal config fetch must use proxyFetch"
  );
  assert.ok(result && "accessToken" in result);
  assert.equal(typeof result.providerSpecificData.dpopPrivateJwk, "string");
  clearGoogleAiUltraClientCache();
});

test("googleAiUltra.mapTokens stores dpopPrivateJwk as a JSON string", async () => {
  const { googleAiUltra } = await import("../../src/lib/oauth/providers/googleAiUltra.ts");
  const jwk = generateDpopJwk();
  const mapped = googleAiUltra.mapTokens(
    {
      access_token: "at",
      refresh_token: "rt",
      expires_in: 3600,
      scope: "openid",
      dpop_jwk: jwk,
      dpop_nonce: "dn",
    } as Parameters<typeof googleAiUltra.mapTokens>[0],
    undefined
  );
  assert.equal(mapped.providerSpecificData.dpopPrivateJwk, JSON.stringify(jwk));
});

test("a dead grant is reported unrecoverable", async () => {
  clearGoogleAiUltraClientCache();
  const jwk = generateDpopJwk();
  const result = await refreshGoogleAiUltraToken(
    { refreshToken: "rt", providerSpecificData: { dpopPrivateJwk: JSON.stringify(jwk) } },
    undefined,
    (async (input: string | URL | Request) =>
      String(input).includes("desktop-config")
        ? portalResponse()
        : new Response(JSON.stringify({ error: "invalid_grant" }), { status: 400 })) as typeof fetch
  );
  assert.deepEqual(result, { error: "unrecoverable_refresh_error", code: "invalid_grant" });
  clearGoogleAiUltraClientCache();
});

test("the authorize URL carries PKCE, offline consent and the state nonce", async () => {
  const { googleAiUltra } = await import("../../src/lib/oauth/providers/googleAiUltra.ts");
  const url = new URL(
    googleAiUltra.buildAuthUrl(googleAiUltra.config, "http://127.0.0.1/cb", "st-1", "challenge")
  );
  assert.equal(url.searchParams.get("code_challenge"), "challenge");
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.equal(url.searchParams.get("access_type"), "offline");
  assert.equal(url.searchParams.get("prompt"), "consent");
  assert.equal(url.searchParams.get("nonce"), "st-1");
  assert.match(url.searchParams.get("scope") || "", /peruserquota/);
});

test("the provider is registered on the Interactions executor", async () => {
  const { PROVIDERS } = await import("../../src/lib/oauth/providers/index.ts");
  assert.ok(PROVIDERS["google-ai-ultra-hermes"]);
  const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
  const entry = getRegistryEntry("google-ai-ultra-hermes");
  assert.equal(entry?.format, "openai");
  assert.equal(entry?.executor, "google-ai-ultra-hermes");
  assert.equal(entry?.authType, "oauth");
  assert.equal(entry?.authHeader, "bearer");
  assert.deepEqual(
    entry?.models.map((model) => model.id),
    [
      "gemini-4-hydrogen",
      "gemini-4-carbon",
      "gemini-4-neon",
      "gemini-3.5-flash-lite",
      "gemini-flash-lite-latest",
    ]
  );
});
