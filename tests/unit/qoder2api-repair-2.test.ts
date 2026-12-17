// PR #22670 review round 2: the connect-time guard only runs on the ordinary direct route. When a
// proxy, TLS impersonation or the explicit direct-fetch context carries the qoder2api request, the
// executor (and the gateway health check) must resolve the gateway name first and refuse it when
// any answer is a cloud-metadata address, or when the name cannot be resolved (fail closed, as a
// local configuration error). Loopback / LAN gateways and other executors are unaffected.
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import type { AddressInfo } from "node:net";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "qoder2api-repair-2-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";
// Short fetch-start budget: a base build that dials the metadata address must fail fast.
process.env.FETCH_TIMEOUT_MS = "800";
for (const name of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy"]) {
  delete process.env[name];
}
delete process.env.NO_PROXY;
delete process.env.no_proxy;
delete process.env.TLS_FINGERPRINT_PROVIDERS;

const core = await import("../../src/lib/db/core.ts");
const { Qoder2apiExecutor } = await import("../../open-sse/executors/qoder2api.ts");
const { runWithProxyContext, runWithDirectFetchContext, setTlsClientForTest } =
  await import("../../open-sse/utils/proxyFetch.ts");
const { dispatchGuarded } = await import("../../open-sse/executors/dispatchPin.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

const PAT = "pt-qoder2api-repair-2-fixture";
const ON = { qoder2apiMode: "passthrough" };
const CONFIG_INVALID = "qoder2api_config_invalid";
const METADATA_HOST = "gateway.qoder2api.test";
const UNRESOLVABLE_HOST = "missing.qoder2api.test";
const LAN_HOST = "lan.qoder2api.test";
// Own name for the other-executor control, so no proxy tunnel kept alive by an earlier test is reused.
const OTHER_HOST = "other-provider.qoder2api.test";
const METADATA = { address: "169.254.169.254", family: 4 };
const LOOPBACK = { address: "127.0.0.1", family: 4 };
const STUBBED = new Set([METADATA_HOST, UNRESOLVABLE_HOST, LAN_HOST, OTHER_HOST]);

/**
 * Answer the metadata address for METADATA_HOST, ENOTFOUND for UNRESOLVABLE_HOST and loopback for
 * LAN_HOST, on both the callback and the promise lookup; every other name keeps the real resolver.
 */
function stubGatewayDns() {
  const originalLookup = dns.lookup;
  const originalPromiseLookup = dns.promises.lookup;
  const lookups: string[] = [];
  const notFound = (hostname: string) =>
    Object.assign(new Error(`getaddrinfo ENOTFOUND ${hostname}`), { code: "ENOTFOUND" });
  (dns as { lookup: unknown }).lookup = (
    hostname: string,
    options: unknown,
    callback: (err: Error | null, address?: unknown, family?: number) => void
  ) => {
    if (!STUBBED.has(hostname)) {
      return (originalLookup as (...args: unknown[]) => void)(hostname, options, callback);
    }
    lookups.push(hostname);
    if (hostname === UNRESOLVABLE_HOST) return callback(notFound(hostname));
    const answer = hostname === LAN_HOST ? LOOPBACK : METADATA;
    if ((options as { all?: boolean } | null)?.all) callback(null, [answer]);
    else callback(null, answer.address, answer.family);
  };
  (dns.promises as { lookup: unknown }).lookup = async (hostname: string, options?: unknown) => {
    if (!STUBBED.has(hostname)) {
      return (originalPromiseLookup as (...args: unknown[]) => unknown)(hostname, options);
    }
    lookups.push(hostname);
    if (hostname === UNRESOLVABLE_HOST) throw notFound(hostname);
    return [hostname === LAN_HOST ? LOOPBACK : METADATA];
  };
  return {
    lookups: () => lookups.slice(),
    restore: () => {
      (dns as { lookup: unknown }).lookup = originalLookup;
      (dns.promises as { lookup: unknown }).lookup = originalPromiseLookup;
    },
  };
}

// One listener plays both the gateway and an HTTP proxy: an absolute-form request (plain-http
// forward proxying) or a CONNECT is recorded under `proxied` and answered by the listener itself,
// standing in for a proxy that resolved the gateway name on its own.
const sockets = new Set<net.Socket>();
const seen: string[] = [];
const proxied: string[] = [];
const server = http.createServer((req, res) => {
  req.resume();
  req.on("end", () => {
    const url = req.url || "";
    if (/^https?:\/\//.test(url)) proxied.push(new URL(url).host);
    seen.push(url);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      url.endsWith("/v1/models")
        ? '{"object":"list","data":[]}'
        : '{"choices":[{"message":{"role":"assistant","content":"ok"}}]}'
    );
  });
});
server.on("connection", (socket) => {
  sockets.add(socket);
  socket.on("close", () => sockets.delete(socket));
});
server.on("connect", (req, clientSocket: net.Socket, head) => {
  proxied.push(req.url || "");
  const upstream = net.connect(port, "127.0.0.1", () => {
    clientSocket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
    upstream.write(head);
    upstream.pipe(clientSocket);
    clientSocket.pipe(upstream);
  });
  sockets.add(upstream);
  upstream.on("close", () => sockets.delete(upstream));
  upstream.on("error", () => clientSocket.destroy());
  clientSocket.on("error", () => upstream.destroy());
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = (server.address() as AddressInfo).port;
const origin = `http://127.0.0.1:${port}`;
const proxyConfig = { type: "http", host: "127.0.0.1", port };

const savedUrl = process.env.QODER2API_URL;
test.afterEach(() => {
  if (savedUrl === undefined) delete process.env.QODER2API_URL;
  else process.env.QODER2API_URL = savedUrl;
  seen.length = 0;
  proxied.length = 0;
});

test.after(() => {
  for (const socket of sockets) socket.destroy();
  server.close();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const credentials = { apiKey: PAT, providerSpecificData: ON };
const run = () =>
  new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials,
  });

async function assertConfigRefusal(result: Awaited<ReturnType<typeof run>>) {
  assert.equal(result.response.status, 500);
  const body = (await result.response.json()) as { error?: { code?: string } };
  assert.equal(body.error?.code, CONFIG_INVALID, "a local configuration error, never a cooldown");
}

test("proxy route: a gateway name that resolves to a cloud-metadata address is refused before dispatch", async () => {
  process.env.QODER2API_URL = `http://${METADATA_HOST}:${port}`;
  const stub = stubGatewayDns();
  try {
    const result = await runWithProxyContext(proxyConfig, run);
    await assertConfigRefusal(result);
  } finally {
    stub.restore();
  }
  assert.ok(stub.lookups().includes(METADATA_HOST), "the executor resolved the name itself");
  assert.deepEqual(proxied, [], "nothing was handed to the proxy");
  assert.deepEqual(seen, [], "nothing reached the gateway");
});

test("proxy route: a gateway name that cannot be resolved fails closed", async () => {
  process.env.QODER2API_URL = `http://${UNRESOLVABLE_HOST}:${port}`;
  const stub = stubGatewayDns();
  try {
    const result = await runWithProxyContext(proxyConfig, run);
    await assertConfigRefusal(result);
  } finally {
    stub.restore();
  }
  assert.deepEqual(proxied, [], "nothing was handed to the proxy");
});

test("proxy route: a loopback gateway still answers", async () => {
  process.env.QODER2API_URL = origin;
  const result = await runWithProxyContext(proxyConfig, run);
  assert.equal(result.response.status, 200);
  assert.deepEqual(seen, ["/v1/chat/completions"]);
});

test("proxy route: a gateway name that resolves to a LAN/loopback address still goes through the proxy", async () => {
  process.env.QODER2API_URL = `http://${LAN_HOST}:${port}`;
  const stub = stubGatewayDns();
  let status: number;
  try {
    status = (await runWithProxyContext(proxyConfig, run)).response.status;
  } finally {
    stub.restore();
  }
  assert.equal(status, 200);
  assert.deepEqual(proxied, [`${LAN_HOST}:${port}`], "the proxy carried it, as before");
});

test("TLS impersonation route: a metadata answer is refused before the TLS client is used", async () => {
  process.env.QODER2API_URL = `http://${METADATA_HOST}:${port}`;
  const previous = process.env.ENABLE_TLS_FINGERPRINT;
  process.env.ENABLE_TLS_FINGERPRINT = "true";
  const tlsCalls: string[] = [];
  setTlsClientForTest({
    available: true,
    fetch: async (url: string) => {
      tlsCalls.push(url);
      return Response.json({ choices: [{ message: { role: "assistant", content: "tls" } }] });
    },
  });
  const stub = stubGatewayDns();
  try {
    const result = await run();
    await assertConfigRefusal(result);
  } finally {
    stub.restore();
    setTlsClientForTest(null);
    if (previous === undefined) delete process.env.ENABLE_TLS_FINGERPRINT;
    else process.env.ENABLE_TLS_FINGERPRINT = previous;
  }
  assert.deepEqual(tlsCalls, [], "the TLS client never carried the request");
});

test("explicit direct-fetch context: a metadata answer is refused before the native fetch dials it", async () => {
  process.env.QODER2API_URL = `http://${METADATA_HOST}:${port}`;
  const stub = stubGatewayDns();
  try {
    const result = await runWithDirectFetchContext(run);
    await assertConfigRefusal(result);
  } finally {
    stub.restore();
  }
  assert.deepEqual(seen, []);
});

test("explicit direct-fetch context: a loopback gateway still answers", async () => {
  process.env.QODER2API_URL = origin;
  const result = await runWithDirectFetchContext(run);
  assert.equal(result.response.status, 200);
});

test("gateway health check through a proxy fails closed on a name it cannot resolve", async () => {
  process.env.QODER2API_URL = `http://${UNRESOLVABLE_HOST}:${port}`;
  const stub = stubGatewayDns();
  try {
    const result = (await runWithProxyContext(proxyConfig, () =>
      validateProviderApiKey({ provider: "qoder", apiKey: PAT, providerSpecificData: ON })
    )) as { valid: boolean; error?: string };
    assert.equal(result.valid, false, JSON.stringify(result));
  } finally {
    stub.restore();
  }
  assert.deepEqual(proxied, [], "the gateway key was never handed to the proxy");
  assert.deepEqual(seen, []);
});

test("other executors keep the shared guard: no pre-resolution on a proxy route", async () => {
  const stub = stubGatewayDns();
  let response: Response;
  try {
    response = await runWithProxyContext(proxyConfig, () =>
      dispatchGuarded(
        "openai",
        `http://${OTHER_HOST}:${port}/v1/chat/completions`,
        { method: "POST", body: "{}", headers: { "Content-Type": "application/json" } },
        { providerSpecificData: { baseUrl: `http://${OTHER_HOST}:${port}` } }
      )
    );
  } finally {
    stub.restore();
  }
  assert.equal(response.status, 200);
  assert.deepEqual(stub.lookups(), [], "the shared dispatch path made no lookup of its own");
  assert.deepEqual(proxied, [`${OTHER_HOST}:${port}`], "the proxy carried it, as before");
});
