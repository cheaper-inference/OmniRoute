import assert from "node:assert/strict";
import http from "node:http";
import test from "node:test";
import { probeBattleTraining } from "./mcp-client.mjs";

function startMockServer({ useSse = false, expectedAuth = null } = {}) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let raw = "";
      req.on("data", (chunk) => {
        raw += chunk;
      });
      req.on("end", () => {
        if (expectedAuth !== null && req.headers.authorization !== expectedAuth) {
          res.writeHead(401, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "unauthorized" }));
          return;
        }
        const msg = JSON.parse(raw);
        let body;
        if (msg.method === "initialize") {
          body = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              protocolVersion: "2025-03-26",
              serverInfo: { name: "battle-training-mock", version: "1.0.0" },
              capabilities: { tools: {} },
            },
          };
        } else if (msg.method === "tools/list") {
          if (req.headers["mcp-session-id"] !== "bt-sess-42") {
            res.writeHead(400);
            res.end();
            return;
          }
          body = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              tools: [
                { name: "list_ladders" },
                { name: "get_leaderboard" },
                { name: "get_match_replay" },
              ],
            },
          };
        } else if (msg.method === "tools/call" && msg.params?.name === "list_ladders") {
          body = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: JSON.stringify([{ slug: "tank-arena" }]) }],
            },
          };
        } else {
          body = {
            jsonrpc: "2.0",
            id: msg.id,
            error: { code: -32601, message: "Method not found" },
          };
        }

        if (useSse) {
          res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Mcp-Session-Id": "bt-sess-42",
          });
          res.end(`event: message\ndata: ${JSON.stringify(body)}\n\n`);
        } else {
          res.writeHead(200, {
            "Content-Type": "application/json",
            "Mcp-Session-Id": "bt-sess-42",
          });
          res.end(JSON.stringify(body));
        }
      });
    });

    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({
        url: `http://127.0.0.1:${addr.port}/mcp`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

test("JSON transport propagates Mcp-Session-Id and discovers tools keyless", async () => {
  const srv = await startMockServer({ useSse: false });
  try {
    const res = await probeBattleTraining({ url: srv.url, apiKey: null, listLadders: false });
    assert.equal(res.sessionId, "bt-sess-42");
    assert.equal(res.authenticated, false);
    assert.equal(res.toolCount, 3);
    assert.ok(res.tools.includes("list_ladders"));
  } finally {
    await srv.close();
  }
});

test("SSE transport parses event-stream and executes list_ladders", async () => {
  const srv = await startMockServer({ useSse: true });
  try {
    const res = await probeBattleTraining({ url: srv.url, apiKey: null, listLadders: true });
    assert.equal(res.toolCount, 3);
    assert.ok(res.laddersResult.content[0].text.includes("tank-arena"));
  } finally {
    await srv.close();
  }
});

test("Bearer Authorization header is sent only when apiKey is explicitly provided", async () => {
  const srv = await startMockServer({ useSse: false, expectedAuth: "Bearer bt-secret-key" });
  try {
    const res = await probeBattleTraining({
      url: srv.url,
      apiKey: "bt-secret-key",
      listLadders: false,
    });
    assert.equal(res.authenticated, true);
    assert.equal(res.toolCount, 3);
  } finally {
    await srv.close();
  }
});
