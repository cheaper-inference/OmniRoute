import assert from "node:assert/strict";
import { after, before, mock, test } from "node:test";
import {
  exportJWK,
  exportSPKI,
  generateKeyPair,
  SignJWT,
  UnsecuredJWT,
  type CryptoKey,
  type JWTPayload,
} from "jose";
import { resetOidcDiscoveryCache } from "@/server/authz/oidcInference/config";
import {
  verifyOidcInferenceToken,
  type OidcInferenceVerifyResult,
} from "@/server/authz/oidcInference/verifyToken";

const ISSUER = "https://issuer.example/realms/inference";
const AUDIENCE = "account";
const CLIENT = "inference-client";
const JWKS_URI = `${ISSUER}/jwks`;
const KID = "test-verifier-key";

const config = {
  enabled: true,
  issuer: ISSUER,
  audience: AUDIENCE,
  allowedAzp: [CLIENT, "another-trusted-client"],
  roleMappings: [],
  defaultKeyGroupId: null,
};

let signingKey: CryptoKey;
let unrelatedKey: CryptoKey;
let publicKey: CryptoKey;

before(async () => {
  const pair = await generateKeyPair("RS256", { extractable: true });
  signingKey = pair.privateKey;
  publicKey = pair.publicKey;
  unrelatedKey = (await generateKeyPair("RS256")).privateKey;
  const jwk = { ...(await exportJWK(publicKey)), alg: "RS256", kid: KID, use: "sig" };
  mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url === `${ISSUER}/.well-known/openid-configuration`) {
      return Response.json({ issuer: ISSUER, jwks_uri: JWKS_URI });
    }
    assert.equal(url, JWKS_URI, "the verifier should only read the local fixture");
    return Response.json({ keys: [jwk] });
  });
});

after(() => {
  mock.restoreAll();
  resetOidcDiscoveryCache();
});

function claims(overrides: JWTPayload = {}): JWTPayload {
  return {
    iss: ISSUER,
    aud: AUDIENCE,
    sub: "inference-user",
    azp: CLIENT,
    exp: Math.floor(Date.now() / 1000) + 300,
    ...overrides,
  };
}

function sign(overrides: JWTPayload = {}, headerTyp = "at+jwt", key = signingKey): Promise<string> {
  return new SignJWT(claims(overrides))
    .setProtectedHeader({ alg: "RS256", kid: KID, typ: headerTyp })
    .sign(key);
}

function assertInvalid(result: OidcInferenceVerifyResult): void {
  assert.deepEqual(result, {
    ok: false,
    status: 401,
    code: "AUTH_OIDC_INFERENCE_INVALID",
    message: "Invalid SSO token",
  });
}

test("rejects a signed ID token issued for the inference audience", async () => {
  assertInvalid(await verifyOidcInferenceToken(await sign({ typ: "ID" }, "JWT"), config));
});

test("rejects an explicit ID claim even with an access-token header", async () => {
  assertInvalid(await verifyOidcInferenceToken(await sign({ typ: "ID" }), config));
});

test("rejects a generic JWT without a Bearer claim", async () => {
  assertInvalid(await verifyOidcInferenceToken(await sign({}, "JWT"), config));
});

test("rejects an access token for an unlisted authorized party", async () => {
  const token = await sign({ azp: "unrelated-client" });
  assertInvalid(await verifyOidcInferenceToken(token, config));
});

test("rejects a missing authorized party when the allowlist is populated", async () => {
  const token = await sign({ azp: undefined });
  assertInvalid(await verifyOidcInferenceToken(token, config));
});

test("accepts a valid access token from an allowed authorized party", async () => {
  const token = await sign();
  const result = await verifyOidcInferenceToken(token, config);
  assert.ok(result.ok);
  assert.equal(result.identity.sub, "inference-user");
});

test("accepts application/at+jwt and Keycloak's Bearer claim with an empty allowlist", async () => {
  const unrestricted = { ...config, allowedAzp: [] };
  const headerToken = await sign({ azp: undefined }, "application/at+jwt");
  const bearerToken = await sign({ azp: undefined, typ: "Bearer" }, "JWT");
  assert.equal((await verifyOidcInferenceToken(headerToken, unrestricted)).ok, true);
  assert.equal((await verifyOidcInferenceToken(bearerToken, unrestricted)).ok, true);
});

test("rejects alg none", async () => {
  const token = new UnsecuredJWT(claims()).encode();
  assertInvalid(await verifyOidcInferenceToken(token, config));
});

test("rejects HS256 signed with the fixture's RSA public key", async () => {
  const publicKeyBytes = new TextEncoder().encode(await exportSPKI(publicKey));
  const token = await new SignJWT(claims())
    .setProtectedHeader({ alg: "HS256", kid: KID, typ: "at+jwt" })
    .sign(publicKeyBytes);
  assertInvalid(await verifyOidcInferenceToken(token, config));
});

test("rejects nbf beyond the clock tolerance", async () => {
  const token = await sign({ nbf: Math.floor(Date.now() / 1000) + 180 });
  assertInvalid(await verifyOidcInferenceToken(token, config));
});

test("rejects an invalid signature with a known kid", async () => {
  assertInvalid(await verifyOidcInferenceToken(await sign({}, "at+jwt", unrelatedKey), config));
});
