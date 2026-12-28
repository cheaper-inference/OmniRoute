/**
 * POST /api/mcp/restart closes every MCP HTTP/SSE session of every caller. The narrow
 * `mcp:connect` scope exists so a remote client can use the transport (stream, sse, status,
 * tools); it must not be able to restart it. Only manage/admin (or a dashboard session) may.
 * The central /api/mcp/ carve-out must not extend `mcp:connect` to routes that are not on
 * the transport list, so a new /api/mcp/* route is manage-only by default.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-mcp-restart-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { POST } = await import("../../src/app/api/mcp/restart/route.ts");
const { managementPolicy } = await import("../../src/server/authz/policies/management.ts");
const { MCP_CONNECT_SCOPE } = await import("../../src/shared/constants/managementScopes.ts");

const ORIGINAL_JWT = process.env.JWT_SECRET;
const ORIGINAL_INITIAL = process.env.INITIAL_PASSWORD;

test.beforeEach(async () => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  process.env.JWT_SECRET = "test-jwt-secret-for-mcp-restart-scope";
  process.env.INITIAL_PASSWORD = "initial-pass";
  await settingsDb.updateSettings({ requireLogin: true, mcpEnabled: true, mcpTransport: "sse" });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_JWT === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = ORIGINAL_JWT;
  if (ORIGINAL_INITIAL === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL;
});

function restartWith(key: string) {
  return POST(
    new Request("http://localhost:20128/api/mcp/restart", {
      method: "POST",
      headers: { authorization: `Bearer ${key}` },
    })
  );
}

function policyCtx(key: string, pathname: string, peerAddress?: string) {
  return {
    request: {
      method: "POST",
      headers: new Headers({ authorization: `Bearer ${key}` }),
      url: `http://localhost${pathname}`,
      nextUrl: { pathname },
      socket: peerAddress ? { remoteAddress: peerAddress } : undefined,
    },
    classification: {
      routeClass: "MANAGEMENT" as const,
      reason: "management_api" as const,
      normalizedPath: pathname,
    },
    requestId: "req_mcp_restart",
  };
}

test("an mcp:connect-only key cannot restart the MCP transport", async () => {
  const key = await apiKeysDb.createApiKey("connect", "machine-connect", [MCP_CONNECT_SCOPE]);
  const res = await restartWith(key.key);
  assert.equal(res.status, 403);
});

test("a manage-scope key can restart the MCP transport", async () => {
  const key = await apiKeysDb.createApiKey("manager", "machine-manager", ["manage"]);
  const res = await restartWith(key.key);
  assert.equal(res.status, 200);
  assert.equal(((await res.json()) as { status?: string }).status, "restarted");
});

test("the central policy does not admit mcp:connect to /api/mcp/restart from loopback or LAN", async () => {
  const key = await apiKeysDb.createApiKey("connect", "machine-connect-2", [MCP_CONNECT_SCOPE]);
  for (const peer of ["127.0.0.1", "10.20.30.40"]) {
    const out = await managementPolicy.evaluate(policyCtx(key.key, "/api/mcp/restart", peer));
    assert.equal(out.allow, false, `mcp:connect was admitted to /api/mcp/restart from ${peer}`);
  }
});

test("the central policy does not admit mcp:connect to an /api/mcp route that is not on the transport list", async () => {
  const key = await apiKeysDb.createApiKey("connect", "machine-connect-3", [MCP_CONNECT_SCOPE]);
  const out = await managementPolicy.evaluate(
    policyCtx(key.key, "/api/mcp/some-new-route", "10.20.30.40")
  );
  assert.equal(out.allow, false);
});

test("the central policy still admits mcp:connect to the transport routes", async () => {
  const key = await apiKeysDb.createApiKey("connect", "machine-connect-4", [MCP_CONNECT_SCOPE]);
  for (const pathname of ["/api/mcp/stream", "/api/mcp/sse", "/api/mcp/status", "/api/mcp/tools"]) {
    for (const peer of ["127.0.0.1", "10.20.30.40", undefined]) {
      const out = await managementPolicy.evaluate(policyCtx(key.key, pathname, peer));
      assert.equal(out.allow, true, `${pathname} from ${peer ?? "remote"}: ${JSON.stringify(out)}`);
    }
  }
});

test("the central policy still admits a manage-scope key to /api/mcp/restart", async () => {
  const key = await apiKeysDb.createApiKey("manager", "machine-manager-2", ["manage"]);
  const out = await managementPolicy.evaluate(
    policyCtx(key.key, "/api/mcp/restart", "10.20.30.40")
  );
  assert.equal(out.allow, true, JSON.stringify(out));
});
