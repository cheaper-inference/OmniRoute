import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-mcp-empty-authinfo-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_ENFORCE = process.env.OMNIROUTE_MCP_ENFORCE_SCOPES;
const ORIGINAL_SCOPES = process.env.OMNIROUTE_MCP_SCOPES;
const ORIGINAL_SCOPE_TOOLS_LIST = process.env.OMNIROUTE_MCP_SCOPE_TOOLS_LIST;

process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.OMNIROUTE_MCP_ENFORCE_SCOPES;
delete process.env.OMNIROUTE_MCP_SCOPES;
delete process.env.OMNIROUTE_MCP_SCOPE_TOOLS_LIST;

const core = await import("../../src/lib/db/core.ts");
const { createMcpServer } = await import("../../open-sse/mcp-server/server.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const { withMcpHttpAuthContext } = await import("../../open-sse/mcp-server/httpAuthContext.ts");
const { resolveCallerScopeContext, shouldForceScopeEnforcement } =
  await import("../../open-sse/mcp-server/scopeEnforcement.ts");

type RegisteredTool = {
  handler: (
    args: unknown,
    extra?: unknown
  ) => Promise<{ content?: Array<{ type: string; text: string }>; isError?: boolean }>;
};

function getRegisteredHandler(server: unknown, toolName: string) {
  const registry = (server as { _registeredTools?: Record<string, RegisteredTool> })
    ._registeredTools;
  assert.ok(registry, "McpServer should expose _registeredTools");
  const tool = registry[toolName];
  assert.ok(tool, `${toolName} must be registered on the live MCP server`);
  return tool.handler;
}

async function listTools(authInfo?: { token: string; clientId: string; scopes: string[] }) {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const server = createMcpServer();
  await server.connect(serverTransport);
  const reply = new Promise<{ result?: { tools: Array<{ name: string }> } }>((resolve) => {
    clientTransport.onmessage = (message) => resolve(message as never);
  });
  await clientTransport.start();
  await clientTransport.send({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }, {
    authInfo,
  } as never);
  const names = ((await reply).result?.tools ?? []).map((tool) => tool.name);
  await clientTransport.close();
  return names;
}

test.after(() => {
  closeAuditDb();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_ENFORCE === undefined) delete process.env.OMNIROUTE_MCP_ENFORCE_SCOPES;
  else process.env.OMNIROUTE_MCP_ENFORCE_SCOPES = ORIGINAL_ENFORCE;
  if (ORIGINAL_SCOPES === undefined) delete process.env.OMNIROUTE_MCP_SCOPES;
  else process.env.OMNIROUTE_MCP_SCOPES = ORIGINAL_SCOPES;
  if (ORIGINAL_SCOPE_TOOLS_LIST === undefined) delete process.env.OMNIROUTE_MCP_SCOPE_TOOLS_LIST;
  else process.env.OMNIROUTE_MCP_SCOPE_TOOLS_LIST = ORIGINAL_SCOPE_TOOLS_LIST;
});

test("resolveCallerScopeContext keeps source=authInfo when authInfo.scopes is empty instead of falling through to _meta or env", async () => {
  const ctx = await withMcpHttpAuthContext(
    new Request("http://localhost/api/mcp/stream"),
    async () =>
      resolveCallerScopeContext(
        {
          authInfo: { clientId: "zero-scope-key", scopes: [] },
          _meta: { scopes: ["manage", "*"] },
        },
        ["write:combos"]
      )
  );

  assert.equal(ctx.callerId, "zero-scope-key");
  assert.equal(ctx.source, "authInfo");
  assert.deepEqual(ctx.scopes, []);
  assert.equal(shouldForceScopeEnforcement(ctx), true);
});

test("resolveCallerScopeContext keeps source=authInfo when authInfo.scopes contains only blank entries", async () => {
  const ctx = await withMcpHttpAuthContext(
    new Request("http://localhost/api/mcp/stream"),
    async () =>
      resolveCallerScopeContext(
        {
          authInfo: { clientId: "blank-scope-key", scopes: ["  ", ""] },
          _meta: { scopes: ["manage"] },
        },
        ["read:health"]
      )
  );

  assert.equal(ctx.callerId, "blank-scope-key");
  assert.equal(ctx.source, "authInfo");
  assert.deepEqual(ctx.scopes, []);
  assert.equal(shouldForceScopeEnforcement(ctx), true);
});

test("live MCP tool call denies a zero-scope authInfo caller even when OMNIROUTE_MCP_ENFORCE_SCOPES is off and _meta claims manage", async () => {
  const server = createMcpServer();
  const getHealth = getRegisteredHandler(server, "omniroute_get_health");

  const result = await withMcpHttpAuthContext(
    new Request("http://localhost/api/mcp/stream"),
    async () =>
      getHealth(
        {},
        {
          authInfo: { clientId: "zero-scope-key", scopes: [] },
          _meta: { scopes: ["manage"] },
        }
      )
  );

  assert.equal(result.isError, true);
  assert.match(result.content?.[0]?.text ?? "", /Insufficient MCP scopes/);
});

test("OMNIROUTE_MCP_SCOPE_TOOLS_LIST=1 hides scoped tools from a zero-scope authInfo caller", async () => {
  process.env.OMNIROUTE_MCP_SCOPE_TOOLS_LIST = "1";
  try {
    const names = await listTools({ token: "t", clientId: "zero-scope-key", scopes: [] });
    assert.ok(!names.includes("omniroute_get_health"));
    assert.ok(!names.includes("omniroute_switch_combo"));
  } finally {
    delete process.env.OMNIROUTE_MCP_SCOPE_TOOLS_LIST;
  }
});

test("control: unresolved caller without authInfo still uses _meta inside HTTP auth context and env fallback on stdio", async () => {
  const httpMetaCtx = await withMcpHttpAuthContext(
    new Request("http://localhost/api/mcp/stream"),
    async () => resolveCallerScopeContext({ _meta: { scopes: ["read:health"] } }, ["write:combos"])
  );
  assert.equal(httpMetaCtx.source, "meta");
  assert.deepEqual(httpMetaCtx.scopes, ["read:health"]);

  const stdioCtx = resolveCallerScopeContext({ sessionId: "stdio-1" }, ["read:health"]);
  assert.equal(stdioCtx.source, "env");
  assert.deepEqual(stdioCtx.scopes, ["read:health"]);
});
