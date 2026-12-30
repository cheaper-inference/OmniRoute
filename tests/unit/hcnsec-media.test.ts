import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-hcnsec-media-"));
process.env.DATA_DIR = dataDir;
process.env.APP_LOG_TO_FILE = "false";
process.env.REQUIRE_API_KEY = "false";
// The cold unified catalog can take longer than its request budget on shared runners.
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { flushPayloadTraffic } = await import("../../src/lib/db/proxyTraffic.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { GET: discoverModels } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { GET: listEmbeddings, POST: embed } =
  await import("../../src/app/api/v1/embeddings/route.ts");
const { POST: speak } = await import("../../src/app/api/v1/audio/speech/route.ts");

const gateway = "https://api.hcnsec.cn/v1";
const apiKey = "hcnsec-test-key";
const embeddingId = "Qwen3-Embedding-8B";
const speechId = "stepaudio-2.5-tts";
const audio = new Uint8Array([73, 68, 51, 4]);
const vector = [0.1, 0.2];
let connectionId: string;

test.before(async () => {
  await updateSettings({ hideAutoCombos: true });
  const connection = await createProviderConnection({
    provider: "hcnsec",
    authType: "apikey",
    apiKey,
    name: "HCNSec test connection",
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof connection.id === "string");
  connectionId = connection.id;
});

test.after(async () => {
  try {
    assert.ok(await waitForCallLogSaves(5000), "call logs should finish before resetting SQLite");
  } finally {
    flushPayloadTraffic();
    resetDbInstance();
    rmSync(dataDir, { recursive: true, force: true });
  }
});

function post(path: string, body: Record<string, unknown>) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("HCNSec discovers models with the saved connection's bearer key", async (t) => {
  const modelIds = ["auto", embeddingId, speechId];
  const upstream = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ data: modelIds.map((id) => ({ id, object: "model" })) })
  );
  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );

  assert.equal(response.status, 200, await response.clone().text());
  const payload = await response.json();
  assert.equal(payload.source, "api");
  assert.equal(payload.connectionId, connectionId);
  assert.deepEqual(payload.models.map((model: { id: string }) => model.id).sort(), modelIds.sort());
  assert.equal(upstream.mock.callCount(), 1);
  const [url, init] = upstream.mock.calls[0].arguments;
  assert.equal(String(url), `${gateway}/models`);
  assert.equal(init?.method, "GET");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${apiKey}`);
});

test("the embedding catalog advertises HCNSec and its model works with the saved key", async (t) => {
  const catalog = await listEmbeddings();
  assert.equal(catalog.status, 200);
  const { data } = await catalog.json();
  assert.ok(
    data.some((model: { id: string }) => model.id === `hcnsec/${embeddingId}`),
    "expected hcnsec/Qwen3-Embedding-8B in the embedding catalog"
  );

  const upstream = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({
      object: "list",
      model: embeddingId,
      data: [{ object: "embedding", embedding: vector, index: 0 }],
    })
  );
  const response = await embed(
    post("/v1/embeddings", {
      model: `hcnsec/${embeddingId}`,
      input: "hello",
    })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual((await response.json()).data[0].embedding, vector);
  assert.equal(upstream.mock.callCount(), 1);
  const [url, init] = upstream.mock.calls[0].arguments;
  assert.equal(String(url), `${gateway}/embeddings`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${apiKey}`);
  const body = JSON.parse(String(init?.body));
  assert.equal(body.model, embeddingId);
  assert.equal(body.input, "hello");
});

test("HCNSec speech uses the StepAudio default voice unless the caller supplies one", async (t) => {
  const upstream = t.mock.method(
    globalThis,
    "fetch",
    async (..._args: Parameters<typeof fetch>) =>
      new Response(audio, { headers: { "content-type": "audio/mpeg" } })
  );
  const requestBody = { model: `hcnsec/${speechId}`, input: "hello" };
  const defaultVoiceResponse = await speak(post("/v1/audio/speech", requestBody));
  assert.equal(defaultVoiceResponse.status, 200, await defaultVoiceResponse.clone().text());
  assert.equal(defaultVoiceResponse.headers.get("content-type"), "audio/mpeg");
  assert.deepEqual(new Uint8Array(await defaultVoiceResponse.arrayBuffer()), audio);
  const explicitVoiceResponse = await speak(
    post("/v1/audio/speech", {
      ...requestBody,
      voice: "wenrounvsheng",
    })
  );
  assert.equal(explicitVoiceResponse.status, 200, await explicitVoiceResponse.clone().text());
  await explicitVoiceResponse.arrayBuffer();

  assert.equal(upstream.mock.callCount(), 2);
  for (const {
    arguments: [url, init],
  } of upstream.mock.calls) {
    assert.equal(String(url), `${gateway}/audio/speech`);
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${apiKey}`);
  }
  assert.deepEqual(
    upstream.mock.calls.map(({ arguments: [, init] }) => JSON.parse(String(init?.body))),
    ["cixingnansheng", "wenrounvsheng"].map((voice) => ({
      model: speechId,
      input: "hello",
      voice,
      response_format: "mp3",
      speed: 1,
    }))
  );
});
