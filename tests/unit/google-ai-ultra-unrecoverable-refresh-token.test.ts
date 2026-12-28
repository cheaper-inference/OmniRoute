/**
 * Health check, Google AI Ultra (Hermes): what happens to the stored refresh token after an unrecoverable refresh error (variant: keep).
 *
 * `unauthorized_client` and `invalid_client` can come from the server's own Google AI Ultra
 * client id and secret, not from the account: a wrong pair in the environment must not make
 * every swept Ultra connection lose its refresh token.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ultra-unrecoverable-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.NODE_ENV = "test";
process.env.CODEX_REFRESH_SPACING_MS = "0";
process.env.GOOGLE_AI_ULTRA_CLIENT_ID = "ultra-unrecoverable-client";
process.env.GOOGLE_AI_ULTRA_CLIENT_SECRET = ["GOCSPX", "ultraUnrecoverableFixtureValue"].join("-");

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const tokenHealthCheck = await import("../../src/lib/tokenHealthCheck.ts");
const { GOOGLE_AI_ULTRA_TOKEN_URL, clearGoogleAiUltraClientCache, generateDpopJwk } =
  await import("../../open-sse/services/googleAiUltraAuth.ts");

const realFetch = globalThis.fetch;
const EXPIRED_ISO = new Date(Date.now() - 60 * 60 * 1000).toISOString();
// Fixture token values, built at run time so no literal looks like a credential.
const fixtureToken = (label: string) => ["ultra", label, String(Date.now())].join("-");

test.after(() => {
  globalThis.fetch = realFetch;
  clearGoogleAiUltraClientCache();
  delete process.env.GOOGLE_AI_ULTRA_CLIENT_ID;
  delete process.env.GOOGLE_AI_ULTRA_CLIENT_SECRET;
  tokenHealthCheck.stopTokenHealthCheck?.();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

async function sweepWithTokenError(code: string) {
  clearGoogleAiUltraClientCache();
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!url.startsWith(GOOGLE_AI_ULTRA_TOKEN_URL)) {
      throw new Error("unexpected request in the health-check test: " + url);
    }
    return new Response(JSON.stringify({ error: code }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  const refreshToken = fixtureToken("refresh-" + code);
  const connection = (await providersDb.createProviderConnection({
    provider: "google-ai-ultra-hermes",
    authType: "oauth",
    name: "ultra " + code,
    refreshToken,
    accessToken: fixtureToken("access-" + code),
    expiresAt: EXPIRED_ISO,
    tokenExpiresAt: EXPIRED_ISO,
    healthCheckInterval: 60,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { dpopPrivateJwk: JSON.stringify(generateDpopJwk()) },
  })) as { id: string; [key: string]: unknown };

  await tokenHealthCheck.checkConnection({
    ...connection,
    lastHealthCheckAt: new Date(Date.now() - 61 * 60 * 1000).toISOString(),
  });
  const updated = await providersDb.getProviderConnectionById(connection.id);
  return { refreshToken, updated };
}

test("invalid_client from the Ultra token endpoint keeps the stored refresh token", async () => {
  const { refreshToken, updated } = await sweepWithTokenError("invalid_client");
  assert.equal(updated?.testStatus, "expired", "the sweep saw the unrecoverable error");
  assert.equal(updated?.refreshToken, refreshToken, "the refresh token survives the sweep");
});

test("unauthorized_client from the Ultra token endpoint keeps the stored refresh token", async () => {
  const { refreshToken, updated } = await sweepWithTokenError("unauthorized_client");
  assert.equal(updated?.testStatus, "expired", "the sweep saw the unrecoverable error");
  assert.equal(updated?.refreshToken, refreshToken, "the refresh token survives the sweep");
});

test("invalid_grant from the Ultra token endpoint keeps the stored refresh token", async () => {
  const { refreshToken, updated } = await sweepWithTokenError("invalid_grant");
  assert.equal(updated?.testStatus, "expired", "the sweep saw the unrecoverable error");
  assert.equal(updated?.refreshToken, refreshToken, "the refresh token survives the sweep");
});
