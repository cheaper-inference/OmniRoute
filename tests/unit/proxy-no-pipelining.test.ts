// Through an HTTP proxy, a second request must not wait for a stream that is still open.
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import tls from "node:tls";
import type { AddressInfo } from "node:net";
import selfsigned from "selfsigned";
import { fetch as undiciFetch, Agent } from "undici";
import {
  clearDispatcherCache,
  createProxyDispatcher,
} from "../../open-sse/utils/proxyDispatcher.ts";
import { RELAY_POOL_AGENT_OPTIONS } from "../../open-sse/utils/proxyFetchTransportSupport.ts";

const pems = await selfsigned.generate([{ name: "commonName", value: "localhost" }], {
  keySize: 2048,
  extensions: [{ name: "subjectAltName", altNames: [{ type: 2, value: "localhost" }] }],
});
tls.setDefaultCACertificates([...tls.getCACertificates("default"), pems.cert]);

const listen = (server: net.Server) =>
  new Promise<number>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve((server.address() as AddressInfo).port))
  );

// An HTTP/1.1 upstream: /slow keeps its stream open, /fast answers at once.
const sockets = new Set<net.Socket>();
let releaseSlow = () => {};
const upstream = https.createServer({ key: pems.private, cert: pems.cert }, (req, res) => {
  req.resume();
  res.writeHead(200, { "content-type": "text/event-stream" });
  if (req.url !== "/slow") return res.end("data: fast\n\n");
  res.write("data: 1\n\n");
  releaseSlow = () => res.end();
});
const proxy = http.createServer();
proxy.on("connect", (req, client) => {
  const [host, port] = String(req.url).split(":");
  const server = net.connect(Number(port), host, () => {
    client.write("HTTP/1.1 200 OK\r\n\r\n");
    server.pipe(client);
    client.pipe(server);
  });
  sockets.add(server).add(client as net.Socket);
  server.on("error", () => client.destroy());
  client.on("error", () => server.destroy());
});
let connections = 0;
upstream.on("secureConnection", () => connections++);
const upstreamPort = await listen(upstream);
const proxyPort = await listen(proxy);

test.after(() => {
  clearDispatcherCache();
  for (const socket of sockets) socket.destroy();
  upstream.closeAllConnections();
  upstream.close();
  proxy.close();
});

async function secondWhileFirstStreams(dispatcher: unknown, origin: string) {
  const post = (path: string, signal?: AbortSignal) =>
    undiciFetch(`${origin}${path}`, {
      method: "POST",
      body: "{}",
      signal,
      dispatcher: dispatcher as Agent,
    });
  const first = await post("/slow");
  const reader = first.body!.getReader();
  await reader.read();
  try {
    const second = await post("/fast", AbortSignal.timeout(3000));
    return await second.text();
  } finally {
    releaseSlow();
    while (!(await reader.read()).done) {
      // drain the first stream
    }
  }
}

test("a second POST through an HTTP proxy does not wait for the first stream", async () => {
  const dispatcher = createProxyDispatcher(`http://127.0.0.1:${proxyPort}`);
  const text = await secondWhileFirstStreams(dispatcher, `https://localhost:${upstreamPort}`);
  assert.equal(text, "data: fast\n\n");
});

test("a second POST to an HTTP/1.1 relay does not wait for the first stream", async () => {
  const agent = new Agent(RELAY_POOL_AGENT_OPTIONS);
  try {
    const text = await secondWhileFirstStreams(agent, `https://localhost:${upstreamPort}`);
    assert.equal(text, "data: fast\n\n");
  } finally {
    await agent.destroy();
  }
});

// A request sent right after the last one can open one spare socket; after that they are reused.
test("sequential requests through an HTTP proxy still reuse their connections", async () => {
  clearDispatcherCache();
  const dispatcher = createProxyDispatcher(`http://127.0.0.1:${proxyPort}`) as unknown as Agent;
  connections = 0;
  for (let i = 0; i < 10; i++) {
    const url = `https://localhost:${upstreamPort}/fast`;
    await (await undiciFetch(url, { method: "POST", body: "{}", dispatcher })).text();
  }
  assert.ok(connections <= 2, `${connections} connections for 10 requests`);
});
