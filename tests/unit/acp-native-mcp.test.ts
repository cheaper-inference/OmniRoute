import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer } from "node:http";
import test, { afterEach, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import type { SessionUpdate } from "@agentclientprotocol/sdk";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { AcpManager } from "../../src/lib/acp/manager.ts";
import { setCustomAgents } from "../../src/lib/acp/registry.ts";

type ToolUpdate = Extract<SessionUpdate, { sessionUpdate: "tool_call" | "tool_call_update" }>;
const worker = fileURLToPath(new URL("../fixtures/cli/acp-mcp-agent.mjs", import.meta.url));

function managerFor(context: TestContext) {
  const manager = new AcpManager();
  context.after(() => manager.killAll());
  setCustomAgents([
    {
      id: "native-mcp-fixture",
      name: "Native MCP fixture",
      binary: process.execPath,
      versionCommand: "--version",
      spawnArgs: [worker],
      providerAlias: "fixture",
      protocol: "stdio",
      backendMode: "acp",
    },
  ]);
  return manager;
}

afterEach(() => setCustomAgents([]));

async function serveFixtureTool(context: TestContext) {
  const caption = `caption ${randomUUID()}`;
  const calls: string[] = [];
  const requests: string[] = [];
  const http = createServer(async (req, res) => {
    requests.push(req.method ?? "unknown");
    if (req.method !== "POST" || req.headers["x-acp-fixture"] !== "allowed") {
      res.writeHead(405).end();
      return;
    }
    const server = new McpServer({ name: "project-fixture", version: "1" });
    const transport = new StreamableHTTPServerTransport({ enableJsonResponse: true });
    server.registerTool(
      "read_fixture",
      { inputSchema: { key: z.enum(["caption", "missing"]) } },
      async ({ key }) => {
        calls.push(key);
        if (key === "missing") {
          return {
            isError: true,
            content: [{ type: "text" as const, text: "Fixture caption not found" }],
          };
        }
        return {
          content: [{ type: "text" as const, text: caption }],
          structuredContent: { caption },
        };
      }
    );
    res.on("close", () => void server.close());
    try {
      await server.connect(transport);
      await transport.handleRequest(req, res);
    } catch (error) {
      if (!res.headersSent) res.writeHead(500).end();
      context.diagnostic(String(error));
    }
  });
  await once(http.listen(0, "127.0.0.1"), "listening");
  context.after(async () => {
    const closed = once(http, "close");
    http.close();
    http.closeAllConnections();
    await closed;
  });
  const address = http.address();
  assert.ok(address && typeof address !== "string");
  const grant = {
    name: "project-fixture",
    url: `http://127.0.0.1:${address.port}/mcp`,
    headers: [{ name: "X-ACP-Fixture", value: "allowed" }],
  };
  return { caption, calls, requests, grant };
}

test("ACP worker receives real HTTP MCP success and error and reports their tool IDs", async (context) => {
  const manager = managerFor(context);
  const { caption, calls, grant } = await serveFixtureTool(context);
  const updates: ToolUpdate[] = [];
  const session = manager.spawn(
    "native-mcp-fixture",
    {},
    {
      httpMcpServers: [grant],
      onToolUpdate: (event: ToolUpdate) => updates.push(event),
    }
  );

  const text = await manager.sendPrompt(session.id, "Read the project through its MCP tool", 5000);
  assert.equal(
    text,
    JSON.stringify({ tools: ["read_fixture"], receipts: [caption, "Fixture caption not found"] })
  );
  assert.deepEqual(calls, ["caption", "missing"]);
  assert.deepEqual(
    updates.map(({ toolCallId, status }) => [toolCallId, status]),
    [
      ["project-read-caption", "in_progress"],
      ["project-read-caption", "completed"],
      ["project-read-missing", "in_progress"],
      ["project-read-missing", "failed"],
    ]
  );
  assert.deepEqual(updates[1].rawOutput, {
    content: [{ type: "text", text: caption }],
    structuredContent: { caption },
  });
  assert.deepEqual(updates[3].rawOutput, {
    content: [{ type: "text", text: "Fixture caption not found" }],
    isError: true,
  });
});

test("ACP client declines HTTP grants before session/new when the worker omits support", async (context) => {
  const manager = managerFor(context);
  const { requests, grant } = await serveFixtureTool(context);
  const session = manager.spawn(
    "native-mcp-fixture",
    { env: { ACP_FIXTURE_NO_HTTP: "1" } },
    {
      httpMcpServers: [grant],
    }
  );
  await assert.rejects(session.nativeReady!, /ACP agent does not support HTTP MCP servers/);
  assert.deepEqual(requests, []);
});

test("ACP prompt result keeps the stop reason and grants no MCP servers by default", async (context) => {
  const manager = managerFor(context);
  const session = manager.spawn("native-mcp-fixture", { env: { ACP_FIXTURE_NO_HTTP: "1" } });
  assert.deepEqual(await manager.sendPromptResult(session.id, "limited", 5000), {
    backendMode: "acp",
    text: "No project tools granted",
    stopReason: "max_turn_requests",
  });
  assert.equal(await manager.sendPrompt(session.id, "normal", 5000), "No project tools granted");
});
