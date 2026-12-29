import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import https from "node:https";
import http2 from "node:http2";
import net from "node:net";
import tls from "node:tls";
import { once } from "node:events";
import selfsigned from "selfsigned";
import { fetch, type Dispatcher } from "undici";
import { useDirectMockHosts } from "../helpers/directMockHosts.ts";
import {
  clearDispatcherCache,
  createProxyDispatcher,
  getDedicatedCodexImageDispatcher,
  getDedicatedCodexImageProxyDispatcher,
  getDefaultDispatcher,
  getDispatcherOptions,
  getRetryDispatcher,
  getProxyRetryDispatcher,
} from "../../open-sse/utils/proxyDispatcher.ts";

const flag = "OMNIROUTE_UPSTREAM_HTTP2_ENABLED";
const hostFlag = "OMNIROUTE_UPSTREAM_HTTP2_DISABLED_HOSTS";
const HOST_PIN_FIXTURE_TIMEOUT_MS = 30_000;
const originalFlag = process.env[flag];
const originalCa = tls.getCACertificates("default");
const sockets = new Set<net.Socket>();
const sessions = new Set<http2.ServerHttp2Session>();
const dispatchers = new Set<Dispatcher>();
const proxyProtocols: string[] = [];
const proxyServerNames: tls.TLSSocket["servername"][] = [];
const proxyAuth = `Basic ${Buffer.from("test:password").toString("base64")}`;
let upstream: http2.Http2SecureServer;
let plainProxy: http.Server;
let secureProxy: https.Server;
let socksProxy: net.Server;
let upstreamUrl: string;

function trackSockets(server: net.Server): void {
  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.once("close", () => sockets.delete(socket));
    socket.on("error", () => {});
  });
}

async function listen(server: net.Server): Promise<number> {
  trackSockets(server);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return (server.address() as net.AddressInfo).port;
}

function tunnel(server: http.Server | https.Server): void {
  server.on("connect", (req, socket, head) => {
    if (req.headers["proxy-authorization"] !== proxyAuth) {
      socket.end("HTTP/1.1 407 Proxy Authentication Required\r\n\r\n");
      return;
    }
    const target = net.connect((upstream.address() as net.AddressInfo).port, "127.0.0.1");
    sockets.add(target);
    target.once("close", () => sockets.delete(target));
    target.on("error", () => socket.destroy());
    socket.on("error", () => target.destroy());
    socket.once("close", () => target.destroy());
    target.once("connect", () => {
      socket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
      if (head.length) target.write(head);
      socket.pipe(target).pipe(socket);
    });
  });
}

function createSocksProxy(): net.Server {
  return net.createServer((socket) => {
    let buffer = Buffer.alloc(0);
    let greeted = false;
    const onData = (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (!greeted) {
        if (buffer.length < 2 || buffer.length < 2 + buffer[1]) return;
        buffer = buffer.subarray(2 + buffer[1]);
        greeted = true;
        socket.write(Buffer.from([5, 0]));
      }
      if (buffer.length < 10) return;
      assert.deepEqual([...buffer.subarray(0, 4)], [5, 1, 0, 1]);
      const target = net.connect(buffer.readUInt16BE(8), "127.0.0.1");
      sockets.add(target);
      target.once("close", () => sockets.delete(target));
      target.on("error", () => socket.destroy());
      socket.once("close", () => target.destroy());
      socket.removeListener("data", onData);
      target.once("connect", () => {
        socket.write(Buffer.from([5, 0, 0, 1, 127, 0, 0, 1, 0, 0]));
        if (buffer.length > 10) target.write(buffer.subarray(10));
        socket.pipe(target).pipe(socket);
      });
    };
    socket.on("data", onData);
  });
}

test.before(async () => {
  const pems = await selfsigned.generate([{ name: "commonName", value: "localhost" }], {
    keySize: 2048,
    algorithm: "sha256",
    extensions: [
      {
        name: "subjectAltName",
        altNames: [
          { type: 7, ip: "127.0.0.1" },
          { type: 7, ip: "::1" },
          { type: 2, value: "localhost" },
        ],
      },
    ],
  });
  tls.setDefaultCACertificates([...originalCa, pems.cert]);
  const loopbackTls = { key: pems.private, cert: pems.cert };
  upstream = http2.createSecureServer({ ...loopbackTls, allowHTTP1: true });
  upstream.on("session", (session) => {
    sessions.add(session);
    session.once("close", () => sessions.delete(session));
    session.on("error", () => {});
  });
  upstream.on("request", (req, res) => {
    let bytes = 0;
    req.on("data", (chunk: Buffer) => {
      bytes += chunk.length;
    });
    req.on("end", () => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ protocol: req.httpVersion, bytes }));
    });
  });
  upstreamUrl = `https://127.0.0.1:${await listen(upstream)}/upload`;
  plainProxy = http.createServer();
  secureProxy = https.createServer(loopbackTls);
  secureProxy.on("secureConnection", (socket) => {
    proxyProtocols.push(socket.alpnProtocol || "");
    proxyServerNames.push(socket.servername);
  });
  tunnel(plainProxy);
  tunnel(secureProxy);
  await listen(plainProxy);
  await listen(secureProxy);
  socksProxy = createSocksProxy();
  await listen(socksProxy);
  process.env[flag] = "false";
  clearDispatcherCache();
});

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  await Promise.all([...dispatchers].map((dispatcher) => dispatcher.destroy()));
  clearDispatcherCache();
  for (const session of sessions) session.destroy();
  for (const socket of sockets) socket.destroy();
  await Promise.all(
    [upstream, plainProxy, secureProxy, socksProxy]
      .filter(Boolean)
      .map((server) => new Promise<void>((resolve) => server.close(() => resolve())))
  );
  tls.setDefaultCACertificates(originalCa);
  if (originalFlag === undefined) delete process.env[flag];
  else process.env[flag] = originalFlag;
});

async function request(dispatcher: Dispatcher, size = 0): Promise<void> {
  dispatchers.add(dispatcher);
  const response = await fetch(upstreamUrl, {
    dispatcher,
    method: "POST",
    body: Buffer.alloc(size, "x"),
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { protocol: "1.1", bytes: size });
}

async function fetchFixture(
  dispatcher: Dispatcher,
  { method, headers, signal }: Pick<RequestInit, "method" | "headers" | "signal"> = {}
): Promise<Response> {
  const upstreamResponse = await fetch(upstreamUrl, {
    dispatcher,
    method,
    headers: [...new Headers(headers)],
    signal: signal ?? AbortSignal.timeout(HOST_PIN_FIXTURE_TIMEOUT_MS),
  });
  return new Response(await upstreamResponse.arrayBuffer(), {
    headers: [...upstreamResponse.headers],
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
  });
}

test("#15313: HTTP/1.1 is negotiated on direct, local-egress and retry paths", async () => {
  await request(getDefaultDispatcher(), 4 * 1024 * 1024);
  await request(getDefaultDispatcher("host.docker.internal"));
  await request(getRetryDispatcher());
  await request(getRetryDispatcher("host.docker.internal"));
});

test("HTTP and HTTPS proxies retain authentication and family pinning on initial and retry paths", async () => {
  for (const [scheme, server] of [
    ["http", plainProxy],
    ["https", secureProxy],
  ] as const) {
    const url = `${scheme}://test:password@127.0.0.1:${(server.address() as net.AddressInfo).port}?family=ipv4`;
    const dispatcher = createProxyDispatcher(url);
    await request(dispatcher, 4 * 1024 * 1024);
    await Promise.all(Array.from({ length: 5 }, () => request(dispatcher, 128 * 1024)));
    await request(getProxyRetryDispatcher(url));
  }
  assert.ok(proxyProtocols.length >= 2);
  assert.ok(proxyProtocols.every((protocol) => protocol === "http/1.1"));
  assert.ok(proxyServerNames.every((servername) => !servername));
});

test("HTTPS proxies send DNS SNI and verify IP certificate identity", async () => {
  const dnsUrl = `https://test:password@localhost:${(secureProxy.address() as net.AddressInfo).port}?family=ipv4`;
  await request(createProxyDispatcher(dnsUrl));
  assert.equal(proxyServerNames.at(-1), "localhost");

  const pems = await selfsigned.generate([{ name: "commonName", value: "dns-only-proxy.test" }], {
    keySize: 2048,
    algorithm: "sha256",
    extensions: [{ name: "subjectAltName", altNames: [{ type: 2, value: "dns-only-proxy.test" }] }],
  });
  const trusted = tls.getCACertificates("default");
  const wrongIdentity = https.createServer({ key: pems.private, cert: pems.cert });
  tunnel(wrongIdentity);
  const port = await listen(wrongIdentity);
  const dispatcher = createProxyDispatcher(`https://test:password@127.0.0.1:${port}`);
  try {
    tls.setDefaultCACertificates([...trusted, pems.cert]);
    await assert.rejects(
      fetch(upstreamUrl, { dispatcher, signal: AbortSignal.timeout(5000) }),
      (error: Error & { cause?: { cause?: { code?: string } } }) =>
        error.cause?.cause?.code === "ERR_TLS_CERT_ALTNAME_INVALID"
    );
  } finally {
    tls.setDefaultCACertificates(trusted);
    await dispatcher.destroy();
    await new Promise<void>((resolve) => wrongIdentity.close(() => resolve()));
  }
});

test("HTTPS proxies omit SNI and verify identity for bracketed IPv6 literals", async (context) => {
  const port = (secureProxy.address() as net.AddressInfo).port;
  const connectTls = tls.connect;
  let verifiedHost: string | undefined;
  context.mock.method(tls, "connect", (options: tls.ConnectionOptions) => {
    if (options.host !== "::1") return connectTls(options);

    // Route TCP through the IPv4 fixture so the TLS check also runs on IPv4-only hosts.
    // Keep the original TLS options and delegate certificate identity verification.
    const transport = net.connect(Number(options.port), "127.0.0.1");
    const verify = options.checkServerIdentity ?? tls.checkServerIdentity;
    try {
      return connectTls({
        ...options,
        socket: transport,
        checkServerIdentity(host, certificate) {
          verifiedHost = host;
          return verify(host, certificate);
        },
      });
    } catch (error) {
      transport.destroy();
      throw error;
    }
  });
  const [[socket]] = await Promise.all([
    once(secureProxy, "secureConnection") as Promise<[tls.TLSSocket]>,
    request(createProxyDispatcher(`https://test:password@[::1]:${port}?family=ipv6`)),
  ]);
  assert.ok(!socket.servername);
  assert.equal(verifiedHost, "::1");
});

test("relay pool and fresh-socket retry honor the startup opt-out", async () => {
  const { default: proxyFetch, runWithProxyContext } =
    await import("../../open-sse/utils/proxyFetch.ts");
  for (const retry of [false, true]) {
    let attempts = 0;
    const response = await runWithProxyContext(
      { type: "vercel", host: "relay.test", relayAuth: "test-only" },
      () =>
        proxyFetch(
          "https://upstream.test/upload",
          { method: "POST" },
          {
            undiciFetch: async (_input, init) => {
              const dispatcher = init?.dispatcher as Dispatcher;
              dispatchers.add(dispatcher);
              if (retry && attempts++ === 0)
                throw Object.assign(new Error("test reset"), { code: "UND_ERR_SOCKET" });
              return fetchFixture(dispatcher, init);
            },
          }
        )
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { protocol: "1.1", bytes: 0 });
    if (retry) assert.equal(attempts, 2);
  }
});

test("SOCKS5 initial and retry TLS connectors honor the opt-out", async () => {
  const url = `socks5://127.0.0.1:${(socksProxy.address() as net.AddressInfo).port}?family=ipv4`;
  await request(createProxyDispatcher(url));
  await request(getProxyRetryDispatcher(url));
});

test("default dispatchers still negotiate HTTP/2 when the flag is unset", async () => {
  delete process.env[flag];
  clearDispatcherCache();
  try {
    const proxyUrl = `http://test:password@127.0.0.1:${(plainProxy.address() as net.AddressInfo).port}`;
    for (const dispatcher of [getDefaultDispatcher(), createProxyDispatcher(proxyUrl)]) {
      dispatchers.add(dispatcher);
      const response = await fetch(upstreamUrl, { dispatcher, signal: AbortSignal.timeout(5000) });
      assert.deepEqual(await response.json(), { protocol: "2.0", bytes: 0 });
    }
  } finally {
    process.env[flag] = "false";
    clearDispatcherCache();
  }
});

test("dedicated Codex image dispatchers stay on HTTP/1.1 while upstream HTTP/2 is enabled", async () => {
  delete process.env[flag];
  clearDispatcherCache();
  try {
    const proxyUrl = (server: net.Server, scheme: string, auth = "test:password@") =>
      `${scheme}://${auth}127.0.0.1:${(server.address() as net.AddressInfo).port}`;
    await request(getDedicatedCodexImageDispatcher(120_000), 1024);
    for (const url of [
      proxyUrl(plainProxy, "http"),
      proxyUrl(secureProxy, "https"),
      proxyUrl(socksProxy, "socks5", ""),
    ]) {
      await request(getDedicatedCodexImageProxyDispatcher(url, 120_000), 1024);
    }
  } finally {
    process.env[flag] = "false";
    clearDispatcherCache();
  }
});

test("HTTP/1.1 host rules match DNS labels and respect the global HTTP/2 switch", () => {
  const options = (hostname: string, hosts?: string, global?: string) =>
    getDispatcherOptions(hostname, { [hostFlag]: hosts, [flag]: global });
  assert.equal(options("amr-link.open-design.ai").allowH2, false);
  assert.equal(options("amr-link.open-design.ai", "none").allowH2, true);
  assert.equal(options("amr-link.open-design.ai", "").allowH2, true);
  assert.equal(options("amr-link.open-design.ai", "edge.test").allowH2, true);
  const hostList = " OTHER.test , EDGE.test. ";
  const pinned = options("api.edge.test.", hostList);
  assert.equal(pinned.allowH2, false);
  assert.equal(pinned.connect?.allowH2, false);
  assert.equal(options("other.test", hostList).allowH2, false);
  assert.equal(options("notedge.test", hostList).allowH2, true);
  assert.equal(options("notedge.test", "*").allowH2, false);
  assert.equal(options("notedge.test", "none", "false").allowH2, false);
});

function configureDirectHostPin(t: test.TestContext): void {
  const config = {
    [flag]: "true",
    [hostFlag]: "edge.test",
    ENABLE_TLS_FINGERPRINT: "false",
    PROXY_STRICT_POST_REPLAY_ENABLED: "true",
  };
  for (const [key, value] of Object.entries(config)) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  useDirectMockHosts(t, "api.edge.test", "notedge.test");
  clearDispatcherCache();
  t.after(clearDispatcherCache);
}

test("direct host pin selects HTTP/1.1 on the first attempt and the fresh retry", async (t) => {
  configureDirectHostPin(t);
  const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
  for (const [host, protocol] of [
    ["notedge.test", "2.0"],
    ["api.edge.test", "1.1"],
  ]) {
    const protocols: string[] = [];
    const attempts: Dispatcher[] = [];
    const response = await proxyFetch(
      `https://${host}/upload`,
      {},
      {
        undiciFetch: async (_input, init) => {
          const dispatcher = init?.dispatcher as Dispatcher;
          dispatchers.add(dispatcher);
          attempts.push(dispatcher);
          const upstreamResponse = await fetchFixture(dispatcher);
          const data = (await upstreamResponse.json()) as { protocol: string };
          protocols.push(data.protocol);
          if (attempts.length === 1) {
            throw new TypeError("fetch failed", { cause: new Error("socket closed") });
          }
          return new Response("recovered");
        },
        nativeFetch: async () => assert.fail("direct retry reached native fallback"),
      }
    );
    assert.equal(await response.text(), "recovered");
    assert.deepEqual(protocols, [protocol, protocol], host);
    assert.notEqual(attempts[0], attempts[1]);
  }
});

test("a direct request with connect-time validation honors the host pin", async (t) => {
  configureDirectHostPin(t);
  const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
  const options: RequestInit & { connectGuard: "block-metadata" } = {
    connectGuard: "block-metadata",
  };
  const response = await proxyFetch("https://api.edge.test/upload", options, {
    undiciFetch: async (_input, init) => {
      const dispatcher = init?.dispatcher as Dispatcher;
      dispatchers.add(dispatcher);
      return fetchFixture(dispatcher);
    },
  });
  assert.deepEqual(await response.json(), { protocol: "1.1", bytes: 0 });
});

test("host pin does not replay a POST after an ambiguous transport failure", async (t) => {
  configureDirectHostPin(t);
  const { proxyFetch } = await import("../../open-sse/utils/proxyFetch.ts");
  const failure = new TypeError("fetch failed", {
    cause: Object.assign(new Error("stream reset"), { code: "ERR_HTTP2_STREAM_ERROR" }),
  });
  let attempts = 0;
  await assert.rejects(
    proxyFetch(
      "https://api.edge.test/upload",
      { method: "POST", body: "test" },
      {
        undiciFetch: async () => {
          attempts++;
          throw failure;
        },
        nativeFetch: async () => assert.fail("ambiguous POST reached native fallback"),
      }
    ),
    (error) => error === failure
  );
  assert.equal(attempts, 1);
});

test("opt-out does not disable TLS certificate validation", async () => {
  tls.setDefaultCACertificates(originalCa);
  clearDispatcherCache();
  try {
    for (const dispatcher of [
      getDefaultDispatcher(),
      createProxyDispatcher(
        `http://test:password@127.0.0.1:${(plainProxy.address() as net.AddressInfo).port}`
      ),
    ]) {
      dispatchers.add(dispatcher);
      await assert.rejects(
        fetch(upstreamUrl, { dispatcher, signal: AbortSignal.timeout(5000) }),
        (error: Error & { cause?: { code?: string } }) =>
          error.cause?.code === "DEPTH_ZERO_SELF_SIGNED_CERT"
      );
    }
  } finally {
    clearDispatcherCache();
  }
});
