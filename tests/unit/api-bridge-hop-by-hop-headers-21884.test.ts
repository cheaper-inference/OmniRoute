import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";

const bridge = await import("../../src/lib/apiBridgeServer.ts");

test("buildBridgeRequestHeaders strips hop-by-hop headers including Connection-listed names", () => {
  const relayed = bridge.buildBridgeRequestHeaders(
    {
      connection: "close, x-hop-custom",
      "keep-alive": "timeout=5",
      "proxy-connection": "keep-alive",
      "x-hop-custom": "secret",
      "transfer-encoding": "chunked",
      upgrade: "websocket",
      authorization: "Bearer keep-me",
    },
    "127.0.0.1",
    20128
  );
  for (const name of ["connection", "keep-alive", "x-hop-custom", "transfer-encoding", "upgrade"]) {
    assert.equal(relayed[name], undefined, `${name} must not be relayed`);
  }
  assert.equal(relayed.authorization, "Bearer keep-me");
  assert.equal(relayed.host, "127.0.0.1:20128");
});

test("bridge does not poison its dashboard pool after a Connection: close streamed request", async () => {
  const dashboard = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/v1/chat/completions") {
      req.resume();
      res.writeHead(200, {
        "content-type": "text/event-stream",
        connection: "keep-alive",
      });
      res.write('data: {"choices":[{"delta":{"content":"a"}}]}\n\n');
      res.end("data: [DONE]\n\n");
      return;
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end('{"data":[]}');
  });
  await new Promise<void>((resolve) => dashboard.listen(0, "127.0.0.1", resolve));
  const dashboardPort = (dashboard.address() as AddressInfo).port;
  const apiServer = bridge.createApiBridgeServer(dashboardPort);
  await new Promise<void>((resolve) => apiServer.listen(0, "127.0.0.1", resolve));
  const apiPort = (apiServer.address() as AddressInfo).port;

  const request = (method: string, path: string, headers: Record<string, string>, body?: string) =>
    new Promise<number>((resolve, reject) => {
      const req = http.request(
        { host: "127.0.0.1", port: apiPort, method, path, headers, agent: false },
        (res) => {
          res.resume();
          res.on("end", () => resolve(res.statusCode || 0));
        }
      );
      req.on("error", reject);
      if (body) req.end(body);
      else req.end();
    });

  try {
    const first = await request(
      "POST",
      "/v1/chat/completions",
      {
        connection: "close",
        "content-type": "application/json",
        "content-length": "2",
      },
      "{}"
    );
    assert.equal(first, 200);
    const second = await request("GET", "/v1/models", { connection: "keep-alive" });
    assert.equal(second, 200, "the next request through the bridge must not fail with 400");
  } finally {
    apiServer.closeAllConnections();
    apiServer.close();
    dashboard.closeAllConnections();
    dashboard.close();
  }
});
