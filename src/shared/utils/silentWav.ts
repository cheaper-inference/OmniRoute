/**
 * Self-test audio clip for speech probes (#22619).
 *
 * The Modality Bridge self-test and the provider-node validation probe both used to
 * ship a 44-byte WAV whose `data` chunk was empty (0 samples / 0.00 s). Strict STT
 * providers — observed on Groq's `/openai/v1/audio/transcriptions` — reject that with
 * `400 Audio file is too short. Minimum audio length is 0.01 seconds.`, so the probe
 * failed before it could say anything about the connection.
 *
 * Both surfaces now generate the same short clip here: 16-bit mono PCM silence,
 * long enough for any documented minimum, far below what a transcription costs.
 */
export const SELF_TEST_WAV_SAMPLE_RATE = 8000;
export const SELF_TEST_WAV_DURATION_MS = 200;
export const SELF_TEST_WAV_BITS_PER_SAMPLE = 16;

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let index = 0; index < text.length; index += 1) {
    view.setUint8(offset + index, text.charCodeAt(index));
  }
}

/** RIFF/WAVE header for 16-bit mono PCM at the module's sample rate. */
export function buildSilentWavHeader(dataLength: number): Uint8Array<ArrayBuffer> {
  const channels = 1;
  const byteRate = (SELF_TEST_WAV_SAMPLE_RATE * channels * SELF_TEST_WAV_BITS_PER_SAMPLE) / 8;
  const blockAlign = (channels * SELF_TEST_WAV_BITS_PER_SAMPLE) / 8;
  const buffer = new ArrayBuffer(44);
  const view = new DataView(buffer);
  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, channels, true);
  view.setUint32(24, SELF_TEST_WAV_SAMPLE_RATE, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, SELF_TEST_WAV_BITS_PER_SAMPLE, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, dataLength, true);
  return new Uint8Array(buffer);
}

/** The complete clip: header + `durationMs` of digital silence. */
export function buildSilentWavBytes(): Uint8Array<ArrayBuffer> {
  const samples = (SELF_TEST_WAV_SAMPLE_RATE * SELF_TEST_WAV_DURATION_MS) / 1000;
  const data = new Uint8Array(samples * 2); // 16-bit frames, zero = silence
  const header = buildSilentWavHeader(data.length);
  const out = new Uint8Array(header.length + data.length);
  out.set(header, 0);
  out.set(data, header.length);
  return out;
}

/** Base64 form for `input_audio` payloads (client-side, no Buffer dependency). */
export function buildSilentWavBase64(): string {
  const bytes = buildSilentWavBytes();
  let binary = "";
  const chunk = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunk) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunk));
  }
  return btoa(binary);
}
