// Opt-in OIDC session revalidation (#23821) against a mock identity provider on loopback.
// Requests go through the real authz pipeline, which is what triggers the checks.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { decodeJwt, exportJWK, generateKeyPair, SignJWT } from "jose";
import { NextRequest } from "next/server";

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-oidc-revalidation-"));
const ENCRYPTION_KEY = "test-storage-key-for-oidc-revalidation";
process.env.DATA_DIR = DATA_DIR;
process.env.HOME = DATA_DIR; // no .env outside the temp dir may supply an encryption key
process.env.JWT_SECRET = "test-jwt-secret-for-oidc-revalidation";
process.env.STORAGE_ENCRYPTION_KEY = ENCRYPTION_KEY;
process.env.INITIAL_PASSWORD = "bootstrap-secret";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings, getSettings } = await import("../../src/lib/db/settings.ts");
const sessions = await import("../../src/lib/db/dashboardSessions.ts");
const { getAuditLog } = await import("../../src/lib/compliance/index.ts");
const { exportAllSummaryRows } = await import("../../src/lib/db/backup.ts");
const { getUserDatabaseSettings, updateDatabaseSettings } =
  await import("../../src/lib/db/databaseSettings.ts");
const { runScheduledCleanupPass } = await import("../../src/lib/db/cleanup.ts");
const callback = await import("../../src/app/api/auth/oidc/callback/route.ts");
const logout = await import("../../src/app/api/auth/logout/route.ts");
const settingsRoute = await import("../../src/app/api/settings/route.ts");
const requireLoginRoute = await import("../../src/app/api/settings/require-login/route.ts");
const { runAuthzPipeline } = await import("../../src/server/authz/pipeline.ts");
const {
  OIDC_SESSIONS_VALID_AFTER_SETTING,
  mintDashboardSessionToken,
  getDashboardJwtSecret,
  verifyDashboardSessionToken,
} = await import("../../src/shared/utils/dashboardSessionToken.ts");

const originalCallbackStore = callback.oidcCallbackInternals.getCookieStore;
const originalLogoutStore = logout.logoutRouteInternals.getCookieStore;

const MINUTE = 60_000;
const INTERVAL_MINUTES = 15;
const DUE = 16 * MINUTE; // past the interval, inside the 10 minute grace period
const PAST_GRACE = 26 * MINUTE;

const { privateKey, publicKey } = await generateKeyPair("RS256");
const foreignKey = (await generateKeyPair("RS256")).privateKey;
const jwk = { ...(await exportJWK(publicKey)), kid: "key-1" };

type TokenReply = { status?: number; body?: unknown; location?: string };
let onToken: (form: URLSearchParams) => TokenReply | Promise<TokenReply> = () => ({});
let refreshes: URLSearchParams[] = [];
let jwksStatus = 200;
let redirected: string[] = [];

const server = http.createServer(async (request, response) => {
  response.setHeader("content-type", "application/json");
  if (request.url === "/.well-known/openid-configuration") {
    response.end(
      JSON.stringify({ issuer, token_endpoint: `${issuer}/token`, jwks_uri: `${issuer}/jwks` })
    );
  } else if (request.url === "/jwks") {
    if (jwksStatus !== 200) response.writeHead(jwksStatus).end("{}");
    else response.end(JSON.stringify({ keys: [jwk] }));
  } else if (request.url === "/token") {
    let raw = "";
    for await (const chunk of request) raw += chunk;
    const form = new URLSearchParams(raw);
    if (form.get("grant_type") === "refresh_token") refreshes.push(form);
    const { status = 200, body, location } = await onToken(form);
    if (status === 0) return void request.socket.destroy();
    if (location) response.setHeader("location", location);
    response.writeHead(status).end(typeof body === "string" ? body : JSON.stringify(body));
  } else {
    for await (const chunk of request) redirected.push(String(chunk));
    response.writeHead(404).end("{}");
  }
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
if (!address || typeof address === "string") throw new Error("mock provider unavailable");
const issuer = `http://127.0.0.1:${address.port}`;

function idToken(claims: Record<string, unknown> = {}, key = privateKey) {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({
    iss: issuer,
    aud: "dashboard",
    sub: "user-1",
    realm_access: { roles: ["admin"] },
    iat: now,
    exp: now + 300,
    ...claims, // undefined leaves a claim out
  })
    .setProtectedHeader({ alg: "RS256", kid: "key-1" })
    .sign(key);
}

const oidcSettings = (minutes: number) => ({
  requireLogin: true,
  oidcEnabled: true,
  oidcIssuer: issuer,
  oidcClientId: "dashboard",
  oidcClientSecret: "client-secret",
  oidcAllowedSubjects: [],
  oidcAdmissionClaim: { path: "realm_access.roles", values: ["admin"] },
  oidcSessionRevalidationMinutes: minutes,
});

async function signIn(
  tokens: Record<string, unknown> = { refresh_token: "refresh-1" },
  duringExchange: () => Promise<unknown> = async () => {},
  claims: Record<string, unknown> = {}
) {
  const cookies: Record<string, string> = { oidc_state: "state", oidc_nonce: "nonce" };
  callback.oidcCallbackInternals.getCookieStore = (async () => ({
    get: (name: string) => (cookies[name] ? { value: cookies[name] } : undefined),
    set: (name: string, value: string) => {
      cookies[name] = value;
    },
  })) as unknown as typeof originalCallbackStore;
  const signedIn = await idToken({ nonce: "nonce", ...claims });
  onToken = async () => {
    await duringExchange();
    return { body: { access_token: "access", id_token: signedIn, ...tokens } };
  };
  const response = await callback.GET(
    new Request("http://localhost/api/auth/oidc/callback?state=state&code=code")
  );
  return { location: response.headers.get("location") || "", token: cookies.auth_token };
}

const jtiOf = (token: string) => String(decodeJwt(token).jti);
const grantOf = (token: string) => sessions.readOidcSessionGrant(jtiOf(token));

function storedRows(): string {
  const rows = core.getDbInstance().prepare("SELECT value FROM key_value").all();
  return JSON.stringify(rows);
}

/** Pretend the last successful check was `ms` ago. */
function age(token: string, ms: number) {
  assert.ok(
    sessions.updateOidcSessionGrant(jtiOf(token), {
      checkedAt: Date.now() - ms,
      retryAt: undefined,
    })
  );
}

function send(token: string, url: string, active = false) {
  const cookie = `auth_token=${token}${active ? "; omniroute_active=1" : ""}`;
  return runAuthzPipeline(new NextRequest(`http://localhost${url}`, { headers: { cookie } }), {
    enforce: true,
  });
}
const openPage = (token: string) => send(token, "/dashboard");
const isLive = async (token: string) => (await verifyDashboardSessionToken(token)) !== null;

async function signedInSession(ageMs = DUE) {
  await updateSettings(oidcSettings(INTERVAL_MINUTES));
  const { token, location } = await signIn();
  assert.ok(token, location);
  age(token, ageMs);
  return token;
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  process.env.STORAGE_ENCRYPTION_KEY = ENCRYPTION_KEY;
  refreshes = [];
  jwksStatus = 200;
  redirected = [];
  callback.oidcCallbackInternals.clearJwksCache();
});

test.after(async () => {
  callback.oidcCallbackInternals.getCookieStore = originalCallbackStore;
  logout.logoutRouteInternals.getCookieStore = originalLogoutStore;
  server.closeAllConnections();
  await new Promise<void>((resolve) => server.close(() => resolve()));
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("mode off: no refresh token is stored and the provider is never asked", async () => {
  await updateSettings(oidcSettings(0));
  const { token, location } = await signIn();
  assert.ok(location.endsWith("/dashboard"), location);
  assert.equal(grantOf(token), null);
  assert.equal(storedRows().includes("refreshToken"), false);

  assert.equal((await openPage(token)).status, 200);
  assert.ok(await isLive(token));
  assert.equal(refreshes.length, 0);

  // A provider that returns no refresh token is fine while the mode is off.
  assert.ok((await signIn({})).token);
});

test("the refresh token is encrypted at rest and left out of the settings API and export", async () => {
  const token = await signedInSession(0);
  assert.equal(grantOf(token)?.refreshToken, "refresh-1");
  assert.match(storedRows(), /enc:v1:/);
  assert.equal(storedRows().includes("refresh-1"), false);
  assert.equal(JSON.stringify(decodeJwt(token)).includes("refresh-1"), false);

  const response = await settingsRoute.GET(
    new Request("http://localhost/api/settings", { headers: { cookie: `auth_token=${token}` } })
  );
  assert.equal(response.status, 200);
  const text = await response.text();
  assert.equal(text.includes("refreshToken"), false);
  assert.equal(JSON.parse(text).oidcSessionRevalidationMinutes, INTERVAL_MINUTES);
  assert.equal(JSON.stringify(exportAllSummaryRows()).includes("refreshToken"), false);
});

test("a check is made only when it is due", async () => {
  const token = await signedInSession(14 * MINUTE);
  assert.equal((await openPage(token)).status, 200);
  assert.equal(refreshes.length, 0);
});

test("a successful refresh with rotation keeps the session and saves the new token", async () => {
  const token = await signedInSession();
  onToken = async () => ({
    body: { access_token: "a", refresh_token: "refresh-2", id_token: await idToken() },
  });
  assert.equal((await openPage(token)).status, 200);
  assert.equal(refreshes[0].get("refresh_token"), "refresh-1");
  assert.equal(refreshes[0].get("client_id"), "dashboard");
  assert.equal(grantOf(token)?.refreshToken, "refresh-2");
  assert.ok(Date.now() - grantOf(token)!.checkedAt < MINUTE);

  age(token, DUE);
  await openPage(token);
  assert.equal(refreshes[1].get("refresh_token"), "refresh-2");
});

test("without rotation the same token is used again; a missing ID token keeps the session", async () => {
  const token = await signedInSession();
  onToken = () => ({ body: { access_token: "a" } });
  assert.equal((await openPage(token)).status, 200);
  assert.equal(grantOf(token)?.refreshToken, "refresh-1");
  assert.ok(await isLive(token));
});

test("a refresh without an ID token still enforces the allowed subject and email list", async () => {
  await updateSettings({
    ...oidcSettings(INTERVAL_MINUTES),
    oidcAllowedSubjects: ["person@example.com"],
    oidcAdmissionClaim: null,
  });
  const { token, location } = await signIn({ refresh_token: "refresh-1" }, async () => {}, {
    email: "person@example.com",
    email_verified: true,
  });
  assert.ok(token, location);
  age(token, DUE);
  onToken = () => ({ body: { access_token: "a" } });
  assert.equal((await openPage(token)).status, 200, "the stored verified email still matches");

  age(token, DUE);
  await updateSettings({ oidcAllowedSubjects: ["other@example.com"] });
  assert.equal((await openPage(token)).status, 307);
  assert.equal(await isLive(token), false);
  assert.equal(storedRows().includes("refreshToken"), false);
});

const REFUSED: Array<[string, () => Promise<TokenReply>]> = [
  [
    "a removed role",
    async () => ({
      body: { access_token: "a", id_token: await idToken({ realm_access: { roles: ["viewer"] } }) },
    }),
  ],
  [
    "a different subject",
    async () => ({ body: { access_token: "a", id_token: await idToken({ sub: "user-2" }) } }),
  ],
  [
    "a different audience",
    async () => ({ body: { access_token: "a", id_token: await idToken({ aud: "other" }) } }),
  ],
  [
    "a different issuer",
    async () => ({ body: { access_token: "a", id_token: await idToken({ iss: "https://x" }) } }),
  ],
  [
    "a wrong nonce",
    async () => ({ body: { access_token: "a", id_token: await idToken({ nonce: "other" }) } }),
  ],
  [
    "a bad signature",
    async () => ({ body: { access_token: "a", id_token: await idToken({}, foreignKey) } }),
  ],
  [
    "an ID token without an expiry",
    async () => ({ body: { access_token: "a", id_token: await idToken({ exp: undefined }) } }),
  ],
  [
    "an ID token without an issue time",
    async () => ({ body: { access_token: "a", id_token: await idToken({ iat: undefined }) } }),
  ],
  ["invalid_grant", async () => ({ status: 400, body: { error: "invalid_grant" } })],
];
for (const [name, reply] of REFUSED) {
  test(`${name} ends the session everywhere and deletes the token`, async () => {
    const token = await signedInSession();
    onToken = reply;
    const response = await openPage(token);
    assert.equal(response.status, 307);
    assert.match(response.headers.get("location") || "", /\/login$/);
    assert.equal(await isLive(token), false);
    assert.equal((await send(token, "/api/settings")).status, 401);
    assert.equal(storedRows().includes("refreshToken"), false);

    // Turning the mode off later must not bring the session back.
    await updateSettings({ oidcSessionRevalidationMinutes: 0 });
    assert.equal(await isLive(token), false);
  });
}

const NO_DECISION: Array<[string, TokenReply]> = [
  ["a 5xx answer", { status: 503, body: "<html>down</html>" }],
  ["a dropped connection", { status: 0 }],
  ["invalid_client", { status: 401, body: { error: "invalid_client" } }],
  ["a 200 answer without an access token", { body: {} }],
];
for (const [name, reply] of NO_DECISION) {
  test(`${name} keeps the session only until the grace period is over`, async () => {
    const token = await signedInSession();
    onToken = () => reply;
    assert.equal((await openPage(token)).status, 200);
    assert.equal((await openPage(token)).status, 200);
    assert.equal(refreshes.length, 1, "the next attempt waits");
    assert.equal(grantOf(token)?.refreshToken, "refresh-1");

    age(token, PAST_GRACE);
    assert.equal(await isLive(token), false);
    assert.equal((await openPage(token)).status, 307);
    assert.equal(grantOf(token), null);
  });
}

test("a refresh answered with a redirect is a failed check and is not sent again", async () => {
  const token = await signedInSession();
  onToken = async () => ({ status: 307, body: {}, location: `${issuer}/elsewhere` });
  assert.equal((await openPage(token)).status, 200);
  assert.equal(refreshes.length, 1);
  assert.deepEqual(redirected, [], "the redirect target must not receive the token request");
  assert.ok(grantOf(token)?.retryAt, "the check is retried like any other failure");
});

test("a provider that recovers after the grace period does not bring the session back", async () => {
  const token = await signedInSession();
  onToken = () => ({ status: 503, body: {} });
  assert.equal((await openPage(token)).status, 200);
  assert.ok(sessions.updateOidcSessionGrant(jtiOf(token), { checkedAt: Date.now() - PAST_GRACE }));

  onToken = () => ({ body: { access_token: "a" } });
  assert.equal((await openPage(token)).status, 307);
  assert.equal(await isLive(token), false);
  assert.equal(refreshes.length, 1);
  assert.equal(storedRows().includes("refreshToken"), false);
});

test("a key set that cannot be fetched keeps the session until the grace period ends", async () => {
  const token = await signedInSession();
  onToken = async () => ({ body: { access_token: "a", id_token: await idToken() } });
  jwksStatus = 503;
  callback.oidcCallbackInternals.clearJwksCache();
  assert.equal((await openPage(token)).status, 200);
  assert.ok(await isLive(token), "a JWKS problem is not a decision about the user");
  assert.ok(grantOf(token)?.retryAt);
  assert.equal(grantOf(token)?.refreshToken, "refresh-1");

  assert.ok(sessions.updateOidcSessionGrant(jtiOf(token), { checkedAt: Date.now() - PAST_GRACE }));
  assert.equal(await isLive(token), false);
  assert.equal((await openPage(token)).status, 307);
  assert.equal(storedRows().includes("refreshToken"), false);
});

test("a failed check followed by a successful one within the grace period renews the session", async () => {
  const token = await signedInSession();
  onToken = () => ({ status: 503, body: {} });
  assert.equal((await openPage(token)).status, 200);
  assert.ok(grantOf(token)?.retryAt);

  assert.ok(sessions.updateOidcSessionGrant(jtiOf(token), { retryAt: Date.now() - 1 }));
  onToken = async () => ({ body: { access_token: "a", id_token: await idToken() } });
  assert.equal((await openPage(token)).status, 200);
  assert.equal(refreshes.length, 2);
  const renewed = grantOf(token);
  assert.equal(renewed?.retryAt, undefined);
  assert.equal(renewed?.retryReason, undefined);
  assert.ok(Date.now() - (renewed?.checkedAt ?? 0) < MINUTE);
  assert.ok(await isLive(token));
});

test("ending a session after OIDC is turned off audits oidc_not_configured with a session fingerprint", async () => {
  const token = await signedInSession();
  await updateSettings({ oidcEnabled: false });
  assert.equal((await openPage(token)).status, 200);
  assert.ok(sessions.updateOidcSessionGrant(jtiOf(token), { checkedAt: Date.now() - PAST_GRACE }));
  assert.equal((await openPage(token)).status, 307);

  const entries = getAuditLog({ action: "auth.oidc.session_ended" });
  assert.equal(entries.length, 1);
  const metadata = entries[0].metadata as Record<string, unknown> | undefined;
  assert.equal(metadata?.reason, "oidc_not_configured");
  assert.equal(typeof metadata?.sessionFingerprint, "string");
  assert.ok((metadata?.sessionFingerprint as string).length > 0);
});

test("parallel requests cause one refresh", async () => {
  const token = await signedInSession();
  onToken = async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return { body: { access_token: "a", refresh_token: "refresh-2" } };
  };
  const responses = await Promise.all([
    openPage(token),
    openPage(token),
    send(token, "/api/settings", true),
  ]);
  assert.deepEqual(
    responses.map((r) => r.status),
    [200, 200, 200]
  );
  assert.equal(refreshes.length, 1);
  assert.equal(grantOf(token)?.refreshToken, "refresh-2");
});

test("polling without user activity never reaches the provider and the session lapses", async () => {
  const token = await signedInSession();
  onToken = () => ({ body: { access_token: "a" } });
  assert.equal((await send(token, "/api/settings")).status, 200);
  age(token, PAST_GRACE);
  assert.equal((await send(token, "/api/settings")).status, 401);
  assert.equal(refreshes.length, 0);

  assert.equal((await send(token, "/api/settings", true)).status, 200);
  assert.equal(refreshes.length, 1);
});

async function signOut(token: string) {
  logout.logoutRouteInternals.getCookieStore = (async () => ({
    get: () => ({ value: token }),
    delete: () => {},
  })) as unknown as typeof originalLogoutStore;
  const response = await logout.POST(new Request("http://localhost/api/auth/logout"));
  assert.equal(response.status, 200);
}

test("sign-out deletes the stored token", async () => {
  const token = await signedInSession(0);
  await signOut(token);
  assert.equal(await isLive(token), false);
  assert.equal(storedRows().includes("refreshToken"), false);
});

test("a sign-out during an in-flight refresh wins", async () => {
  const token = await signedInSession();
  onToken = async () => {
    await signOut(token);
    return { body: { access_token: "a", refresh_token: "refresh-2" } };
  };
  assert.equal((await openPage(token)).status, 307);
  assert.equal(refreshes.length, 1);
  assert.equal(await isLive(token), false);
  assert.equal(storedRows().includes("refreshToken"), false);
});

test("mode on without a refresh token refuses the sign-in", async () => {
  await updateSettings(oidcSettings(INTERVAL_MINUTES));
  const { token, location } = await signIn({});
  assert.match(location, /oidc_error=no_refresh_token$/);
  assert.equal(token, undefined);
});

test("without an encryption key the mode cannot be enabled and nothing is stored", async () => {
  await updateSettings(oidcSettings(INTERVAL_MINUTES));
  delete process.env.STORAGE_ENCRYPTION_KEY;
  const { token, location } = await signIn();
  assert.match(location, /oidc_error=server_misconfigured$/);
  assert.equal(token, undefined);
  assert.equal(storedRows().includes("refresh-1"), false);

  const session = await mintDashboardSessionToken(getDashboardJwtSecret()!);
  const response = await settingsRoute.PATCH(
    new Request("http://localhost/api/settings", {
      method: "PATCH",
      headers: { "content-type": "application/json", cookie: `auth_token=${session}` },
      body: JSON.stringify({
        currentPassword: "bootstrap-secret",
        oidcSessionRevalidationMinutes: 5,
      }),
    })
  );
  assert.equal(response.status, 400);
  assert.match(await response.text(), /OIDC_REVALIDATION_ENCRYPTION_REQUIRED/);
});

test("switching the mode on ends unchecked OIDC sessions but not password sessions", async () => {
  await updateSettings(oidcSettings(0));
  const { token } = await signIn();
  const passwordSession = await mintDashboardSessionToken(getDashboardJwtSecret()!);
  await updateSettings({ oidcSessionRevalidationMinutes: INTERVAL_MINUTES });

  assert.equal(await isLive(token), false);
  assert.equal((await openPage(passwordSession)).status, 200);
  assert.equal(refreshes.length, 0);
});

test("switching the mode off deletes the stored tokens and keeps the sessions", async () => {
  const token = await signedInSession();
  await updateSettings({ oidcSessionRevalidationMinutes: 0 });
  assert.equal(storedRows().includes("refreshToken"), false);
  assert.ok(await isLive(token));
});

for (const minutes of [0, 1440]) {
  test(`a session past its deadline stays ended when the interval changes to ${minutes}`, async () => {
    const token = await signedInSession();
    age(token, PAST_GRACE);
    assert.equal(await isLive(token), false);

    await updateSettings({ oidcSessionRevalidationMinutes: minutes });
    assert.equal(await isLive(token), false);
    assert.equal((await openPage(token)).status, 307);
    assert.equal(refreshes.length, 0);
    assert.equal(storedRows().includes("refreshToken"), false);

    const entries = getAuditLog({ action: "auth.oidc.session_ended" });
    assert.equal(entries.length, 1);
    const metadata = entries[0].metadata as Record<string, unknown> | undefined;
    assert.equal(metadata?.count, 1);
  });
}

test("raising the interval while a failed check is pending keeps the original deadline", async () => {
  const token = await signedInSession();
  onToken = () => ({ status: 503, body: {} });
  assert.equal((await openPage(token)).status, 200);
  const pinnedDeadline = grantOf(token)?.deadlineAt;
  assert.ok(pinnedDeadline);

  await updateSettings({ oidcSessionRevalidationMinutes: 1440 });
  assert.equal(grantOf(token)?.deadlineAt, pinnedDeadline);
  assert.ok(await isLive(token), "still inside the original grace period");

  // Once the original deadline passes, the longer interval does not extend it.
  assert.ok(sessions.updateOidcSessionGrant(jtiOf(token), { deadlineAt: Date.now() - 1 }));
  assert.equal(await isLive(token), false);
  onToken = async () => ({ body: { access_token: "a", id_token: await idToken() } });
  assert.equal((await openPage(token)).status, 307);
  assert.equal(refreshes.length, 1, "no refresh after the original deadline passed");
  assert.equal(storedRows().includes("refreshToken"), false);
});

test("off, on, off: OIDC sessions opened before enabling revalidation stay ended", async () => {
  await updateSettings(oidcSettings(0));
  const { token } = await signIn();
  const olderOidc = await new SignJWT({ authenticated: true, oidc: true })
    .setProtectedHeader({ alg: "HS256" })
    .setJti(crypto.randomUUID())
    .setIssuedAt(Math.floor(Date.now() / 1000) - 60)
    .setExpirationTime("30d")
    .sign(getDashboardJwtSecret()!);
  const passwordSession = await mintDashboardSessionToken(getDashboardJwtSecret()!);
  assert.ok(await isLive(token));
  assert.ok(await isLive(olderOidc));

  const patchResponse = await settingsRoute.PATCH(
    new Request("http://localhost/api/settings", {
      method: "PATCH",
      headers: { "content-type": "application/json", cookie: `auth_token=${passwordSession}` },
      body: JSON.stringify({
        currentPassword: "bootstrap-secret",
        oidcSessionRevalidationMinutes: INTERVAL_MINUTES,
      }),
    })
  );
  assert.equal(patchResponse.status, 200);
  assert.equal(OIDC_SESSIONS_VALID_AFTER_SETTING in (await patchResponse.json()), false);

  const getResponse = await settingsRoute.GET(
    new Request("http://localhost/api/settings", {
      headers: { cookie: `auth_token=${passwordSession}` },
    })
  );
  assert.equal(getResponse.status, 200);
  assert.equal(OIDC_SESSIONS_VALID_AFTER_SETTING in (await getResponse.json()), false);

  assert.equal(await isLive(token), false);
  assert.equal(await isLive(olderOidc), false);
  assert.ok(await isLive(passwordSession));

  await updateSettings({ oidcSessionRevalidationMinutes: 0 });
  assert.equal(await isLive(token), false);
  assert.equal(await isLive(olderOidc), false);
  assert.ok(await isLive(passwordSession));
});

test("on, off, on, off: a previously checked OIDC session stays ended after re-enabling", async () => {
  await updateSettings(oidcSettings(INTERVAL_MINUTES));
  const { token } = await signIn();
  assert.ok(await isLive(token));

  await updateSettings({ oidcSessionRevalidationMinutes: 0 });
  assert.ok(await isLive(token));
  assert.equal(storedRows().includes("refreshToken"), false);

  await updateSettings({ oidcSessionRevalidationMinutes: INTERVAL_MINUTES });
  assert.equal(await isLive(token), false);

  await updateSettings({ oidcSessionRevalidationMinutes: 0 });
  assert.equal(await isLive(token), false);

  // A new sign-in afterwards still succeeds.
  const { token: fresh } = await signIn();
  assert.ok(fresh);
  assert.ok(await isLive(fresh));
});

test("saving the same interval does not end an idle session", async () => {
  const token = await signedInSession();
  age(token, PAST_GRACE);
  assert.equal(await isLive(token), false);

  await updateSettings({ oidcSessionRevalidationMinutes: INTERVAL_MINUTES });
  onToken = async () => ({ body: { access_token: "a", id_token: await idToken() } });
  assert.equal((await openPage(token)).status, 200);
  assert.equal(refreshes.length, 1);
  assert.ok(await isLive(token));
});

test("turning revalidation on while OIDC password sign-in is disabled is refused", async () => {
  await updateSettings({ ...oidcSettings(0), oidcDisablePasswordLogin: true });
  const session = await mintDashboardSessionToken(getDashboardJwtSecret()!);
  const patch = (body: Record<string, unknown>) =>
    settingsRoute.PATCH(
      new Request("http://localhost/api/settings", {
        method: "PATCH",
        headers: { "content-type": "application/json", cookie: `auth_token=${session}` },
        body: JSON.stringify({ currentPassword: "bootstrap-secret", ...body }),
      })
    );

  const refused = await patch({ oidcSessionRevalidationMinutes: INTERVAL_MINUTES });
  assert.equal(refused.status, 400);
  const refusedBody = (await refused.json()) as { error?: { code?: string } };
  assert.equal(refusedBody.error?.code, "OIDC_REVALIDATION_REQUIRES_PASSWORD_LOGIN");
  assert.equal((await getSettings()).oidcSessionRevalidationMinutes, 0);

  const allowed = await patch({
    oidcSessionRevalidationMinutes: INTERVAL_MINUTES,
    oidcDisablePasswordLogin: false,
  });
  assert.equal(allowed.status, 200);
  assert.equal((await getSettings()).oidcSessionRevalidationMinutes, INTERVAL_MINUTES);

  // Once revalidation is on, password sign-in can be disabled again.
  assert.equal((await patch({ oidcDisablePasswordLogin: true })).status, 200);

  // Enabling OIDC and disabling password sign-in in one shot while revalidation is already on is also refused.
  await updateSettings({ oidcEnabled: false, oidcDisablePasswordLogin: false });
  const refusedCombined = await patch({ oidcEnabled: true, oidcDisablePasswordLogin: true });
  assert.equal(refusedCombined.status, 400);
  const combinedBody = (await refusedCombined.json()) as { error?: { code?: string } };
  assert.equal(combinedBody.error?.code, "OIDC_REVALIDATION_REQUIRES_PASSWORD_LOGIN");
});

test("checking session freshness does not need to decrypt the refresh token", async () => {
  const token = await signedInSession(0);
  process.env.STORAGE_ENCRYPTION_KEY = "a-different-encryption-key-for-read-check";
  assert.equal(await isLive(token), true);
});

test("switching the mode off during a sign-in stores no token", async () => {
  await updateSettings(oidcSettings(INTERVAL_MINUTES));
  const { token, location } = await signIn({ refresh_token: "refresh-1" }, () =>
    updateSettings({ oidcSessionRevalidationMinutes: 0 })
  );
  assert.ok(location.endsWith("/dashboard"), location);
  assert.ok(await isLive(token));
  assert.equal(storedRows().includes("refreshToken"), false);
});

test("scheduled cleanup deletes the token of an expired session, even with auto-cleanup off", async () => {
  const expired = await signedInSession(0);
  const live = (await signIn()).token;
  core
    .getDbInstance()
    .prepare("UPDATE key_value SET value = json_set(value, '$.exp', 1) WHERE key = ?")
    .run(`jti:${jtiOf(expired)}`);
  const { retention } = getUserDatabaseSettings();
  updateDatabaseSettings({ retention: { ...retention, autoCleanupEnabled: false } });

  await runScheduledCleanupPass("periodic");
  assert.equal(grantOf(expired), null);
  assert.equal(storedRows().split("refreshToken").length - 1, 1);
  assert.equal(grantOf(live)?.refreshToken, "refresh-1");
});

test("a token is never sent to another provider or client", async () => {
  const token = await signedInSession();
  await updateSettings({ oidcClientId: "another-client" });
  assert.equal((await openPage(token)).status, 307);
  assert.equal(refreshes.length, 0);
  assert.equal(grantOf(token), null);
});

test("changing only oidcIssuer sends no refresh request and ends the session", async () => {
  const token = await signedInSession();
  await updateSettings({ oidcIssuer: `${issuer}/another-provider` });
  assert.equal((await openPage(token)).status, 307);
  assert.equal(refreshes.length, 0);
  assert.equal(grantOf(token), null);
});

test("a password change under revalidation signs the OIDC caller out too", async () => {
  for (const minutes of [INTERVAL_MINUTES, 0]) {
    core.resetDbInstance();
    fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.mkdirSync(DATA_DIR, { recursive: true });
    await updateSettings(oidcSettings(minutes));
    const { token } = await signIn();
    const response = await settingsRoute.PATCH(
      new Request("http://localhost/api/settings", {
        method: "PATCH",
        headers: { "content-type": "application/json", cookie: `auth_token=${token}` },
        body: JSON.stringify({
          currentPassword: "bootstrap-secret",
          newPassword: "a-rotated-secret",
        }),
      })
    );
    assert.equal(response.status, 200);
    assert.equal(storedRows().includes("refreshToken"), false);
    const reissued = /auth_token=([^;]+)/.exec(response.headers.get("set-cookie") || "")?.[1];
    if (minutes > 0) assert.equal(reissued, undefined);
    else assert.equal(decodeJwt(reissued!).oidc, true);
  }
});

test("a password change in the login settings follows the same rule for the OIDC caller", async () => {
  for (const minutes of [INTERVAL_MINUTES, 0]) {
    core.resetDbInstance();
    fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.mkdirSync(DATA_DIR, { recursive: true });
    await updateSettings(oidcSettings(minutes));
    const { token } = await signIn();
    const response = await requireLoginRoute.POST(
      new Request("http://localhost/api/settings/require-login", {
        method: "POST",
        headers: { "content-type": "application/json", cookie: `auth_token=${token}` },
        body: JSON.stringify({
          currentPassword: "bootstrap-secret",
          password: "a-rotated-secret",
        }),
      })
    );
    assert.equal(response.status, 200, await response.clone().text());
    assert.equal(await isLive(token), false);
    assert.equal(storedRows().includes("refreshToken"), false);
    const reissued = /auth_token=([^;]+)/.exec(response.headers.get("set-cookie") || "")?.[1];
    if (minutes > 0) assert.equal(reissued, undefined);
    else assert.equal(decodeJwt(reissued!).oidc, true);
  }
});

test("the sliding renewal keeps the session bound to its grant", async () => {
  const token = await signedInSession(0);
  const { jti, iat } = decodeJwt(token);
  const nearExpiry = await new SignJWT({ authenticated: true, oidc: true })
    .setProtectedHeader({ alg: "HS256" })
    .setJti(jti!)
    .setIssuedAt(iat)
    .setExpirationTime("1d")
    .sign(getDashboardJwtSecret()!);
  const response = await openPage(nearExpiry);
  const renewed = response.cookies.get("auth_token")?.value;
  assert.ok(renewed);
  assert.equal(decodeJwt(renewed).oidc, true);
  assert.equal(grantOf(renewed)?.refreshToken, "refresh-1");
});
