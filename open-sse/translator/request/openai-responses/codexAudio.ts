import { type JsonRecord, toRecord } from "./helpers.ts";

const AUDIO_SUBTYPE_BY_FORMAT = new Map([
  ["mp3", "mpeg"],
  ["m4a", "mp4"],
]);
const AUDIO_SUBTYPE = /^[a-z0-9.+-]{1,64}$/;

/** Inline Chat audio as a data URI, or null when it has no data or an unusable format. */
function chatAudioDataUrl(audio: JsonRecord): string | null {
  const { data, format } = audio;
  if (typeof data !== "string" || !data) return null;
  if (data.slice(0, 5).toLowerCase() === "data:") return data;
  const name = typeof format === "string" && format.trim() ? format.trim().toLowerCase() : "wav";
  const subtype = AUDIO_SUBTYPE_BY_FORMAT.get(name) ?? name;
  return AUDIO_SUBTYPE.test(subtype) ? `data:audio/${subtype};base64,${data}` : null;
}

/**
 * The data URI of a Chat `audio_url` part. A remote URL gives null: it is neither fetched nor
 * renamed, and media detection only recognizes it as audio in its original shape.
 */
function chatAudioUrl(value: unknown): string | null {
  const url = typeof value === "string" ? value : toRecord(value).url;
  return typeof url === "string" && url.slice(0, 5).toLowerCase() === "data:" ? url : null;
}

/** Audio URL of either Chat audio shape, or null for any other part. */
function audioUrlOf(part: JsonRecord): string | null {
  if (part.type === "input_audio") return chatAudioDataUrl(toRecord(part.input_audio));
  return part.type === "audio_url" ? chatAudioUrl(part.audio_url) : null;
}

/**
 * Codex carries audio as `{ type: "input_audio", audio_url }`, while Chat sends either
 * `input_audio: { data, format }` or `{ type: "audio_url", audio_url: { url } }`. Other Responses
 * providers, and parts that hold no usable audio, keep the part exactly as the client sent it.
 */
export function toCodexAudioPart(provider: unknown, partValue: unknown): unknown {
  if (provider !== "codex") return partValue;
  const audioUrl = audioUrlOf(toRecord(partValue));
  return audioUrl ? { type: "input_audio", audio_url: audioUrl } : partValue;
}
