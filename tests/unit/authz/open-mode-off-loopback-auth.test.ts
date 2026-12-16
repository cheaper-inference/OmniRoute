// In open mode (requireLogin=false) the anonymous allow is meant for the operator on this machine.
// A private-LAN peer passes the LOCAL_ONLY gate because of where it sits, not because of who it is,
// so on the routes that spawn processes and on the MCP transport it must still present a dashboard
// session or a key. Loopback callers and the read-only GETs LOCAL_ONLY exempts are unchanged.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";
import { cleanupTempDataDir } from "../../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-open-mode-lan-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";

const core = await import("../../../src/lib/db/core.ts");
const apiKeysDb = await import("../../../src/lib/db/apiKeys.ts");
const settingsDb = await import("../../../src/lib/db/settings.ts");
const { MCP_CONNECT_SCOPE } = await import("../../../src/shared/constants/managementScopes.ts");

const STAMP = "open-mode-lan-test-peer-stamp-token";
const ORIGINAL_STAMP = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
const ORIGINAL_JWT = process.env.JWT_SECRET;

const LAN_PEER = "192.168.0.20";
const LOOPBACK_PEER = "127.0.0.1";

// One route of each kind the rule covers: a CLI runtime route and the ACP agent probe (both in
// SPAWN_CAPABLE_PREFIXES) and the MCP transport.
const GUARDED: Array<[method: string, route: string]> = [
  ["POST", "/api/cli-tools/runtime/claude"],
  ["GET", "/api/acp/agents"],
  ["POST", "/api/mcp/stream"],
];

test.beforeEach(async () => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  process.env.OMNIROUTE_PEER_STAMP_TOKEN = STAMP;
  process.env.JWT_SECRET = "open-mode-lan-test-jwt-secret";
  await settingsDb.updateSettings({ requireLogin: false, setupComplete: true });
});

test.after(async () => {
  core.resetDbInstance();
  await cleanupTempDataDir(TEST_DATA_DIR);
  if (ORIGINAL_STAMP === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  else process.env.OMNIROUTE_PEER_STAMP_TOKEN = ORIGINAL_STAMP;
  if (ORIGINAL_JWT === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = ORIGINAL_JWT;
});

async function loadPolicy() {
  const mod = await import(`../../../src/server/authz/policies/management.ts?ts=${Date.now()}`);
  return mod.managementPolicy;
}

function ctxFrom(
  peerIp: string,
  method: string,
  route: string,
  extra: Record<string, string> = {}
) {
  return {
    request: {
      method,
      headers: new Headers({
        ...extra,
        "x-omniroute-peer-ip": `${STAMP}|${peerIp}`,
        "x-omniroute-via-proxy": `${STAMP}|0`,
      }),
      url: `http://192.168.0.15:20128${route}`,
      nextUrl: { pathname: route },
    },
    classification: {
      routeClass: "MANAGEMENT" as const,
      reason: "management_api" as const,
      normalizedPath: route,
    },
    requestId: "req_open_mode_lan",
  };
}

async function sessionCookie(): Promise<string> {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(secret);
  return `auth_token=${token}`;
}

test("open mode: the loopback operator keeps anonymous access to spawn-capable and MCP routes", async () => {
  const policy = await loadPolicy();
  for (const [method, route] of GUARDED) {
    const out = await policy.evaluate(ctxFrom(LOOPBACK_PEER, method, route));
    assert.equal(out.allow, true, `${method} ${route}: ${JSON.stringify(out)}`);
    if (out.allow) assert.equal(out.subject.kind, "anonymous");
  }
});

test("open mode: an anonymous private-LAN peer gets 401 on spawn-capable and MCP routes", async () => {
  const policy = await loadPolicy();
  for (const [method, route] of GUARDED) {
    const out = await policy.evaluate(ctxFrom(LAN_PEER, method, route));
    assert.equal(out.allow, false, `${method} ${route} must not be anonymous from the LAN`);
    if (!out.allow) {
      assert.equal(out.status, 401);
      assert.equal(out.code, "AUTH_001");
    }
  }
});

test("open mode: a private-LAN peer with a manage-scope key passes", async () => {
  const created = await apiKeysDb.createApiKey("lan-manage", "machine-lan-manage", ["manage"]);
  const policy = await loadPolicy();
  for (const [method, route] of GUARDED) {
    const out = await policy.evaluate(
      ctxFrom(LAN_PEER, method, route, { authorization: `Bearer ${created.key}` })
    );
    assert.equal(out.allow, true, `${method} ${route}: ${JSON.stringify(out)}`);
    if (out.allow) assert.equal(out.subject.kind, "management_key");
  }
});

test("open mode: a private-LAN peer with a dashboard session passes", async () => {
  const cookie = await sessionCookie();
  const policy = await loadPolicy();
  for (const [method, route] of GUARDED) {
    const out = await policy.evaluate(ctxFrom(LAN_PEER, method, route, { cookie }));
    assert.equal(out.allow, true, `${method} ${route}: ${JSON.stringify(out)}`);
    if (out.allow) assert.equal(out.subject.kind, "dashboard_session");
  }
});

test("open mode: an mcp:connect key opens the MCP transport from the LAN and nothing else", async () => {
  const created = await apiKeysDb.createApiKey("lan-mcp", "machine-lan-mcp", [MCP_CONNECT_SCOPE]);
  const policy = await loadPolicy();
  const auth = { authorization: `Bearer ${created.key}` };

  const mcp = await policy.evaluate(ctxFrom(LAN_PEER, "POST", "/api/mcp/stream", auth));
  assert.equal(mcp.allow, true, JSON.stringify(mcp));

  const runtime = await policy.evaluate(
    ctxFrom(LAN_PEER, "POST", "/api/cli-tools/runtime/claude", auth)
  );
  assert.equal(runtime.allow, false, JSON.stringify(runtime));
});

test("open mode: read-only GETs that LOCAL_ONLY exempts stay open to the LAN", async () => {
  const policy = await loadPolicy();
  for (const route of ["/api/version-manager/status", "/api/mcp/audit"]) {
    const out = await policy.evaluate(ctxFrom(LAN_PEER, "GET", route));
    assert.equal(out.allow, true, `GET ${route}: ${JSON.stringify(out)}`);
    if (out.allow) assert.equal(out.subject.kind, "anonymous");
  }
});

test("open mode: management routes that do not spawn keep the anonymous LAN allow", async () => {
  const policy = await loadPolicy();
  const out = await policy.evaluate(ctxFrom(LAN_PEER, "GET", "/api/keys"));
  assert.equal(out.allow, true, JSON.stringify(out));
  if (out.allow) assert.equal(out.subject.kind, "anonymous");
});
