import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import {
  publishAntigravityGoBridgeEndpoint,
  sendViaAntigravityGoBridge,
} from "../../open-sse/utils/antigravityGoTlsClient.ts";

async function listen(t: TestContext, handler: http.RequestListener): Promise<number> {
  const server = http.createServer(handler);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.closeAllConnections();
    return new Promise<void>((resolve) => server.close(() => resolve()));
  });
  const address = server.address();
  assert.ok(address && typeof address === "object");
  return address.port;
}

test("the loopback bridge bypasses Node's environment HTTP proxy", async (t) => {
  let bridgeRequests = 0;
  const bridgePort = await listen(t, (req, res) => {
    bridgeRequests++;
    req.resume();
    res.end('{"status":200,"headers":[]}\nbridge response');
  });
  let proxyRequests = 0;
  const proxyPort = await listen(t, (req, res) => {
    proxyRequests++;
    req.resume();
    res.writeHead(502).end();
  });

  const env = {
    NODE_USE_ENV_PROXY: "1",
    HTTP_PROXY: `http://127.0.0.1:${proxyPort}`,
    http_proxy: undefined,
    NO_PROXY: "",
    no_proxy: undefined,
  };
  for (const [key, value] of Object.entries(env)) {
    const previous = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  t.after(http.setGlobalProxyFromEnv());
  t.after(publishAntigravityGoBridgeEndpoint({ port: bridgePort, token: "fixture-token" }));

  const response = await sendViaAntigravityGoBridge(
    { url: "https://example.test", method: "POST", headers: [] },
    Buffer.from("{}"),
    AbortSignal.timeout(5000)
  );

  assert.equal(await response?.text(), "bridge response");
  assert.equal(bridgeRequests, 1);
  assert.equal(proxyRequests, 0);
});

test("bridge rejects unsupported statuses and invalid status text without throwing from a socket callback", async (t) => {
  const metadata = [{ status: 101 }, { status: 600 }, { status: 200, statusText: "bad\nreason" }];
  let index = 0;
  const port = await listen(t, (req, res) => {
    req.resume();
    const meta = metadata[index++] ?? { status: 200 };
    res.end(JSON.stringify(meta) + "\nfixture body");
  });
  t.after(publishAntigravityGoBridgeEndpoint({ port, token: "fixture-token" }));

  const send = () =>
    sendViaAntigravityGoBridge({ url: "https://example.test", method: "POST", headers: [] }, null);

  for (const meta of metadata) {
    let timer: NodeJS.Timeout | undefined;
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error("Bridge did not settle the request")), 5000);
    });
    try {
      await assert.rejects(
        Promise.race([send(), deadline]),
        { code: "ERR_ENCODE_META", isPreSend: false },
        JSON.stringify(meta)
      );
    } finally {
      clearTimeout(timer);
    }
  }

  const response = await send();
  assert.equal(await response?.text(), "fixture body");
});

test("a connection error after an upstream redirect is not treated as pre-send", async (t) => {
  // F6: a 302 to a POST followed by a refused connection must not let the wrapper replay the
  // POST through the default fetch. The bridge marks such failures with afterResponse.
  const payloads = [
    { code: "ECONNREFUSED", message: "Connection refused", afterResponse: true },
    { code: "ECONNREFUSED", message: "Connection refused" },
  ];
  let index = 0;
  const port = await listen(t, (req, res) => {
    req.resume();
    const payload = payloads[index++];
    res.writeHead(502, { "Content-Type": "application/json" }).end(JSON.stringify(payload));
  });
  t.after(publishAntigravityGoBridgeEndpoint({ port, token: "fixture-token" }));

  const send = () =>
    sendViaAntigravityGoBridge(
      { url: "https://example.test", method: "POST", headers: [] },
      Buffer.from("{}"),
      AbortSignal.timeout(5000)
    );

  await assert.rejects(send(), { code: "ECONNREFUSED", isPreSend: false });
  await assert.rejects(send(), { code: "ECONNREFUSED", isPreSend: true });
});
