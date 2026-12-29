/**
 * Cursor CLI passthrough: the caller key's connection allowlist and the
 * documented path prefixes (open-sse/handlers/cursorCliProxy.ts).
 *
 * The API key row is read through the handler's default `getApiKeyById`
 * (real SQLite in a throwaway DATA_DIR); the network, the secret and the
 * connection list are injected.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { CursorCliProxyDeps as Deps } from "../../open-sse/handlers/cursorCliProxy.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-cursor-cli-scope-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "cursor-cli-scope-test-secret";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { handleCursorCliProxy, mintCursorCliSessionToken } =
  await import("../../open-sse/handlers/cursorCliProxy.ts");
const { keyScopeBlockedResponse } = await import("../../open-sse/services/comboKeyScope.ts");

const SECRET = "unit-test-jwt-secret-with-enough-entropy-0123456789";
const UPSTREAM = "https://upstream.example";
const NOW = 1_800_000_000_000;
const CURSOR_KEY_A = "crsr_unit_cursor_key_a";
const CURSOR_KEY_B = "crsr_unit_cursor_key_b";
const CONNECTIONS = [
  { id: "conn-a", apiKey: CURSOR_KEY_A, priority: 1 },
  { id: "conn-b", apiKey: CURSOR_KEY_B, priority: 2 },
];

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function makeDeps(overrides: Partial<Deps> = {}) {
  const upstream: { url: string; authorization: string | null }[] = [];
  const deps: Partial<Deps> = {
    fetchImpl: (async (url: string, init: RequestInit) => {
      upstream.push({ url, authorization: (init.headers as Headers).get("authorization") });
      return new Response("upstream-ok", { status: 200 });
    }) as unknown as typeof fetch,
    now: () => NOW,
    getSecret: () => SECRET,
    requireApiKey: () => true,
    listCursorConnections: async () => CONNECTIONS,
    resolveBearer: async ({ apiKey }) => `bearer-for-${apiKey}`,
    invalidateBearer: () => undefined,
    saveCallLog: async () => undefined,
    upstreamBaseUrl: UPSTREAM,
    ...overrides,
  };
  return { deps, upstream };
}

async function sessionFor(allowedConnections: string[] | null): Promise<string> {
  if (allowedConnections === null) {
    return mintCursorCliSessionToken({ apiKeyId: null, apiKeyName: null }, SECRET, NOW);
  }
  const key = await apiKeysDb.createApiKey("cursor-cli-scope", "machine-cursor", [], {
    allowedConnections,
  });
  return mintCursorCliSessionToken({ apiKeyId: key.id, apiKeyName: key.name }, SECRET, NOW);
}

function rpc(token: string, segments: string[]): Request {
  return new Request(`http://omniroute.local/api/cursor-cli/${segments.join("/")}`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/proto" },
    body: new Uint8Array([0, 0, 0, 0, 0]),
  });
}

const GET_ME = ["aiserver.v1.DashboardService", "GetMe"];

test("a key limited to one connection is served by that connection only", async () => {
  const { deps, upstream } = makeDeps();
  const res = await handleCursorCliProxy(rpc(await sessionFor(["conn-b"]), GET_ME), GET_ME, deps);
  assert.equal(res.status, 200);
  assert.equal(upstream.length, 1);
  assert.equal(upstream[0].authorization, `Bearer bearer-for-${CURSOR_KEY_B}`);
});

test("a key limited to other connections gets the status and message the chat path gives", async () => {
  const { deps, upstream } = makeDeps();
  const token = await sessionFor(["some-other-connection"]);
  const res = await handleCursorCliProxy(rpc(token, GET_ME), GET_ME, deps);
  const chat = keyScopeBlockedResponse("cursor-api", {
    blockedByKeyPolicy: true,
    blockedCount: CONNECTIONS.length,
  });
  const chatBody = (await chat.json()) as { error: { message: string } };
  assert.equal(chat.status, 403);
  assert.equal(res.status, chat.status);
  const body = (await res.json()) as { code: string; message: string };
  assert.equal(body.code, "permission_denied");
  assert.equal(body.message, chatBody.error.message);
  assert.equal(upstream.length, 0, "no upstream call may be made with the stored account");
});

test("a key without a connection allowlist keeps using the highest-priority connection", async () => {
  const { deps, upstream } = makeDeps();
  const res = await handleCursorCliProxy(rpc(await sessionFor([]), GET_ME), GET_ME, deps);
  assert.equal(res.status, 200);
  assert.equal(upstream[0].authorization, `Bearer bearer-for-${CURSOR_KEY_A}`);
});

test("keyless mode (no API key required) is unchanged", async () => {
  const { deps, upstream } = makeDeps({ requireApiKey: () => false });
  const res = await handleCursorCliProxy(rpc(await sessionFor(null), GET_ME), GET_ME, deps);
  assert.equal(res.status, 200);
  assert.equal(upstream[0].authorization, `Bearer bearer-for-${CURSOR_KEY_A}`);
});

test("a restricted key with no Cursor connection at all still gets the 503", async () => {
  const { deps } = makeDeps({ listCursorConnections: async () => [] });
  const res = await handleCursorCliProxy(rpc(await sessionFor(["conn-b"]), GET_ME), GET_ME, deps);
  assert.equal(res.status, 503);
});

const DOCUMENTED: { segments: string[]; url: string }[] = [
  { segments: GET_ME, url: "/aiserver.v1.DashboardService/GetMe" },
  {
    segments: ["aiserver.v1.BidiService", "BidiAppend"],
    url: "/aiserver.v1.BidiService/BidiAppend",
  },
  { segments: ["agent.v1.AgentService", "RunSSE"], url: "/agent.v1.AgentService/RunSSE" },
  { segments: ["v1", "traces"], url: "/v1/traces" },
];

for (const { segments, url } of DOCUMENTED) {
  test(`documented path ${url} is still forwarded`, async () => {
    const { deps, upstream } = makeDeps();
    const res = await handleCursorCliProxy(rpc(await sessionFor([]), segments), segments, deps);
    assert.equal(res.status, 200);
    assert.deepEqual(
      upstream.map((call) => call.url),
      [`${UPSTREAM}${url}`]
    );
  });
}

const UNDOCUMENTED: string[][] = [
  ["auth", "get_user_info"],
  ["v1", "models"],
  ["v1", "tracesx"],
  ["aiserver.v1"],
  ["aiserver.v2.DashboardService", "GetMe"],
  ["other", "agent.v1.AgentService", "Run"],
  ["aiserver.v1.DashboardService", "..", "..", "auth", "get_user_info"],
  ["aiserver.v1.DashboardService", "%2e%2e", "auth", "get_user_info"],
  ["v1", "traces", "..", "models"],
  ["aiserver.v1.DashboardService%2F..%2F..%2Fauth%2Fget_user_info"],
  ["v1", "traces%2Fx"],
];

for (const segments of UNDOCUMENTED) {
  test(`undocumented path /${segments.join("/")} is refused without an upstream call`, async () => {
    const { deps, upstream } = makeDeps();
    const res = await handleCursorCliProxy(rpc(await sessionFor([]), segments), segments, deps);
    assert.equal(res.status, 404);
    const body = (await res.json()) as { code: string };
    assert.equal(body.code, "unimplemented");
    assert.equal(upstream.length, 0);
  });
}

test("an undocumented path without a valid session is still a 401", async () => {
  const { deps, upstream } = makeDeps();
  const res = await handleCursorCliProxy(
    rpc("not-a-session-token", ["auth", "x"]),
    ["auth", "x"],
    deps
  );
  assert.equal(res.status, 401);
  assert.equal(upstream.length, 0);
});
