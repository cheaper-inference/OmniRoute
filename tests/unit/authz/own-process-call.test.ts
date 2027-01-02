/**
 * A call from the server to one of its own management routes needs the internal mark, which the app
 * adds by itself. These tests cover how the server tells its own calls from those of a program on
 * the same machine, and that a request path means the same thing to the authz tier and to the
 * router.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import http from "node:http";
import net from "node:net";
import type { AddressInfo } from "node:net";
import { networkInterfaces } from "node:os";
import { promisify } from "node:util";

const peerStamp = await import("../../../scripts/dev/peer-stamp.mjs");
const headerNames = await import("../../../src/server/authz/headers.ts");
const selfHop = await import("../../../open-sse/utils/selfHop.ts");
const { classifyRoute } = await import("../../../src/server/authz/classify.ts");
const { isLoopbackRequest, isPrivateLanRequest } =
  await import("../../../src/server/authz/peerContext.ts");
const { getRequestPeerLocality } = await import("../../../src/shared/utils/apiAuth.ts");
const bridge = await import("../../../src/lib/apiBridgeServer.ts");

type SeenHeaders = Record<string, string | string[] | undefined>;

const TOKEN = "own-process-call-token";
const previousToken = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
process.env.OMNIROUTE_PEER_STAMP_TOKEN = TOKEN;
peerStamp.trackOwnConnections();

let seen: SeenHeaders = {};
const server = http.createServer(
  peerStamp.wrapRequestListenerWithPeerStamp(
    (req: http.IncomingMessage, res: http.ServerResponse) => {
      seen = { ...req.headers };
      res.end("ok");
    }
  )
);
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = (server.address() as AddressInfo).port;

test.after(() => {
  server.closeAllConnections();
  server.close();
  if (previousToken === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  else process.env.OMNIROUTE_PEER_STAMP_TOKEN = previousToken;
});

function contextFor(path: string, headers: SeenHeaders = seen) {
  const request = new Request("http://localhost" + path, {
    headers: headers as Record<string, string>,
  });
  return { request, classification: classifyRoute(path), requestId: "test" } as never;
}

const MANAGEMENT_PATH = "/api/settings";

test("a call the server sends to itself is not a local caller for the management tier", async () => {
  const viaHttp = () => callFromThisProcess(port);
  const viaFetch = () => fetch("http://127.0.0.1:" + port + "/").then((res) => res.text());

  for (const call of [viaHttp, viaFetch]) {
    seen = {};
    await call();
    assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|1", call.name);
    assert.equal(isLoopbackRequest(contextFor(MANAGEMENT_PATH)), false, call.name);
    assert.equal(isPrivateLanRequest(contextFor(MANAGEMENT_PATH)), false, call.name);
    assert.equal(getRequestPeerLocality(contextFor(MANAGEMENT_PATH)["request"]), "remote");
  }
});

test("the client API keeps its verdict: it is authorized by key, not by locality", async () => {
  await fetch("http://127.0.0.1:" + port + "/").then((res) => res.text());
  assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|1");
  assert.equal(isLoopbackRequest(contextFor("/v1/chat/completions")), true);
});

/** One GET from another program, optionally from a given local port. */
async function callFromAnotherProgram(targetPort: number, path = "/", localPort?: number) {
  const script = `require("node:http")
    .get(JSON.parse(process.env.TARGET), (res) => res.resume())`;
  const target = { host: "127.0.0.1", port: targetPort, path, localPort, agent: false };
  await promisify(execFile)(process.execPath, ["-e", script], {
    env: { ...process.env, NODE_OPTIONS: "", TARGET: JSON.stringify(target) },
  });
}

/** A GET of this process on a connection of its own. */
function callFromThisProcess(
  targetPort: number,
  { path = "/", localPort, headers }: http.RequestOptions = {}
) {
  return new Promise<void>((resolve, reject) => {
    const options = { host: "127.0.0.1", port: targetPort, path, localPort, headers, agent: false };
    http
      .get(options, (res) => {
        res.resume();
        res.on("end", resolve);
      })
      .on("error", reject);
  });
}

async function listenOnLoopback(listener: net.Server): Promise<number> {
  await new Promise<void>((resolve) => listener.listen(0, "127.0.0.1", resolve));
  return (listener.address() as AddressInfo).port;
}

test("a program on this machine is still a local caller", async () => {
  await callFromAnotherProgram(port);
  assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|0");
  assert.equal(isLoopbackRequest(contextFor(MANAGEMENT_PATH)), true);
});

test("a call of the app's own code to its own route stays local, and the mark is not passed on", async () => {
  const url = "http://127.0.0.1:" + port + "/";
  await fetch(url, { headers: selfHop.internalCallHeaders(url) }).then((res) => res.text());
  assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|0");
  assert.equal(seen[selfHop.INTERNAL_CALL_HEADER], undefined);
  assert.equal(isLoopbackRequest(contextFor(MANAGEMENT_PATH)), true);

  await fetch(url, { headers: { [selfHop.INTERNAL_CALL_HEADER]: "0".repeat(64) } }).then((res) =>
    res.text()
  );
  assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|1", "a wrong token vouches nothing");
});

test("the internal call token is only given to an address of this machine", () => {
  for (const url of [
    "http://127.0.0.1:20128",
    "http://localhost:20128/api",
    "http://[::1]:20128",
  ]) {
    assert.equal(typeof selfHop.internalCallHeaders(url)[selfHop.INTERNAL_CALL_HEADER], "string");
  }
  for (const url of ["https://omniroute.example", "http://203.0.113.20:20128", "not a url"]) {
    assert.deepEqual(selfHop.internalCallHeaders(url), {});
  }
  // OMNIROUTE_BASE_URL may name this machine by its address in the local network.
  for (const { address, family } of Object.values(networkInterfaces()).flat()) {
    if (address.startsWith("fe80:")) continue;
    const host = family === "IPv6" ? `[${address}]` : address;
    const headers = selfHop.internalCallHeaders(`http://${host}:20128`);
    assert.equal(typeof headers[selfHop.INTERNAL_CALL_HEADER], "string", host);
  }
  assert.equal(selfHop.INTERNAL_CALL_HEADER, peerStamp.INTERNAL_CALL_HEADER);
  assert.equal(
    selfHop.internalCallHeaders("http://127.0.0.1")[selfHop.INTERNAL_CALL_HEADER],
    peerStamp.internalCallToken()
  );
});

test("a request is recognized after the socket that sent it was closed", async () => {
  seen = {};
  const accepted = new Promise<net.Socket>((resolve) => server.once("connection", resolve));
  const client = net.connect(port, "127.0.0.1");
  await new Promise<void>((resolve) => client.once("connect", resolve));
  const remote = await accepted;
  const { remoteAddress, remotePort, localPort } = remote;
  const peer = { remoteAddress, remotePort, localPort };
  const closed = new Promise<void>((resolve) => client.once("close", () => resolve()));
  client.destroy();
  await closed;
  assert.equal(peerStamp.isOwnConnection(peer), true);
  assert.equal(peerStamp.isOwnConnection({ ...peer, remoteAddress: "203.0.113.9" }), false);
  assert.equal(peerStamp.isOwnConnection({ ...peer, remotePort: 1 }), false);
});

test("a program that shares a local port with a connection of the server is a local caller", async () => {
  // The system gives the same local port to two programs that connect to different ports.
  const other = net.createServer((socket) => socket.on("error", () => {}));
  const otherPort = await listenOnLoopback(other);
  const free = net.createServer();
  const localPort = await listenOnLoopback(free);
  await new Promise((resolve) => free.close(resolve));
  const busy = net.connect({ host: "127.0.0.1", port: otherPort, localPort });
  try {
    await new Promise<void>((resolve, reject) => {
      busy.once("connect", resolve).once("error", reject);
    });
    seen = {};
    await callFromAnotherProgram(port, "/", localPort);
    assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|0");
    assert.equal(isLoopbackRequest(contextFor(MANAGEMENT_PATH)), true);
  } finally {
    busy.destroy();
    other.close();
  }
});

test("two connections of the server that share a local port are both remembered", async () => {
  const other = net.createServer((socket) => socket.on("error", () => {}));
  const otherPort = await listenOnLoopback(other);
  const free = net.createServer();
  const localPort = await listenOnLoopback(free);
  await new Promise((resolve) => free.close(resolve));
  const connectTo = async (target: number) => {
    const socket = net.connect({ host: "127.0.0.1", port: target, localPort });
    await new Promise<void>((resolve, reject) => {
      socket.once("connect", resolve).once("error", reject);
    });
    return socket;
  };
  const sockets = [await connectTo(port), await connectTo(otherPort)];
  try {
    const peer = { remoteAddress: "127.0.0.1", remotePort: localPort };
    assert.equal(peerStamp.isOwnConnection({ ...peer, localPort: port }), true);
    assert.equal(peerStamp.isOwnConnection({ ...peer, localPort: otherPort }), true);
    assert.equal(peerStamp.isOwnConnection({ ...peer, localPort: 1 }), false);
  } finally {
    for (const socket of sockets) socket.destroy();
    other.close();
  }
});

test("the address of a container bridge has to match only the local port", async () => {
  const own = Symbol.for("omniroute.ownConnections");
  const connections = (globalThis as unknown as Record<symbol, Map<number, Set<object>>>)[own];
  const peer = { remoteAddress: "172.17.0.1", remotePort: 2, localPort: port };
  try {
    connections.set(2, new Set([{ address: "172.17.0.2", targetPort: 8080 }]));
    assert.equal(peerStamp.isOwnConnection(peer), true);
    connections.set(2, new Set([{ address: "127.0.0.1", targetPort: 8080 }]));
    assert.equal(peerStamp.isOwnConnection(peer), false, "a loopback call never leaves loopback");
  } finally {
    connections.delete(2);
  }
});

test("the API bridge tells the dashboard when its client is the server itself", async () => {
  const api = bridge.createApiBridgeServer(port);
  const apiPort = await listenOnLoopback(api);
  const path = "/v1/models";
  try {
    await callFromThisProcess(apiPort, { path });
    assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|1");

    const headers = selfHop.internalCallHeaders("http://127.0.0.1:" + apiPort);
    await callFromThisProcess(apiPort, { path, headers });
    assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|0", "the internal mark passes on");

    await callFromAnotherProgram(apiPort, path);
    assert.equal(seen[headerNames.OWN_PROCESS_HEADER], TOKEN + "|0");
    assert.equal(seen[selfHop.INTERNAL_CALL_HEADER], undefined);
  } finally {
    api.closeAllConnections();
    api.close();
  }
});

test("the headers only the authz pipeline writes never enter with a request", () => {
  assert.ok(peerStamp.SERVER_OWNED_HEADERS.includes(headerNames.AUTHZ_HEADER_OWN_PROCESS_CALL));
  assert.equal(peerStamp.OWN_PROCESS_HEADER, headerNames.OWN_PROCESS_HEADER);
  const sent = [...peerStamp.SERVER_OWNED_HEADERS, peerStamp.OWN_PROCESS_HEADER];
  const req = {
    headers: Object.fromEntries(sent.map((name: string) => [name, "sent"])) as SeenHeaders,
    socket: { remoteAddress: "203.0.113.9", remotePort: 40000 },
  };
  peerStamp.stampPeerIp(req);
  for (const name of sent.slice(0, -1)) assert.equal(req.headers[name], undefined, name);
  assert.equal(req.headers[peerStamp.OWN_PROCESS_HEADER], TOKEN + "|0");
});

test("a path with a dot segment is answered with 400 before it reaches the app", async () => {
  const status = (path: string) =>
    new Promise<number | undefined>((resolve, reject) => {
      http
        .get({ host: "127.0.0.1", port, path }, (res) => {
          res.resume();
          res.on("end", () => resolve(res.statusCode));
        })
        .on("error", reject);
    });
  for (const path of ["/v1/../v1/models", "/v1/%2e%2e/v1/models", "/v1/./models"]) {
    assert.equal(await status(path), 400, path);
  }
  for (const path of ["/v1/models/a..b", "/v1/models?q=../x", "/.well-known/agent.json"]) {
    assert.equal(await status(path), 200, path);
  }
  const samples = ["/a/..", "/a/%252e%252e/b", "/a%2f..%2fb", "/a\\..\\b", "/a...b/c", "/%zz", "/"];
  for (const path of samples) {
    assert.equal(peerStamp.hasDotSegment(path), bridge.hasDotSegment(path), path);
  }
});

test("the catch-all rewrites have a fixed destination", async () => {
  // Checks the caller itself: tests/unit/prometheus-metrics.test.ts.
  const checksItself = new Set(["/api/metrics"]);
  const { pathToRegexp } = await import("next/dist/compiled/path-to-regexp/index.js");
  const { existsSync } = await import("node:fs");
  const { config } = await import("../../../src/proxy.ts");
  const { default: nextConfig } = await import("../../../next.config.mjs");
  const matchers = config.matcher.map(
    // Next keeps only the source of the expression, so letter case counts (see src/proxy.ts).
    (matcher: string) => new RegExp(pathToRegexp(matcher, [], { strict: true }).source)
  );
  const rewrites = (await nextConfig.rewrites()) as { source: string; destination: string }[];
  const outside = rewrites.filter(({ source }) => {
    const sample = source.replace("/:path*", "/a/b");
    return !matchers.some((matcher: RegExp) => matcher.test(sample));
  });
  assert.ok(outside.length > 0);
  for (const { source, destination } of outside) {
    assert.doesNotMatch(destination, /[:*(]/, source);
    if (checksItself.has(destination)) continue;
    assert.equal(existsSync(new URL("../../../src/app" + destination, import.meta.url)), false);
  }
});
