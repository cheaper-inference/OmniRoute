// The Codex Responses WebSocket bridge answers `prepare` for a non-Codex model with
// `transport: "http"`, so the proxy serves that turn through the HTTP Responses pipeline
// (see tests/unit/responses-ws-proxy-http-pipeline.test.mjs for the proxy side).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-ws-http-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "codex-ws-http-transport-secret";
process.env.OMNIROUTE_WS_BRIDGE_SECRET = "codex-ws-http-bridge-secret";

const coreDb = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const route = await import("../../src/app/api/internal/codex-responses-ws/route.ts");

type PrepareBody = { ok?: boolean; transport?: string; error?: { code?: string } };

function prepare(apiKey: string, model: string): Promise<Response> {
  return route.POST(
    new Request("http://localhost/api/internal/codex-responses-ws", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-ws-bridge-secret": process.env.OMNIROUTE_WS_BRIDGE_SECRET as string,
      },
      body: JSON.stringify({
        action: "prepare",
        requestUrl: `/api/v1/responses?api_key=${encodeURIComponent(apiKey)}`,
        response: { model },
      }),
    })
  );
}

test.after(() => {
  apiKeysDb.resetApiKeyState();
  coreDb.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("prepare for a non-Codex model answers transport http and takes no Codex lease", async () => {
  const key = await apiKeysDb.createApiKey("WS http transport", "machine-ws-http-a");
  const response = await prepare(key.key, "openai/gpt-4o");
  const body = (await response.json()) as PrepareBody & { provider?: string; leaseId?: string };
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.transport, "http");
  assert.equal(body.provider, "openai");
  assert.equal(body.leaseId, undefined);
});

test("a Codex model still goes down the Codex path (no http transport)", async () => {
  const key = await apiKeysDb.createApiKey("WS codex", "machine-ws-http-b");
  const response = await prepare(key.key, "gpt-5.5");
  const body = (await response.json()) as PrepareBody;
  // No Codex OAuth connection exists here, so the Codex path fails on credentials, not on transport.
  assert.equal(body.transport, undefined);
  assert.equal(body.error?.code, "codex_credentials_unavailable");
});

test("a key policy still rejects a non-Codex model before the http transport is chosen", async () => {
  const key = await apiKeysDb.createApiKey("WS restricted", "machine-ws-http-c");
  await apiKeysDb.updateApiKeyPermissions(key.id, { allowedModels: ["gpt-5.5"] });
  const response = await prepare(key.key, "openai/gpt-4o");
  assert.equal(response.status, 403);
});

test("a quota-share combo keeps its 426 http-fallback answer", async () => {
  await combosDb.createCombo({
    name: "ws-quota-combo",
    strategy: "quota-share",
    models: ["openai/gpt-4o"],
  });
  const key = await apiKeysDb.createApiKey("WS quota", "machine-ws-http-d");
  const response = await prepare(key.key, "ws-quota-combo");
  const body = (await response.json()) as PrepareBody;
  assert.equal(response.status, 426);
  assert.equal(body.error?.code, "responses_websocket_http_fallback");
});
