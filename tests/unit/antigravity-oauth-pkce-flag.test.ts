import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// ANTIGRAVITY_OAUTH_PKCE_ENABLED (default off): with the flag on, the Antigravity and agy browser
// sign-in sends an S256 PKCE challenge in the authorize URL and the matching verifier in the token
// request. With the flag off, nothing about the sign-in changes (no challenge, no verifier).

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-oauth-pkce-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.ANTIGRAVITY_OAUTH_PKCE_ENABLED;

const core = await import("../../src/lib/db/core.ts");
const { generateAuthData } = await import("../../src/lib/oauth/providers.ts");
const { default: PROVIDERS } = await import("../../src/lib/oauth/providers/index.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");

const FLAG = "ANTIGRAVITY_OAUTH_PKCE_ENABLED";
const REDIRECT = "http://127.0.0.1:20128/callback";
const PROVIDER_IDS = ["antigravity", "agy"];

test.afterEach(() => {
  delete process.env[FLAG];
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function tokenRequestBody(
  providerId: string,
  codeVerifier?: string
): Promise<URLSearchParams> {
  const realFetch = globalThis.fetch;
  let sentBody = "";
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    sentBody = String(init.body ?? "");
    return new Response(
      JSON.stringify({ access_token: "t", refresh_token: "r", expires_in: 3600 }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  }) as typeof fetch;
  try {
    await PROVIDERS[providerId].exchangeToken(
      { clientId: "cid", clientSecret: "sec", tokenUrl: "https://oauth2.googleapis.com/token" },
      "the-code",
      REDIRECT,
      codeVerifier
    );
  } finally {
    globalThis.fetch = realFetch;
  }
  return new URLSearchParams(sentBody);
}

test("the flag is registered as a boolean that defaults to off", () => {
  const definition = FEATURE_FLAG_DEFINITIONS.find((entry) => entry.key === FLAG);
  assert.ok(definition, `${FLAG} must be a registered feature flag`);
  assert.equal(definition.type, "boolean");
  assert.equal(definition.defaultValue, "false");
});

for (const providerId of PROVIDER_IDS) {
  test(`${providerId}: flag off sends no PKCE challenge and no verifier`, async () => {
    assert.equal(PROVIDERS[providerId].flowType, "authorization_code");

    const authData = generateAuthData(providerId, REDIRECT);
    const url = new URL(authData.authUrl);
    assert.equal(url.searchParams.get("code_challenge"), null);
    assert.equal(url.searchParams.get("code_challenge_method"), null);

    const body = await tokenRequestBody(providerId, authData.codeVerifier);
    assert.equal(body.get("code_verifier"), null);
    assert.equal(body.get("client_secret"), "sec");
    assert.equal(body.get("grant_type"), "authorization_code");
  });

  test(`${providerId}: flag on sends an S256 challenge and the matching verifier`, async () => {
    process.env[FLAG] = "true";
    assert.equal(PROVIDERS[providerId].flowType, "authorization_code_pkce");

    const authData = generateAuthData(providerId, REDIRECT);
    const url = new URL(authData.authUrl);
    assert.equal(url.searchParams.get("code_challenge_method"), "S256");
    const challenge = url.searchParams.get("code_challenge");
    assert.ok(challenge, "the authorize URL must carry a code_challenge");
    assert.equal(
      challenge,
      crypto.createHash("sha256").update(authData.codeVerifier).digest("base64url"),
      "the challenge must be the S256 digest of the verifier the exchange will send"
    );
    // The scopes and the rest of the authorize URL are the same as with the flag off.
    assert.equal(url.origin, "https://accounts.google.com");
    assert.ok(!(url.searchParams.get("scope") || "").split(" ").includes("openid"));

    const body = await tokenRequestBody(providerId, authData.codeVerifier);
    assert.equal(body.get("code_verifier"), authData.codeVerifier);
    assert.equal(body.get("client_secret"), "sec");
    assert.equal(body.get("grant_type"), "authorization_code");
  });
}

test("turning the flag back off restores the plain sign-in", async () => {
  process.env[FLAG] = "true";
  assert.equal(PROVIDERS.antigravity.flowType, "authorization_code_pkce");
  delete process.env[FLAG];
  assert.equal(PROVIDERS.antigravity.flowType, "authorization_code");
  const authData = generateAuthData("antigravity", REDIRECT);
  assert.equal(new URL(authData.authUrl).searchParams.get("code_challenge"), null);
});
