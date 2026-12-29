import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";

const { createOmnirouteWsBridge } = await import("../../scripts/dev/v1-ws-bridge.mjs");

const MASK = Buffer.from([0x11, 0x22, 0x33, 0x44]);
// The sample handshake nonce of RFC 6455, section 1.3.
const HANDSHAKE_NONCE = Buffer.from("the sample nonce").toString("base64");
const INTERNAL_DETAIL =
  "connect ECONNREFUSED 10.20.30.40:20128 /srv/omniroute/internal/socket-path";

class FakeSocket extends EventEmitter {
  destroyed = false;
  writable = true;
  writes: Buffer[] = [];
  /** When set, the next write throws it once, as a broken socket would. */
  failNextWrite: Error | null = null;
  setNoDelay() {}
  unshift() {}
  write(data: Buffer | string) {
    if (this.failNextWrite) {
      const error = this.failNextWrite;
      this.failNextWrite = null;
      throw error;
    }
    this.writes.push(Buffer.isBuffer(data) ? data : Buffer.from(data));
    return true;
  }
  end() {
    this.writable = false;
  }
  destroy() {
    this.destroyed = true;
  }
}

type Upstream = (url: URL, init?: RequestInit) => Promise<Response>;

/** Answers the handshake; every other upstream call goes to `onRequest`. */
function fetchWith(onRequest: Upstream): Upstream {
  return async (url, init) => {
    if (url.pathname !== "/api/v1/ws") return onRequest(url, init);
    return new Response(JSON.stringify({ ok: true, originChecked: true, path: "/v1/ws" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
}

async function openSession(onRequest: Upstream) {
  const socket = new FakeSocket();
  const bridgeOptions = {
    baseUrl: "http://127.0.0.1:1",
    fetchImpl: fetchWith(onRequest),
    pingIntervalMs: 60_000,
    idleTimeoutMs: 120_000,
  };
  const bridge = createOmnirouteWsBridge(bridgeOptions);
  const req = {
    url: "/v1/ws",
    headers: { upgrade: "websocket", "sec-websocket-key": HANDSHAKE_NONCE },
    socket: { remoteAddress: "127.0.0.1" },
  };
  assert.equal(await bridge.handleUpgrade(req, socket, Buffer.alloc(0)), true);
  assert.match(socket.writes[0].toString("latin1"), /^HTTP\/1\.1 101/);
  return socket;
}

function maskedTextFrame(value: unknown) {
  const payload = Buffer.from(JSON.stringify(value), "utf8");
  assert.ok(payload.length < 126, "test frames stay in the short form");
  const masked = Buffer.from(payload);
  for (let i = 0; i < masked.length; i += 1) masked[i] ^= MASK[i % 4];
  return Buffer.concat([Buffer.from([0x81, 0x80 | payload.length]), MASK, masked]);
}

/** JSON messages the server wrote after the 101 response (short and 16-bit frames). */
function jsonMessages(socket: FakeSocket): Record<string, unknown>[] {
  const buffer = Buffer.concat(socket.writes.slice(1));
  const messages: Record<string, unknown>[] = [];
  let offset = 0;
  while (offset < buffer.length) {
    const opcode = buffer[offset] & 0x0f;
    let length = buffer[offset + 1] & 0x7f;
    let headerLength = 2;
    if (length === 126) {
      length = buffer.readUInt16BE(offset + 2);
      headerLength = 4;
    }
    const payload = buffer.subarray(offset + headerLength, offset + headerLength + length);
    if (opcode === 0x1) messages.push(JSON.parse(payload.toString("utf8")));
    offset += headerLength + length;
  }
  return messages;
}

async function captureErrorLog<T>(run: () => Promise<T>): Promise<{ value: T; logged: string[] }> {
  const original = console.error;
  const logged: string[] = [];
  console.error = (...args: unknown[]) => {
    logged.push(args.map(String).join(" "));
  };
  try {
    return { value: await run(), logged };
  } finally {
    console.error = original;
  }
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

test("a request that fails upstream answers with a fixed message, not the exception text", async () => {
  const { value: socket, logged } = await captureErrorLog(async () => {
    const opened = await openSession(async () => {
      throw new Error(INTERNAL_DETAIL);
    });
    opened.emit("data", maskedTextFrame({ type: "request", id: "r1", payload: { model: "m" } }));
    await settle();
    return opened;
  });

  const failure = jsonMessages(socket).find((message) => message.type === "response.error");
  assert.deepEqual(failure, {
    type: "response.error",
    id: "r1",
    code: "request_failed",
    message: "Request failed",
  });
  const wire = Buffer.concat(socket.writes).toString("utf8");
  assert.ok(!wire.includes(INTERNAL_DETAIL), "the exception text must not reach the client");
  assert.ok(
    logged.some((line) => line.includes(INTERNAL_DETAIL)),
    "the exception text stays in the server log"
  );
});

test("a cancelled request answers with a fixed message", async () => {
  const socket = await openSession(
    (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new Error(INTERNAL_DETAIL)));
      })
  );
  socket.emit("data", maskedTextFrame({ type: "request", id: "r2", payload: { model: "m" } }));
  await settle();
  socket.emit("data", maskedTextFrame({ type: "cancel", id: "r2" }));
  await settle();

  const cancelled = jsonMessages(socket).find((message) => message.type === "response.cancelled");
  assert.deepEqual(cancelled, {
    type: "response.cancelled",
    id: "r2",
    code: "client_cancelled",
    message: "Request cancelled",
  });
  assert.ok(!Buffer.concat(socket.writes).toString("utf8").includes(INTERNAL_DETAIL));
});

test("an unexpected failure while handling a frame answers with a fixed message", async () => {
  const { value: socket, logged } = await captureErrorLog(async () => {
    const opened = await openSession(async () => new Response("{}", { status: 200 }));
    // The pong write fails once; the failure surfaces as an input error of the session.
    opened.failNextWrite = new Error(INTERNAL_DETAIL);
    opened.emit("data", maskedTextFrame({ type: "ping" }));
    await settle();
    return opened;
  });

  const failure = jsonMessages(socket).find((message) => message.type === "protocol.error");
  assert.equal(failure?.code, "frame_decode_failed");
  assert.equal(failure?.message, "WebSocket frame could not be processed");
  assert.ok(!Buffer.concat(socket.writes).toString("utf8").includes(INTERNAL_DETAIL));
  assert.ok(
    logged.some((line) => line.includes(INTERNAL_DETAIL)),
    "the exception text stays in the server log"
  );
});

test("the bridge keeps its own protocol error texts", async () => {
  const socket = await openSession(async () => new Response("{}", { status: 200 }));
  socket.emit("data", maskedTextFrame({ type: "unknown" }));
  socket.emit("data", maskedTextFrame({ type: "cancel", id: "missing" }));
  await settle();

  const errors = jsonMessages(socket).filter((message) => message.type === "protocol.error");
  assert.deepEqual(
    errors.map((message) => [message.code, message.message]),
    [
      ["unsupported_type", "Supported message types are request, cancel, and ping"],
      ["unknown_request", "No active request matches the provided id"],
    ]
  );
});
