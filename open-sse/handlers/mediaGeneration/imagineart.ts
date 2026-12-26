// ImagineArt (api.imagine.art) — helpers shared by the image handler and the video job preset.
//
// Generation is asynchronous: POST /v1/image/generate or /v1/video/generate with
// { model, input } answers 202 with { status: "success", data: { id, status } }; GET
// /v1/generations/<id>/status moves data.status to "completed" (output URLs in
// data.images / data.videos, as strings or { url } objects) or "failed" (reason in
// data.message). Errors use an envelope: { status: "error", code, error, message }.
// The submit POST is never retried: each one starts a new, billed generation. Status
// reads are retried on 408/429/5xx and network errors, honoring Retry-After.

import { mapImageSize } from "../../translator/image/sizeMapper.ts";

export const IMAGINEART_BASE_URL = "https://api.imagine.art/v1";
export const IMAGINEART_IMAGE_SUBMIT_PATH = "/image/generate";
export const IMAGINEART_VIDEO_SUBMIT_PATH = "/video/generate";
export const IMAGINEART_STATUS_PATH = "/generations/{taskId}/status";

/** Model input fields ImagineArt models accept; anything else stays at the gateway. */
const IMAGINEART_INPUT_FIELDS = new Set([
  "prompt",
  "aspect_ratio",
  "resolution",
  "style",
  "image_urls",
  "image_url",
  "end_image_url",
  "audio_url",
  "duration",
  "generate_audio",
  "scale",
]);

const OPENAI_SIZE_PATTERN = /^(\d+)x(\d+)$/i;
const KNOWN_OPENAI_SIZES = new Set([
  "256x256",
  "512x512",
  "1024x1024",
  "1792x1024",
  "1024x1792",
  "1536x1024",
  "1024x1536",
]);

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** An OpenAI `size` ("1792x1024") or a native aspect ratio ("16:9") as an aspect ratio. */
export function imagineArtAspectRatio(size: unknown): string | null {
  if (typeof size !== "string") return null;
  const trimmed = size.trim();
  if (/^\d+:\d+$/.test(trimmed)) return trimmed;
  const match = OPENAI_SIZE_PATTERN.exec(trimmed);
  if (!match) return null;
  if (KNOWN_OPENAI_SIZES.has(trimmed.toLowerCase())) return mapImageSize(trimmed.toLowerCase());
  const width = Number(match[1]);
  const height = Number(match[2]);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return null;
  const divisor = gcd(width, height);
  return `${width / divisor}:${height / divisor}`;
}

/** Video resolutions are enums like "720P"; accept the lowercase spelling clients send. */
function normalizeResolution(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const match = /^(\d+)p$/i.exec(value.trim());
  return match ? `${match[1]}P` : value;
}

/**
 * The model input for a request: the ImagineArt input fields the caller sent, with an
 * OpenAI `size` translated to `aspect_ratio` when the caller sent no native ratio.
 * Fields outside the allowlist (model, n, response_format, user, timeout_ms, ...) are
 * gateway/OpenAI contract, not model input, and are dropped rather than forwarded to
 * an upstream that validates its input schema.
 */
export function pickImagineArtInput(
  body: Record<string, unknown> | null | undefined
): Record<string, unknown> {
  const input: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body ?? {})) {
    if (!IMAGINEART_INPUT_FIELDS.has(key) || value === undefined || value === null) continue;
    input[key] = key === "resolution" ? normalizeResolution(value) : value;
  }
  if (input.aspect_ratio === undefined) {
    const aspectRatio = imagineArtAspectRatio(body?.size);
    if (aspectRatio) input.aspect_ratio = aspectRatio;
  }
  return input;
}

/** The video model input: native fields plus prompt/duration from the OpenAI contract. */
export function buildImagineArtVideoInput({
  prompt,
  duration,
  extras,
}: {
  prompt?: string;
  duration?: number;
  extras: Record<string, unknown>;
}): Record<string, unknown> {
  const input = pickImagineArtInput(extras);
  if (prompt !== undefined) input.prompt = prompt;
  const seconds =
    typeof extras.seconds === "number"
      ? extras.seconds
      : typeof extras.seconds === "string" && extras.seconds.trim() !== ""
        ? Number(extras.seconds)
        : undefined;
  const effectiveDuration = typeof duration === "number" ? duration : seconds;
  if (typeof effectiveDuration === "number" && Number.isFinite(effectiveDuration)) {
    input.duration = effectiveDuration;
  }
  return input;
}

/** Whether a failed status read should be retried (the submit POST never is). */
export function isRetryableImagineArtPollStatus(status: number): boolean {
  return status === 408 || status === 429 || (status >= 500 && status <= 599);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export type ImagineArtFailure = {
  status: number;
  /** The raw envelope code, when the failure came from an error envelope. */
  code?: number;
  message: string;
  /** An error envelope with a retryable code: a status read may be retried, a submit may not. */
  transient: boolean;
};

function firstText(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function envelopeFailure(envelope: Record<string, unknown>): ImagineArtFailure {
  const code = typeof envelope.code === "number" ? envelope.code : 0;
  return {
    status: code >= 400 && code <= 599 ? code : 502,
    code,
    message:
      firstText(envelope.message, envelope.error) ||
      `ImagineArt request failed (code ${code || "unknown"})`,
    transient: isRetryableImagineArtPollStatus(code),
  };
}

function failedGenerationFailure(data: Record<string, unknown> | null): ImagineArtFailure | null {
  if (typeof data?.status !== "string" || data.status.toLowerCase() !== "failed") return null;
  return {
    status: 502,
    message: firstText(data.message, data.error) || "ImagineArt generation failed",
    transient: false,
  };
}

/**
 * The failure an ImagineArt response reports, or null when it reports none. Covers the
 * error envelope ({ status: "error", code, message }) and a generation whose
 * data.status is "failed".
 */
export function readImagineArtFailure(payload: unknown): ImagineArtFailure | null {
  const envelope = asRecord(payload);
  if (!envelope) return null;
  if (envelope.status === "error") return envelopeFailure(envelope);
  return failedGenerationFailure(asRecord(envelope.data));
}

/** Output URLs from a completed generation: data.images / data.videos, strings or { url }. */
export function extractImagineArtUrls(payload: unknown, field: "images" | "videos"): string[] {
  const data = asRecord(asRecord(payload)?.data);
  const items = data?.[field];
  if (!Array.isArray(items)) return [];
  const urls: string[] = [];
  for (const item of items) {
    if (typeof item === "string" && item) urls.push(item);
    else {
      const url = asRecord(item)?.url;
      if (typeof url === "string" && url) urls.push(url);
    }
  }
  return urls;
}
