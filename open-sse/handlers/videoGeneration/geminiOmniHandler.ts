/**
 * Official Gemini API Interactions video generation (`POST /v1beta/interactions`).
 * Supports `gemini-omni-1.2-flash` for T2V, I2V, multi-reference (up to 6 labeled images), video input, multi-turn edits
 * (`previous_interaction_id`), and first/last-frame interpolation using `x-goog-api-key`.
 */

import { sniffImageMime } from "../imageUpscale/shared.ts";
import type { RecordVideoJobCall, VideoJobResult } from "./job.ts";
import { sleep } from "../../utils/sleep.ts";
import { clampPollTimeoutMs, clampVideoPollIntervalMs } from "../../utils/pollBounds.ts";
import {
  isRetryablePollStatus,
  MAX_CONSECUTIVE_POLL_RETRIES,
  computePollRetryDelayMs,
  parseRetryAfterMs,
} from "./pollRetry.ts";
import { abortedVideoResult } from "./abort.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { parseBase64DataUrl } from "../../utils/dataUrl.ts";
import {
  UPSTREAM_MEDIA_LIMITS,
  downloadUpstreamMedia,
  fetchUntrustedRemoteImage,
  upstreamMediaErrorText,
} from "../../utils/remoteMediaFetch.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../../utils/proxyFetchTransportSupport.ts";

type Body = Record<string, unknown>;
type LoggerLike = {
  info?: (tag: string, msg: string) => void;
  error?: (tag: string, msg: string) => void;
} | null;

interface PollResponsePayload {
  status?: unknown;
  error?: { message?: unknown };
  output_video?: { data?: unknown; uri?: unknown };
  outputs?: Array<{ type?: unknown; data?: unknown; uri?: unknown }>;
  steps?: Array<{
    type?: unknown;
    content?: Array<{ type?: unknown; data?: unknown; uri?: unknown }>;
  }>;
}

const DEFAULT_GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const START_IMAGE_KEYS = [
  "image",
  "image_url",
  "imageUrl",
  "start_image",
  "first_frame",
  "prompt_image",
  "promptImage",
];
const END_IMAGE_KEYS = ["end_image", "endImage", "last_frame", "lastFrame"];
const VIDEO_KEYS = ["video", "video_url", "videoUrl"];
const REF_IMAGE_KEYS = ["image", "url", "data", "image_url"];
const MAX_REFERENCE_IMAGES = 6;
const MAX_DOWNLOAD_REDIRECTS = 3;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
const INTERACTIONS_IMAGE_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/gif",
  "image/bmp",
  "image/tiff",
]);

function firstString(body: Body, keys: readonly string[]): string | null {
  for (const key of keys) {
    const val = body[key];
    if (typeof val === "string" && val.trim()) return val.trim();
  }
  return null;
}

function flattenErrorText(raw: string, fallback: string): string {
  const collapsed = raw.replace(/\s+/g, " ").trim().slice(0, 500);
  return sanitizeErrorMessage(collapsed || fallback);
}

function resolveAspectRatio(body: Body): "16:9" | "9:16" {
  const ar =
    typeof body.aspect_ratio === "string" && body.aspect_ratio.trim()
      ? body.aspect_ratio.trim()
      : typeof body.aspectRatio === "string" && body.aspectRatio.trim()
        ? body.aspectRatio.trim()
        : "";
  if (ar === "16:9" || ar === "9:16") return ar;
  const size = typeof body.size === "string" ? body.size.trim().toLowerCase() : "";
  if (size === "1080x1920" || size === "720x1280" || size === "1024x1792") return "9:16";
  return "16:9";
}

function resolveResolution(body: Body): "360p" | "720p" | "1080p" | "4k" {
  const raw = typeof body.resolution === "string" ? body.resolution.trim().toLowerCase() : "";
  if (raw === "360p" || raw === "720p" || raw === "1080p" || raw === "4k") return raw;
  return "720p";
}

/**
 * Duration to request. An edit has to keep the length of its source video, so without a duration
 * from the caller nothing is sent for it (undefined); a new video defaults to 5 seconds.
 */
function resolveDurationString(
  body: Body,
  isTwoFrameInterpolation: boolean,
  isEdit: boolean
): string | undefined {
  const rawVal = body.duration ?? body.durationSeconds ?? body.seconds;
  let parsed = isEdit ? NaN : 5;
  if (typeof rawVal === "number" && Number.isFinite(rawVal)) {
    parsed = rawVal;
  } else if (typeof rawVal === "string") {
    const m = rawVal.trim().match(/^(\d+(?:\.\d+)?)s?$/i);
    if (m) parsed = Number(m[1]);
  }
  if (Number.isNaN(parsed)) return undefined;
  const maxDur = isTwoFrameInterpolation ? 10 : 15;
  const clamped = Math.max(3, Math.min(maxDur, Math.round(parsed)));
  return `${clamped}s`;
}

function parseVideoDataUri(raw: string): { data: string; mimeType: string } | null {
  const parsed = parseBase64DataUrl(raw, { caseInsensitive: true });
  if (!parsed) return null;
  const mimeType = parsed.mediaType.trim().toLowerCase();
  if (!/^video\/[a-z0-9.+-]+$/i.test(mimeType)) return null;
  return { mimeType, data: parsed.data };
}

/**
 * Inputs the interaction would drop. Refusing them before the submit keeps the caller from paying
 * for a video made without them. Returns the 400 message, or null when every input can be sent.
 */
function findUnsupportedInput(body: Body): string | null {
  const videos = VIDEO_KEYS.map((key) => body[key]).filter((v) => v != null && v !== "");
  if (videos.some((v) => typeof v !== "string" || !parseVideoDataUri(v.trim()))) {
    return "Gemini Omni accepts an input video only as a base64 data URI (data:video/mp4;base64,...), not as a link";
  }
  const refs = Array.isArray(body.reference_images) ? body.reference_images.length : 0;
  if (refs > MAX_REFERENCE_IMAGES) {
    return `Gemini Omni accepts up to ${MAX_REFERENCE_IMAGES} reference_images, got ${refs}`;
  }
  if (refs > 0 && firstString(body, [...START_IMAGE_KEYS, ...END_IMAGE_KEYS])) {
    return "Gemini Omni cannot combine reference_images with a start or end image; send one or the other";
  }
  return null;
}

function assertValidMp4(buf: Buffer): void {
  if (buf.length < 12 || buf.subarray(4, 8).toString("ascii") !== "ftyp") {
    throw new Error("Gemini Omni video payload is not a valid MP4 (missing ftyp header)");
  }
}

function extractRefEntry(item: unknown): { src: string | null; label: string } {
  if (typeof item === "string" && item.trim()) return { src: item.trim(), label: "" };
  if (!item || typeof item !== "object") return { src: null, label: "" };
  const obj = item as Record<string, unknown>;
  const src = firstString(obj, REF_IMAGE_KEYS);
  const label = typeof obj.label === "string" && obj.label.trim() ? obj.label.trim() : "";
  return { src, label };
}

function nonEmptyString(val: unknown): string {
  return typeof val === "string" ? val.trim() : "";
}

function resolveInteractionsImageMime(img: { buffer?: Buffer; contentType?: string }): string {
  const declared = typeof img.contentType === "string" ? img.contentType.trim().toLowerCase() : "";
  if (INTERACTIONS_IMAGE_MIMES.has(declared)) return declared;
  return img.buffer ? sniffImageMime(img.buffer) : "image/png";
}

async function resolveGeminiImageInput(
  source: string,
  signal: AbortSignal | null
): Promise<{ base64: string; mimeType: string }> {
  if (signal?.aborted) {
    throw signal.reason ?? new DOMException("Aborted", "AbortError");
  }
  const trimmed = typeof source === "string" ? source.trim() : "";
  if (!trimmed) throw new Error("Invalid image source");

  const parsed = parseBase64DataUrl(trimmed, { caseInsensitive: true });
  if (parsed) {
    const buffer = Buffer.from(parsed.data, "base64");
    return {
      base64: parsed.data,
      mimeType: resolveInteractionsImageMime({ buffer, contentType: parsed.mediaType }),
    };
  }
  if (/^https?:\/\//i.test(trimmed)) {
    const remote = await fetchUntrustedRemoteImage(trimmed, { signal: signal ?? undefined });
    return {
      base64: remote.buffer.toString("base64"),
      mimeType: resolveInteractionsImageMime({
        buffer: remote.buffer,
        contentType: remote.contentType,
      }),
    };
  }
  const buffer = Buffer.from(trimmed, "base64");
  return { base64: trimmed, mimeType: sniffImageMime(buffer) };
}

async function pushResolvedImage(
  input: Array<Record<string, unknown>>,
  src: string,
  signal: AbortSignal | null
): Promise<void> {
  const img = await resolveGeminiImageInput(src, signal);
  input.push({
    type: "image",
    data: img.base64,
    mime_type: img.mimeType,
  });
}

async function appendReferenceImages(
  input: Array<Record<string, unknown>>,
  rawRefs: unknown[],
  signal: AbortSignal | null
): Promise<number> {
  let refCount = 0;
  for (const item of rawRefs) {
    const { src, label } = extractRefEntry(item);
    if (!src) continue;
    if (label) input.push({ type: "text", text: label });
    await pushResolvedImage(input, src, signal);
    refCount += 1;
  }
  return refCount;
}

async function appendStartEndFrames(
  input: Array<Record<string, unknown>>,
  body: Body,
  signal: AbortSignal | null
): Promise<boolean> {
  const startImage = firstString(body, START_IMAGE_KEYS);
  if (startImage) await pushResolvedImage(input, startImage, signal);
  const endImage = firstString(body, END_IMAGE_KEYS);
  if (!endImage) return false;
  await pushResolvedImage(input, endImage, signal);
  return Boolean(startImage);
}

async function buildGeminiOmniInput(
  body: Body,
  signal: AbortSignal | null
): Promise<{
  input: Array<Record<string, unknown>>;
  refCount: number;
  isTwoFrameInterpolation: boolean;
}> {
  const input: Array<Record<string, unknown>> = [];
  const rawRefs = Array.isArray(body.reference_images) ? body.reference_images : [];
  const refCount = rawRefs.length > 0 ? await appendReferenceImages(input, rawRefs, signal) : 0;
  const isTwoFrameInterpolation =
    rawRefs.length === 0 ? await appendStartEndFrames(input, body, signal) : false;

  const videoSrc = firstString(body, VIDEO_KEYS);
  const parsedVid = videoSrc ? parseVideoDataUri(videoSrc) : null;
  if (parsedVid) {
    input.push({ type: "video", data: parsedVid.data, mime_type: parsedVid.mimeType });
  }
  input.push({ type: "text", text: String(body.prompt ?? "") });
  return { input, refCount, isTwoFrameInterpolation };
}

function isTrustedGeminiDownloadOrigin(url: URL, baseUrl: string): boolean {
  if (url.protocol !== "https:") return false;
  try {
    if (url.origin === new URL(baseUrl).origin) return true;
  } catch {
    // ignore malformed baseUrl
  }
  return url.origin === new URL(DEFAULT_GEMINI_BASE_URL).origin;
}

/** Read a download from the Gemini API host, refusing it once it passes the shared video cap. */
async function readCappedVideo(res: Response): Promise<Buffer> {
  const { maxBytes } = UPSTREAM_MEDIA_LIMITS.video;
  const tooLarge = `Remote media exceeds ${maxBytes} byte limit`;
  if (Number(res.headers.get("content-length")) > maxBytes) {
    await res.body?.cancel().catch(() => {});
    throw new Error(tooLarge);
  }
  const reader = res.body?.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (let part = await reader?.read(); part && !part.done; part = await reader?.read()) {
    total += part.value.byteLength;
    if (total > maxBytes) {
      await reader?.cancel().catch(() => {});
      throw new Error(tooLarge);
    }
    chunks.push(part.value);
  }
  return Buffer.concat(chunks, total);
}

/**
 * Files on the Gemini API host need the API key, which downloadUpstreamMedia never sends, so those
 * hops are fetched here. The first hop to any other host, other Google hosts included, goes through
 * downloadUpstreamMedia, which sends no key and allows only public HTTPS addresses.
 */
async function fetchGeminiOmniVideo(
  uri: string,
  baseUrl: string,
  apiKey: string,
  signal: AbortSignal | null
): Promise<Buffer> {
  let url = new URL(uri);
  for (let hop = 0; isTrustedGeminiDownloadOrigin(url, baseUrl); hop += 1) {
    const res = await fetch(url.toString(), {
      method: "GET",
      headers: { "x-goog-api-key": apiKey },
      redirect: "manual",
      signal: signal ?? undefined,
    });
    if (!REDIRECT_STATUSES.has(res.status)) {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return readCappedVideo(res);
    }
    const location = res.headers.get("location");
    if (!location || hop >= MAX_DOWNLOAD_REDIRECTS) throw new Error("redirect failed");
    url = new URL(location, url);
  }
  const { buffer } = await downloadUpstreamMedia(url.toString(), {
    ...UPSTREAM_MEDIA_LIMITS.video,
    signal,
  });
  return buffer;
}

async function downloadGeminiOmniVideo({
  uri,
  baseUrl,
  apiKey,
  signal,
}: {
  uri: string;
  baseUrl: string;
  apiKey: string;
  signal: AbortSignal | null;
}): Promise<{ buf: Buffer } | { result: VideoJobResult }> {
  try {
    return { buf: await fetchGeminiOmniVideo(uri, baseUrl, apiKey, signal) };
  } catch (err) {
    // An abort or the generation deadline keeps its own status (499 / 504).
    if (signal?.aborted) throw err;
    const reason = flattenErrorText(upstreamMediaErrorText(err), "unknown error");
    return {
      result: { success: false, status: 502, error: `Gemini Omni download failed: ${reason}` },
    };
  }
}

function collectVideoItems(
  pollData: PollResponsePayload
): Array<{ type?: unknown; data?: unknown; uri?: unknown }> {
  const outputs = Array.isArray(pollData.outputs) ? pollData.outputs : [];
  const steps = Array.isArray(pollData.steps) ? pollData.steps : [];
  const stepItems = steps
    .filter((s) => s.type === "model_output")
    .flatMap((s) => (Array.isArray(s.content) ? s.content : []));
  return [...outputs, ...stepItems].filter((item) => item?.type === "video");
}

function extractVideoOutput(pollData: PollResponsePayload): { b64: string; uri: string } {
  let b64 = nonEmptyString(pollData.output_video?.data);
  let uri = nonEmptyString(pollData.output_video?.uri);

  for (const item of collectVideoItems(pollData)) {
    b64 ||= nonEmptyString(item.data);
    uri ||= nonEmptyString(item.uri);
  }
  return { b64, uri };
}

async function submitGeminiOmniInteraction({
  baseUrl,
  apiKey,
  payload,
  signal,
}: {
  baseUrl: string;
  apiKey: string;
  payload: Record<string, unknown>;
  signal: AbortSignal | null;
}): Promise<{ interactionId: string } | { result: VideoJobResult }> {
  const reqInit: FetchWithDispatcherOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify(payload),
    signal: signal ?? undefined,
    [PROXY_FETCH_NO_REPLAY]: true,
  };
  const submitRes = await fetch(`${baseUrl}/interactions`, reqInit);
  if (!submitRes.ok) {
    const errText = await submitRes.text().catch(() => "");
    return {
      result: {
        success: false,
        status: submitRes.status,
        error: flattenErrorText(errText, `Gemini Omni HTTP ${submitRes.status}`),
      },
    };
  }
  const interaction = (await submitRes.json()) as { id?: unknown };
  const interactionId = typeof interaction?.id === "string" ? interaction.id.trim() : "";
  if (!interactionId) {
    return {
      result: {
        success: false,
        status: 502,
        error: "Gemini Omni did not return an interaction id",
      },
    };
  }
  return { interactionId };
}

async function formatPollFailure(pollRes: Response): Promise<{ result: VideoJobResult }> {
  const errText = await pollRes.text().catch(() => "");
  return {
    result: {
      success: false,
      status: pollRes.status,
      error: flattenErrorText(errText, `Gemini Omni poll HTTP ${pollRes.status}`),
    },
  };
}

function handlePollResponseStatus(
  pollData: PollResponsePayload,
  interactionId: string
): "pending" | { data: PollResponsePayload } | { result: VideoJobResult } {
  const status = String(pollData?.status ?? "").toLowerCase();
  if (!status || status === "in_progress" || status === "queued" || status === "pending") {
    return "pending";
  }
  if (status !== "completed") {
    const msg = pollData?.error?.message
      ? String(pollData.error.message)
      : `Gemini Omni interaction ${interactionId} ${status}`;
    return {
      result: {
        success: false,
        status: 502,
        error: flattenErrorText(msg, `Gemini Omni interaction ${status}`),
      },
    };
  }
  return { data: pollData };
}

interface DeadlineScope {
  deadline: number;
  signal: AbortSignal;
  callerSignal: AbortSignal | null;
  isTimedOut: () => boolean;
  cleanup: () => void;
}

function createDeadlineScope(timeoutMs: number, callerSignal: AbortSignal | null): DeadlineScope {
  const deadline = Date.now() + timeoutMs;
  const timeoutController = new AbortController();
  const timer = setTimeout(() => {
    timeoutController.abort(new Error("Gemini Omni generation timed out"));
  }, timeoutMs);
  const signal = callerSignal
    ? AbortSignal.any([callerSignal, timeoutController.signal])
    : timeoutController.signal;
  return {
    deadline,
    signal,
    callerSignal,
    isTimedOut: () => timeoutController.signal.aborted && !callerSignal?.aborted,
    cleanup: () => clearTimeout(timer),
  };
}

function timeoutVideoResult(): VideoJobResult {
  return { success: false, status: 504, error: "Gemini Omni generation timed out" };
}

async function boundedSleep(ms: number, scope: DeadlineScope): Promise<VideoJobResult | null> {
  if (scope.callerSignal?.aborted) return abortedVideoResult();
  const remaining = scope.deadline - Date.now();
  if (remaining <= 0 || scope.isTimedOut()) return timeoutVideoResult();
  await sleep(Math.min(ms, remaining), scope.signal);
  if (scope.callerSignal?.aborted) return abortedVideoResult();
  if (scope.isTimedOut() || Date.now() >= scope.deadline) return timeoutVideoResult();
  return null;
}

async function pollGeminiOmniInteraction({
  baseUrl,
  interactionId,
  apiKey,
  body,
  scope,
}: {
  baseUrl: string;
  interactionId: string;
  apiKey: string;
  body: Body;
  scope: DeadlineScope;
}): Promise<{ data: PollResponsePayload } | { result: VideoJobResult }> {
  const pollPath = interactionId.startsWith("interactions/")
    ? interactionId
    : `interactions/${encodeURIComponent(interactionId)}`;
  const pollUrl = `${baseUrl}/${pollPath}`;
  const intervalMs = clampVideoPollIntervalMs(body.poll_interval_ms, 5000);
  let retries = 0;

  while (Date.now() < scope.deadline) {
    const waitErr = await boundedSleep(intervalMs, scope);
    if (waitErr) return { result: waitErr };

    const pollRes = await fetch(pollUrl, {
      method: "GET",
      headers: { "x-goog-api-key": apiKey },
      signal: scope.signal,
    });
    if (!pollRes.ok) {
      if (!isRetryablePollStatus(pollRes.status) || retries >= MAX_CONSECUTIVE_POLL_RETRIES) {
        return formatPollFailure(pollRes);
      }
      retries += 1;
      const delayMs = computePollRetryDelayMs(
        intervalMs,
        retries,
        parseRetryAfterMs(pollRes.headers.get("retry-after"))
      );
      const retryWaitErr = await boundedSleep(delayMs, scope);
      if (retryWaitErr) return { result: retryWaitErr };
      continue;
    }
    retries = 0;

    const pollData = (await pollRes.json()) as PollResponsePayload;
    const outcome = handlePollResponseStatus(pollData, interactionId);
    if (outcome !== "pending") return outcome;
  }

  return { result: timeoutVideoResult() };
}

function resolveGeminiApiKey(
  credentials: { apiKey?: unknown; accessToken?: unknown } | null
): string {
  return nonEmptyString(credentials?.apiKey) || nonEmptyString(credentials?.accessToken);
}

async function resolveVideoBuffer({
  b64,
  uri,
  baseUrl,
  apiKey,
  signal,
}: {
  b64: string;
  uri: string;
  baseUrl: string;
  apiKey: string;
  signal: AbortSignal | null;
}): Promise<{ buf: Buffer } | { result: VideoJobResult }> {
  if (b64) return { buf: Buffer.from(b64, "base64") };
  if (uri) return downloadGeminiOmniVideo({ uri, baseUrl, apiKey, signal });
  return {
    result: { success: false, status: 502, error: "Gemini Omni completed without video output" },
  };
}

function buildInteractionsPayload(
  model: string,
  body: Body,
  input: Array<Record<string, unknown>>,
  isTwoFrameInterpolation: boolean
): Record<string, unknown> {
  const prevId = nonEmptyString(body.previous_interaction_id);
  const isEdit = Boolean(prevId) || input.some((item) => item.type === "video");
  const payload: Record<string, unknown> = {
    model,
    background: true,
    input,
    response_format: {
      type: "video",
      aspect_ratio: resolveAspectRatio(body),
      resolution: resolveResolution(body),
      duration: resolveDurationString(body, isTwoFrameInterpolation, isEdit),
      delivery: "inline",
    },
  };
  if (prevId) payload.previous_interaction_id = prevId;
  return payload;
}

async function runGeminiOmni({
  model,
  providerConfig,
  body,
  credentials,
  log,
  signal,
}: {
  model: string;
  providerConfig: { baseUrl: string };
  body: Body;
  credentials: { apiKey?: unknown; accessToken?: unknown } | null;
  log?: LoggerLike;
  signal: AbortSignal | null;
}): Promise<VideoJobResult> {
  const apiKey = resolveGeminiApiKey(credentials);
  if (!apiKey) return { success: false, status: 401, error: "Gemini API key is missing" };
  const unsupported = findUnsupportedInput(body);
  if (unsupported) return { success: false, status: 400, error: unsupported };

  const baseUrl = (providerConfig.baseUrl || DEFAULT_GEMINI_BASE_URL).replace(/\/+$/, "");
  const scope = createDeadlineScope(clampPollTimeoutMs(body.timeout_ms, 360_000), signal);
  try {
    const { input, refCount, isTwoFrameInterpolation } = await buildGeminiOmniInput(
      body,
      scope.signal
    );
    const payload = buildInteractionsPayload(model, body, input, isTwoFrameInterpolation);
    const rf = payload.response_format as Record<string, string>;
    log?.info?.(
      "VIDEO",
      `gemini/${model} | submitting interactions (${rf.aspect_ratio}, ${rf.resolution}, ${rf.duration ?? "no duration"}, refs=${refCount})`
    );
    const submitted = await submitGeminiOmniInteraction({
      baseUrl,
      apiKey,
      payload,
      signal: scope.signal,
    });
    if ("result" in submitted) return submitted.result;

    const polled = await pollGeminiOmniInteraction({
      baseUrl,
      interactionId: submitted.interactionId,
      apiKey,
      body,
      scope,
    });
    if ("result" in polled) return polled.result;

    const resolved = await resolveVideoBuffer({
      ...extractVideoOutput(polled.data),
      baseUrl,
      apiKey,
      signal: scope.signal,
    });
    if ("result" in resolved) return resolved.result;

    assertValidMp4(resolved.buf);
    return {
      success: true,
      data: {
        created: Math.floor(Date.now() / 1000),
        interaction_id: submitted.interactionId,
        data: [{ b64_json: resolved.buf.toString("base64"), format: "mp4" }],
      },
    };
  } catch (err) {
    if (scope.isTimedOut()) return timeoutVideoResult();
    throw err;
  } finally {
    scope.cleanup();
  }
}

export async function handleGeminiOmniVideoGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  signal = null,
  recordCall,
}: {
  model: string;
  provider: string;
  providerConfig: { baseUrl: string };
  body: Body;
  credentials: { apiKey?: unknown; accessToken?: unknown } | null;
  log?: LoggerLike;
  signal?: AbortSignal | null;
  recordCall?: RecordVideoJobCall;
}): Promise<VideoJobResult> {
  const startTime = Date.now();
  let result: VideoJobResult;
  try {
    result = await runGeminiOmni({ model, providerConfig, body, credentials, log, signal });
  } catch (err) {
    if (signal?.aborted) {
      result = abortedVideoResult();
    } else {
      const msg = flattenErrorText(
        err instanceof Error ? err.message : String(err),
        "Gemini Omni error"
      );
      log?.error?.("VIDEO", `gemini/${model} error: ${msg}`);
      result = { success: false, status: 502, error: msg };
    }
  }
  try {
    await recordCall?.({ provider, model, result, durationMs: Date.now() - startTime });
  } catch {
    // ignore call-log errors
  }
  return result;
}
