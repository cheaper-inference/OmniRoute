/**
 * What the voice provider adapters share: reading an OpenAI-style request, calling the
 * provider's fixed host, and answering without showing upstream internals.
 */
import { Buffer } from "node:buffer";
import type { AudioProvider } from "../config/audioRegistry.ts";
import { FETCH_TIMEOUT_MS } from "../config/constants.ts";
import { buildAuthHeaders } from "../config/registryUtils.ts";
import { audioErrorResponse, audioStreamResponse, upstreamErrorResponse } from "./audioResponse.ts";
import { CORS_HEADERS } from "./cors.ts";
import { markNoSameConnectionReplayResponse } from "./noReplayResponse.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  isPreSendConnectionError,
  type FetchWithDispatcherOptions,
} from "./proxyFetchTransportSupport.ts";

interface AdapterRequest {
  providerConfig: AudioProvider;
  modelId: string;
  token: string;
  credentials?: Record<string, unknown> | null;
  signal?: AbortSignal | null;
}

export interface SpeechRequest extends AdapterRequest {
  body: Record<string, unknown>;
}

export interface TranscriptionRequest extends AdapterRequest {
  file: Blob & { name?: unknown };
  formData: FormData;
}

type Adapter<T> = (request: T) => Promise<Response>;
export type SpeechAdapter = Adapter<SpeechRequest>;
export type TranscriptionAdapter = Adapter<TranscriptionRequest>;

/** A refusal or a failure whose message the caller may see. */
export class AudioAdapterError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** False when the provider certainly did no work. */
    readonly mayBeBilled = true
  ) {
    super(message);
  }
}

/** What the caller may see of a failure: only an AudioAdapterError keeps its message. */
export function shownFailure({ providerConfig }: AdapterRequest, error: unknown) {
  if (error instanceof AudioAdapterError) return error;
  const message = `${providerConfig.id} request failed`;
  return new AudioAdapterError(502, message, !isPreSendConnectionError(error));
}

/**
 * Turns what an adapter throws into an answer. After a timeout or a server error the work may
 * already be billed, so a combo moves on to its next target and does not repeat this one.
 */
export function audioAdapter<T extends AdapterRequest>(run: Adapter<T>): Adapter<T> {
  return async (request) => {
    let res: Response;
    let mayBeBilled = true;
    try {
      res = await run(request);
    } catch (error) {
      const failure = shownFailure(request, error);
      res = audioErrorResponse(failure.status, failure.message);
      mayBeBilled = failure.mayBeBilled;
    }
    const isUncertain = res.status === 408 || res.status >= 500;
    return mayBeBilled && isUncertain ? markNoSameConnectionReplayResponse(res) : res;
  };
}

/** The trimmed text of a field, or undefined when it is missing, empty or not a text. */
export function textField(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

/** The language of a tag without its region: "pt-BR" is "pt". */
export function bareLanguage(value: unknown): string | undefined {
  return textField(value)?.split(/[-_]/)[0].toLowerCase();
}

/** The text to speak, refused here when it is longer or shorter than the provider takes. */
export function speechText(
  { providerConfig, body }: SpeechRequest,
  max: number,
  min = 1,
  field = "input"
): string {
  const text = typeof body[field] === "string" ? body[field] : "";
  const length = [...text].length;
  if (length < min || length > max) {
    throw new AudioAdapterError(
      400,
      `${providerConfig.id} ${field} must have ${min} to ${max} characters`
    );
  }
  return text;
}

/** The audio format asked for, refused here when the provider cannot produce it. */
export function speechFormat({ providerConfig, body }: SpeechRequest): string {
  const { id, supportedFormats = [] } = providerConfig;
  const format = textField(body.response_format)?.toLowerCase() ?? "mp3";
  if (!supportedFormats.includes(format)) {
    throw new AudioAdapterError(
      400,
      `${id} response_format must be one of: ${supportedFormats.join(", ")}`
    );
  }
  return format;
}

export function speechVoice({ providerConfig, body }: SpeechRequest): string | undefined {
  return textField(body.voice) ?? providerConfig.defaultVoice;
}

/** The speed asked for, held inside the provider's range. Undefined keeps the normal speed. */
export function speechSpeed({ body }: SpeechRequest, min: number, max: number): number | undefined {
  return typeof body.speed === "number" ? Math.min(Math.max(body.speed, min), max) : undefined;
}

/**
 * Calls the provider. A redirect is a failure, so the key never leaves the fixed host. A POST
 * that may have arrived can already be billed, so it is never sent again.
 */
export function callProvider(
  { providerConfig, signal }: AdapterRequest,
  {
    url = providerConfig.baseUrl,
    method = "POST",
    timeoutMs = FETCH_TIMEOUT_MS,
    ...init
  }: RequestInit & { url?: string; timeoutMs?: number }
): Promise<Response> {
  const timeout = AbortSignal.timeout(timeoutMs);
  const options: FetchWithDispatcherOptions = {
    ...init,
    method,
    redirect: "error",
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    [PROXY_FETCH_NO_REPLAY]: method === "POST",
  };
  return fetch(url, options);
}

export function postJson(
  request: AdapterRequest,
  payload: unknown,
  {
    url,
    headers = buildAuthHeaders(request.providerConfig, request.token),
  }: {
    url?: string;
    headers?: Record<string, string>;
  } = {}
): Promise<Response> {
  return callProvider(request, {
    url,
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(payload),
  });
}

const AUDIO_SUBTYPES: Record<string, string> = {
  mp3: "mpeg",
  opus: "ogg",
  mulaw: "basic",
  ulaw: "basic",
};

function audioType(format: string): string {
  return `audio/${AUDIO_SUBTYPES[format] ?? format}`;
}

/** Relays the audio as it arrives. A document in a 2xx is a failure, not audio. */
export async function relaySpeech(
  { providerConfig }: SpeechRequest,
  res: Response,
  format: string
): Promise<Response> {
  if (!res.ok) return upstreamErrorResponse(res, await res.text());
  if (/^(?:text\/|application\/(?:[\w.-]+\+)?json)/i.test(res.headers.get("content-type") ?? "")) {
    void res.body?.cancel().catch(() => undefined);
    throw new AudioAdapterError(502, `${providerConfig.id} returned a non-audio response`);
  }
  return audioStreamResponse(res, audioType(format));
}

/** Answers with audio that came whole, inside a JSON body. */
export function wholeSpeech(
  { providerConfig }: SpeechRequest,
  audio: Uint8Array,
  format: string
): Response {
  if (!audio.length) {
    throw new AudioAdapterError(502, `${providerConfig.id} returned no audio`);
  }
  return new Response(new Uint8Array(audio), {
    headers: { ...CORS_HEADERS, "Content-Type": audioType(format) },
  });
}

export async function base64File(file: Blob): Promise<string> {
  return Buffer.from(await file.arrayBuffer()).toString("base64");
}

/** The kind of audio by its file extension, or by its MIME type when the name does not tell. */
export function audioFormat({ providerConfig, file }: TranscriptionRequest): string {
  const { id, supportedFormats = [] } = providerConfig;
  const extension = String(file.name).split(".").pop();
  const subtype = file.type.split(";")[0].replace(/^\w+\/(?:x-)?/, "");
  const format = [extension, subtype]
    .map((value) => value.toLowerCase())
    .find((value) => supportedFormats.includes(value));
  if (!format) {
    throw new AudioAdapterError(400, `${id} audio must be one of: ${supportedFormats.join(", ")}`);
  }
  return format;
}

/** Refuses subtitles, instead of answering a caller who needs the times with plain text. */
export function refuseSubtitles({ providerConfig, formData }: TranscriptionRequest): void {
  const format = textField(formData.get("response_format"))?.toLowerCase();
  if (format === "srt" || format === "vtt") {
    throw new AudioAdapterError(400, `${providerConfig.id} does not return ${format} subtitles`);
  }
}

/** The transcript as OpenAI answers it, with the seconds of audio billed when they are known. */
export function transcriptResponse(text: unknown, seconds?: number): Response {
  const usage = Number.isFinite(seconds) ? { type: "duration", seconds } : undefined;
  return Response.json({ text: textField(text) ?? "", usage }, { headers: { ...CORS_HEADERS } });
}
