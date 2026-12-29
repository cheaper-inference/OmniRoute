const SAMPLE_RATE = 16_000;
const DURATION_MS = 200;
const CHANNELS = 1;
const BITS_PER_SAMPLE = 16;
const BLOCK_ALIGN = (CHANNELS * BITS_PER_SAMPLE) / 8;
const HEADER_BYTES = 44;

/** A fixed, dependency-free WAV probe. Signed PCM silence is all zero samples. */
export function createSilentAudioProbeWav(): Uint8Array<ArrayBuffer> {
  const byteRate = SAMPLE_RATE * BLOCK_ALIGN;
  const dataBytes = (byteRate * DURATION_MS) / 1000;
  const bytes = new Uint8Array(HEADER_BYTES + dataBytes);
  const header = new DataView(bytes.buffer);
  const writeTag = (offset: number, tag: string) => {
    for (let i = 0; i < tag.length; i++) header.setUint8(offset + i, tag.charCodeAt(i));
  };

  writeTag(0, "RIFF");
  header.setUint32(4, bytes.length - 8, true);
  writeTag(8, "WAVE");
  writeTag(12, "fmt ");
  header.setUint32(16, 16, true);
  header.setUint16(20, 1, true); // Integer PCM.
  header.setUint16(22, CHANNELS, true);
  header.setUint32(24, SAMPLE_RATE, true);
  header.setUint32(28, byteRate, true);
  header.setUint16(32, BLOCK_ALIGN, true);
  header.setUint16(34, BITS_PER_SAMPLE, true);
  writeTag(36, "data");
  header.setUint32(40, dataBytes, true);
  return bytes;
}
