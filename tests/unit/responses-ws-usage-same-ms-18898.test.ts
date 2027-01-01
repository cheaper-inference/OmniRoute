// #18898, for the Responses WebSocket: a usage row is skipped when one with the same millisecond,
// model, account, key and token counts exists. This transport writes the time the turn started, so
// two clients that start together leave one row. Each case runs the real proxy against the real
// internal route with the clock stopped: only the provider side is a stand-in.
import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const BRIDGE_SECRET = "responses-ws-same-ms-bridge-secret";
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-responses-ws-same-ms-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "responses-ws-same-ms-test-secret";
process.env.OMNIROUTE_WS_BRIDGE_SECRET = BRIDGE_SECRET;

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/internal/codex-responses-ws/route.ts");
const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");

const NOW = Date.UTC(2026, 5, 15, 12, 0, 0);
const MODEL = "gpt-5.5";

type Upstream = {
  send: () => void;
  close: () => void;
  onmessage: ((event: { data: string }) => void) | null;
  onerror: null;
  onclose: null;
};

/** A provider connection that answers every turn with one final event. */
function answering(event: Record<string, unknown>): () => Promise<Upstream> {
  return async () => {
    const upstream: Upstream = {
      send() {
        setImmediate(() => upstream.onmessage?.({ data: JSON.stringify(event) }));
      },
      close() {},
      onmessage: null,
      onerror: null,
      onclose: null,
    };
    return upstream;
  };
}

const completed = answering({
  type: "response.completed",
  response: {
    id: "resp_1",
    model: MODEL,
    status: "completed",
    usage: { input_tokens: 10, output_tokens: 20, total_tokens: 30 },
  },
});
const failed = answering({
  type: "response.failed",
  response: {
    id: "resp_1",
    model: MODEL,
    status: "failed",
    error: { code: "server_error", message: "try again" },
  },
});
const unreachable = async (): Promise<Upstream> => {
  throw new Error("connect refused");
};

type UsageRow = {
  model: string;
  success: number;
  tokens_input: number;
  tokens_output: number;
  timestamp: string;
  api_key_id: string | null;
};

let connectionId = "";
let rows: () => UsageRow[];
let callLogs: () => number;

test.before(async () => {
  const connection = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex",
    accessToken: "provider-test-token",
    testStatus: "active",
  });
  connectionId = String(connection.id);
  const db = getDbInstance();
  rows = () =>
    db
      .prepare(
        "SELECT model, success, tokens_input, tokens_output, timestamp, api_key_id FROM usage_history"
      )
      .all() as UsageRow[];
  callLogs = () => (db.prepare("SELECT COUNT(*) AS n FROM call_logs").get() as { n: number }).n;
});

test.beforeEach(() => {
  getDbInstance().exec("DELETE FROM usage_history; DELETE FROM call_logs;");
  mock.timers.enable({ apis: ["Date"], now: NOW });
});

test.afterEach(() => mock.timers.reset());

test.after(async () => {
  await closeCallLogSaves();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

/** Runs one request per client, each on its own socket, and returns how many records were sent. */
async function run(
  wsFactory: () => Promise<Upstream>,
  clients: number,
  apiKey: string | null,
  gapMs = 0
): Promise<number> {
  let sent = 0;
  let saved = 0;
  const fetchImpl = async (input: URL, init: RequestInit) => {
    const body = JSON.parse(String(init.body));
    if (body.action === "prepare") {
      return Response.json({
        ok: true,
        upstreamUrl: "wss://chatgpt.com/backend-api/codex/responses",
        headers: {},
        connectionId,
        provider: "codex",
        model: MODEL,
        response: { ...body.response, model: MODEL, stream: undefined },
      });
    }
    if (body.action === "log") sent += 1;
    const response = await POST(new Request(input, init));
    if (body.action === "log") {
      assert.equal(response.status, 200, await response.clone().text());
      saved += 1;
    }
    return response;
  };

  const server = http.createServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: BRIDGE_SECRET,
    fetchImpl: fetchImpl as typeof fetch,
    wsFactory,
  });
  server.on("upgrade", async (req, socket, head) => {
    if (!(await proxy.handleUpgrade(req, socket, head)) && !socket.destroyed) socket.destroy();
  });

  const settled = async (records: number) => {
    const deadline = performance.now() + 10_000;
    while (saved < records && performance.now() < deadline) await sleep(5);
  };

  const query = apiKey ? `?api_key=${apiKey}` : "";
  const sockets = Array.from(
    { length: clients },
    () => new WebSocket(`ws://127.0.0.1:${port}/api/v1/responses${query}`)
  );
  try {
    await Promise.all(
      sockets.map(
        (socket) =>
          new Promise((resolve, reject) => {
            socket.addEventListener("open", resolve, { once: true });
            socket.addEventListener("error", reject, { once: true });
          })
      )
    );
    for (const [index, socket] of sockets.entries()) {
      if (index > 0) mock.timers.tick(gapMs);
      socket.send(JSON.stringify({ type: "response.create", model: MODEL, input: "hello" }));
      if (gapMs > 0) await settled(index + 1);
    }
    await settled(clients);
    // Long enough for a second record of the same turn to arrive, if the proxy sent one.
    await sleep(100);
    assert.equal(saved, sent);
    return sent;
  } finally {
    for (const socket of sockets) socket.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

const CASES = [
  { name: "complete answers", upstream: completed, success: 1, tokens: [10, 20] },
  { name: "answers that fail", upstream: failed, success: 0, tokens: [0, 0] },
  { name: "a provider that cannot be reached", upstream: unreachable, success: 0, tokens: [0, 0] },
];

for (const { name, upstream, success, tokens } of CASES) {
  for (const withKey of [true, false]) {
    const caller = withKey ? "with an API key" : "without an API key";

    test(`one WebSocket request leaves one record and one usage row: ${name}, ${caller}`, async () => {
      const key = withKey ? await createApiKey("WebSocket key", "test") : null;
      assert.equal(await run(upstream, 1, key?.key ?? null), 1);
      assert.equal(rows().length, 1);
      assert.equal(callLogs(), 1);
    });

    test(`two WebSocket clients in the same millisecond keep both usage rows: ${name}, ${caller}`, async () => {
      const key = withKey ? await createApiKey("WebSocket key", "test") : null;
      assert.equal(await run(upstream, 2, key?.key ?? null), 2);
      assert.equal(callLogs(), 2);

      const saved = rows();
      for (const row of saved) {
        assert.equal(row.timestamp, new Date(NOW).toISOString());
        assert.equal(row.success, success);
        assert.deepEqual([row.tokens_input, row.tokens_output], tokens);
        assert.equal(row.api_key_id, key?.id ?? null);
      }
      assert.equal(saved.length, 2);
    });
  }
}

test("two WebSocket clients one millisecond apart keep both usage rows", async () => {
  assert.equal(await run(completed, 2, null, 1), 2);
  assert.deepEqual(
    rows()
      .map((row) => Date.parse(row.timestamp) - NOW)
      .sort(),
    [0, 1]
  );
});
