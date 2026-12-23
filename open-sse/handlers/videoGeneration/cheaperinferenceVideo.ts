/**
 * Cheaper Inference video generation — POST /v1/videos/generations.
 *
 * The gateway call is synchronous: one POST returns the finished clip(s) as a
 * `videos` array of `{ url }` or `{ b64_video }` items. Its contract is
 * documented in the gateway's OpenAPI (https://api.cheaperinference.com/openapi.json):
 *
 *   POST https://api.cheaperinference.com/v1/videos/generations
 *   { model, prompt, duration | duration_seconds, resolution?, aspect_ratio?,
 *     audio?, image_url? | first_frame_image?, input_references?, n? }
 *   -> { id, status, videos: [{ url?, b64_video?, duration_seconds? }], ... }
 *
 * The docs require a client timeout of at least 800 seconds for the full
 * server deadline, so this handler keeps a longer timeout than the shared
 * default. The route's OpenAI-like response shape is normalized to
 * `{ created, data: [{ url | b64_json, format: "mp4" }] }`.
 */
import {
  getConfiguredTimeout,
  fetchWithTimeout,
  FetchTimeoutError,
} from "../../utils/fetchTimeout.ts";
import {
  NonStreamingResponseTooLargeError,
  readResponseTextWithinCap,
} from "../../utils/responseBodyCap.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { saveCallLog, saveRequestUsage } from "@/lib/usageDb";
import { abortedVideoResult } from "./abort.ts";

/** Gateway docs: use a client timeout of at least 800 seconds for the server deadline. */
export const CHEAPERINFERENCE_VIDEO_TIMEOUT_MS = 800_000;
/** Dashboard Playground videos send only model + prompt; the gateway requires a duration. */
export const CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS = 5;

interface LogLike {
  info?: (tag: string, msg: string, meta?: unknown) => void;
  error?: (tag: string, msg: string, meta?: unknown) => void;
}

interface CredentialsLike {
  apiKey?: unknown;
  accessToken?: unknown;
}

interface CheaperInferenceVideoArgs {
  model: string;
  provider: string;
  providerConfig: { baseUrl: string; authHeader?: string };
  body: Record<string, unknown>;
  credentials?: CredentialsLike | null;
  log?: LogLike | null;
  signal?: AbortSignal | null;
}

type VideoItem = { url: string; format: string } | { b64_json: string; format: string };

type CheaperInferenceVideoResult =
  | {
      success: true;
      data: { created: number; data: VideoItem[] };
      status?: undefined;
      error?: undefined;
    }
  | {
      success: false;
      status: number;
      error: string;
      data?: undefined;
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function trimmedString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

/** Parse a duration-like value (number or numeric string, optionally suffixed with "s"). */
function positiveSeconds(value: unknown): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : undefined;
  }
  if (typeof value === "string" && /^\s*\d+(?:\.\d+)?\s*s?\s*$/i.test(value)) {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  }
  return undefined;
}

function positiveInteger(value: unknown): number | undefined {
  const parsed = positiveSeconds(value);
  if (parsed === undefined || !Number.isInteger(parsed)) return undefined;
  return parsed;
}

/** A finite number in [min, max], accepting numeric strings from generic clients. */
function finiteNumberInRange(value: unknown, min: number, max: number): number | undefined {
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string" && /^\s*-?\d+(?:\.\d+)?\s*$/.test(value)
        ? Number(value)
        : Number.NaN;
  return Number.isFinite(parsed) && parsed >= min && parsed <= max ? parsed : undefined;
}

function stringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const items = value
    .map((entry) => trimmedString(entry))
    .filter((entry): entry is string => entry !== undefined);
  return items.length > 0 ? items : undefined;
}

/**
 * Map the OmniRoute video request body onto the gateway's documented
 * VideoGenerationRequest fields. Duration aliases are normalized; when no
 * duration is supplied the gateway-required default of 5 seconds is used so a
 * plain `{ model, prompt }` request (the dashboard Playground shape) works.
 * @testonly exported for unit tests.
 */
export function buildCheaperInferenceVideoRequestBody(
  model: string,
  body: Record<string, unknown>
): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    model,
    prompt: typeof body.prompt === "string" ? body.prompt : String(body.prompt ?? ""),
  };

  const durationSeconds = positiveSeconds(body.duration_seconds);
  const duration = positiveSeconds(body.duration);
  const durationCamel = positiveSeconds(body.durationSeconds);
  const seconds = positiveSeconds(body.seconds);
  if (durationSeconds !== undefined) payload.duration_seconds = durationSeconds;
  else if (duration !== undefined) payload.duration = duration;
  else if (durationCamel !== undefined) payload.duration_seconds = durationCamel;
  else if (seconds !== undefined) payload.duration = seconds;
  else payload.duration = CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS;

  const resolution = trimmedString(body.resolution);
  if (resolution) payload.resolution = resolution;

  const aspectRatio = trimmedString(body.aspect_ratio) ?? trimmedString(body.aspectRatio);
  if (aspectRatio) payload.aspect_ratio = aspectRatio;

  if (typeof body.audio === "boolean") payload.audio = body.audio;

  const imageUrl =
    trimmedString(body.image_url) ??
    trimmedString(body.image) ??
    trimmedString(body.first_frame_image);
  if (imageUrl) payload.image_url = imageUrl;

  const inputReferences = stringArray(body.input_references);
  if (inputReferences) payload.input_references = inputReferences;

  const n = positiveInteger(body.n);
  if (n !== undefined) payload.n = n;

  // Cheaper Inference routing controls documented on VideoGenerationRequest.
  if (typeof body.zdr === "boolean") payload.zdr = body.zdr;
  const minDiscount = finiteNumberInRange(body.min_discount_percent, 0, 99.99);
  if (minDiscount !== undefined) payload.min_discount_percent = minDiscount;

  return payload;
}

/** Extract the message from an OpenAI-style (or plain) gateway error body. */
function extractErrorMessage(payload: unknown): string | undefined {
  if (!isRecord(payload)) return undefined;
  const error = payload.error;
  if (typeof error === "string" && error.trim()) return error.trim();
  if (isRecord(error)) {
    const message =
      trimmedString(error.message) ?? trimmedString(error.detail) ?? trimmedString(error.code);
    if (message) return message;
  }
  return trimmedString(payload.message) ?? trimmedString(payload.detail);
}

function stripBase64DataUri(value: string): string {
  const marker = ";base64,";
  if (value.startsWith("data:") && value.includes(marker)) {
    return value.slice(value.indexOf(marker) + marker.length);
  }
  return value;
}

/**
 * Normalize the gateway's `{ videos: [{ url | b64_video }] }` response into
 * the OpenAI-like video shape used by the rest of OmniRoute.
 * @testonly exported for unit tests.
 */
export function normalizeCheaperInferenceVideoResponse(
  payload: unknown
): CheaperInferenceVideoResult {
  const videos = isRecord(payload) && Array.isArray(payload.videos) ? payload.videos : [];
  const items: VideoItem[] = [];
  for (const entry of videos) {
    if (!isRecord(entry)) continue;
    const url = trimmedString(entry.url);
    if (url) {
      items.push({ url, format: "mp4" });
      continue;
    }
    const rawBase64 = trimmedString(entry.b64_video);
    if (rawBase64) {
      const b64 = stripBase64DataUri(rawBase64);
      if (b64) items.push({ b64_json: b64, format: "mp4" });
    }
  }
  if (items.length === 0) {
    const upstreamMessage = extractErrorMessage(payload);
    return {
      success: false,
      status: 502,
      error: sanitizeErrorMessage(
        upstreamMessage ?? "Cheaper Inference video generation returned no videos"
      ),
    };
  }
  return {
    success: true,
    data: { created: Math.floor(Date.now() / 1000), data: items },
  };
}

export async function handleCheaperInferenceVideoGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  signal = null,
}: CheaperInferenceVideoArgs): Promise<CheaperInferenceVideoResult> {
  if (signal?.aborted) return abortedVideoResult();

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) {
    return { success: false, status: 400, error: "Prompt is required for video generation" };
  }

  const rawApiKey = credentials?.apiKey;
  const rawAccessToken = credentials?.accessToken;
  const apiToken =
    typeof rawApiKey === "string" && rawApiKey.trim()
      ? rawApiKey.trim()
      : typeof rawAccessToken === "string" && rawAccessToken.trim()
        ? rawAccessToken.trim()
        : "";
  if (!apiToken) {
    return { success: false, status: 401, error: "Cheaper Inference API key is required" };
  }

  const endpoint = providerConfig.baseUrl.replace(/\/+$/, "");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(providerConfig.authHeader === "x-api-key"
      ? { "x-api-key": apiToken }
      : { Authorization: `Bearer ${apiToken}` }),
  };
  const upstreamBody = buildCheaperInferenceVideoRequestBody(model, body);
  const startTime = Date.now();

  log?.info?.("VIDEO", `Cheaper Inference video generation: ${provider}/${model} -> ${endpoint}`, {
    body: {
      model: upstreamBody.model,
      prompt: prompt.slice(0, 200),
      duration: upstreamBody.duration ?? upstreamBody.duration_seconds,
      resolution: upstreamBody.resolution,
      aspect_ratio: upstreamBody.aspect_ratio,
    },
  });

  const recordOutcome = async (result: CheaperInferenceVideoResult) => {
    const status = result.success ? 200 : (result.status ?? 502);
    const error = result.success ? undefined : (result.error ?? "Video generation failed");
    await Promise.allSettled([
      saveCallLog({
        method: "POST",
        path: "/v1/videos/generations",
        status,
        provider,
        model: `${provider}/${model}`,
        duration: Date.now() - startTime,
        ...(error ? { error: error.slice(0, 500) } : {}),
      }),
      saveRequestUsage({
        provider,
        model: String(model),
        endpoint: "video",
        status: String(status),
        success: result.success,
        latencyMs: Date.now() - startTime,
        ...(error ? { errorCode: error.slice(0, 200) } : {}),
      }),
    ]);
    return result;
  };

  let response: Response;
  try {
    response = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(upstreamBody),
      timeoutMs: Math.max(getConfiguredTimeout(), CHEAPERINFERENCE_VIDEO_TIMEOUT_MS),
      ...(signal ? { signal } : {}),
    });
  } catch (err: unknown) {
    if (signal?.aborted) return abortedVideoResult();
    const message = err instanceof Error ? err.message : String(err);
    const isTimeout =
      err instanceof FetchTimeoutError || (err instanceof Error && err.name === "TimeoutError");
    log?.error?.(
      "VIDEO",
      `${isTimeout ? "Timeout" : "Request error"} for ${endpoint}: ${sanitizeErrorMessage(message)}`
    );
    return recordOutcome({
      success: false,
      status: isTimeout ? 504 : 502,
      error: isTimeout
        ? "Cheaper Inference video generation timed out"
        : `Cheaper Inference video generation failed: ${sanitizeErrorMessage(message)}`,
    });
  }

  if (!response.ok) {
    const errorText = await readResponseTextWithinCap(
      response,
      undefined,
      signal ?? undefined
    ).catch(() => "");
    if (signal?.aborted) return abortedVideoResult();
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(errorText);
    } catch {
      // non-JSON upstream error body; fall back to a generic status message
    }
    const upstreamMessage = extractErrorMessage(parsed);
    const fallback = `Cheaper Inference video generation failed (HTTP ${response.status})`;
    const error = sanitizeErrorMessage(upstreamMessage ?? fallback) || fallback;
    log?.error?.("VIDEO", `Upstream ${response.status} for ${endpoint}: ${error}`);
    return recordOutcome({ success: false, status: response.status, error });
  }

  let payload: unknown;
  try {
    const text = await readResponseTextWithinCap(response, undefined, signal ?? undefined);
    payload = JSON.parse(text);
  } catch (err: unknown) {
    if (signal?.aborted) return abortedVideoResult();
    const overCap = err instanceof NonStreamingResponseTooLargeError;
    const message = overCap
      ? "Cheaper Inference video response exceeded the response size limit"
      : "Cheaper Inference video generation returned an invalid response";
    log?.error?.("VIDEO", message);
    return recordOutcome({ success: false, status: 502, error: message });
  }

  const normalized = normalizeCheaperInferenceVideoResponse(payload);
  if (!normalized.success) {
    log?.error?.("VIDEO", `Cheaper Inference video generation failed: ${normalized.error}`);
  }
  return recordOutcome(normalized);
}
