import test from "node:test";
import assert from "node:assert/strict";

const { createOmnirouteWsBridge } = await import("../../scripts/dev/v1-ws-bridge.mjs");

function captureSocket() {
  const written: string[] = [];
  return {
    written,
    writable: true,
    destroyed: false,
    write(chunk: unknown) {
      written.push(String(chunk));
      return true;
    },
    end(chunk?: unknown) {
      if (chunk !== undefined) written.push(String(chunk));
      this.writable = false;
    },
    destroy() {
      this.destroyed = true;
    },
  };
}

test("a failed /v1/ws upgrade answers 500 with a fixed message, not the exception text", async () => {
  const internalDetail = "connect ECONNREFUSED /srv/omniroute/internal/socket-path";
  const bridge = createOmnirouteWsBridge({
    baseUrl: "http://127.0.0.1:1",
    fetchImpl: async () => {
      throw new Error(internalDetail);
    },
  });
  const socket = captureSocket();
  const req = {
    url: "/v1/ws",
    headers: { upgrade: "websocket", host: "127.0.0.1" },
    socket: { remoteAddress: "127.0.0.1" },
  };

  const originalError = console.error;
  const logged: string[] = [];
  console.error = (...args: unknown[]) => {
    logged.push(args.map(String).join(" "));
  };
  let handled: boolean;
  try {
    handled = await bridge.handleUpgrade(req, socket, Buffer.alloc(0));
  } finally {
    console.error = originalError;
  }

  assert.equal(handled, true);
  const response = socket.written.join("");
  assert.match(response, /^HTTP\/1\.1 500 /);
  const body = JSON.parse(response.slice(response.indexOf("\r\n\r\n") + 4));
  assert.deepEqual(body, {
    error: { message: "WebSocket bridge failed", code: "websocket_bridge_failed" },
  });
  assert.ok(!response.includes(internalDetail), "the exception text must not reach the client");
  assert.ok(
    logged.some((line) => line.includes(internalDetail)),
    "the exception text stays in the server log"
  );
});
