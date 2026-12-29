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
import {
  PROXY_FETCH_NO_REPLAY,
  PROXY_FETCH_RESPONSE_TIMEOUT_MS,
  type FetchWithDispatcherOptions,
} from "../../utils/proxyFetchTransportSupport.ts";
import { abortedVideoResult } from "./abort.ts";

/** Gateway docs: use a client timeout of at least 800 seconds for the server deadline. */
export const CHEAPERINFERENCE_VIDEO_TIMEOUT_MS = 800_000;
/** Keep transport-level watchdogs beyond the handler deadline so the handler reports 504. */
const CHEAPERINFERENCE_VIDEO_TRANSPORT_MARGIN_MS = 60_000;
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

type VideoCallRecorderFn = (entry: Record<string, unknown>) => Promise<unknown> | unknown;
type VideoUsageRecorderFn = (
  entry: Record<string, unknown>,
  options?: { deduplicate?: boolean }
) => Promise<unknown> | unknown;

interface CheaperInferenceVideoArgs {
  model: string;
  provider: string;
  providerConfig: { baseUrl: string; authHeader?: string };
  body: Record<string, unknown>;
  credentials?: CredentialsLike | null;
  log?: LogLike | null;
  signal?: AbortSignal | null;
  /** Injected by the parent handler to keep open-sse free of new src/ usage imports. */
  saveCallLog?: VideoCallRecorderFn;
  saveRequestUsage?: VideoUsageRecorderFn;
}

type VideoItem = { url: string; format: string } | { b64_json: string; format: string };

type CheaperInferenceVideoResult =
  | {
      success: true;
      data: { created: number; data: VideoItem[] };
      billingDurationSeconds?: number;
      status?: undefined;
      error?: undefined;
    }
  | {
      success: false;
      status: number;
      error: string;
      data?: undefined;
      billingDurationSeconds?: undefined;
    };

interface VideoDeadline {
  signal: AbortSignal;
  timedOut: () => boolean;
  callerAborted: () => boolean;
  clear: () => void;
}

/** One deadline covering the upstream POST and the full response-body read. */
function createVideoDeadline(
  callerSignal: AbortSignal | null | undefined,
  timeoutMs: number
): VideoDeadline {
  const controller = new AbortController();
  let timedOut = false;
  const onCallerAbort = () => controller.abort(callerSignal?.reason);
  if (callerSignal) {
    if (callerSignal.aborted) controller.abort(callerSignal.reason);
    else callerSignal.addEventListener("abort", onCallerAbort, { once: true });
  }
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort(new Error("Cheaper Inference video generation deadline exceeded"));
  }, timeoutMs);
  timer.unref?.();
  return {
    signal: controller.signal,
    timedOut: () => timedOut,
    callerAborted: () => callerSignal?.aborted === true,
    clear: () => {
      clearTimeout(timer);
      callerSignal?.removeEventListener("abort", onCallerAbort);
    },
  };
}

const VIDEO_TRANSPORT_TIMEOUT_CODES = new Set([
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_BODY_TIMEOUT",
  "UND_ERR_CONNECT_TIMEOUT",
  "RELAY_TIMEOUT",
  "ETIMEDOUT",
]);

function isVideoTimeoutName(name: unknown): boolean {
  return name === "TimeoutError" || name === "HeadersTimeoutError" || name === "BodyTimeoutError";
}

function isVideoTransportTimeout(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  if (err instanceof FetchTimeoutError) return true;
  const record = err as { name?: unknown; code?: unknown; cause?: unknown };
  if (isVideoTimeoutName(record.name)) return true;
  if (typeof record.code === "string" && VIDEO_TRANSPORT_TIMEOUT_CODES.has(record.code)) {
    return true;
  }
  const cause = record.cause as { name?: unknown; code?: unknown } | undefined;
  return (
    !!cause &&
    (isVideoTimeoutName(cause.name) ||
      (typeof cause.code === "string" && VIDEO_TRANSPORT_TIMEOUT_CODES.has(cause.code)))
  );
}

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

export interface CheaperInferenceVideoDuration {
  field: "duration" | "duration_seconds";
  seconds: number;
}

/**
 * Resolve the duration sent upstream from every accepted request alias. The
 * handler returns this clip length multiplied by the number of delivered
 * videos as `billingDurationSeconds`, so the route bills every generated clip
 * (including the 5s prompt-only default).
 * @testonly exported for unit tests.
 */
export function resolveCheaperInferenceVideoDuration(
  body: Record<string, unknown>
): CheaperInferenceVideoDuration {
  const durationSeconds = positiveSeconds(body.duration_seconds);
  if (durationSeconds !== undefined) return { field: "duration_seconds", seconds: durationSeconds };
  const duration = positiveSeconds(body.duration);
  if (duration !== undefined) return { field: "duration", seconds: duration };
  const durationCamel = positiveSeconds(body.durationSeconds);
  if (durationCamel !== undefined) return { field: "duration_seconds", seconds: durationCamel };
  const seconds = positiveSeconds(body.seconds);
  if (seconds !== undefined) return { field: "duration", seconds };
  return { field: "duration", seconds: CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS };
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

  const duration = resolveCheaperInferenceVideoDuration(body);
  payload[duration.field] = duration.seconds;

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

type PreparedCheaperInferenceRequest =
  | {
      ok: true;
      endpoint: string;
      headers: Record<string, string>;
      upstreamBody: Record<string, unknown>;
      effectiveDurationSeconds: number;
      result?: undefined;
    }
  | {
      ok: false;
      result: CheaperInferenceVideoResult;
      endpoint?: undefined;
      headers?: undefined;
      upstreamBody?: undefined;
      effectiveDurationSeconds?: undefined;
    };

function prepareCheaperInferenceRequest({
  model,
  providerConfig,
  body,
  credentials,
  signal,
}: CheaperInferenceVideoArgs): PreparedCheaperInferenceRequest {
  if (signal?.aborted) return { ok: false, result: abortedVideoResult() };

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) {
    return {
      ok: false,
      result: { success: false, status: 400, error: "Prompt is required for video generation" },
    };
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
    return {
      ok: false,
      result: { success: false, status: 401, error: "Cheaper Inference API key is required" },
    };
  }

  const endpoint = providerConfig.baseUrl.replace(/\/+$/, "");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(providerConfig.authHeader === "x-api-key"
      ? { "x-api-key": apiToken }
      : { Authorization: `Bearer ${apiToken}` }),
  };
  const upstreamBody = buildCheaperInferenceVideoRequestBody(model, body);
  return {
    ok: true,
    endpoint,
    headers,
    upstreamBody,
    effectiveDurationSeconds: resolveCheaperInferenceVideoDuration(body).seconds,
  };
}

async function recordCheaperInferenceOutcome(
  record: { saveCallLog?: VideoCallRecorderFn; saveRequestUsage?: VideoUsageRecorderFn },
  provider: string,
  model: string,
  startTime: number,
  result: CheaperInferenceVideoResult
): Promise<CheaperInferenceVideoResult> {
  const status = result.success ? 200 : (result.status ?? 502);
  const error = result.success ? undefined : (result.error ?? "Video generation failed");
  const callLogEntry = {
    method: "POST",
    path: "/v1/videos/generations",
    status,
    provider,
    model: `${provider}/${model}`,
    duration: Date.now() - startTime,
    ...(error ? { error: error.slice(0, 500) } : {}),
  };
  const usageEntry = {
    provider,
    model: String(model),
    endpoint: "video",
    status: String(status),
    success: result.success,
    latencyMs: Date.now() - startTime,
    ...(error ? { errorCode: error.slice(0, 200) } : {}),
  };
  await Promise.allSettled([
    record.saveCallLog?.(callLogEntry),
    record.saveRequestUsage?.(usageEntry, { deduplicate: false }),
  ]);
  return result;
}

type FetchUpstreamResult =
  | { ok: true; response: Response; result?: undefined }
  | { ok: false; result: CheaperInferenceVideoResult; response?: undefined };

async function fetchCheaperInferenceUpstream(
  endpoint: string,
  headers: Record<string, string>,
  upstreamBody: Record<string, unknown>,
  deadline: VideoDeadline,
  transportTimeoutMs: number,
  timeoutResult: CheaperInferenceVideoResult,
  log?: LogLike | null
): Promise<FetchUpstreamResult> {
  try {
    const fetchOptions: FetchWithDispatcherOptions & { timeoutMs?: number } = {
      method: "POST",
      headers,
      body: JSON.stringify(upstreamBody),
      // Keep the transport guard beyond the handler deadline; the handler
      // owns the 504 so the client gets one deterministic timeout contract.
      timeoutMs: transportTimeoutMs,
      signal: deadline.signal,
      // This synchronous POST starts paid video generation. Once the gateway
      // may have accepted it, never resend it after an ambiguous failure.
      [PROXY_FETCH_NO_REPLAY]: true,
      [PROXY_FETCH_RESPONSE_TIMEOUT_MS]: transportTimeoutMs,
    };
    const response = await fetchWithTimeout(endpoint, fetchOptions);
    return { ok: true, response };
  } catch (err: unknown) {
    if (deadline.callerAborted()) return { ok: false, result: abortedVideoResult() };
    const message = err instanceof Error ? err.message : String(err);
    const isTimeout = deadline.timedOut() || isVideoTransportTimeout(err);
    log?.error?.(
      "VIDEO",
      `${isTimeout ? "Timeout" : "Request error"} for ${endpoint}: ${sanitizeErrorMessage(message)}`
    );
    if (isTimeout) return { ok: false, result: timeoutResult };
    return {
      ok: false,
      result: {
        success: false,
        status: 502,
        error: `Cheaper Inference video generation failed: ${sanitizeErrorMessage(message)}`,
      },
    };
  }
}

async function handleCheaperInferenceErrorResponse(
  response: Response,
  endpoint: string,
  deadline: VideoDeadline,
  timeoutResult: CheaperInferenceVideoResult,
  log?: LogLike | null
): Promise<CheaperInferenceVideoResult> {
  const errorText = await readResponseTextWithinCap(response, undefined, deadline.signal).catch(
    () => ""
  );
  if (deadline.callerAborted()) return abortedVideoResult();
  if (deadline.timedOut()) return timeoutResult;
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
  return { success: false, status: response.status, error };
}

type SuccessPayloadResult =
  | { ok: true; payload: unknown; result?: undefined }
  | { ok: false; result: CheaperInferenceVideoResult; payload?: undefined };

async function readCheaperInferenceSuccessPayload(
  response: Response,
  deadline: VideoDeadline,
  timeoutResult: CheaperInferenceVideoResult,
  log?: LogLike | null
): Promise<SuccessPayloadResult> {
  try {
    const text = await readResponseTextWithinCap(response, undefined, deadline.signal);
    return { ok: true, payload: JSON.parse(text) };
  } catch (err: unknown) {
    if (deadline.callerAborted()) return { ok: false, result: abortedVideoResult() };
    if (deadline.timedOut()) return { ok: false, result: timeoutResult };
    const overCap = err instanceof NonStreamingResponseTooLargeError;
    const message = overCap
      ? "Cheaper Inference video response exceeded the response size limit"
      : "Cheaper Inference video generation returned an invalid response";
    log?.error?.("VIDEO", message);
    return { ok: false, result: { success: false, status: 502, error: message } };
  }
}

export async function handleCheaperInferenceVideoGeneration(
  args: CheaperInferenceVideoArgs
): Promise<CheaperInferenceVideoResult> {
  const { model, provider, log, signal } = args;
  const prepared = prepareCheaperInferenceRequest(args);
  if (!prepared.ok) return prepared.result;

  const { endpoint, headers, upstreamBody, effectiveDurationSeconds } = prepared;
  const startTime = Date.now();
  const recordOutcome = (result: CheaperInferenceVideoResult) =>
    recordCheaperInferenceOutcome(
      { saveCallLog: args.saveCallLog, saveRequestUsage: args.saveRequestUsage },
      provider,
      model,
      startTime,
      result
    );

  log?.info?.("VIDEO", `Cheaper Inference video generation: ${provider}/${model} -> ${endpoint}`, {
    body: {
      model: upstreamBody.model,
      prompt: String(upstreamBody.prompt ?? "").slice(0, 200),
      duration: upstreamBody.duration ?? upstreamBody.duration_seconds,
      resolution: upstreamBody.resolution,
      aspect_ratio: upstreamBody.aspect_ratio,
    },
  });

  const timeoutMs = Math.max(getConfiguredTimeout(), CHEAPERINFERENCE_VIDEO_TIMEOUT_MS);
  const transportTimeoutMs = timeoutMs + CHEAPERINFERENCE_VIDEO_TRANSPORT_MARGIN_MS;
  const deadline = createVideoDeadline(signal, timeoutMs);
  const timeoutResult: CheaperInferenceVideoResult = {
    success: false,
    status: 504,
    error: "Cheaper Inference video generation timed out",
  };

  try {
    const upstream = await fetchCheaperInferenceUpstream(
      endpoint,
      headers,
      upstreamBody,
      deadline,
      transportTimeoutMs,
      timeoutResult,
      log
    );
    if (!upstream.ok) return recordOutcome(upstream.result);

    const response = upstream.response;
    if (!response.ok) {
      return recordOutcome(
        await handleCheaperInferenceErrorResponse(response, endpoint, deadline, timeoutResult, log)
      );
    }

    const bodyResult = await readCheaperInferenceSuccessPayload(
      response,
      deadline,
      timeoutResult,
      log
    );
    if (!bodyResult.ok) return recordOutcome(bodyResult.result);

    const normalized = normalizeCheaperInferenceVideoResponse(bodyResult.payload);
    if (!normalized.success) {
      log?.error?.("VIDEO", `Cheaper Inference video generation failed: ${normalized.error}`);
      return recordOutcome(normalized);
    }
    const deliveredVideos = normalized.data.data.length;
    return recordOutcome({
      ...normalized,
      billingDurationSeconds: effectiveDurationSeconds * deliveredVideos,
    });
  } finally {
    deadline.clear();
  }
}
