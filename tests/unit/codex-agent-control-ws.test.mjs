import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { test } from "node:test";
import { WebSocket } from "ws";
import { createCodexAgentControlWs } from "../../scripts/dev/codex-agent-control-ws.mjs";

const handle = "a".repeat(43);
const bearer = "Bearer fake-test-router-key";
const callPath = `/v1/realtime/calls/${handle}/control`;

async function runGateway(t, prepare, options) {
  const gateway = createCodexAgentControlWs({ prepare, ...options });
  const server = createServer();
  server.on("upgrade", (request, socket, head) => {
    if (!gateway.handleUpgrade(request, socket, head)) {
      socket.end("HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n");
    }
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    gateway.close();
    server.close();
  });
  return { gateway, url: `ws://127.0.0.1:${server.address().port}` };
}

function connect(t, url, headers, protocols = []) {
  const ws = new WebSocket(url, protocols, { headers });
  ws.on("error", () => {});
  t.after(() => ws.terminate());
  return ws;
}

async function reject(ws) {
  const [, response] = await once(ws, "unexpected-response");
  response.resume();
  return response.statusCode;
}

test(
  "accepts the API alias with socket-attested peer data and rejects non-backend handshakes",
  { timeout: 5000 },
  async (t) => {
    let attempts = 0;
    const { url } = await runGateway(t, (request, actualHandle) => {
      attempts++;
      assert.equal(actualHandle, handle);
      assert.equal(new URL(request.url).pathname, callPath);
      assert.equal(request.headers.get("authorization"), bearer);
      assert.equal(request.headers.get("cookie"), null);
      assert.equal(request.headers.get("x-omniroute-peer-locality"), null);
      assert.match(request.headers.get("x-omniroute-client-ip"), /\|127\.0\.0\.1$/);
      return Response.json({ error: "test denial" }, { status: 403 });
    });
    const headers = { Authorization: bearer };
    assert.equal(
      await reject(connect(t, `${url}${callPath}`, { ...headers, Origin: "http://localhost" })),
      403
    );
    assert.equal(await reject(connect(t, `${url}${callPath}?token=fake`, {})), 400);
    assert.equal(await reject(connect(t, `${url}${callPath}`, headers, ["agent_control_v1"])), 400);
    assert.equal(await reject(connect(t, `${url}/v1/realtime/calls/short/control`, headers)), 404);
    assert.equal(
      await reject(
        connect(t, `${url}/api${callPath}`, {
          ...headers,
          Cookie: "session=unused",
          "X-Omniroute-Peer-Locality": "loopback",
          "X-Omniroute-Client-IP": "forged|192.0.2.1",
        })
      ),
      403
    );
    assert.equal(attempts, 1);
  }
);

test(
  "reserves one controller and checks live policy before forwarding a frame",
  { timeout: 5000 },
  async (t) => {
    let owner = false;
    let allowed = true;
    let disconnected = 0;
    let submit;
    const received = new Promise((resolve) => {
      submit = resolve;
    });
    const { url } = await runGateway(t, () => ({
      attachController(transport) {
        if (owner) return null;
        owner = true;
        transport.send({ type: "controller.registered" });
        transport.send({ type: "provider.ready" });
        return {
          submit,
          disconnect() {
            disconnected++;
            owner = false;
          },
        };
      },
      check: () => allowed,
    }));
    const client = connect(t, url + callPath, { Authorization: bearer });
    const events = [];
    const ready = new Promise((resolve) => {
      client.on("message", (data) => {
        events.push(JSON.parse(data.toString()));
        if (events.length === 2) resolve();
      });
    });
    await ready;
    assert.deepEqual(events, [{ type: "controller.registered" }, { type: "provider.ready" }]);
    assert.equal(await reject(connect(t, url + callPath, { Authorization: bearer })), 409);
    const event = { type: "session.context.append", text: "A documented example" };
    client.send(JSON.stringify(event));
    assert.deepEqual(await received, event);
    allowed = false;
    const closed = once(client, "close");
    client.send(JSON.stringify({ type: "session.close" }));
    assert.equal((await closed)[0], 1008);
    assert.equal(disconnected, 1);
  }
);

test(
  "rechecks idle controllers and rejects binary messages without submission",
  { timeout: 5000 },
  async (t) => {
    let allowed = true;
    let sent = 0;
    const { url } = await runGateway(
      t,
      () => ({
        attachController: () => ({
          submit: () => {
            sent++;
          },
          disconnect: () => {},
        }),
        check: () => allowed,
      }),
      { heartbeatIntervalMs: 40 }
    );
    const binary = connect(t, url + callPath, { Authorization: bearer });
    await once(binary, "open");
    const binaryClosed = once(binary, "close");
    binary.send(Buffer.from('{"type":"session.close"}'));
    assert.equal((await binaryClosed)[0], 1003);
    assert.equal(sent, 0);

    const idle = connect(t, url + callPath, { Authorization: bearer });
    await once(idle, "open");
    const idleClosed = once(idle, "close");
    allowed = false;
    assert.equal((await idleClosed)[0], 1008);
  }
);

test(
  "bounds pending upgrades and closes accepted sockets during shutdown",
  { timeout: 5000 },
  async (t) => {
    let slow = true;
    let disconnected = 0;
    let started;
    let aborted;
    const startedPreparing = new Promise((resolve) => {
      started = resolve;
    });
    const preparationAborted = new Promise((resolve) => {
      aborted = resolve;
    });
    const { gateway, url } = await runGateway(
      t,
      (request) => {
        if (!slow) {
          return {
            check: () => true,
            attachController: () => ({
              submit: () => {},
              disconnect: () => {
                disconnected++;
              },
            }),
          };
        }
        return new Promise((resolve) => {
          request.signal.addEventListener(
            "abort",
            () => {
              aborted();
              resolve(undefined);
            },
            { once: true }
          );
          started();
        });
      },
      { handshakeTimeoutMs: 250, maxConnections: 1 }
    );
    const pending = connect(t, url + callPath, { Authorization: bearer });
    await startedPreparing;
    assert.equal(await reject(connect(t, url + callPath, { Authorization: bearer })), 503);
    assert.equal(await reject(pending), 504);
    await preparationAborted;
    slow = false;
    const accepted = connect(t, url + callPath, { Authorization: bearer });
    await once(accepted, "open");
    const closed = once(accepted, "close");
    gateway.close();
    assert.equal((await closed)[0], 1001);
    assert.equal(disconnected, 1);
    assert.equal(await reject(connect(t, url + callPath, { Authorization: bearer })), 503);
  }
);
