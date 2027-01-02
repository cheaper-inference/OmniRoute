import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { generateKeyPair, exportJWK, SignJWT } from "jose";

// NOTE: Dynamic imports below are used (with comment) solely because the modules read process.env at evaluation time.
// The specifiers are literals. This is the established pattern in this repo's auth tests for env-controlled DB setup.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-oidc-callback-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-oidc-callback";

// @ts-ignore - intentional for test harness timing (see note at top)
const core = await import("../../src/lib/db/core.ts");
// @ts-ignore - intentional for test harness timing
const { updateSettings } = await import("@/lib/db/settings");
const localDb = { updateSettings };
// @ts-ignore - intentional for test harness timing
const callbackRoute = await import("../../src/app/api/auth/oidc/callback/route.ts");

import type { default as CookieStore } from "next/headers"; // not really, just for shape

interface CapturedCookie {
  value: string;
  options?: Record<string, unknown>;
}

const originalGetCookieStore = callbackRoute.oidcCallbackInternals.getCookieStore;

let capturedCookies: Record<string, CapturedCookie> = {};

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  capturedCookies = {};
}

function makeTestCookieStore() {
  return {
    get(name: string) {
      const c = capturedCookies[name];
      return c ? { value: c.value } : undefined;
    },
    set(name: string, value: string, options?: Record<string, unknown>) {
      capturedCookies[name] = { value, options };
    },
  };
}

test.beforeEach(async () => {
  await resetStorage();
  callbackRoute.oidcCallbackInternals.clearJwksCache?.();
  callbackRoute.oidcCallbackInternals.getCookieStore = async () => makeTestCookieStore();
});

test.afterEach(() => {
  callbackRoute.oidcCallbackInternals.getCookieStore = originalGetCookieStore;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.JWT_SECRET;
});

async function setupFullOidcSettings() {
  await localDb.updateSettings({
    requireLogin: true,
    password: "",
    oidcEnabled: true,
    oidcIssuer: "https://idp.test",
    oidcClientId: "client-oidc-test",
    oidcClientSecret: "secret-oidc-test",
    oidcRedirectPath: "/api/auth/oidc/callback",
    oidcAllowedSubjects: ["user-123"],
  });
}

async function createSignedIdToken(claims: Record<string, unknown>) {
  const { privateKey, publicKey } = await generateKeyPair("RS256");
  const idToken = await new SignJWT(claims)
    .setProtectedHeader({ alg: "RS256" })
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(privateKey);

  const jwk = await exportJWK(publicKey);
  const jwkWithKid = { ...jwk, kid: "test-key-1" };

  const jwks = { keys: [jwkWithKid] };

  return { idToken, jwks };
}

async function assertSuccessfulOidcCallback({
  forwardedProto,
  authCookieSecure,
  expectedSecure,
}: {
  forwardedProto?: "https";
  authCookieSecure?: "true";
  expectedSecure: boolean;
}) {
  await setupFullOidcSettings();

  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "user-123",
    email: "admin@example.com",
    nonce: "nonce-happy-path",
  });

  const testState = "test-oidc-state-xyz";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: "nonce-happy-path" };
  capturedCookies["oidc_pkce_verifier"] = { value: "verifier-happy-path" };

  const originalFetch = globalThis.fetch;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : (input as URL).toString();

    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }

    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }

    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }

    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  const originalAuthCookieSecure = process.env.AUTH_COOKIE_SECURE;
  try {
    if (authCookieSecure === undefined) delete process.env.AUTH_COOKIE_SECURE;
    else process.env.AUTH_COOKIE_SECURE = authCookieSecure;

    const reqUrl = `http://localhost/api/auth/oidc/callback?code=auth-code-123&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, {
        headers: forwardedProto ? { "x-forwarded-proto": forwardedProto } : undefined,
      })
    );

    assert.equal(response.status, 307);
    const location = response.headers.get("location");
    assert.ok(location && location.endsWith("/dashboard"));

    const authCookie = capturedCookies["auth_token"];
    assert.ok(authCookie, "auth_token cookie must be set");
    assert.equal(typeof authCookie.value, "string");
    assert.ok(authCookie.value.length > 20);

    // Same attributes as password login path
    assert.equal(authCookie.options?.httpOnly, true);
    assert.equal(authCookie.options?.sameSite, "lax");
    assert.equal(authCookie.options?.path, "/");
    assert.equal(authCookie.options?.maxAge, 60 * 60 * 24 * 30);

    const parts = authCookie.value.split(".");
    assert.equal(parts.length, 3);

    // State cookie must be cleared on success (CSRF hygiene)
    const clearedState = capturedCookies["oidc_state"];
    assert.ok(clearedState, "oidc_state should have been touched");
    assert.equal(clearedState.value, "", "oidc_state must be cleared (empty value + maxAge 0)");
    assert.equal(clearedState.options?.maxAge, 0);

    // Single-use PKCE material is cleared once the session is minted.
    const clearedVerifier = capturedCookies["oidc_pkce_verifier"];
    assert.ok(clearedVerifier, "oidc_pkce_verifier should have been touched");
    assert.equal(clearedVerifier.value, "", "oidc_pkce_verifier must be cleared");
    assert.equal(clearedVerifier.options?.maxAge, 0);
    const clearedNonce = capturedCookies["oidc_nonce"];
    assert.ok(clearedNonce, "oidc_nonce should have been touched");
    assert.equal(clearedNonce.value, "", "oidc_nonce must be cleared");
    assert.equal(clearedNonce.options?.maxAge, 0);

    assert.deepEqual(
      {
        oidc_state: clearedState.options?.secure ?? false,
        oidc_pkce_verifier: clearedVerifier.options?.secure ?? false,
        oidc_nonce: clearedNonce.options?.secure ?? false,
      },
      {
        oidc_state: expectedSecure,
        oidc_pkce_verifier: expectedSecure,
        oidc_nonce: expectedSecure,
      },
      "Secure attributes on the three expired OIDC cookies"
    );

    // Pure OIDC bootstrap: setupComplete must be marked true so login page
    // does not show "no password / onboarding" screens.
    const { getSettings } = await import("../../src/lib/db/settings.ts");
    const after = await getSettings();
    assert.equal(after.setupComplete, true, "OIDC login must mark setupComplete");
  } finally {
    globalThis.fetch = originalFetch;
    if (originalAuthCookieSecure === undefined) delete process.env.AUTH_COOKIE_SECURE;
    else process.env.AUTH_COOKIE_SECURE = originalAuthCookieSecure;
  }
}

test("OIDC callback happy path mints a dashboard session and clears cookies without Secure on plain HTTP", async () => {
  await assertSuccessfulOidcCallback({ expectedSecure: false });
});

test("OIDC callback clears single-use cookies with Secure on forwarded HTTPS", async () => {
  await assertSuccessfulOidcCallback({ forwardedProto: "https", expectedSecure: true });
});

test('OIDC callback clears single-use cookies with Secure on HTTP when AUTH_COOKIE_SECURE="true"', async () => {
  await assertSuccessfulOidcCallback({ authCookieSecure: "true", expectedSecure: true });
});

test("OIDC callback rejects invalid state", async () => {
  await setupFullOidcSettings();

  const response = await callbackRoute.GET(
    new Request("http://localhost/api/auth/oidc/callback?code=some-code&state=wrong-state")
  );

  assert.equal(response.status, 307);
  const loc = response.headers.get("location") || "";
  assert.ok(loc.includes("login"));
  assert.ok(loc.includes("invalid_state"));
});
test("OIDC callback rejects subject not in allowed list (subject_not_allowed)", async () => {
  await localDb.updateSettings({
    requireLogin: true,
    password: "",
    oidcEnabled: true,
    oidcIssuer: "https://idp.test",
    oidcClientId: "client-oidc-test",
    oidcClientSecret: "secret-oidc-test",
    oidcRedirectPath: "/api/auth/oidc/callback",
    oidcAllowedSubjects: ["user-123", "admin@example.com"],
  });

  // Sign a token whose sub/email is NOT in the allowlist
  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "evil-999",
    email: "attacker@evil.com",
    nonce: "nonce-whitelist",
  });

  const testState = "state-for-whitelist-test";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: "nonce-whitelist" };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-whitelist&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("login"));
    assert.ok(loc.includes("subject_not_allowed"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback rejects allowlisted email when email_verified is not asserted", async () => {
  await localDb.updateSettings({
    requireLogin: true,
    password: "",
    oidcEnabled: true,
    oidcIssuer: "https://idp.test",
    oidcClientId: "client-oidc-test",
    oidcClientSecret: "secret-oidc-test",
    oidcRedirectPath: "/api/auth/oidc/callback",
    oidcAllowedSubjects: ["admin@example.com"],
  });

  // sub is NOT allowlisted; email matches the allowlist but the IdP did not assert
  // email_verified — the gate must not honor the email claim (security regression guard).
  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "attacker-sub",
    email: "admin@example.com",
    // email_verified intentionally omitted
    nonce: "nonce-unverified-email",
  });

  const testState = "state-for-unverified-email";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: "nonce-unverified-email" };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-unverified&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );
    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("subject_not_allowed"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback rejects partial/misconfigured OIDC settings (not_configured)", async () => {
  // Partial config (enabled but missing issuer/clientId/secret) should hit the config guard.
  // We must set a matching oidc_state cookie first, otherwise we hit invalid_state.
  await localDb.updateSettings({
    requireLogin: true,
    password: "",
    oidcEnabled: true,
    oidcIssuer: "",
    oidcClientId: "",
    oidcClientSecret: "",
  });

  const testState = "partial-config-state-xyz";
  capturedCookies["oidc_state"] = { value: testState };

  const response = await callbackRoute.GET(
    new Request(`http://localhost/api/auth/oidc/callback?code=foo&state=${testState}`)
  );

  assert.equal(response.status, 307);
  const loc = response.headers.get("location") || "";
  assert.ok(loc.includes("login"));
  assert.ok(loc.includes("not_configured"));
});
test("OIDC callback rejects token exchange failure (token_exchange)", async () => {
  await setupFullOidcSettings();

  const testState = "state-token-exchange";
  capturedCookies["oidc_state"] = { value: testState };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response("bad request", { status: 400 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=bad-code&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("login"));
    assert.ok(loc.includes("token_exchange"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback rejects invalid ID token signature (id_token_invalid)", async () => {
  await setupFullOidcSettings();

  // Sign token with a completely different key so verification fails
  const { privateKey: wrongKey } = await generateKeyPair("RS256");
  const badIdToken = await new SignJWT({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "user-123",
  })
    .setProtectedHeader({ alg: "RS256" })
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(wrongKey);

  const testState = "state-bad-id-token";
  capturedCookies["oidc_state"] = { value: testState };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: badIdToken }), { status: 200 });
    }
    // Return some unrelated JWKS so verification definitely fails
    return new Response(JSON.stringify({ keys: [] }), { status: 200 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-bad-token&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("login"));
    assert.ok(loc.includes("id_token_invalid"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback rejects missing code or state (missing_code)", async () => {
  await setupFullOidcSettings();

  // No code and no state
  const response = await callbackRoute.GET(new Request("http://localhost/api/auth/oidc/callback"));

  assert.equal(response.status, 307);
  const loc = response.headers.get("location") || "";
  assert.ok(loc.includes("login"));
  assert.ok(loc.includes("missing_code"));
});

test("OIDC callback rejects missing JWT_SECRET at mint time (server_misconfigured)", async () => {
  await setupFullOidcSettings();

  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "user-123",
    nonce: "nonce-no-secret",
  });

  const testState = "state-no-jwt-secret";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: "nonce-no-secret" };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  const originalJwtSecret = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-no-secret&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("login"));
    assert.ok(loc.includes("server_misconfigured"));
  } finally {
    if (originalJwtSecret !== undefined) {
      process.env.JWT_SECRET = originalJwtSecret;
    }
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback error redirect respects proxy headers (#10224)", async () => {
  await setupFullOidcSettings();

  // Omit code/state to force an immediate error redirect
  // Use a bind-address style URL like when behind an internal proxy
  const request = new Request("http://127.0.0.1:20128/api/auth/oidc/callback", {
    headers: {
      "x-forwarded-proto": "https",
      host: "auth.pubg-sell.ir",
    },
  });

  const response = await callbackRoute.GET(request);
  assert.equal(response.status, 307);

  const loc = response.headers.get("location") || "";
  // Without the fix, this would be http://127.0.0.1:20128/login?oidc_error=missing_code
  // With the fix, it correctly uses originEarly
  assert.equal(loc, "https://auth.pubg-sell.ir/login?oidc_error=missing_code");
});

test("OIDC callback handles issuer with trailing slash in settings and token (#14119)", async () => {
  const issuerWithSlash = "https://authentik.company/application/o/omniroute/";
  await localDb.updateSettings({
    requireLogin: true,
    password: "",
    oidcEnabled: true,
    oidcIssuer: issuerWithSlash,
    oidcClientId: "client-oidc-authentik",
    oidcClientSecret: "secret-oidc-authentik",
    oidcRedirectPath: "/api/auth/oidc/callback",
    oidcAllowedSubjects: ["authentik-user-1"],
  });

  const { idToken, jwks } = await createSignedIdToken({
    iss: issuerWithSlash,
    aud: "client-oidc-authentik",
    sub: "authentik-user-1",
    email: "user@authentik.test",
    nonce: "nonce-authentik",
  });

  const testState = "state-authentik-trailing-slash";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: "nonce-authentik" };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          issuer: issuerWithSlash,
          token_endpoint: "https://authentik.company/application/o/omniroute/token",
          jwks_uri: "https://authentik.company/application/o/omniroute/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=auth-code-authentik&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const location = response.headers.get("location");
    assert.ok(location && location.endsWith("/dashboard"));

    const authCookie = capturedCookies["auth_token"];
    assert.ok(authCookie, "auth_token cookie must be set");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback handles issuer mismatch on trailing slash between settings and token (#14119)", async () => {
  // Configured without trailing slash in settings
  const issuerNoSlash = "https://authentik.company/application/o/omniroute";
  const issuerWithSlash = "https://authentik.company/application/o/omniroute/";

  await localDb.updateSettings({
    requireLogin: true,
    password: "",
    oidcEnabled: true,
    oidcIssuer: issuerNoSlash,
    oidcClientId: "client-oidc-authentik-mismatch",
    oidcClientSecret: "secret-oidc-authentik-mismatch",
    oidcRedirectPath: "/api/auth/oidc/callback",
    oidcAllowedSubjects: ["authentik-user-2"],
  });

  // Token signed with trailing slash (common with Authentik discovery)
  const { idToken, jwks } = await createSignedIdToken({
    iss: issuerWithSlash,
    aud: "client-oidc-authentik-mismatch",
    sub: "authentik-user-2",
    nonce: "nonce-authentik-mismatch",
  });

  const testState = "state-authentik-mismatch";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: "nonce-authentik-mismatch" };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          issuer: issuerWithSlash,
          token_endpoint: "https://authentik.company/application/o/omniroute/token",
          jwks_uri: "https://authentik.company/application/o/omniroute/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=auth-code-mismatch&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const location = response.headers.get("location");
    assert.ok(location && location.endsWith("/dashboard"));

    const authCookie = capturedCookies["auth_token"];
    assert.ok(authCookie, "auth_token cookie must be set");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

for (const [label, subjects] of [
  ["an empty allowlist", []],
  ["an allowlist of blank entries", ["", "   "]],
] as const) {
  test(`OIDC callback refuses to sign anyone in with ${label} (not_configured)`, async () => {
    await setupFullOidcSettings();
    await localDb.updateSettings({ oidcAllowedSubjects: [...subjects] });

    const testState = "state-empty-allowlist";
    capturedCookies["oidc_state"] = { value: testState };

    const originalFetch = globalThis.fetch;
    let outboundCalls = 0;
    globalThis.fetch = (async () => {
      outboundCalls += 1;
      throw new Error("the identity provider must not be contacted");
    }) as typeof fetch;
    try {
      const response = await callbackRoute.GET(
        new Request(`http://localhost/api/auth/oidc/callback?code=foo&state=${testState}`)
      );

      assert.equal(response.status, 307);
      assert.ok((response.headers.get("location") || "").includes("oidc_error=not_configured"));
      assert.equal(outboundCalls, 0);
      assert.equal(capturedCookies["auth_token"], undefined);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}

test("OIDC callback refuses an id_token when the oidc_nonce cookie is absent (id_token_invalid)", async () => {
  await setupFullOidcSettings();

  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "user-123",
    nonce: "nonce-cookie-purged",
  });

  const testState = "state-missing-nonce-cookie";
  capturedCookies["oidc_state"] = { value: testState };
  // No oidc_nonce cookie: a purged single-use cookie must fail closed.

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-no-nonce-cookie&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("id_token_invalid"));
    assert.equal(capturedCookies["auth_token"], undefined, "no session without the nonce");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback refuses an id_token whose nonce is missing, foreign or not a string (id_token_invalid)", async () => {
  await setupFullOidcSettings();

  const testState = "state-nonce-mismatch";
  capturedCookies["oidc_nonce"] = { value: "cookie-nonce-1" };

  // One key pair for every case: the route caches the JWKS client per URL, so a
  // fresh key per case would fail signature verification and mask the nonce path.
  const { privateKey, publicKey } = await generateKeyPair("RS256");
  const jwks = { keys: [{ ...(await exportJWK(publicKey)), kid: "test-key-1" }] };

  const cases: ReadonlyArray<readonly [string, unknown]> = [
    ["missing", undefined],
    ["foreign", "token-nonce-2"],
    ["not-a-string", 42],
  ];

  let currentIdToken = "";
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      return new Response(JSON.stringify({ id_token: currentIdToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    for (const [label, tokenNonce] of cases) {
      const claims: Record<string, unknown> = {
        iss: "https://idp.test",
        aud: "client-oidc-test",
        sub: "user-123",
      };
      if (tokenNonce !== undefined) claims.nonce = tokenNonce;
      currentIdToken = await new SignJWT(claims)
        .setProtectedHeader({ alg: "RS256" })
        .setIssuedAt()
        .setExpirationTime("5m")
        .sign(privateKey);

      // The state cookie is consumed by every request: set it for each case.
      capturedCookies["oidc_state"] = { value: testState };

      const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-nonce-${label}&state=${testState}`;
      const response = await callbackRoute.GET(
        new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
      );

      assert.equal(response.status, 307, `${label} nonce must redirect`);
      const loc = response.headers.get("location") || "";
      assert.ok(loc.includes("id_token_invalid"), `${label} nonce must be refused`);
      assert.equal(
        capturedCookies["auth_token"],
        undefined,
        `${label} nonce must not mint a session`
      );
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback sends the code_verifier when the oidc_pkce_verifier cookie is set", async () => {
  await setupFullOidcSettings();

  const testNonce = "nonce-pkce-roundtrip";
  const testVerifier = "verifier-abc-123-abcdefghijklmnopqrstuvwxyz";
  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "user-123",
    nonce: testNonce,
  });

  const testState = "state-pkce-verifier";
  capturedCookies["oidc_state"] = { value: testState };
  capturedCookies["oidc_nonce"] = { value: testNonce };
  capturedCookies["oidc_pkce_verifier"] = { value: testVerifier };

  let tokenRequestBody = "";
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      tokenRequestBody = String(init?.body ?? "");
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-pkce-verifier&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    const sentParams = new URLSearchParams(tokenRequestBody);
    assert.equal(sentParams.get("code_verifier"), testVerifier);
    assert.equal(response.status, 307);
    const location = response.headers.get("location");
    assert.ok(location && location.endsWith("/dashboard"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback sends no code_verifier without its cookie and refuses the legacy callback (id_token_invalid)", async () => {
  await setupFullOidcSettings();

  const { idToken, jwks } = await createSignedIdToken({
    iss: "https://idp.test",
    aud: "client-oidc-test",
    sub: "user-123",
  });

  const testState = "state-legacy-callback";
  capturedCookies["oidc_state"] = { value: testState };
  // No oidc_pkce_verifier and no oidc_nonce: the pre-hardening callback shape.

  let tokenRequestBody = "";
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : (input as URL).toString();
    if (url.includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({
          token_endpoint: "https://idp.test/token",
          jwks_uri: "https://idp.test/jwks",
        }),
        { status: 200 }
      );
    }
    if (url.includes("/token")) {
      tokenRequestBody = String(init?.body ?? "");
      return new Response(JSON.stringify({ id_token: idToken }), { status: 200 });
    }
    if (url.includes("/jwks")) {
      return new Response(JSON.stringify(jwks), { status: 200 });
    }
    return new Response("not mocked", { status: 404 });
  }) as unknown as typeof fetch;

  try {
    const reqUrl = `http://localhost/api/auth/oidc/callback?code=code-legacy&state=${testState}`;
    const response = await callbackRoute.GET(
      new Request(reqUrl, { headers: { "x-forwarded-proto": "http" } })
    );

    const sentParams = new URLSearchParams(tokenRequestBody);
    assert.equal(sentParams.get("code_verifier"), null);
    assert.equal(response.status, 307);
    const loc = response.headers.get("location") || "";
    assert.ok(loc.includes("id_token_invalid"));
    assert.equal(capturedCookies["auth_token"], undefined);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OIDC callback does not resend the token request to a redirect target", async () => {
  await setupFullOidcSettings();
  capturedCookies["oidc_state"] = { value: "state-redirect" };
  capturedCookies["oidc_nonce"] = { value: "nonce-redirect" };

  const received: string[] = [];
  const listen = async (handler: http.RequestListener) => {
    const server = http.createServer(handler);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address() as { port: number };
    return { server, url: `http://127.0.0.1:${port}/token` };
  };
  const target = await listen((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      received.push(body);
      res.end("{}");
    });
  });
  const idp = await listen((req, res) => {
    req.resume();
    res.writeHead(307, { location: target.url }).end();
  });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).includes("/.well-known/openid-configuration")) {
      return new Response(
        JSON.stringify({ token_endpoint: idp.url, jwks_uri: "https://idp.test/jwks" }),
        { status: 200 }
      );
    }
    return originalFetch(input, init);
  }) as unknown as typeof fetch;

  try {
    const response = await callbackRoute.GET(
      new Request("http://localhost/api/auth/oidc/callback?code=code-redirect&state=state-redirect")
    );
    assert.deepEqual(received, [], "the redirect target must not receive the token request");
    assert.equal(response.status, 307);
    assert.ok((response.headers.get("location") || "").includes("oidc_error=token_exchange"));
    assert.equal(capturedCookies["auth_token"], undefined);
  } finally {
    globalThis.fetch = originalFetch;
    for (const { server } of [idp, target]) {
      server.closeAllConnections();
      server.close();
    }
  }
});
