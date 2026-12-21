/**
 * CodeQL js/polynomial-redos (#1515): the OIDC inference issuer is normalized by
 * stripping trailing slashes. A `/\/+$/` replace backtracks quadratically on a long
 * run of slashes that does not end the string. Real callers are bounded (the settings
 * schema caps the issuer at 500 characters), so these are guards: the discovery
 * helper must stay linear on any input, and both normalizations keep their result.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-oidc-issuer-redos-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "oidc-issuer-redos-secret";
delete process.env.INITIAL_PASSWORD;
delete process.env.JWT_SECRET;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const settingsRoute = await import("../../src/app/api/settings/route.ts");
const { discoverOidcEndpoints, resetOidcDiscoveryCache } =
  await import("../../src/server/authz/oidcInference/config.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Stubs fetch with a discovery document and records every requested URL. */
async function withDiscoveryStub<T>(run: (urls: string[]) => Promise<T>): Promise<T> {
  resetOidcDiscoveryCache();
  const originalFetch = globalThis.fetch;
  const urls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    urls.push(typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
    return new Response(JSON.stringify({ jwks_uri: "https://idp.example/jwks" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  try {
    return await run(urls);
  } finally {
    globalThis.fetch = originalFetch;
    resetOidcDiscoveryCache();
  }
}

function patchSettings(body: Record<string, unknown>) {
  return settingsRoute.PATCH(
    new Request("http://localhost/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

test("discoverOidcEndpoints: a long run of slashes inside the issuer is handled in linear time", async () => {
  const issuer = `https://idp.example${"/".repeat(100_000)}x`;
  await withDiscoveryStub(async (urls) => {
    const started = Date.now();
    const discovery = await discoverOidcEndpoints(issuer);
    const elapsed = Date.now() - started;
    assert.deepEqual(discovery, { jwksUri: "https://idp.example/jwks" });
    assert.deepEqual(urls, [`${issuer}/.well-known/openid-configuration`]);
    assert.ok(elapsed < 2_000, `discovery URL build took ${elapsed} ms`);
  });
});

test("discoverOidcEndpoints: trailing issuer slashes are stripped before the well-known path", async () => {
  await withDiscoveryStub(async (urls) => {
    await discoverOidcEndpoints("https://idp.example/realms/a///");
    assert.deepEqual(urls, ["https://idp.example/realms/a/.well-known/openid-configuration"]);
  });
});

test("PATCH /api/settings: the issuer is capped before it is normalized", async () => {
  await settingsDb.updateSettings({ requireLogin: false, setupComplete: true });
  const tooLong = await patchSettings({
    oidcInferenceEnabled: true,
    oidcInferenceIssuer: `https://idp.example${"/".repeat(600)}x`,
    oidcInferenceAudience: "omniroute",
  });
  assert.equal(tooLong.status, 400);
  assert.notEqual((await tooLong.json())?.error?.code, "OIDC_INFERENCE_INCOMPLETE");
});

test("PATCH /api/settings: a slash-only issuer path still normalizes to an incomplete config", async () => {
  await settingsDb.updateSettings({ requireLogin: false, setupComplete: true });
  const started = Date.now();
  const response = await patchSettings({
    oidcInferenceEnabled: true,
    oidcInferenceIssuer: `https://idp.example${"/".repeat(470)}x`,
    oidcInferenceAudience: "",
  });
  assert.equal(response.status, 400);
  assert.equal((await response.json())?.error?.code, "OIDC_INFERENCE_INCOMPLETE");
  assert.ok(Date.now() - started < 2_000);
});
