// An unexpected failure while the Responses WebSocket proxy handles a client frame is answered
// with a fixed message; the errors the proxy words itself keep their text.
import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";

const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");

const MASK = Buffer.from([0x11, 0x22, 0x33, 0x44]);
// The sample handshake nonce of RFC 6455, section 1.3.
const HANDSHAKE_NONCE = Buffer.from("the sample nonce").toString("base64");
const INTERNAL_DETAIL = "write EPIPE /srv/omniroute/internal/socket-path 10.20.30.40:20128";

class FakeSocket extends EventEmitter {
  destroyed = false;
  writable = true;
  writes = [];
  /** When set, the next write throws it once, as a broken socket would. */
  failNextWrite = null;
  setNoDelay() {}
  unshift() {}
  write(data) {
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

async function openSession() {
  const proxy = createResponsesWsProxy({
    baseUrl: "http://127.0.0.1:1",
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 60_000,
    idleTimeoutMs: 120_000,
    wsFactory: async () => {
      throw new Error("not reached");
    },
    fetchImpl: async () =>
      new Response(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
  });
  const socket = new FakeSocket();
  const handled = await proxy.handleUpgrade(
    {
      url: "/v1/responses",
      headers: { upgrade: "websocket", "sec-websocket-key": HANDSHAKE_NONCE },
      socket: { remoteAddress: "127.0.0.1" },
    },
    socket,
    Buffer.alloc(0)
  );
  assert.equal(handled, true);
  assert.match(socket.writes[0].toString("latin1"), /^HTTP\/1\.1 101/);
  return socket;
}

function maskedFrame(opcode, payload = Buffer.alloc(0)) {
  assert.ok(payload.length < 126, "test frames stay in the short form");
  const masked = Buffer.from(payload);
  for (let i = 0; i < masked.length; i += 1) masked[i] ^= MASK[i % 4];
  return Buffer.concat([Buffer.from([0x80 | opcode, 0x80 | payload.length]), MASK, masked]);
}

/** JSON messages the server wrote after the 101 response (short and 16-bit frames). */
function jsonMessages(socket) {
  const buffer = Buffer.concat(socket.writes.slice(1));
  const messages = [];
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

async function captureErrorLog(run) {
  const original = console.error;
  const logged = [];
  console.error = (...args) => {
    logged.push(args.map(String).join(" "));
  };
  try {
    return { value: await run(), logged };
  } finally {
    console.error = original;
  }
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

function failure(socket) {
  return jsonMessages(socket).find((message) => message.type === "response.failed")?.response
    ?.error;
}

test("an unexpected failure while handling a frame answers with a fixed message", async () => {
  const { value: socket, logged } = await captureErrorLog(async () => {
    const opened = await openSession();
    // The pong write fails once; the failure surfaces as an input error of the session.
    opened.failNextWrite = new Error(INTERNAL_DETAIL);
    opened.emit("data", maskedFrame(0x9));
    await settle();
    return opened;
  });

  assert.deepEqual(failure(socket), {
    code: "frame_decode_failed",
    message: "WebSocket frame could not be processed",
  });
  const wire = Buffer.concat(socket.writes).toString("utf8");
  assert.ok(!wire.includes(INTERNAL_DETAIL), "the exception text must not reach the client");
  assert.ok(
    logged.some((line) => line.includes(INTERNAL_DETAIL)),
    "the exception text stays in the server log"
  );
});

test("an unmasked client frame keeps the message the proxy words itself", async () => {
  const socket = await openSession();
  socket.emit("data", Buffer.from([0x89, 0x00]));
  await settle();

  assert.deepEqual(failure(socket), {
    code: "frame_decode_failed",
    message: "Client WebSocket frames must be masked",
  });
});

test("an oversized client frame keeps the message the proxy words itself", async () => {
  const socket = await openSession();
  const header = Buffer.alloc(10);
  header[0] = 0x81;
  header[1] = 0x80 | 127;
  header.writeBigUInt64BE(BigInt(64 * 1024 * 1024), 2);
  socket.emit("data", Buffer.concat([header, MASK]));
  await settle();

  assert.deepEqual(failure(socket), {
    code: "message_too_large",
    message: "WebSocket payload exceeds configured limit",
  });
});
