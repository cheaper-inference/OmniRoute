import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "fish-audio-non-audio-"));

const { handleAudioSpeech } = await import("../../open-sse/handlers/audioSpeech.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
});

async function speak(upstream: Response) {
  globalThis.fetch = (async () => upstream) as typeof fetch;
  return handleAudioSpeech({
    body: {
      model: "fishaudio/s2.1-pro-free",
      input: "hello",
      voice: "ref-123",
      response_format: "mp3",
    },
    credentials: { apiKey: "fk" },
  } as Parameters<typeof handleAudioSpeech>[0]);
}

const ID3 = new Uint8Array([0x49, 0x44, 0x33, 4, 0, 0]);

test("audio bytes with an audio content type are relayed as 200", async () => {
  const response = await speak(
    new Response(ID3, { status: 200, headers: { "content-type": "audio/mpeg" } })
  );
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "audio/mpeg");
});

test("audio bytes without a content type are still relayed as 200", async () => {
  const response = await speak(new Response(ID3, { status: 200 }));
  assert.equal(response.status, 200);
});

test("audio bytes sent as application/octet-stream are still relayed as 200", async () => {
  const response = await speak(
    new Response(ID3, { status: 200, headers: { "content-type": "application/octet-stream" } })
  );
  assert.equal(response.status, 200);
});

test("HTTP 200 with a JSON error body is not relayed as a successful audio response", async () => {
  const response = await speak(
    new Response(JSON.stringify({ error: { message: "quota exceeded" } }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })
  );
  assert.equal(response.status, 502);
  assert.match(response.headers.get("content-type") ?? "", /json/);
  const body = await response.text();
  assert.doesNotMatch(body, /quota exceeded/);
  assert.equal(JSON.parse(body).error.message, "Fish Audio returned a non-audio response");
  assert.equal(
    response.headers.get("access-control-allow-methods"),
    "GET, POST, PUT, DELETE, PATCH, OPTIONS"
  );
  assert.equal(
    response.headers.get("access-control-allow-headers"),
    "Content-Type, Authorization, x-api-key, anthropic-version, x-omniroute-connection, x-omniroute-allow-cross-version-fallback, x-internal-test, accept"
  );
});

test("HTTP 200 with an HTML page is not relayed as a successful audio response", async () => {
  const response = await speak(
    new Response("<html>gateway</html>", {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    })
  );
  assert.equal(response.status, 502);
});

test("HTTP 200 with a problem JSON document returns 502 without the upstream body", async () => {
  const response = await speak(
    new Response(JSON.stringify({ detail: "internal upstream details" }), {
      status: 200,
      headers: { "content-type": "application/problem+json; charset=utf-8" },
    })
  );
  assert.equal(response.status, 502);
  assert.equal(response.headers.get("content-type"), "application/json");
  const body = await response.text();
  assert.doesNotMatch(body, /internal upstream details/);
  assert.equal(JSON.parse(body).error.message, "Fish Audio returned a non-audio response");
});
