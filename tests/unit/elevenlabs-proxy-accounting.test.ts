/**
 * Native ElevenLabs proxy routes: every successful paid upstream call debits the calling key's
 * budget and writes one usage row, by default. OMNIROUTE_ELEVENLABS_ACCOUNTING=0 opts out.
 * Characters come from the `character-cost` header, seconds (speech-to-text) from the response.
 * A call with no measurable quantity or no price row is recorded unpriced, so the key's budget
 * fails closed for the period instead of letting paid traffic through for free.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-elevenlabs-proxy-accounting-")
);
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "synthetic-elevenlabs-accounting-full-secret";

const core = await import("../../src/lib/db/core.ts");
const readCache = await import("../../src/lib/db/readCache.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { updatePricing } = await import("../../src/lib/db/settings.ts");
const costRules = await import("../../src/domain/costRules.ts");
const ttsRoute = await import("../../src/app/api/v1/text-to-speech/[voiceId]/route.ts");
const sttRoute = await import("../../src/app/api/v1/speech-to-text/route.ts");
const planRoute = await import("../../src/app/api/v1/music/plan/route.ts");
const voicesRoute = await import("../../src/app/api/v1/voices/route.ts");
const { proxyElevenLabsRequest } = await import("../../src/app/api/v1/_shared/elevenLabsProxy.ts");

const originalFetch = globalThis.fetch;
const FLAG = "OMNIROUTE_ELEVENLABS_ACCOUNTING";
const CHAR_RATE = 0.001; // USD per character
const SECOND_RATE = 0.002; // USD per second

test.beforeEach(async () => {
  costRules.resetCostData();
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await core.ensureDbInitialized();
  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_connections (id, provider, auth_type, is_active, api_key, created_at, updated_at)
       VALUES ('el-full', 'elevenlabs', 'apikey', 1, 'test-elevenlabs-key', ?, ?)`
    )
    .run(now, now);
  readCache.invalidateDbCache("connections");
  await updatePricing({
    elevenlabs: {
      "text-to-speech": { input_cost_per_character: CHAR_RATE },
      "speech-to-text": { input_cost_per_second: SECOND_RATE },
    },
  });
  delete process.env[FLAG];
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  delete process.env[FLAG];
});

test.after(() => {
  globalThis.fetch = originalFetch;
  apiKeysDb.resetApiKeyState();
  costRules.resetCostData();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function stubUpstream(status: number, body: BodyInit, headers: Record<string, string> = {}) {
  const calls: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    calls.push(String(url));
    return new Response(status === 200 ? body : "upstream failed", { status, headers });
  }) as typeof fetch;
  return calls;
}
const audio = (characterCost?: number) =>
  characterCost === undefined
    ? { "content-type": "audio/mpeg" }
    : { "content-type": "audio/mpeg", "character-cost": String(characterCost) };

async function newKey(dailyLimitUsd: number) {
  const key = await apiKeysDb.createApiKey("EL full key", "machine-el-full");
  costRules.setBudget(key.id, { dailyLimitUsd });
  apiKeysDb.clearApiKeyCaches();
  return key;
}

const auth = (key: string) => ({ Authorization: `Bearer ${key}` });

function speak(key: string) {
  return ttsRoute.POST(
    new Request("http://localhost/v1/text-to-speech/voice_1", {
      method: "POST",
      headers: { ...auth(key), "Content-Type": "application/json" },
      body: JSON.stringify({ text: "hello" }),
    }),
    { params: Promise.resolve({ voiceId: "voice_1" }) }
  );
}

function transcribe(key: string) {
  const form = new FormData();
  form.set("model_id", "scribe_v1");
  form.set("file", new Blob(["audio"], { type: "audio/wav" }), "a.wav");
  return sttRoute.POST(
    new Request("http://localhost/v1/speech-to-text", {
      method: "POST",
      headers: auth(key),
      body: form,
    })
  );
}

async function settle() {
  for (let i = 0; i < 50; i++) await new Promise((resolve) => setImmediate(resolve));
}

function usageRows(keyId: string) {
  return core
    .getDbInstance()
    .prepare("SELECT * FROM usage_history WHERE api_key_id = ?")
    .all(keyId) as Array<Record<string, unknown>>;
}

test("by default a successful text-to-speech call writes one usage row and debits the budget", async () => {
  const key = await newKey(10);
  stubUpstream(200, "audio-bytes", audio(120));

  const response = await speak(key.key);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "audio-bytes");
  await settle();

  assert.equal(usageRows(key.id).length, 1);
  const spent = costRules.getCostSummary(key.id).totalCostToday;
  assert.ok(Math.abs(spent - 120 * CHAR_RATE) < 1e-9, `expected ${120 * CHAR_RATE}, got ${spent}`);
});

test("the next call is refused with 429 once recorded spend reaches the budget", async () => {
  const key = await newKey(0.1);
  const calls = stubUpstream(200, "audio-bytes", audio(120)); // $0.12 > $0.10

  assert.equal((await speak(key.key)).status, 200);
  await settle();
  const second = await speak(key.key);

  assert.equal(second.status, 429);
  assert.equal(calls.length, 1, "the over-budget call must not reach upstream");
});

test("speech-to-text is priced by the audio seconds in the response", async () => {
  const key = await newKey(10);
  stubUpstream(
    200,
    JSON.stringify({
      text: "hi",
      words: [{ text: "hi", start: 0, end: 30 }],
      audio_duration_secs: 90.5,
    }),
    { "content-type": "application/json" }
  );

  const response = await transcribe(key.key);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).text, "hi", "the client still gets the full body");
  await settle();

  assert.equal(usageRows(key.id).length, 1);
  const spent = costRules.getCostSummary(key.id).totalCostToday;
  assert.ok(
    Math.abs(spent - 90.5 * SECOND_RATE) < 1e-9,
    `expected ${90.5 * SECOND_RATE}, got ${spent}`
  );
});

test("speech-to-text without a duration field falls back to the last word end", async () => {
  const key = await newKey(10);
  stubUpstream(200, JSON.stringify({ text: "hi", words: [{ end: 5 }, { end: 42 }] }), {
    "content-type": "application/json",
  });

  assert.equal((await transcribe(key.key)).status, 200);
  await settle();

  const spent = costRules.getCostSummary(key.id).totalCostToday;
  assert.ok(
    Math.abs(spent - 42 * SECOND_RATE) < 1e-9,
    `expected ${42 * SECOND_RATE}, got ${spent}`
  );
});

test("a call with nothing to measure is recorded unpriced and closes the budget for the period", async () => {
  const key = await newKey(10);
  const calls = stubUpstream(200, "audio-bytes", audio()); // no character-cost header

  assert.equal((await speak(key.key)).status, 200);
  await settle();
  assert.equal(usageRows(key.id).length, 1, "the call is visible even without a price");

  const second = await speak(key.key);
  assert.equal(second.status, 429, "an unmeasured paid call must not stay free");
  assert.equal(calls.length, 1);
});

test("a combo-dispatched call is billed to the key id the combo passes in", async () => {
  const key = await newKey(10);
  stubUpstream(200, "audio-bytes", audio(50));

  const response = await proxyElevenLabsRequest(
    new Request("http://localhost/v1/text-to-speech/voice_1", { method: "POST" }),
    "/text-to-speech/voice_1",
    { method: "POST", body: "{}" },
    {
      preauthorizedConnections: null,
      apiKeyInfo: { id: key.id, name: "EL full key" },
      contentType: "application/json",
    }
  );
  assert.equal(response.status, 200);
  await settle();

  assert.equal(usageRows(key.id).length, 1);
});

test("an upstream failure records nothing", async () => {
  const key = await newKey(10);
  stubUpstream(500, "x", audio(120));

  assert.equal((await speak(key.key)).status, 500);
  await settle();

  assert.equal(usageRows(key.id).length, 0);
  assert.equal(costRules.getCostSummary(key.id).totalCostToday, 0);
});

test("listing voices is not billed", async () => {
  const key = await newKey(10);
  stubUpstream(200, JSON.stringify({ voices: [] }), { "content-type": "application/json" });

  const response = await voicesRoute.GET(
    new Request("http://localhost/v1/voices", { headers: auth(key.key) })
  );
  assert.equal(response.status, 200);
  await settle();

  assert.equal(usageRows(key.id).length, 0);
});

test("a music composition plan (no character-cost) is not billed and does not close the budget", async () => {
  const key = await newKey(10);
  stubUpstream(200, JSON.stringify({ sections: [] }), { "content-type": "application/json" });

  const response = await planRoute.POST(
    new Request("http://localhost/v1/music/plan", {
      method: "POST",
      headers: { ...auth(key.key), "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "calm piano" }),
    })
  );
  assert.equal(response.status, 200);
  await settle();
  assert.equal(usageRows(key.id).length, 0);

  stubUpstream(200, "audio-bytes", audio(10));
  assert.equal((await speak(key.key)).status, 200, "the budget is still open");
});

test("OMNIROUTE_ELEVENLABS_ACCOUNTING=0 opts out: nothing is recorded", async () => {
  process.env[FLAG] = "0";
  const key = await newKey(10);
  stubUpstream(200, "audio-bytes", audio(120));

  assert.equal((await speak(key.key)).status, 200);
  await settle();

  assert.equal(usageRows(key.id).length, 0);
  assert.equal(costRules.getCostSummary(key.id).totalCostToday, 0);
});
