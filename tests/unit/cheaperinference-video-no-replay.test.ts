import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type net from "node:net";
import "../../open-sse/utils/proxyFetch.ts";
import { handleCheaperInferenceVideoGeneration } from "../../open-sse/handlers/videoGeneration/cheaperinferenceVideo.ts";
import { clearDispatcherCache } from "../../open-sse/utils/proxyDispatcher.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const PROXY_ENV_KEYS = [
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "ALL_PROXY",
  "http_proxy",
  "https_proxy",
  "all_proxy",
  "NO_PROXY",
  "no_proxy",
  "PROXY_STRICT_POST_REPLAY_ENABLED",
  "PROXY_AUTO_SELECT_ENABLED",
  "ENABLE_TLS_FINGERPRINT",
];

function isolateProxyEnv(t: { after(fn: () => void): void }) {
  const original = PROXY_ENV_KEYS.map((name) => [name, process.env[name]] as const);
  for (const name of PROXY_ENV_KEYS) delete process.env[name];
  process.env.PROXY_STRICT_POST_REPLAY_ENABLED = "false";
  process.env.PROXY_AUTO_SELECT_ENABLED = "false";
  t.after(() => {
    for (const [name, value] of original) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
}

test("a Cheaper Inference video POST is not replayed after the connection drops", async (t) => {
  isolateProxyEnv(t);
  let postsAccepted = 0;
  let bodyBytes = 0;
  const server = http.createServer((req) => {
    let bytes = 0;
    req.on("data", (chunk: Buffer) => {
      bytes += chunk.length;
    });
    req.on("end", () => {
      if (req.method === "POST") {
        postsAccepted += 1;
        bodyBytes += bytes;
      }
      // Accept the paid request, then drop the connection before responding.
      req.socket.destroy();
    });
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  t.after(async () => {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    clearDispatcherCache();
    resetDbInstance();
  });

  const { port } = server.address() as net.AddressInfo;
  // IPv4-mapped IPv6 reaches the same local listener without taking the
  // loopback direct-fetch shortcut, so the real replay policy runs.
  const endpoint = `http://[::ffff:127.0.0.1]:${port}/v1/videos/generations`;
  const result = await handleCheaperInferenceVideoGeneration({
    model: "seedance-2.5",
    provider: "cheaperinference",
    providerConfig: { baseUrl: endpoint, authHeader: "bearer" },
    body: { prompt: "a paper boat crossing a puddle", duration: 5 },
    credentials: { apiKey: "synthetic-ci-key" },
    log: null,
  });

  assert.equal(result.success, false);
  if (!result.success) assert.equal(result.status, 502);
  assert.ok(bodyBytes > 0, "server must have accepted the POST body before dropping");
  assert.equal(postsAccepted, 1, "the paid video POST must not be sent twice");
});
