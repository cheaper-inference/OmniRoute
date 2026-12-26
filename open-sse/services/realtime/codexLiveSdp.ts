import { z } from "zod";

export const CODEX_LIVE_MAX_SDP_BYTES = 64 * 1024;

export class CodexLiveBodyTooLargeError extends Error {}

/** Read the complete UTF-8 body within the supplied signaling limit. */
export async function readCodexLiveBody(
  body: ReadableStream<Uint8Array> | null,
  signal: AbortSignal,
  maxBytes = CODEX_LIVE_MAX_SDP_BYTES
): Promise<string> {
  signal.throwIfAborted();
  if (!body) return "";

  const reader = body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  const cancel = () => void reader.cancel().catch(() => {});
  signal.addEventListener("abort", cancel, { once: true });
  let bytes = 0;
  let sdp = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) return sdp + decoder.decode();
      bytes += value.byteLength;
      if (bytes > maxBytes) throw new CodexLiveBodyTooLargeError();
      sdp += decoder.decode(value, { stream: true });
    }
  } finally {
    signal.removeEventListener("abort", cancel);
    cancel();
    reader.releaseLock();
  }
}

const WEBRTC_AUDIO_MEDIA = /^m=audio ([1-9][0-9]{0,4}) (?:UDP|TCP)\/TLS\/RTP\/SAVPF \d.*$/;

/** Accept a single WebRTC audio section. A data channel could bypass sideband controls. */
export const codexLiveAudioSdpSchema = z.string().refine((sdp) => {
  if ([...sdp].some((char) => char < " " && char !== "\r" && char !== "\n" && char !== "\t")) {
    return false;
  }
  const lines = sdp.split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();
  if (lines[0] !== "v=0" || !lines.every((line) => /^[a-z]=[^\r]*$/.test(line))) return false;

  const mediaIndex = lines.findIndex((line) => line.startsWith("m="));
  if (mediaIndex === -1) return false;
  const sessionLines = lines.slice(0, mediaIndex);
  if (!["o=", "s=", "t="].every((field) => sessionLines.some((line) => line.startsWith(field)))) {
    return false;
  }
  const audio = WEBRTC_AUDIO_MEDIA.exec(lines[mediaIndex]);
  return (
    !!audio &&
    Number(audio[1]) <= 65_535 &&
    !lines.slice(mediaIndex + 1).some((line) => line.startsWith("m="))
  );
});
