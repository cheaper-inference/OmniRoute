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
