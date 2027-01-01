import assert from "node:assert/strict";
import test from "node:test";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const offline = installOfflineCatalogNetwork();
const h = await createChatPipelineHarness("minimax-h3-failure-log");
const generations = await import("../../src/app/api/v1/images/generations/route.ts");
const edits = await import("../../src/app/api/v1/images/edits/route.ts");
const { _setEgressProbeForTests, clearEgressCache } = await import("../../src/lib/proxyEgress.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");

const model = "minimax/MiniMax-H3-Image";
const prompt = "a private prompt about a lake";
type LogRow = {
  status: number;
  path: string;
  provider: string;
  connection_id: string;
  api_key_id: string;
  error_summary: string | null;
};
let sent = 0;
let respond: () => Response = () => Response.json({});
let key: string;
let keyId: string;
let connectionId: string;

test.before(async () => {
  _setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0, success: true }));
  await h.resetStorage();
  process.env.REQUIRE_API_KEY = "true";
  offline.activate();
  const connection = await h.seedConnection("minimax");
  assert.ok(connection);
  connectionId = String(connection.id);
  const created = await h.seedApiKey({ allowedConnections: [connectionId] });
  key = String(created.key);
  keyId = String(created.id);
  invalidateDbCache();
  globalThis.fetch = async () => {
    sent += 1;
    return respond();
  };
});
test.beforeEach(() => {
  sent = 0;
  h.core.getDbInstance().prepare("DELETE FROM call_logs").run();
});
test.after(async () => {
  try {
    await h.callLogsDb.waitForCallLogSaves(10000);
    clearEgressCache();
    _setEgressProbeForTests(null);
    await h.cleanup();
  } finally {
    await offline.restore();
  }
});

async function post(
  body: Record<string, unknown>,
  {
    route = generations,
    headers = {},
  }: { route?: typeof generations | typeof edits; headers?: Record<string, string> } = {}
) {
  const path = route === edits ? "edits" : "generations";
  const response = await route.POST(
    h.buildRequest({
      url: `http://localhost/v1/images/${path}`,
      body: { model, prompt, ...body },
      authKey: key,
      headers,
    })
  );
  return { status: response.status, text: await response.text() };
}

async function logged(): Promise<LogRow[]> {
  assert.ok(await h.callLogsDb.waitForCallLogSaves(10000));
  return h.core.getDbInstance().prepare<LogRow>("SELECT * FROM call_logs").all();
}

function assertAttributed(rows: LogRow[], status: number, path: string) {
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, status);
  assert.equal(rows[0].path, path);
  assert.equal(rows[0].provider, "minimax");
  assert.equal(rows[0].connection_id, connectionId);
  assert.equal(rows[0].api_key_id, keyId);
  assert.ok(!JSON.stringify(rows[0]).includes("private prompt"));
}

const refused = () => Response.json({ error: { message: "quota (2067)" } }, { status: 402 });

test("a refused H3 generation leaves one request log row", async () => {
  respond = refused;
  assert.equal((await post({})).status, 402);
  const rows = await logged();
  assertAttributed(rows, 402, "/v1/images/generations");
  assert.match(String(rows[0].error_summary), /quota exhausted/);
});

test("a refused H3 edit is logged under the edits route", async () => {
  respond = refused;
  const images = [{ image_url: "https://cdn.example.org/one.png" }];
  assert.equal((await post({ images }, { route: edits })).status, 402);
  assertAttributed(await logged(), 402, "/v1/images/edits");
});

test("a connection lost after dispatch is logged, since MiniMax may have billed it", async () => {
  respond = () => {
    throw new TypeError("fetch failed");
  };
  assert.equal((await post({})).status, 502);
  assert.equal(sent, 1);
  assertAttributed(await logged(), 502, "/v1/images/generations");
});

test("a stream that ends without any image is logged as a failure", async () => {
  respond = () =>
    new Response(
      'event: image_generation.partial_failed\ndata: {"type":"image_generation.partial_failed","image_index":0,"error":{"code":"1027","message":"unsafe"}}\n\n' +
        'event: error\ndata: {"type":"error","error":{"message":"unsafe (1027)","http_code":"422"}}\n\n',
      { headers: { "content-type": "text/event-stream" } }
    );
  assert.equal((await post({ stream: true })).status, 200);
  assertAttributed(await logged(), 422, "/v1/images/generations");
});

test("a repeated request id is refused before dispatch and is not logged as an attempt", async () => {
  const headers = { "x-request-id": "same-operation" };
  respond = refused;
  await post({}, { headers });
  assert.equal((await post({}, { headers })).status, 409);
  assert.equal(sent, 1);
  assert.equal((await logged()).length, 1);
});

test("a delivered image still leaves a single successful row", async () => {
  respond = () => Response.json({ created: 1, data: [{ url: "https://cdn.example.org/a.jpg" }] });
  assert.equal((await post({})).status, 200);
  assertAttributed(await logged(), 200, "/v1/images/generations");
});
