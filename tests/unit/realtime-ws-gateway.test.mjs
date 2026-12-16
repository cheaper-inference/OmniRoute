import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { test } from "node:test";
import { WebSocket, WebSocketServer } from "ws";
import { createRealtimeWsGateway } from "../../scripts/dev/realtime-ws-gateway.mjs";

async function listen(t, server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  return `ws://127.0.0.1:${server.address().port}`;
}

async function makeGateway(t, prepare, limits) {
  const gateway = createRealtimeWsGateway({ prepare, ...limits });
  t.after(() => gateway.close());
  const server = createServer();
  server.on("upgrade", (request, socket, head) => {
    if (!gateway.handleUpgrade(request, socket, head)) {
      socket.end("HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n");
    }
  });
  return { gateway, url: await listen(t, server) };
}

function connect(t, url, options = {}) {
  const client = new WebSocket(url, options.protocols ?? [], options);
  client.on("error", () => {});
  t.after(() => client.terminate());
  return client;
}

async function rejection(socket) {
  const [request, response] = await once(socket, "unexpected-response");
  const parts = [];
  for await (const part of response) parts.push(part);
  request.destroy();
  return { status: response.statusCode, headers: response.headers, body: Buffer.concat(parts) };
}

test(
  "relays text and binary bytes for a second protocol, including an event sent with the upstream 101",
  { timeout: 5000 },
  async (t) => {
    const events = [];
    const upstreamServer = createServer();
    const wss = new WebSocketServer({ noServer: true });
    t.after(() => {
      for (const ws of wss.clients) ws.terminate();
      wss.close();
    });
    upstreamServer.on("upgrade", (request, socket, head) => {
      assert.equal(request.url, "/native-connect");
      assert.equal(request.headers.authorization, "Bearer fake-provider-key");
      assert.equal(request.headers["sec-websocket-protocol"], undefined);
      // Let ws build the 101, then coalesce the first real native frame into that
      // same write. An "open" -> asynchronous relay setup would lose this frame.
      const write = socket.write.bind(socket);
      const greeting = Buffer.from('{"kind":"ready","future_metadata":[1,2]}');
      socket.write = (data, ...args) => {
        socket.write = write;
        return write(
          Buffer.concat([Buffer.from(data), Buffer.from([0x81, greeting.length]), greeting]),
          ...args
        );
      };
      wss.handleUpgrade(request, socket, head, (upstream) => {
        upstream.on("message", (data, isBinary) => {
          upstream.send(data, { binary: isBinary });
        });
      });
    });
    const upstreamUrl = await listen(t, upstreamServer);
    const { url } = await makeGateway(t, async (request) => {
      assert.equal(new URL(request.url).pathname, "/v1/realtime");
      assert.equal(new URL(request.url).searchParams.get("model"), "second/native-model");
      assert.equal(request.headers.get("authorization"), "Bearer fake-omniroute-key");
      assert.equal(request.headers.get("cookie"), null);
      assert.match(request.headers.get("x-omniroute-client-ip"), /\|127\.0\.0\.1$/);
      return {
        connect: ({ signal, maxPayload }) =>
          new WebSocket(`${upstreamUrl}/native-connect`, {
            headers: { authorization: "Bearer fake-provider-key" },
            signal,
            maxPayload,
          }),
        observeUpstreamMessage: (data) => events.push(data.toString()),
      };
    });

    const client = connect(t, `${url}/v1/realtime?model=second%2Fnative-model`, {
      protocols: ["realtime"],
      headers: {
        authorization: "Bearer fake-omniroute-key",
        cookie: "session=unused",
        "x-omniroute-client-ip": "forged|192.0.2.1",
      },
    });
    const [greeting, greetingIsBinary] = await once(client, "message");
    assert.equal(greetingIsBinary, false);
    assert.equal(greeting.toString(), '{"kind":"ready","future_metadata":[1,2]}');
    assert.equal(client.protocol, "realtime");

    for (const [payload, binary] of [
      [Buffer.from('{"kind":"different-protocol","args":["x","y"]}'), false],
      [Buffer.from([0x00, 0xff, 0x7f, 0x31]), true],
    ]) {
      const echoed = once(client, "message");
      client.send(payload, { binary });
      assert.deepEqual(await echoed, [payload, binary]);
    }
    assert.equal(events.length, 3);

    const peer = [...wss.clients][0];
    const disconnected = once(peer, "close");
    client.close(1000);
    assert.equal((await disconnected)[0], 1000);
  }
);

test(
  "preserves sanitized policy errors during the handshake and refuses unexpected paths and protocols",
  { timeout: 5000 },
  async (t) => {
    let prepares = 0;
    const { url } = await makeGateway(t, (request) => {
      prepares++;
      assert.equal(new URL(request.url).pathname, "/v1/realtime");
      return Response.json(
        { error: { code: "fake_rate_limit" } },
        {
          status: 429,
          headers: { "Retry-After": "42", "Set-Cookie": "should-not-leak=1" },
        }
      );
    });

    const reply = await rejection(connect(t, `${url}/api/v1/realtime?model=openai%2Fgpt-realtime`));
    assert.equal(reply.status, 429);
    assert.equal(reply.headers["retry-after"], "42");
    assert.equal(reply.headers["set-cookie"], undefined);
    assert.deepEqual(JSON.parse(reply.body.toString()), { error: { code: "fake_rate_limit" } });

    const unsupported = await rejection(
      connect(t, `${url}/v1/realtime`, { protocols: ["not-realtime"] })
    );
    assert.equal(unsupported.status, 400);
    assert.equal((await rejection(connect(t, `${url}/v1/responses`))).status, 404);
    assert.equal(prepares, 1);
  }
);

test(
  "bounds the pending handshake and releases its capacity on client abort",
  { timeout: 5000 },
  async (t) => {
    let preparing;
    let aborted;
    const prepStarted = new Promise((resolve) => (preparing = resolve));
    const prepAborted = new Promise((resolve) => (aborted = resolve));
    const { url } = await makeGateway(
      t,
      (request) =>
        new Promise((resolve) => {
          preparing();
          request.signal.addEventListener(
            "abort",
            () => {
              resolve(undefined);
              aborted();
            },
            { once: true }
          );
        }),
      { maxSessions: 1, handshakeTimeoutMs: 2000 }
    );
    const address = `${url}/v1/realtime?model=fake`;
    const client = connect(t, address);
    await prepStarted;
    assert.equal((await rejection(connect(t, address))).status, 503);
    client.terminate();
    await Promise.race([
      prepAborted,
      new Promise((_, reject) => {
        const timer = setTimeout(
          () => reject(new Error("pending policy missed client cancellation")),
          1000
        );
        timer.unref();
      }),
    ]);
    const timedOut = await rejection(connect(t, address));
    assert.equal(timedOut.status, 504);
  }
);

test(
  "returns a fixed gateway error when the upstream rejects the upgrade",
  { timeout: 5000 },
  async (t) => {
    const upstream = createServer();
    upstream.on("upgrade", (_request, socket) => {
      socket.end("HTTP/1.1 401 Private provider details\r\nConnection: close\r\n\r\n");
    });
    const upstreamUrl = await listen(t, upstream);
    const { url } = await makeGateway(t, () => ({ connect: () => new WebSocket(upstreamUrl) }));
    const reply = await rejection(connect(t, `${url}/v1/realtime?model=fake`));
    assert.equal(reply.status, 502);
    assert.deepEqual(JSON.parse(reply.body.toString()), {
      error: { code: "realtime_upstream_failed", message: "Realtime upstream connection failed" },
    });
  }
);

test(
  "bounds the queue behind an asynchronous policy check and closes both peers",
  { timeout: 5000 },
  async (t) => {
    const upstream = new WebSocketServer({ port: 0, host: "127.0.0.1" });
    await once(upstream, "listening");
    t.after(() => upstream.close());
    const peers = once(upstream, "connection");
    let releasePolicy;
    const pendingPolicy = new Promise((resolve) => (releasePolicy = resolve));
    const { url } = await makeGateway(t, () => ({
      connect: () => new WebSocket(`ws://127.0.0.1:${upstream.address().port}`),
      inspectClientMessage: () => pendingPolicy,
    }));
    const client = connect(t, `${url}/api/v1/realtime?model=fake`);
    const opened = once(client, "open");
    const [peer] = await peers;
    const peerClosed = once(peer, "close");
    let forwarded = 0;
    peer.on("message", () => forwarded++);
    await opened;
    const closed = once(client, "close");
    // Small messages exhaust the entry limit even when well below the byte cap.
    for (let index = 0; index < 130; index++) client.send("x");
    assert.equal((await closed)[0], 1013);
    assert.equal((await peerClosed)[0], 1013);
    let dispatched = 0;
    releasePolicy(() => dispatched++);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(dispatched, 0);
    assert.equal(forwarded, 0);
  }
);

test("stops when bytes back up behind a slow upstream peer", { timeout: 5000 }, async (t) => {
  const upstream = new WebSocketServer({ port: 0, host: "127.0.0.1" });
  await once(upstream, "listening");
  t.after(() => upstream.close());
  const peers = once(upstream, "connection");
  const { url } = await makeGateway(t, () => ({
    connect: () => new WebSocket(`ws://127.0.0.1:${upstream.address().port}`),
  }));
  const client = connect(t, `${url}/v1/realtime?model=fake`);
  const opened = once(client, "open");
  const [peer] = await peers;
  peer.pause();
  t.after(() => peer.terminate());
  await opened;
  const closed = once(client, "close");
  const payload = Buffer.alloc(1024 * 1024);
  for (let index = 0; index < 12; index++) client.send(payload);
  assert.equal((await closed)[0], 1013);
});

test("rejects oversized messages and terminates the upstream", { timeout: 5000 }, async (t) => {
  const upstream = new WebSocketServer({ port: 0, host: "127.0.0.1" });
  await once(upstream, "listening");
  t.after(() => upstream.close());
  const peers = once(upstream, "connection");
  const { url } = await makeGateway(t, () => ({
    connect: () => new WebSocket(`ws://127.0.0.1:${upstream.address().port}`),
  }));
  const client = connect(t, `${url}/v1/realtime?model=fake`);
  const opened = once(client, "open");
  const [peer] = await peers;
  const peerClosed = once(peer, "close");
  await opened;
  const closed = once(client, "close");
  client.send(Buffer.alloc(2 * 1024 * 1024 + 1));
  assert.equal((await closed)[0], 1009);
  await peerClosed;
});
