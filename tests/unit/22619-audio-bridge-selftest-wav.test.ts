/**
 * #22619 -- the audio self-test clip must carry actual audio.
 *
 * Both surfaces that probe STT endpoints shipped a 44-byte WAV whose `data` chunk was
 * empty (0 samples / 0.00 s). Strict providers — observed on Groq
 * `/openai/v1/audio/transcriptions` — reject it with
 * `400 Audio file is too short. Minimum audio length is 0.01 seconds.`, so the
 * "Test Audio Bridge" button and the provider-node validation fallback failed before
 * probing anything.
 *
 * These tests parse the WAV payloads and assert a real, non-zero audio duration
 * (comfortably above the 0.01 s floor), plus that the dashboard button builds its
 * clip from the shared silent-WAV builder instead of the old hardcoded constant.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const { buildTinyWavFile } = await import("../../src/app/api/provider-nodes/validate/route.ts");
const { buildSilentWavBase64, buildSilentWavBytes } =
  await import("../../src/shared/utils/silentWav.ts");

const BUTTON_FILE = path.join(
  process.cwd(),
  "src",
  "app",
  "(dashboard)",
  "dashboard",
  "settings",
  "components",
  "modalityBridge",
  "ModalityBridgeAudioTestButton.tsx"
);

/** Parse the fields the duration floor depends on; throws on a malformed clip. */
function parseWav(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (offset: number) =>
    String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
  assert.equal(tag(0), "RIFF", "payload must start with a RIFF header");
  assert.equal(tag(8), "WAVE", "payload must be a WAVE container");

  let sampleRate = 0;
  let bitsPerSample = 0;
  let channels = 0;
  let dataSize = -1;
  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const id = tag(offset);
    const size = view.getUint32(offset + 4, true);
    if (id === "fmt ") {
      channels = view.getUint16(offset + 10, true);
      sampleRate = view.getUint32(offset + 12, true);
      bitsPerSample = view.getUint16(offset + 22, true);
    }
    if (id === "data") {
      dataSize = size;
      break;
    }
    offset += 8 + size + (size % 2);
  }
  assert.ok(dataSize >= 0, "payload must contain a data chunk");
  assert.ok(channels > 0 && sampleRate > 0 && bitsPerSample > 0, "fmt chunk must be present");
  return { dataSize, sampleRate, bitsPerSample, channels };
}

function assertAudibleLength(bytes: Uint8Array, label: string) {
  const wav = parseWav(bytes);
  const byteRate = (wav.sampleRate * wav.channels * wav.bitsPerSample) / 8;
  const seconds = wav.dataSize / byteRate;
  assert.ok(
    seconds >= 0.1,
    `${label}: audio data must be at least 100 ms, got ${seconds.toFixed(3)} s ` +
      `(data chunk ${wav.dataSize} bytes) — strict STT providers reject anything under 0.01 s`
  );
}

async function fileBytes(file: File): Promise<Uint8Array> {
  return new Uint8Array(await file.arrayBuffer());
}

test("the provider-node transcription probe ships a real audio clip", async () => {
  assertAudibleLength(await fileBytes(buildTinyWavFile()), "buildTinyWavFile()");
});

test("the shared silent-WAV builder carries the same duration", () => {
  assertAudibleLength(buildSilentWavBytes(), "buildSilentWavBytes()");
});

test("the dashboard self-test button sends that clip as input_audio", () => {
  const source = fs.readFileSync(BUTTON_FILE, "utf8");
  assert.ok(
    source.includes("buildSilentWavBase64()"),
    "ModalityBridgeAudioTestButton must build its clip from the shared silent-WAV builder"
  );
  assert.ok(
    !source.includes("UklGRiQAAAB"),
    "the empty-data WAV constant must not come back in the self-test payload"
  );

  const decoded = Buffer.from(buildSilentWavBase64(), "base64");
  assertAudibleLength(new Uint8Array(decoded), "base64 self-test clip");
});
