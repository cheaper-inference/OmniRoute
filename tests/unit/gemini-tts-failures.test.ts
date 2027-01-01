import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "gemini-tts-failures-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});
const { handleGeminiTtsSpeech } = await import("../../open-sse/executors/geminiTts.ts");

const options = { model: "test-speech", text: "Hello" };

test("Gemini speech keeps the upstream status and omits opaque response bodies", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("internal provider details", { status: 503 })
  );
  const response = await handleGeminiTtsSpeech({}, options);
  assert.equal(response.status, 503);
  const body = await response.text();
  assert.match(body, /Upstream error \(503\)/);
  assert.doesNotMatch(body, /internal provider details/);
});

for (const reason of [new Error("connection interrupted"), "connection interrupted"]) {
  test(`Gemini speech treats a rejection of type ${typeof reason} as a local failure`, async (t) => {
    t.mock.method(globalThis, "fetch", () => Promise.reject(reason));
    const response = await handleGeminiTtsSpeech({}, options);
    assert.equal(response.status, 500);
    assert.match(await response.text(), /Speech request failed: connection interrupted/);
  });
}
