import test from "node:test";
import assert from "node:assert/strict";
import { HIGGSFIELD_OAUTH_CONFIG } from "../../src/lib/oauth/constants/oauth.ts";
import { higgsfieldOauth } from "../../src/lib/oauth/providers/higgsfield-oauth.ts";
import {
  supportsDualAuthProvider,
  getProviderConnectionFamilyIds,
} from "../../src/shared/constants/providers.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers/apikey/index.ts";
import { OAUTH_PROVIDERS } from "../../src/shared/constants/providers/oauth.ts";

test("higgsfield is dual-auth with higgsfield-oauth sibling", () => {
  assert.equal(supportsDualAuthProvider("higgsfield"), true);
  assert.equal(APIKEY_PROVIDERS.higgsfield.oauthProviderId, "higgsfield-oauth");
  assert.equal(APIKEY_PROVIDERS.higgsfield.alias, "hfld-api");
  assert.ok(OAUTH_PROVIDERS["higgsfield-oauth"]);
  assert.equal(OAUTH_PROVIDERS["higgsfield-oauth"].hiddenFromDashboard, true);
  assert.equal(OAUTH_PROVIDERS["higgsfield-oauth"].alias, "hfld-mcp");
  assert.deepEqual(getProviderConnectionFamilyIds("higgsfield"), [
    "higgsfield",
    "higgsfield-oauth",
  ]);
});

test("higgsfieldOauth buildAuthUrl includes resource + PKCE", () => {
  const prev = HIGGSFIELD_OAUTH_CONFIG.clientId;
  HIGGSFIELD_OAUTH_CONFIG.clientId = "test-client";
  try {
    const url = new URL(
      higgsfieldOauth.buildAuthUrl(
        HIGGSFIELD_OAUTH_CONFIG,
        "http://127.0.0.1:56140/callback",
        "state-1",
        "challenge-1"
      )
    );
    assert.equal(url.origin + url.pathname, "https://higgsfield.ai/_clerk/oauth/authorize");
    assert.equal(url.searchParams.get("client_id"), "test-client");
    assert.equal(url.searchParams.get("code_challenge_method"), "S256");
    assert.equal(url.searchParams.get("resource"), "https://mcp.higgsfield.ai/mcp");
    assert.equal(url.searchParams.get("scope"), "openid email offline_access");
  } finally {
    HIGGSFIELD_OAUTH_CONFIG.clientId = prev;
  }
});

test("higgsfieldOauth buildAuthUrl requires DCR client_id", () => {
  const prev = HIGGSFIELD_OAUTH_CONFIG.clientId;
  HIGGSFIELD_OAUTH_CONFIG.clientId = "";
  try {
    assert.throws(
      () =>
        higgsfieldOauth.buildAuthUrl(
          HIGGSFIELD_OAUTH_CONFIG,
          "http://127.0.0.1:56140/callback",
          "state-1",
          "challenge-1"
        ),
      /client_id missing/
    );
  } finally {
    HIGGSFIELD_OAUTH_CONFIG.clientId = prev;
  }
});
