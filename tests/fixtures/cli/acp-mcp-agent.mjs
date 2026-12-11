import { createInterface } from "node:readline";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const sessionId = "project-session";
const input = createInterface({ input: process.stdin });
let sessionRequest = { mcpServers: [] };

function send(message) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
}

function update(update, currentSession = sessionId) {
  send({ method: "session/update", params: { sessionId: currentSession, update } });
}

async function callProjectTool(server) {
  if (server.type !== "http" || server.name !== "project-fixture") {
    throw new Error("Expected the fixture HTTP MCP descriptor");
  }
  const client = new Client({ name: "acp-fixture-worker", version: "1" });
  const headers = Object.fromEntries(server.headers.map(({ name, value }) => [name, value]));
  await client.connect(
    new StreamableHTTPClientTransport(new URL(server.url), {
      requestInit: { headers },
    })
  );
  try {
    const { tools } = await client.listTools();
    const receipts = [];
    for (const key of ["caption", "missing"]) {
      const toolCallId = `project-read-${key}`;
      update({
        sessionUpdate: "tool_call",
        toolCallId,
        title: "Read fixture caption",
        kind: "read",
        status: "in_progress",
        rawInput: { key },
      });
      const result = await client.callTool({ name: "read_fixture", arguments: { key } });
      update({
        sessionUpdate: "tool_call_update",
        toolCallId,
        status: result.isError ? "failed" : "completed",
        content: result.content.map((content) => ({ type: "content", content })),
        rawOutput: result,
      });
      receipts.push(result.content[0].text);
    }
    return JSON.stringify({ tools: tools.map(({ name }) => name), receipts });
  } finally {
    await client.close();
  }
}

for await (const line of input) {
  const { id, method, params } = JSON.parse(line);
  try {
    if (method === "initialize") {
      send({
        id,
        result: {
          protocolVersion: 1,
          agentCapabilities: process.env.ACP_FIXTURE_NO_HTTP
            ? {}
            : { mcpCapabilities: { http: true } },
        },
      });
    } else if (method === "session/new") {
      if (process.env.ACP_FIXTURE_NO_HTTP && params.mcpServers.length) {
        throw new Error("Client sent a grant without the required capability");
      }
      sessionRequest = params;
      send({ id, result: { sessionId } });
    } else if (method === "session/prompt") {
      const prompt = params.prompt[0].text;
      const { mcpServers: servers } = sessionRequest;
      update(
        {
          sessionUpdate: "tool_call_update",
          toolCallId: "unrelated-session-tool",
          status: "completed",
        },
        "wrong-session"
      );
      let text = "No project tools granted";
      if (prompt === "inspect-session-new") text = JSON.stringify(sessionRequest);
      else if (prompt === "inspect-grants") text = JSON.stringify(servers);
      else if (servers.length) text = await callProjectTool(servers[0]);
      update({ sessionUpdate: "agent_message_chunk", content: { type: "text", text } });
      send({ id, result: { stopReason: prompt === "limited" ? "max_turn_requests" : "end_turn" } });
    }
  } catch (error) {
    send({ id, error: { code: -32603, message: error.message } });
  }
}
