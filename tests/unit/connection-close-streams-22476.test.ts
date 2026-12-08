import { describe, it, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import { createRequire } from "node:module";
import type { AddressInfo } from "node:net";

const require = createRequire(import.meta.url);
const { wrapRequestListenerWithHeadResponseGuard } =
  require("../../scripts/dev/head-response-guard.cjs") as {
    wrapRequestListenerWithHeadResponseGuard: (
      listener: (req: http.IncomingMessage, res: http.ServerResponse) => unknown
    ) => (req: http.IncomingMessage, res: http.ServerResponse) => unknown;
  };

type Handler = (req: http.IncomingMessage, res: http.ServerResponse) => void;

const SECOND_REQUEST = "GET /health HTTP/1.1\r\nHost: x\r\n\r\n";
const CHUNKED_END = "0\r\n\r\n";
const SOCKET_WAIT_MS = 1000;

/**
 * Issue #22476: a streamed reply to a `Connection: close` request advertised
 * `connection: keep-alive` because the handler set it, so a pooling proxy
 * reused a socket Node had already marked for closing and the next request on
 * it got an empty 400. Each case sends one request, then a second one on the
 * same socket once the first reply is complete, like a pooling proxy does.
 */
describe("issue #22476: a client's Connection: close survives a handler's keep-alive", () => {
  const servers: http.Server[] = [];

  after(() => {
    for (const server of servers) server.close();
  });

  function startGuardedServer(handler: Handler): Promise<number> {
    const server = http.createServer(wrapRequestListenerWithHeadResponseGuard(handler));
    servers.push(server);
    return new Promise((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve((server.address() as AddressInfo).port));
    });
  }

  function twoRequestsOnOneSocket(
    port: number,
    firstRequest: string
  ): Promise<{ connection: string | undefined; statusLines: string[] }> {
    return new Promise((resolve, reject) => {
      const socket = net.connect(port, "127.0.0.1");
      let received = "";
      let sentSecond = false;
      const timer = setTimeout(() => socket.destroy(), SOCKET_WAIT_MS);
      socket.on("data", (chunk) => {
        received += chunk.toString("latin1");
        if (!sentSecond && received.includes(CHUNKED_END)) {
          sentSecond = true;
          socket.write(SECOND_REQUEST);
        }
      });
      socket.on("error", reject);
      socket.on("close", () => {
        clearTimeout(timer);
        resolve({
          connection: /\r\nconnection: ([^\r]*)/i.exec(received)?.[1],
          statusLines: received.match(/^HTTP\/1\.1 \d{3}[^\r]*/gm) ?? [],
        });
      });
      socket.write(firstRequest);
    });
  }

  function streamAfterHeaders(res: http.ServerResponse) {
    res.write("data: ok\n\n");
    res.end("data: [DONE]\n\n");
  }

  const keepAliveShapes: Array<[string, Handler]> = [
    [
      "appendHeader (how Next copies a Response's headers)",
      (_req, res) => {
        res.appendHeader("Content-Type", "text/event-stream");
        res.appendHeader("Connection", "keep-alive");
        streamAfterHeaders(res);
      },
    ],
    [
      "setHeader",
      (_req, res) => {
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Connection", "keep-alive");
        streamAfterHeaders(res);
      },
    ],
    [
      "writeHead with a header object",
      (_req, res) => {
        res.writeHead(200, { "Content-Type": "text/event-stream", Connection: "keep-alive" });
        streamAfterHeaders(res);
      },
    ],
    [
      "writeHead with a raw header array",
      (_req, res) => {
        res.writeHead(200, ["Content-Type", "text/event-stream", "Connection", "keep-alive"]);
        streamAfterHeaders(res);
      },
    ],
  ];

  for (const [shape, handler] of keepAliveShapes) {
    it(`Connection: close is kept and the socket closes after the stream (${shape})`, async () => {
      const port = await startGuardedServer(handler);
      const result = await twoRequestsOnOneSocket(
        port,
        "POST /v1/chat/completions HTTP/1.1\r\nHost: x\r\nConnection: close\r\nContent-Length: 0\r\n\r\n"
      );
      assert.equal(result.connection, "close");
      assert.deepEqual(result.statusLines, ["HTTP/1.1 200 OK"]);
    });
  }

  it("an HTTP/1.0 request without keep-alive also gets Connection: close", async () => {
    const port = await startGuardedServer(keepAliveShapes[0][1]);
    const result = await twoRequestsOnOneSocket(
      port,
      "POST /v1/chat/completions HTTP/1.0\r\nHost: x\r\nContent-Length: 0\r\n\r\n"
    );
    assert.equal(result.connection, "close");
  });

  it("a keep-alive request keeps the handler's keep-alive and serves the next request", async () => {
    const port = await startGuardedServer((req, res) => {
      if (req.url === "/health") {
        res.end("ok");
        return;
      }
      keepAliveShapes[0][1](req, res);
    });
    const result = await twoRequestsOnOneSocket(
      port,
      "POST /v1/chat/completions HTTP/1.1\r\nHost: x\r\nConnection: keep-alive\r\nContent-Length: 0\r\n\r\n"
    );
    assert.equal(result.connection, "keep-alive");
    assert.deepEqual(result.statusLines, ["HTTP/1.1 200 OK", "HTTP/1.1 200 OK"]);
  });
});
