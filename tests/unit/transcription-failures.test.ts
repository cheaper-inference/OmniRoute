import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "transcription-failures-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const { AUDIO_TRANSCRIPTION_PROVIDERS } = await import("../../open-sse/config/audioRegistry.ts");
const { handleMiniMaxTranscription } =
  await import("../../open-sse/handlers/minimaxTranscription.ts");
const { handleOpenRouterTranscription } =
  await import("../../open-sse/handlers/openrouterTranscription.ts");

for (const [label, reason] of [
  ["Error", new Error("connection interrupted")],
  ["string", "connection interrupted"],
] as const) {
  test(`MiniMax returns a generic gateway failure for a rejected request (${label})`, async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", () => Promise.reject(reason));
    const response = await handleMiniMaxTranscription(
      AUDIO_TRANSCRIPTION_PROVIDERS["minimax-cn"],
      new File(["sample"], "sample.wav", { type: "audio/wav" }),
      "asr-1.0",
      "fixture",
      new FormData()
    );
    assert.equal(fetchMock.mock.callCount(), 1);
    assert.equal(response.status, 502);
    const body = await response.text();
    assert.match(body, /MiniMax transcription request failed/);
    assert.doesNotMatch(body, /connection interrupted/);
  });

  test(`OpenRouter reports a transcription request failure for a rejected request (${label})`, async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", () => Promise.reject(reason));
    const response = await handleOpenRouterTranscription(
      AUDIO_TRANSCRIPTION_PROVIDERS.openrouter,
      new File(["sample"], "sample.wav", { type: "audio/wav" }),
      "deepgram/nova-3",
      "fixture",
      new FormData()
    );
    assert.equal(fetchMock.mock.callCount(), 1);
    assert.equal(response.status, 500);
    assert.match(await response.text(), /Transcription request failed: connection interrupted/);
  });
}
