/**
 * Regression tests for #21884:
 *
 * The API bridge relays requests to the dashboard over Node's keep-alive HTTP client pool.
 * Forwarding hop-by-hop headers (RFC 9110 §7.6.1) — especially `Connection: close` from a
 * client when the dashboard answers an SSE stream with `Connection: keep-alive` — poisons
 * the pooled loopback socket so the next unrelated request on the API port fails with an
 * empty HTTP 400 (`HPE_CLOSED_CONNECTION`).
 */

import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";

const bridge = await import("../../src/lib/apiBridgeServer.ts");

async function withBridge(
  dashboardHandler: http.RequestListener,
  fn: (apiPort: number, dashboard: http.Server) => Promise<void>
) {
  const dashboard = http.createServer(dashboardHandler);
  await new Promise<void>((resolve) => dashboard.listen(0, "127.0.0.1", resolve));
  const dashboardPort = (dashboard.address() as net.AddressInfo).port;
  const apiServer = bridge.createApiBridgeServer(dashboardPort);
  await new Promise<void>((resolve) => apiServer.listen(0, "127.0.0.1", resolve));
  const apiPort = (apiServer.address() as net.AddressInfo).port;
  try {
    await fn(apiPort, dashboard);
  } finally {
    apiServer.close();
    apiServer.closeAllConnections();
    dashboard.close();
    dashboard.closeAllConnections();
  }
}

function sendHttpRequest(options: {
  port: number;
  method: string;
  path: string;
  headers?: http.OutgoingHttpHeaders;
  body?: string;
  agent?: http.Agent | false;
}): Promise<{ statusCode: number; headers: http.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: "127.0.0.1",
        port: options.port,
        method: options.method,
        path: options.path,
        headers: options.headers,
        agent: options.agent,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode || 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
        res.on("error", reject);
      }
    );
    req.on("error", reject);
    if (options.body !== undefined) {
      req.end(options.body);
    } else {
      req.end();
    }
  });
}

test("#21884: streamed reply to Connection: close client does not poison the next API bridge request", async () => {
  const clientErrors: string[] = [];

  await withBridge(
    (req, res) => {
      if (req.url === "/v1/chat/completions") {
        // Mirror the dashboard's SSE handler, which sets `connection: keep-alive`.
        res.writeHead(200, {
          "content-type": "text/event-stream",
          "cache-control": "no-cache",
          connection: "keep-alive, x-upstream-hop",
          "keep-alive": "timeout=5",
          "x-upstream-hop": "must-not-relay",
        });
        res.write('data: {"delta":"hello"}\n\n');
        setTimeout(() => res.end("data: [DONE]\n\n"), 15);
        return;
      }

      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, path: req.url }));
    },
    async (apiPort, dashboard) => {
      dashboard.on("clientError", (err, socket) => {
        clientErrors.push(`${(err as NodeJS.ErrnoException).code || "ERR"}:${err.message}`);
        if (socket.writable) {
          socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
        }
      });

      const keepAliveAgent = new http.Agent({ keepAlive: true });
      const statuses: number[] = [];
      const streamHeaders: http.IncomingHttpHeaders[] = [];
      try {
        // Exact failing sequence from #21884: SC GK SC GK SC GK
        for (let i = 0; i < 3; i += 1) {
          const streamRes = await sendHttpRequest({
            port: apiPort,
            method: "POST",
            path: "/v1/chat/completions",
            agent: false,
            headers: {
              "content-type": "application/json",
              "content-length": "15",
              connection: "close",
            },
            body: '{"stream":true}',
          });
          statuses.push(streamRes.statusCode);
          streamHeaders.push(streamRes.headers);
          assert.match(streamRes.body, /\[DONE\]/);

          const modelsRes = await sendHttpRequest({
            port: apiPort,
            method: "GET",
            path: "/v1/models",
            agent: keepAliveAgent,
            headers: { connection: "keep-alive" },
          });
          statuses.push(modelsRes.statusCode);
        }
      } finally {
        keepAliveAgent.destroy();
      }

      assert.deepEqual(statuses, [200, 200, 200, 200, 200, 200]);
      assert.deepEqual(clientErrors, []);
      for (const headers of streamHeaders) {
        // Upstream's `connection: keep-alive` and hop-by-hop headers must not override client's `close`.
        assert.equal(headers.connection, "close");
        assert.equal(headers["keep-alive"], undefined);
        assert.equal(headers["x-upstream-hop"], undefined);
      }
    }
  );
});

test("#21884: buildBridgeRequestHeaders strips RFC 9110 hop-by-hop headers and Connection-nominated headers", () => {
  const relayed = bridge.buildBridgeRequestHeaders(
    {
      host: "api.example",
      authorization: "Bearer sk-keep",
      "content-type": "application/json",
      "content-length": "42",
      connection: "close, X-Custom-Hop, host, content-length, x-forwarded-for",
      "keep-alive": "timeout=5, max=100",
      "proxy-connection": "keep-alive",
      "proxy-authenticate": "Basic",
      "proxy-authorization": "Basic secret",
      te: "trailers",
      trailer: "X-Checksum",
      "transfer-encoding": "chunked",
      upgrade: "h2c",
      "x-custom-hop": "drop-me",
      "x-end-to-end": "keep-me",
    },
    "203.0.113.9",
    20128
  );

  assert.equal(relayed.connection, undefined);
  assert.equal(relayed["keep-alive"], undefined);
  assert.equal(relayed["proxy-connection"], undefined);
  assert.equal(relayed["proxy-authenticate"], undefined);
  assert.equal(relayed["proxy-authorization"], undefined);
  assert.equal(relayed.te, undefined);
  assert.equal(relayed.trailer, undefined);
  assert.equal(relayed["transfer-encoding"], undefined);
  assert.equal(relayed.upgrade, undefined);
  assert.equal(relayed["x-custom-hop"], undefined);

  // End-to-end and framing/locality headers must stay intact.
  assert.equal(relayed.host, "127.0.0.1:20128");
  assert.equal(relayed.authorization, "Bearer sk-keep");
  assert.equal(relayed["content-type"], "application/json");
  assert.equal(relayed["content-length"], "42");
  assert.equal(relayed["x-end-to-end"], "keep-me");
  assert.equal(relayed["x-forwarded-for"], "203.0.113.9");
});

test("#21884: chunked POST bodies still stream cleanly after stripping transfer-encoding", async () => {
  let seenBody = "";
  let seenConnectionHeader: string | undefined;
  let seenCustomHop: string | string[] | undefined;

  await withBridge(
    (req, res) => {
      seenConnectionHeader = req.headers.connection;
      seenCustomHop = req.headers["x-client-hop"];
      const chunks: Buffer[] = [];
      req.on("data", (chunk: Buffer) => chunks.push(chunk));
      req.on("end", () => {
        seenBody = Buffer.concat(chunks).toString("utf8");
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ received: seenBody }));
      });
    },
    async (apiPort) => {
      const response = await new Promise<{ statusCode: number; body: string }>(
        (resolve, reject) => {
          const req = http.request(
            {
              host: "127.0.0.1",
              port: apiPort,
              method: "POST",
              path: "/v1/chat/completions",
              headers: {
                "content-type": "application/json",
                connection: "close, x-client-hop",
                "x-client-hop": "should-not-reach-dashboard",
              },
            },
            (res) => {
              const chunks: Buffer[] = [];
              res.on("data", (c: Buffer) => chunks.push(c));
              res.on("end", () =>
                resolve({
                  statusCode: res.statusCode || 0,
                  body: Buffer.concat(chunks).toString("utf8"),
                })
              );
            }
          );
          req.on("error", reject);
          req.write('{"part":1,');
          req.end('"part2":2}');
        }
      );

      assert.equal(response.statusCode, 200);
      assert.equal(seenBody, '{"part":1,"part2":2}');
      assert.notEqual(seenConnectionHeader, "close");
      assert.equal(seenCustomHop, undefined);
    }
  );
});

test("#21884 review: chunked DELETE request reconstructs outbound chunked framing without socket errors", async () => {
  const clientErrors: string[] = [];
  let seenDeleteBody = "";
  let seenTransferEncoding: string | undefined;

  await withBridge(
    (req, res) => {
      if (req.method === "DELETE") {
        seenTransferEncoding = req.headers["transfer-encoding"];
        const chunks: Buffer[] = [];
        req.on("data", (c: Buffer) => chunks.push(c));
        req.on("end", () => {
          seenDeleteBody = Buffer.concat(chunks).toString("utf8");
          res.writeHead(200, { "content-type": "application/json" });
          res.end(JSON.stringify({ deleted: seenDeleteBody }));
        });
        return;
      }
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
    },
    async (apiPort, dashboard) => {
      dashboard.on("clientError", (err, socket) => {
        clientErrors.push(`${(err as NodeJS.ErrnoException).code || "ERR"}:${err.message}`);
        if (socket.writable) socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
      });

      const deleteRes = await new Promise<{ statusCode: number; body: string }>(
        (resolve, reject) => {
          const req = http.request(
            {
              host: "127.0.0.1",
              port: apiPort,
              method: "DELETE",
              path: "/v1/files/example",
              headers: {
                "content-type": "application/json",
                "transfer-encoding": "chunked",
              },
            },
            (res) => {
              const chunks: Buffer[] = [];
              res.on("data", (c: Buffer) => chunks.push(c));
              res.on("end", () =>
                resolve({
                  statusCode: res.statusCode || 0,
                  body: Buffer.concat(chunks).toString("utf8"),
                })
              );
            }
          );
          req.on("error", reject);
          req.write('{"reason":');
          req.end('"cleanup"}');
        }
      );

      assert.equal(deleteRes.statusCode, 200);
      assert.equal(seenDeleteBody, '{"reason":"cleanup"}');
      assert.equal(seenTransferEncoding, "chunked");

      // Follow-up request must succeed on a clean pooled socket.
      const nextRes = await sendHttpRequest({
        port: apiPort,
        method: "GET",
        path: "/v1/models",
      });
      assert.equal(nextRes.statusCode, 200);
      assert.deepEqual(clientErrors, []);
    }
  );
});

test("#21884 review: loopback peers retain client forwarding headers even when Connection nominates them", () => {
  const relayed = bridge.buildBridgeRequestHeaders(
    {
      host: "api.example",
      connection: "close, x-forwarded-for, x-real-ip, cf-connecting-ip, x-custom-hop",
      "x-forwarded-for": "198.51.100.7",
      "x-real-ip": "198.51.100.7",
      "cf-connecting-ip": "198.51.100.7",
      "x-custom-hop": "drop-me",
      "content-length": "12",
    },
    "127.0.0.1",
    20128
  );

  assert.equal(relayed.connection, undefined);
  assert.equal(relayed["x-custom-hop"], undefined);
  assert.equal(relayed["x-forwarded-for"], "198.51.100.7");
  assert.equal(relayed["x-real-ip"], "198.51.100.7");
  assert.equal(relayed["cf-connecting-ip"], "198.51.100.7");
  assert.equal(relayed["content-length"], "12");
  assert.equal(relayed.host, "127.0.0.1:20128");
});

test("#21884 review: trusted-proxy builds x-forwarded-for chain from filtered headers", () => {
  const prevTrustProxy = process.env.OMNIROUTE_TRUST_PROXY;
  process.env.OMNIROUTE_TRUST_PROXY = "private";
  try {
    // A Connection option naming x-forwarded-for must not drop the client the proxy reported:
    // the relayed chain would be the proxy's private address alone and an internet client
    // would be classified as LAN.
    const nominated = bridge.buildBridgeRequestHeaders(
      {
        host: "api.example",
        connection: "x-forwarded-for",
        "x-forwarded-for": "198.51.100.99",
      },
      "10.0.0.2",
      20128
    );
    assert.equal(nominated["x-forwarded-for"], "198.51.100.99, 10.0.0.2");
    assert.equal(nominated.connection, undefined);

    const ordinary = bridge.buildBridgeRequestHeaders(
      {
        host: "api.example",
        "x-forwarded-for": "198.51.100.99",
      },
      "10.0.0.2",
      20128
    );
    assert.equal(ordinary["x-forwarded-for"], "198.51.100.99, 10.0.0.2");
  } finally {
    if (prevTrustProxy === undefined) delete process.env.OMNIROUTE_TRUST_PROXY;
    else process.env.OMNIROUTE_TRUST_PROXY = prevTrustProxy;
  }
});

test("#21885 review: a trusted proxy's forwarding headers survive Connection nomination", () => {
  const prevTrustProxy = process.env.OMNIROUTE_TRUST_PROXY;
  process.env.OMNIROUTE_TRUST_PROXY = "private";
  try {
    const relayed = bridge.buildBridgeRequestHeaders(
      {
        host: "api.example",
        connection: "keep-alive, x-forwarded-for, x-real-ip, forwarded, cf-connecting-ip, x-hop",
        "x-forwarded-for": "203.0.113.5",
        "x-real-ip": "203.0.113.5",
        forwarded: "for=203.0.113.5",
        "cf-connecting-ip": "203.0.113.5",
        "x-hop": "drop-me",
      },
      "192.168.1.10",
      20128
    );
    assert.equal(relayed["x-forwarded-for"], "203.0.113.5, 192.168.1.10");
    assert.equal(relayed["x-real-ip"], "203.0.113.5");
    assert.equal(relayed.forwarded, "for=203.0.113.5");
    assert.equal(relayed["cf-connecting-ip"], "203.0.113.5");
    assert.equal(
      relayed["x-hop"],
      undefined,
      "a non-forwarding header named in Connection is still dropped"
    );
    assert.equal(relayed.connection, undefined);
  } finally {
    if (prevTrustProxy === undefined) delete process.env.OMNIROUTE_TRUST_PROXY;
    else process.env.OMNIROUTE_TRUST_PROXY = prevTrustProxy;
  }
});

test("#21885 review: a remote peer is still reported by its own address under Connection nomination", () => {
  const relayed = bridge.buildBridgeRequestHeaders(
    {
      host: "api.example",
      connection: "x-forwarded-for, x-real-ip",
      "x-forwarded-for": "127.0.0.1",
      "x-real-ip": "127.0.0.1",
    },
    "198.51.100.20",
    20128
  );
  assert.equal(relayed["x-forwarded-for"], "198.51.100.20");
  assert.equal(relayed["x-real-ip"], undefined);
});
