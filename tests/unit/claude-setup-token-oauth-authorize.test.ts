/**
 * `GET /api/oauth/claude/authorize?mode=setup_token` (IAF-2818 R2). Without `mode` the
 * response is exactly what it was before; an unknown `mode` is a 400. The auth rule
 * (fork exception for `self:usage`) is unchanged by the new parameter.
 */

import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-claude-st-authorize-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "claude-st-authorize-api-key-secret";
process.env.JWT_SECRET = "claude-st-authorize-jwt-secret";
process.env.CLAUDE_OAUTH_CLIENT_ID = "9d1c250a-e61b-44d9-88ed-5944d1962f5e";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const actionRoute = await import("../../src/app/api/oauth/[provider]/[action]/route.ts");
const { CLAUDE_CONFIG, CLAUDE_SETUP_TOKEN_OAUTH } =
  await import("../../src/lib/oauth/constants/oauth.ts");

await updateSettings({ requireLogin: true, password: "configured-password-hash" });
const plainKey = await apiKeysDb.createApiKey("inference-only", "machine1234567890");
const selfUsageKey = await apiKeysDb.createApiKey("self-usage", "machine1234567890", [
  "self:usage",
]);

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function authorize(query: string, apiKey: string, provider = "claude") {
  return actionRoute.GET(
    new Request(`http://omniroute.example/api/oauth/${provider}/authorize${query}`, {
      method: "GET",
      headers: { authorization: `Bearer ${apiKey}` },
    }),
    { params: Promise.resolve({ provider, action: "authorize" }) }
  );
}

const CLIENT_REDIRECT = "redirect_uri=https%3A%2F%2Fportal.example%2Fcallback";

test("without mode the authorize response is the legacy flow (5 scopes, prompt=login)", async () => {
  const res = await authorize(`?${CLIENT_REDIRECT}`, selfUsageKey.key);
  assert.equal(res.status, 200);
  const body = await res.json();
  const url = new URL(body.authUrl);
  assert.equal(`${url.origin}${url.pathname}`, CLAUDE_CONFIG.authorizeUrl);
  assert.equal(url.searchParams.get("scope"), CLAUDE_CONFIG.scopes.join(" "));
  assert.equal(url.searchParams.get("prompt"), "login");
  assert.equal(body.mode, undefined);
  assert.equal(typeof body.codeVerifier, "string");
});

test("mode=setup_token returns the setup-token authorize data", async () => {
  const res = await authorize(`?mode=setup_token&${CLIENT_REDIRECT}`, selfUsageKey.key);
  assert.equal(res.status, 200);
  const body = await res.json();
  const url = new URL(body.authUrl);
  assert.equal(`${url.origin}${url.pathname}`, CLAUDE_SETUP_TOKEN_OAUTH.authorizeUrl);
  assert.equal(url.searchParams.get("scope"), "user:inference");
  assert.equal(url.searchParams.get("redirect_uri"), CLAUDE_SETUP_TOKEN_OAUTH.redirectUri);
  assert.equal(url.searchParams.has("prompt"), false);
  assert.equal(url.searchParams.get("client_id"), CLAUDE_CONFIG.clientId);
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.equal(body.mode, "setup_token");
  assert.equal(body.redirectUri, CLAUDE_SETUP_TOKEN_OAUTH.redirectUri, "client redirect ignored");
  assert.notEqual(body.state, body.codeVerifier);
  assert.equal(url.searchParams.get("state"), body.state);
  assert.equal(
    url.searchParams.get("code_challenge"),
    crypto.createHash("sha256").update(body.codeVerifier).digest("base64url")
  );
  assert.equal(typeof body.codeChallenge, "string");
  assert.ok(!JSON.stringify(body).includes("portal.example"));
});

test("an unknown or empty mode is a 400 and never builds a URL", async () => {
  for (const q of ["?mode=bogus", "?mode=", "?mode=SETUP_TOKEN", "?mode=setup_token,x"]) {
    const res = await authorize(q, selfUsageKey.key);
    assert.equal(res.status, 400, q);
    const body = await res.json();
    assert.equal(body.authUrl, undefined);
    assert.equal(body.error, "invalid_mode");
  }
});

test("the auth rule is unchanged: a key without self:usage or manage is refused with mode too", async () => {
  const res = await authorize("?mode=setup_token", plainKey.key);
  assert.equal(res.status, 403);
  const noAuth = await actionRoute.GET(
    new Request("http://omniroute.example/api/oauth/claude/authorize?mode=setup_token"),
    { params: Promise.resolve({ provider: "claude", action: "authorize" }) }
  );
  assert.ok([401, 403].includes(noAuth.status));
});

test("mode does not change other providers (codex still refuses a self:usage key)", async () => {
  const res = await authorize("?mode=setup_token", selfUsageKey.key, "codex");
  assert.equal(res.status, 403);
});
