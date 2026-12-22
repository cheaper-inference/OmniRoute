/**
 * A cookie-only MCP HTTP call carries a dashboard session cookie but no API-key
 * header. The audit row must attribute it to `dashboard-session` only when the
 * `auth_token` cookie verifies as a live dashboard session. Tool ownership and
 * the caller resolver keep resolving API keys only, so a dashboard session never
 * becomes a tool or content-store owner.
 */
import { after, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-mcp-cookie-audit-"));
const ORIGINAL_ENV_KEY = process.env.OMNIROUTE_API_KEY;
const ORIGINAL_ROUTER_KEY = process.env.ROUTER_API_KEY;
const ORIGINAL_JWT_SECRET = process.env.JWT_SECRET;
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.OMNIROUTE_API_KEY;
delete process.env.ROUTER_API_KEY;
process.env.JWT_SECRET = "mcp-cookie-audit-test-secret";

const REQUEST_URL = "http://localhost/api/mcp/stream";

const { withMcpHttpAuthContext, setMcpDashboardSessionVerifier } =
  await import("../../open-sse/mcp-server/httpAuthContext.ts");
const { isDashboardSessionAuthenticated } = await import("../../src/shared/utils/apiAuth.ts");
// The MCP routes inject the dashboard session verifier; a direct caller has to do the same.
setMcpDashboardSessionVerifier(isDashboardSessionAuthenticated);
const { resolveMcpCallerApiKeyId, resolveMcpAuditCallerApiKeyId, resolveMcpToolOwnerId } =
  await import("../../open-sse/mcp-server/mcpCallerIdentity.ts");
const { mintDashboardSessionToken, DASHBOARD_SESSION_COOKIE } =
  await import("../../src/shared/utils/dashboardSessionToken.ts");
const { logToolCall } = await import("../../open-sse/mcp-server/audit.ts");
const coreDb = await import("../../src/lib/db/core.ts");
const { createMemory, listMemories } = await import("../../src/lib/memory/store.ts");
const { skillRegistry } = await import("../../src/lib/skills/registry.ts");
const { skillExecutor } = await import("../../src/lib/skills/executor.ts");
const { memoryTools } = await import("../../open-sse/mcp-server/tools/memoryTools.ts");
const { skillTools } = await import("../../open-sse/mcp-server/tools/skillTools.ts");

const validSessionToken = await mintDashboardSessionToken(
  new TextEncoder().encode(process.env.JWT_SECRET)
);
const validCookie = `${DASHBOARD_SESSION_COOKIE}=${validSessionToken}`;

type ToolResult = {
  data: { memories: Array<{ content: string }> };
  skills: Array<{ name: string }>;
  count: number;
  success: boolean;
};
type ToolHandler = (args: Record<string, unknown>, extra?: unknown) => Promise<ToolResult>;
const handlerOf = (tool: unknown): ToolHandler => (tool as { handler: ToolHandler }).handler;

function resetSkills(): void {
  skillRegistry["registeredSkills"].clear();
  skillRegistry["versionCache"].clear();
  skillExecutor["handlers"].clear();
}

async function seedMemory(apiKeyId: string, key: string, content: string) {
  return createMemory({
    apiKeyId,
    sessionId: "",
    type: "factual",
    key,
    content,
    metadata: {},
  } as Parameters<typeof createMemory>[0]);
}

async function registerSkill(name: string, apiKeyId: string, enabled: boolean, handler: string) {
  return skillRegistry.register({
    name,
    version: "1.0.0",
    description: name,
    schema: { input: {}, output: {} },
    handler,
    enabled,
    apiKeyId,
  });
}

after(() => {
  globalThis.__omnirouteMcpAuditDb = undefined;
  resetSkills();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_ENV_KEY === undefined) delete process.env.OMNIROUTE_API_KEY;
  else process.env.OMNIROUTE_API_KEY = ORIGINAL_ENV_KEY;
  if (ORIGINAL_ROUTER_KEY === undefined) delete process.env.ROUTER_API_KEY;
  else process.env.ROUTER_API_KEY = ORIGINAL_ROUTER_KEY;
  if (ORIGINAL_JWT_SECRET === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = ORIGINAL_JWT_SECRET;
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

function restoreEnvKey(): void {
  if (ORIGINAL_ENV_KEY === undefined) delete process.env.OMNIROUTE_API_KEY;
  else process.env.OMNIROUTE_API_KEY = ORIGINAL_ENV_KEY;
  if (ORIGINAL_ROUTER_KEY === undefined) delete process.env.ROUTER_API_KEY;
  else process.env.ROUTER_API_KEY = ORIGINAL_ROUTER_KEY;
}

function cookieRequest(cookie?: string, headers: Record<string, string> = {}): Request {
  const requestHeaders: Record<string, string> = { ...headers };
  if (cookie !== undefined) requestHeaders.Cookie = cookie;
  return new Request(REQUEST_URL, { method: "POST", headers: requestHeaders });
}

function auditCallerFor(request: Request): Promise<string | undefined> {
  return withMcpHttpAuthContext(request, () => resolveMcpAuditCallerApiKeyId());
}

function toolCallerFor(request: Request): Promise<string | undefined> {
  return withMcpHttpAuthContext(request, () => resolveMcpCallerApiKeyId());
}

function toolOwnerFor(request: Request, explicit?: string): Promise<string | undefined> {
  return withMcpHttpAuthContext(request, () => resolveMcpToolOwnerId(undefined, explicit));
}

test("a verified cookie-only HTTP call records dashboard-session on the audit path only", async () => {
  assert.equal(await auditCallerFor(cookieRequest(validCookie)), "dashboard-session");
  assert.equal(await toolCallerFor(cookieRequest(validCookie)), undefined);
  assert.equal(await toolOwnerFor(cookieRequest(validCookie), "caller-named-owner"), undefined);
});

test("a verified cookie-only call keeps the audit label when an env key is set", async (t) => {
  process.env.OMNIROUTE_API_KEY = "sk-env-principal-test";
  t.after(restoreEnvKey);

  assert.equal(await auditCallerFor(cookieRequest(validCookie)), "dashboard-session");
  assert.equal(await toolCallerFor(cookieRequest(validCookie)), undefined);
  assert.equal(await toolOwnerFor(cookieRequest(validCookie), "caller-named-owner"), undefined);
});

test("an unverified, forged or missing session cookie is never labelled dashboard-session", async () => {
  const forgedToken = await mintDashboardSessionToken(
    new TextEncoder().encode("not-the-server-jwt-secret")
  );

  assert.equal(await auditCallerFor(cookieRequest("auth_token=not-a-jwt")), undefined);
  assert.equal(await auditCallerFor(cookieRequest(`auth_token=${forgedToken}`)), undefined);
  assert.equal(await auditCallerFor(cookieRequest()), undefined);
  assert.equal(await auditCallerFor(cookieRequest("session=abc")), undefined);
});

test("with no injected verifier a verified cookie-only call is never labelled dashboard-session", async () => {
  setMcpDashboardSessionVerifier(undefined);
  try {
    assert.equal(await auditCallerFor(cookieRequest(validCookie)), undefined);
  } finally {
    setMcpDashboardSessionVerifier(isDashboardSessionAuthenticated);
  }
});

test("only an exact auth_token cookie name is accepted", async () => {
  assert.equal(
    await auditCallerFor(cookieRequest(`foo_auth_token=${validSessionToken}`)),
    undefined
  );
  assert.equal(
    await auditCallerFor(cookieRequest(`auth_token_backup=${validSessionToken}`)),
    undefined
  );
  assert.equal(
    await auditCallerFor(cookieRequest(`session=abc; ${validCookie}; theme=dark`)),
    "dashboard-session"
  );
});

test("API-key headers take precedence over a verified dashboard cookie", async (t) => {
  process.env.OMNIROUTE_API_KEY = "sk-env-principal-test";
  t.after(restoreEnvKey);

  const cases: Array<[string, Record<string, string>]> = [
    ["Authorization", { Authorization: "Bearer sk-env-principal-test" }],
    ["x-api-key", { "x-api-key": "sk-env-principal-test", "anthropic-version": "2023-06-01" }],
    ["x-goog-api-key", { "x-goog-api-key": "sk-env-principal-test" }],
  ];

  for (const [label, headers] of cases) {
    const request = cookieRequest(validCookie, headers);
    assert.equal(await auditCallerFor(request), "env-key", `${label}: audit caller`);
    assert.equal(await toolCallerFor(request), "env-key", `${label}: tool caller`);
    assert.equal(await toolOwnerFor(request, "caller-named-owner"), "env-key", `${label}: owner`);
  }
});

test("Authorization wins over x-api-key, x-goog-api-key and a verified cookie", async (t) => {
  process.env.OMNIROUTE_API_KEY = "sk-env-principal-test";
  t.after(restoreEnvKey);

  const request = cookieRequest(validCookie, {
    Authorization: "Bearer sk-env-principal-test",
    "x-api-key": "sk-unresolved-x-api-key",
    "anthropic-version": "2023-06-01",
    "x-goog-api-key": "sk-unresolved-goog-key",
  });

  assert.equal(await auditCallerFor(request), "env-key");
  assert.equal(await toolCallerFor(request), "env-key");
});

test("an unresolved API-key header never falls back to a verified dashboard cookie", async (t) => {
  process.env.OMNIROUTE_API_KEY = "sk-env-principal-test";
  t.after(restoreEnvKey);

  const headersList: Array<Record<string, string>> = [
    { "x-goog-api-key": "sk-unresolved" },
    { Authorization: "Bearer sk-unresolved" },
    { "x-api-key": "sk-unresolved", "anthropic-version": "2023-06-01" },
    {
      Authorization: "Bearer sk-unresolved",
      "x-goog-api-key": "sk-env-principal-test",
    },
  ];

  for (const headers of headersList) {
    const request = cookieRequest(validCookie, headers);
    assert.equal(await auditCallerFor(request), undefined);
    assert.equal(await toolCallerFor(request), undefined);
    assert.equal(await toolOwnerFor(request, "caller-named-owner"), undefined);
  }
});

test("an HTTP call with no auth headers resolves no caller and no owner", async (t) => {
  process.env.OMNIROUTE_API_KEY = "sk-env-principal-test";
  t.after(restoreEnvKey);

  const request = cookieRequest();
  assert.equal(await auditCallerFor(request), undefined);
  assert.equal(await toolCallerFor(request), undefined);
  assert.equal(await toolOwnerFor(request, "caller-named-owner"), undefined);
});

test("logToolCall stamps dashboard-session for a verified cookie-only call", async () => {
  const bound: unknown[][] = [];
  globalThis.__omnirouteMcpAuditDb = {
    prepare: () => ({
      run: (...args: unknown[]) => {
        bound.push(args);
      },
      get: () => undefined,
      all: () => [],
    }),
    pragma: () => undefined,
    close: () => undefined,
    open: true,
  };

  try {
    await withMcpHttpAuthContext(cookieRequest(validCookie), () =>
      logToolCall("omniroute_get_health", {}, {}, 3, true)
    );
    assert.equal(bound.length, 1);
    assert.equal(bound[0][4], "dashboard-session");
  } finally {
    globalThis.__omnirouteMcpAuditDb = undefined;
  }
});

test("a verified cookie-only HTTP caller acts as the shared mcp owner, never dashboard-session", async () => {
  const asCookieCaller = <T>(call: () => Promise<T>): Promise<T> =>
    withMcpHttpAuthContext(cookieRequest(validCookie), call);

  await seedMemory("dashboard-session", "session-note", "written by the dashboard session");
  await seedMemory("tenant-b", "secret", "tenant B private note");
  await registerSkill("session-tool", "dashboard-session", true, "session-handler");
  await registerSkill("b-tool", "tenant-b", true, "b-handler");

  await asCookieCaller(() =>
    handlerOf(memoryTools.omniroute_memory_add)(
      { apiKeyId: "tenant-b", type: "factual", key: "cookie", content: "cookie caller note" },
      undefined
    )
  );

  const mcpMemories = (await listMemories({ apiKeyId: "mcp" })).data;
  assert.deepEqual(
    mcpMemories.map((m: { content: string }) => m.content),
    ["cookie caller note"]
  );
  assert.equal((await listMemories({ apiKeyId: "dashboard-session" })).data.length, 1);
  assert.equal((await listMemories({ apiKeyId: "tenant-b" })).data.length, 1);

  const listed = await asCookieCaller(() =>
    handlerOf(skillTools.omniroute_skills_list)({ apiKeyId: "tenant-b" }, undefined)
  );
  const names = listed.skills.map((s: { name: string }) => s.name);
  assert.ok(!names.includes("session-tool"));
  assert.ok(!names.includes("b-tool"));
});
