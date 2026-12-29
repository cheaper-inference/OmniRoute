import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { seedDataDirFromTemplate } from "../../_setup/dbTemplate.ts";
import { cleanupTempDataDir } from "../../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-scope-base-path-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = ["scope", "base", "path", "key"].join("-");

const core = await import("../../../src/lib/db/core.ts");
const apiKeysDb = await import("../../../src/lib/db/apiKeys.ts");
const settingsDb = await import("../../../src/lib/db/settings.ts");
const accessTokens = await import("../../../src/lib/db/accessTokens.ts");
const pipeline = await import("../../../src/server/authz/pipeline.ts");
const accessScopes = await import("../../../src/server/authz/accessScopes.ts");

const BASE_PATH = "/omniroute";
const ORIGIN = "https://dashboard.example";
const ENV_KEYS = ["JWT_SECRET", "INITIAL_PASSWORD", "REQUIRE_API_KEY"] as const;
const ORIGINAL_ENV = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

test.beforeEach(async () => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  seedDataDirFromTemplate(core, TEST_DATA_DIR);
  process.env.JWT_SECRET = ["scope", "base", "path", "jwt"].join("-");
  process.env.INITIAL_PASSWORD = ["scope", "base", "path", "initial"].join("-");
  process.env.REQUIRE_API_KEY = "true";
  globalThis.__omnirouteShutdown = { init: false, shuttingDown: false, activeRequests: 0 };
  await settingsDb.updateSettings({ requireLogin: true });
});

test.after(async () => {
  await cleanupTempDataDir(TEST_DATA_DIR);
  for (const key of ENV_KEYS) {
    if (ORIGINAL_ENV[key] === undefined) delete process.env[key];
    else process.env[key] = ORIGINAL_ENV[key];
  }
});

/** The request the proxy sees: with a base path, `url` keeps the prefix and `nextUrl.pathname` does not. */
function proxyRequest(method: string, routePath: string, secret: string, basePath: string) {
  return new NextRequest(`${ORIGIN}${basePath}${routePath}`, {
    method,
    headers: { authorization: `Bearer ${secret}` },
    ...(basePath ? { nextConfig: { basePath } } : {}),
  });
}

async function outcome(method: string, routePath: string, secret: string, basePath: string) {
  const response = await pipeline.runAuthzPipeline(
    proxyRequest(method, routePath, secret, basePath),
    {
      enforce: true,
    }
  );
  if (response.status < 400) return { status: response.status, code: null };
  const body = (await response.json().catch(() => null)) as { error?: { code?: string } } | null;
  return { status: response.status, code: body?.error?.code ?? null };
}

const ADMIN_ONLY_CASES: Array<[method: string, routePath: string]> = [
  ["POST", "/api/keys/groups"],
  ["PUT", "/api/keys/groups/group-1"],
  ["DELETE", "/api/keys/groups/group-1/permissions"],
  ["PATCH", "/api/resilience"],
  ["POST", "/api/providers/conn-1/refresh"],
  ["POST", "/api/key-templates"],
  ["POST", "/api/budget-rules"],
  ["PUT", "/api/settings"],
  ["POST", "/api/settings/system-prompt"],
  ["GET", "/api/cli/tokens"],
  ["GET", "/api/keys/key-1/reveal"],
];

test("the request shape under a base path is the one the proxy receives", () => {
  const request = proxyRequest("POST", "/api/keys/groups", "unused", BASE_PATH);
  assert.equal(new URL(request.url).pathname, `${BASE_PATH}/api/keys/groups`);
  assert.equal(request.nextUrl.pathname, "/api/keys/groups");
});

test("a write token is refused on admin-only operations at the root", async () => {
  const { secret } = accessTokens.createAccessToken({ name: "writer", scope: "write" });
  for (const [method, routePath] of ADMIN_ONLY_CASES) {
    const result = await outcome(method, routePath, secret, "");
    assert.deepEqual(result, { status: 403, code: "AUTH_SCOPE" }, `${method} ${routePath}`);
  }
});

test("a write token is refused on admin-only operations under a base path", async () => {
  const { secret } = accessTokens.createAccessToken({ name: "writer", scope: "write" });
  for (const [method, routePath] of ADMIN_ONLY_CASES) {
    const result = await outcome(method, routePath, secret, BASE_PATH);
    assert.deepEqual(result, { status: 403, code: "AUTH_SCOPE" }, `${method} ${routePath}`);
  }
});

test("an admin token keeps passing under a base path", async () => {
  const { secret } = accessTokens.createAccessToken({ name: "admin", scope: "admin" });
  for (const [method, routePath] of ADMIN_ONLY_CASES) {
    const result = await outcome(method, routePath, secret, BASE_PATH);
    assert.ok(result.status < 400, `${method} ${routePath} answered ${result.status}`);
  }
});

test("a write token keeps its ordinary writes and reads under a base path", async () => {
  const { secret } = accessTokens.createAccessToken({ name: "writer", scope: "write" });
  for (const [method, routePath] of [
    ["GET", "/api/providers"],
    ["GET", "/api/keys"],
    ["PUT", "/api/settings/proxies"],
    ["POST", "/api/combos"],
  ]) {
    const result = await outcome(method, routePath, secret, BASE_PATH);
    assert.ok(result.status < 400, `${method} ${routePath} answered ${result.status}`);
  }
});

test("every admin prefix gives the same answer with and without a base path", async () => {
  const prefixes = [...accessScopes.ADMIN_SCOPE_PREFIXES, ...accessScopes.ADMIN_MUTATION_PREFIXES];
  assert.ok(prefixes.length > 0);
  for (const scope of ["read", "write", "admin"] as const) {
    const { secret } = accessTokens.createAccessToken({ name: `parity-${scope}`, scope });
    for (const prefix of prefixes) {
      for (const method of ["GET", "POST", "PATCH", "DELETE"]) {
        for (const routePath of [prefix, `${prefix}/item-1`]) {
          const atRoot = await outcome(method, routePath, secret, "");
          const underBasePath = await outcome(method, routePath, secret, BASE_PATH);
          assert.deepEqual(underBasePath, atRoot, `${scope} ${method} ${routePath}`);
        }
      }
    }
  }
});
