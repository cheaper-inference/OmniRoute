import { Buffer } from "node:buffer";
import { convertToPcm16k, FfmpegNotFoundError, GeminiLiveError } from "../geminiLiveTranscribe.ts";

export const CODEX_MAX_AUDIO_INPUT_BYTES = 25 * 1024 * 1024;
const SAMPLE_RATE = 16_000;
const BYTES_PER_SAMPLE = 2;
const MAX_SECONDS = 120;
const MAX_PCM_BYTES = MAX_SECONDS * SAMPLE_RATE * BYTES_PER_SAMPLE;
const CONVERSION_TIMEOUT_MS = 15_000;

export class CodexTranscriptionError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}

function wavHeader(pcmBytes: number): Buffer<ArrayBuffer> {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBytes, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * BYTES_PER_SAMPLE, 28);
  header.writeUInt16LE(BYTES_PER_SAMPLE, 32);
  header.writeUInt16LE(8 * BYTES_PER_SAMPLE, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBytes, 40);
  return header;
}

/**
 * Decode through the shared, allowlisted Gemini Live ffmpeg plumbing (module-constant argv,
 * pipe-only protocols, timeout and abort kill) instead of a second spawn site.
 */
async function decodePcm(input: ArrayBuffer, signal: AbortSignal): Promise<Buffer> {
  signal.throwIfAborted();
  try {
    return await convertToPcm16k(Buffer.from(input), {
      maxInputBytes: CODEX_MAX_AUDIO_INPUT_BYTES,
      maxPcmBytes: MAX_PCM_BYTES,
      timeoutMs: CONVERSION_TIMEOUT_MS,
      signal,
    });
  } catch (error: unknown) {
    if (signal.aborted) throw signal.reason;
    if (error instanceof FfmpegNotFoundError) {
      throw new CodexTranscriptionError(503, "Codex transcription requires FFmpeg");
    }
    if (error instanceof GeminiLiveError && error.status === 413) {
      throw new CodexTranscriptionError(413, "Codex audio exceeds 120 seconds");
    }
    if (error instanceof GeminiLiveError && error.status === 504) {
      throw new CodexTranscriptionError(504, "Codex audio conversion timed out");
    }
    throw new CodexTranscriptionError(400, "Could not decode Codex transcription audio");
  }
}

export async function convertCodexTranscriptionWav(file: File, signal: AbortSignal): Promise<File> {
  const pcm = await decodePcm(await file.arrayBuffer(), signal);
  return new File([wavHeader(pcm.length), new Uint8Array(pcm)], "audio.wav", { type: "audio/wav" });
}
