/**
 * Keyless (anonymous) client API requests sent by a web page.
 *
 * With REQUIRE_API_KEY=false (the default), clientApiPolicy serves a request that
 * carries no valid credential as anonymous. CLI clients and SDKs never send an
 * `Origin` header, but a browser attaches one to every cross-origin POST, including
 * `no-cors` ones that skip the preflight. Before this guard, any page open in the
 * operator's browser could make the local proxy call upstream providers with the
 * operator's credentials (it cannot read the answer: anonymous responses keep the
 * fail-closed CORS policy, but the upstream call is made and billed).
 *
 * The policy now rejects (403 INVALID_ORIGIN) an anonymous request whose `Origin` is
 * not OmniRoute's own origin, a localhost origin, or an origin the operator allowed
 * through the CORS settings (`CORS_ALLOWED_ORIGINS`, runtime allowlist,
 * `CORS_ALLOW_ALL`). Requests that present a valid API key are unaffected.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_API_KEY_SECRET = process.env.API_KEY_SECRET;
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-clientapi-browser-origin-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";

const apiKeysDb = await import("../../../src/lib/db/apiKeys.ts");
const core = await import("../../../src/lib/db/core.ts");

const STAMP = "client-api-browser-origin-stamp";

const ENV_KEYS = [
  "REQUIRE_API_KEY",
  "CORS_ALLOWED_ORIGINS",
  "CORS_ALLOW_ALL",
  "CORS_ORIGIN",
  "OMNIROUTE_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_APP_URL",
  "OMNIROUTE_TRUST_PROXY",
  "OMNIROUTE_PEER_STAMP_TOKEN",
] as const;
const savedEnv = new Map(ENV_KEYS.map((key) => [key, process.env[key]]));

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of savedEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_API_KEY_SECRET === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = ORIGINAL_API_KEY_SECRET;
});

test.beforeEach(() => {
  for (const key of ENV_KEYS) delete process.env[key];
  process.env.OMNIROUTE_PEER_STAMP_TOKEN = STAMP;
});

async function loadPolicy() {
  const mod = await import(`../../../src/server/authz/policies/clientApi.ts?ts=${Date.now()}`);
  return mod.clientApiPolicy;
}

function ctx(headers: Record<string, string>, normalizedPath = "/api/v1/chat/completions") {
  return {
    request: {
      method: "POST",
      headers: new Headers(headers),
      url: `http://localhost:20128${normalizedPath}`,
    },
    classification: {
      routeClass: "CLIENT_API" as const,
      reason: "client_api_v1" as const,
      normalizedPath,
    },
    requestId: "req_test",
  };
}

async function evaluate(headers: Record<string, string>, normalizedPath?: string) {
  const originalWarn = console.warn;
  console.warn = () => {};
  try {
    const policy = await loadPolicy();
    return await policy.evaluate(ctx(headers, normalizedPath));
  } finally {
    console.warn = originalWarn;
  }
}

function assertRejectedOrigin(out: { allow: boolean; status?: number; code?: string }) {
  assert.equal(out.allow, false, "a keyless request from a foreign web page must be rejected");
  assert.equal(out.status, 403);
  assert.equal(out.code, "INVALID_ORIGIN");
}

function assertAnonymous(out: { allow: boolean; subject?: { kind: string } }) {
  assert.equal(out.allow, true);
  assert.equal(out.subject?.kind, "anonymous");
}

test("keyless request from a foreign web page is rejected", async () => {
  assertRejectedOrigin(await evaluate({ origin: "https://evil.example" }));
});

test("keyless request on /v1/responses from a foreign page is rejected", async () => {
  assertRejectedOrigin(await evaluate({ origin: "https://evil.example" }, "/api/v1/responses"));
});

test("an invalid key does not turn a foreign page's request into anonymous access", async () => {
  assertRejectedOrigin(
    await evaluate({ origin: "https://evil.example", authorization: "Bearer sk-bogus" })
  );
});

test("an opaque Origin: null is rejected", async () => {
  assertRejectedOrigin(await evaluate({ origin: "null" }));
});

test("a cross-site fetch without an Origin header is rejected", async () => {
  assertRejectedOrigin(await evaluate({ "sec-fetch-site": "cross-site" }));
});

test("CLI clients without an Origin header keep anonymous access", async () => {
  assertAnonymous(await evaluate({}));
  assertAnonymous(await evaluate({ "user-agent": "claude-cli/2.1.0" }));
});

test("a stale invalid key from a CLI client still degrades to anonymous (#2257)", async () => {
  assertAnonymous(await evaluate({ authorization: "Bearer sk-stale" }));
});

test("browser tools served from localhost keep anonymous access", async () => {
  assertAnonymous(await evaluate({ origin: "http://localhost:3000" }));
  assertAnonymous(await evaluate({ origin: "http://127.0.0.1:8080" }));
  assertAnonymous(await evaluate({ origin: "http://[::1]:5173" }));
});

test("a same-origin request without an Origin header keeps anonymous access", async () => {
  assertAnonymous(await evaluate({ "sec-fetch-site": "same-origin" }));
  assertAnonymous(await evaluate({ "sec-fetch-site": "none" }));
});

test("a DNS-rebinding page (Host and Origin on the attacker's domain) is rejected", async () => {
  assertRejectedOrigin(
    await evaluate({
      "x-omniroute-peer-ip": `${STAMP}|127.0.0.1`,
      host: "rebind.attacker.example:20128",
      origin: "http://rebind.attacker.example:20128",
      "sec-fetch-site": "same-origin",
    })
  );
});

test("the dashboard reached over a direct LAN IP keeps anonymous access", async () => {
  assertAnonymous(
    await evaluate({
      "x-omniroute-peer-ip": `${STAMP}|192.168.0.20`,
      host: "192.168.0.15:20128",
      origin: "http://192.168.0.15:20128",
      "sec-fetch-site": "same-origin",
    })
  );
});

test("OmniRoute's own configured public origin keeps anonymous access", async () => {
  process.env.OMNIROUTE_PUBLIC_BASE_URL = "https://omni.example.com";
  assertAnonymous(await evaluate({ origin: "https://omni.example.com" }));
});

test("an origin in CORS_ALLOWED_ORIGINS keeps anonymous access", async () => {
  process.env.CORS_ALLOWED_ORIGINS = "https://chat.example.org";
  assertAnonymous(await evaluate({ origin: "https://chat.example.org" }));
  assertRejectedOrigin(await evaluate({ origin: "https://other.example.org" }));
});

test("a non-http(s) origin listed in CORS_ALLOWED_ORIGINS keeps anonymous access", async () => {
  // The 403 tells the client to add its origin to CORS_ALLOWED_ORIGINS; that must work
  // for a browser extension too, whose origin is not an http(s) URL.
  const extension = "chrome-extension://abcdefghijklmnopabcdefghijklmnop";
  assertRejectedOrigin(await evaluate({ origin: extension }));
  process.env.CORS_ALLOWED_ORIGINS = extension;
  assertAnonymous(await evaluate({ origin: extension }));
});

test("CORS_ALLOW_ALL=true is the explicit opt-out", async () => {
  process.env.CORS_ALLOW_ALL = "true";
  assertAnonymous(await evaluate({ origin: "https://evil.example" }));
  assertAnonymous(await evaluate({ origin: "null" }));
});

test("a valid API key is unaffected by the page's origin", async () => {
  const created = await apiKeysDb.createApiKey("browser-origin-key", "machine-browser-origin");
  assert.ok(created?.key, "createApiKey must return a key");
  const out = await evaluate({
    origin: "https://evil.example",
    authorization: `Bearer ${created.key}`,
  });
  assert.equal(out.allow, true);
  if (out.allow) assert.equal(out.subject.kind, "client_api_key");
});

test("REQUIRE_API_KEY=true still answers 401 before any origin check", async () => {
  process.env.REQUIRE_API_KEY = "true";
  const out = await evaluate({ origin: "https://evil.example" });
  assert.equal(out.allow, false);
  if (!out.allow) {
    assert.equal(out.status, 401);
    assert.equal(out.code, "AUTH_002");
  }
});
