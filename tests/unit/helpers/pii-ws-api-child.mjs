import http from "node:http";
import { resetDbInstance } from "../../../src/lib/db/core.ts";
import { clearAllFeatureFlagOverrides } from "../../../src/lib/db/featureFlags.ts";
import { setPiiSettings } from "../../../src/lib/db/piiSettings.ts";
import { createProviderConnection } from "../../../src/lib/db/providers.ts";
import { POST } from "../../../src/app/api/internal/codex-responses-ws/route.ts";
import { clearCodexWsLeasesForTest } from "../../../src/sse/services/codexWsLease.ts";
import { getLiveTokenVaultCount } from "../../../src/lib/pii/tokenVault.ts";

clearAllFeatureFlagOverrides();
setPiiSettings({ enabledTypes: ["email"], customPatterns: [] });
await createProviderConnection({
  provider: "codex",
  authType: "oauth",
  name: "isolated WebSocket fixture",
  accessToken: ["synthetic", "oauth", "fixture"].join("-"),
  isActive: true,
  testStatus: "active",
  providerSpecificData: { codexFingerprintMode: "off" },
  maxConcurrent: Number(process.env.FIXTURE_CONCURRENCY || 1),
});

const actions = [];
const histories = [];
const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/state") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ actions, histories, liveVaults: getLiveTokenVaultCount() }));
      return;
    }
    const cancellation = new AbortController();
    // Registered before the body is read: "close" fires once, so a listener
    // added after the upload finished can never observe a mid-upload disconnect.
    req.on("close", () => {
      if (!req.complete) cancellation.abort();
    });
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const text = Buffer.concat(chunks).toString("utf8");
    const body = JSON.parse(text);
    actions.push(body.action);
    if (body.action === "log") histories.push(body);
    const response = await POST(
      new Request("http://omniroute.local/api/internal/codex-responses-ws", {
        method: "POST",
        headers: req.headers,
        body: text,
        signal: cancellation.signal,
      })
    );
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  } catch {
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: { code: "fixture_failure" } }));
  }
});
server.listen(0, "127.0.0.1", () => {
  process.send({ ready: true, port: server.address().port, pid: process.pid });
});
process.on("message", (message) => {
  if (message?.action !== "stop") return;
  // Undici keeps idle keep-alive sockets open; close() alone would wait for them.
  server.closeAllConnections?.();
  server.close(() => {
    clearCodexWsLeasesForTest();
    clearAllFeatureFlagOverrides();
    resetDbInstance();
    // Disconnect only after the ack is flushed; disconnecting synchronously can
    // drop the queued IPC message and time out the parent.
    process.send({ stopped: true, liveVaults: getLiveTokenVaultCount() }, () =>
      process.disconnect()
    );
  });
});
