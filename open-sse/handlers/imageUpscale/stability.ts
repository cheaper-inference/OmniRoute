/**
 * Stability AI upscale handler — `/v2beta/stable-image/upscale/{fast,conservative,creative}`.
 *
 * Wire contract (platform.stability.ai):
 *   - all three take multipart/form-data with an `image` part
 *   - `Accept: application/json` → `{ image: <base64>, finish_reason, seed }`
 *   - `fast`         : no prompt, fixed 4x
 *   - `conservative` : prompt REQUIRED, `creativity` 0.2-0.5 (default 0.35), synchronous
 *   - `creative`     : prompt REQUIRED, `creativity` 0-0.35 (default 0.3), **async** —
 *                      responds `{ id }`, then `GET /v2beta/results/{id}` returns 202 while
 *                      running and 200 with the base64 image when finished.
 *
 * The generation handler's stability path does not poll, so the async `creative`
 * variant is implemented here rather than delegated.
 */

import { sleep as sharedSleep } from "../../utils/sleep.ts";
import {
  buildUpscaleImageEntry,
  extractUpscaleSourceImage,
  resolveUpscaleImageSource,
  saveUpscaleErrorResult,
  saveUpscaleSuccessResult,
  toBlobBytes,
  type UpscaleCredentials,
  type UpscaleHandlerResult,
  type UpscaleLogger,
  type UpscaleImageSource,
} from "./shared.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";

const UPSCALE_ENDPOINTS: Record<string, string> = {
  fast: "/v2beta/stable-image/upscale/fast",
  conservative: "/v2beta/stable-image/upscale/conservative",
  creative: "/v2beta/stable-image/upscale/creative",
};

/** Documented `creativity` range per model — a 0-100 % request is mapped into it. */
const CREATIVITY_RANGES: Record<string, { min: number; max: number; fallback: number }> = {
  conservative: { min: 0.2, max: 0.5, fallback: 0.35 },
  creative: { min: 0, max: 0.35, fallback: 0.3 },
};

/** Models whose upstream rejects a request without a prompt. */
const PROMPT_REQUIRED = new Set(["conservative", "creative"]);

/** `creative` is an async job. */
const ASYNC_MODELS = new Set(["creative"]);

const RESULT_POLL_INTERVAL_MS = 3000;
const DEFAULT_RESULT_TIMEOUT_MS = 300_000;
const ALLOWED_OUTPUT_FORMATS = ["png", "jpeg", "webp"];
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

type StabilityOutputFormat = "png" | "jpeg" | "webp";

/**
 * Stability image base64, checked in one forward pass before `Buffer.from`:
 * - whitespace ignored: TAB, LF, CR and space only; NBSP and every other
 *   non-alphabet code point is rejected
 * - unpadded input is accepted when the data length modulo 4 is 0, 2 or 3
 * - "=" padding, if any, sits only at the end and is exactly the one or two
 *   characters that finish a 4-character group
 */
function isBase64Whitespace(code: number): boolean {
  return code === 0x09 || code === 0x0a || code === 0x0d || code === 0x20;
}

function isBase64Alphabet(code: number): boolean {
  return (
    (code >= 0x41 && code <= 0x5a) ||
    (code >= 0x61 && code <= 0x7a) ||
    (code >= 0x30 && code <= 0x39) ||
    code === 0x2b ||
    code === 0x2f
  );
}

function base64ShapeIsValid(dataLen: number, padLen: number): boolean {
  if (dataLen === 0) return false;
  if (padLen === 0) return dataLen % 4 !== 1;
  if ((dataLen + padLen) % 4 !== 0) return false;
  return padLen === (4 - (dataLen % 4)) % 4;
}

/** O(n) structure check. Returns null without allocating a decoded buffer. */
function scanStabilityBase64(input: string): { sawWhitespace: boolean } | null {
  let dataLen = 0;
  let padLen = 0;
  let sawWhitespace = false;
  let padding = false;
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (isBase64Whitespace(code)) {
      sawWhitespace = true;
      continue;
    }
    if (code === 0x3d) {
      padding = true;
      padLen += 1;
      if (padLen > 2) return null;
      continue;
    }
    if (padding || !isBase64Alphabet(code)) return null;
    dataLen += 1;
  }
  if (!base64ShapeIsValid(dataLen, padLen)) return null;
  return { sawWhitespace };
}

function stripBase64Whitespace(input: string): string {
  const chars: string[] = [];
  for (let i = 0; i < input.length; i++) {
    const char = input[i]!;
    if (!isBase64Whitespace(char.charCodeAt(0))) chars.push(char);
  }
  return chars.join("");
}

function decodeStabilityImageBase64(input: string): Buffer | null {
  const shape = scanStabilityBase64(input);
  if (!shape) return null;
  const canonical = shape.sawWhitespace ? stripBase64Whitespace(input) : input;
  return Buffer.from(canonical, "base64");
}

function pngIhdrHasSize(buffer: Buffer, offset: number, length: number): boolean {
  if (length !== 13) return false;
  return buffer.readUInt32BE(offset + 8) > 0 && buffer.readUInt32BE(offset + 12) > 0;
}

/** Full signature plus a chunk walk that reaches IEND exactly at the last byte. */
function isCompletePng(buffer: Buffer): boolean {
  if (buffer.length < PNG_SIGNATURE.length || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return false;
  }
  let offset = 8;
  let seenIhdr = false;
  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    if (length > buffer.length - offset - 12) return false;
    const type = buffer.toString("ascii", offset + 4, offset + 8);
    const next = offset + 12 + length;
    if (!seenIhdr) {
      if (type !== "IHDR" || !pngIhdrHasSize(buffer, offset, length)) return false;
      seenIhdr = true;
    } else if (type === "IEND") {
      return length === 0 && next === buffer.length;
    }
    offset = next;
  }
  return false;
}

function nextJpegMarker(buffer: Buffer, offset: number): { code: number; next: number } | null {
  if (offset >= buffer.length || buffer[offset] !== 0xff) return null;
  let cursor = offset;
  while (cursor < buffer.length && buffer[cursor] === 0xff) cursor += 1;
  if (cursor >= buffer.length) return null;
  return { code: buffer[cursor]!, next: cursor + 1 };
}

function isStandaloneJpegMarker(code: number): boolean {
  return code === 0x01 || (code >= 0xd0 && code <= 0xd7);
}

function isJpegStartOfFrame(code: number): boolean {
  return code >= 0xc0 && code <= 0xcf && code !== 0xc4 && code !== 0xc8 && code !== 0xcc;
}

function jpegSegmentEnd(buffer: Buffer, offset: number): number | null {
  if (offset + 2 > buffer.length) return null;
  const length = buffer.readUInt16BE(offset);
  if (length < 2 || offset + length > buffer.length) return null;
  return offset + length;
}

function jpegSofHasSize(buffer: Buffer, lengthOffset: number): boolean {
  const length = buffer.readUInt16BE(lengthOffset);
  if (length < 8) return false;
  return buffer.readUInt16BE(lengthOffset + 3) > 0 && buffer.readUInt16BE(lengthOffset + 5) > 0;
}

/**
 * Skips the entropy-coded data after an SOS header and returns the offset of the next real
 * marker (not a stuffed 0xFF00 or an RST). A progressive JPEG has more DHT/SOS segments
 * after the first scan, so the walk continues from there until EOI.
 */
function jpegScanEnd(buffer: Buffer, offset: number): number | null {
  let cursor = offset;
  while (cursor + 1 < buffer.length) {
    if (buffer[cursor] !== 0xff) {
      cursor += 1;
      continue;
    }
    const markerStart = cursor;
    while (cursor < buffer.length && buffer[cursor] === 0xff) cursor += 1;
    if (cursor >= buffer.length) return null;
    const code = buffer[cursor]!;
    cursor += 1;
    if (code === 0x00 || (code >= 0xd0 && code <= 0xd7)) continue;
    return markerStart;
  }
  return null;
}

function acceptJpegMarker(
  buffer: Buffer,
  marker: { code: number; next: number },
  sawFrame: boolean
): { offset: number; sawFrame: boolean; done: boolean } | null {
  if (isStandaloneJpegMarker(marker.code)) {
    return { offset: marker.next, sawFrame, done: false };
  }
  const segmentEnd = jpegSegmentEnd(buffer, marker.next);
  if (!segmentEnd) return null;
  let frame = sawFrame;
  if (isJpegStartOfFrame(marker.code)) {
    if (!jpegSofHasSize(buffer, marker.next)) return null;
    frame = true;
  }
  if (marker.code === 0xda) {
    if (!frame) return null;
    const scanEnd = jpegScanEnd(buffer, segmentEnd);
    if (scanEnd === null) return null;
    return { offset: scanEnd, sawFrame: frame, done: false };
  }
  return { offset: segmentEnd, sawFrame: frame, done: false };
}

/** SOI, a sized SOF, and an entropy scan that ends on EOI at the last byte. */
function isCompleteJpeg(buffer: Buffer): boolean {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return false;
  let offset = 2;
  let sawFrame = false;
  while (offset < buffer.length) {
    const marker = nextJpegMarker(buffer, offset);
    if (!marker) return false;
    if (marker.code === 0xd9) return sawFrame && marker.next === buffer.length;
    const step = acceptJpegMarker(buffer, marker, sawFrame);
    if (!step) return false;
    if (step.done) return true;
    offset = step.offset;
    sawFrame = step.sawFrame;
  }
  return false;
}

function webpRiffHeaderFits(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;
  if (buffer.toString("ascii", 0, 4) !== "RIFF") return false;
  if (buffer.toString("ascii", 8, 12) !== "WEBP") return false;
  return buffer.readUInt32LE(4) === buffer.length - 8;
}

function vp8lChunkHasFrame(buffer: Buffer, dataStart: number, size: number): boolean {
  if (size < 5 || dataStart + 5 > buffer.length) return false;
  if (buffer[dataStart] !== 0x2f) return false;
  return buffer.readUInt32LE(dataStart + 1) >>> 29 === 0;
}

function vp8ChunkHasFrame(buffer: Buffer, dataStart: number, size: number): boolean {
  if (size < 10 || dataStart + 10 > buffer.length) return false;
  if (
    buffer[dataStart + 3] !== 0x9d ||
    buffer[dataStart + 4] !== 0x01 ||
    buffer[dataStart + 5] !== 0x2a
  ) {
    return false;
  }
  const width = buffer.readUInt16LE(dataStart + 6) & 0x3fff;
  const height = buffer.readUInt16LE(dataStart + 8) & 0x3fff;
  return width > 0 && height > 0;
}

function vp8xChunkHasCanvas(buffer: Buffer, dataStart: number, size: number): boolean {
  if (size < 10 || dataStart + 10 > buffer.length) return false;
  const width =
    1 + (buffer[dataStart + 4]! | (buffer[dataStart + 5]! << 8) | (buffer[dataStart + 6]! << 16));
  const height =
    1 + (buffer[dataStart + 7]! | (buffer[dataStart + 8]! << 8) | (buffer[dataStart + 9]! << 16));
  return width > 0 && height > 0;
}

function webpChunkPayloadFits(
  buffer: Buffer,
  type: string,
  dataStart: number,
  size: number
): boolean {
  if (type === "VP8L") return vp8lChunkHasFrame(buffer, dataStart, size);
  if (type === "VP8 ") return vp8ChunkHasFrame(buffer, dataStart, size);
  if (type === "VP8X") return vp8xChunkHasCanvas(buffer, dataStart, size);
  return true;
}

/** RIFF size equals the file, every chunk fits, and a VP8 or VP8L frame is present. */
function isCompleteWebp(buffer: Buffer): boolean {
  if (!webpRiffHeaderFits(buffer)) return false;
  let offset = 12;
  let sawFrame = false;
  while (offset + 8 <= buffer.length) {
    const type = buffer.toString("ascii", offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    const dataStart = offset + 8;
    if (size > buffer.length - dataStart) return false;
    const next = dataStart + size + (size & 1);
    if (next > buffer.length) return false;
    if (!webpChunkPayloadFits(buffer, type, dataStart, size)) return false;
    if (type === "VP8 " || type === "VP8L") sawFrame = true;
    offset = next;
  }
  return sawFrame && offset === buffer.length;
}

function classifyCompleteUpscaleImage(buffer: Buffer): StabilityOutputFormat | null {
  if (isCompletePng(buffer)) return "png";
  if (isCompleteJpeg(buffer)) return "jpeg";
  if (isCompleteWebp(buffer)) return "webp";
  return null;
}

function takeValidStabilityImage(
  base64: string,
  outputFormat: string
): { buffer: Buffer; contentType: string } | null {
  const buffer = decodeStabilityImageBase64(base64);
  if (!buffer) return null;
  const detected = classifyCompleteUpscaleImage(buffer);
  if (!detected || detected !== outputFormat) return null;
  return { buffer, contentType: `image/${detected}` };
}

interface StabilityRequest {
  model: string;
  provider: string;
  providerConfig: { baseUrl: string };
  body: Record<string, unknown>;
  credentials: UpscaleCredentials;
  log?: UpscaleLogger;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal | null;
}

function prepareUpscale(
  model: string,
  provider: string,
  body: Record<string, unknown>,
  credentials: UpscaleCredentials,
  startTime: number
) {
  const endpoint = UPSCALE_ENDPOINTS[model];
  if (!endpoint) {
    return {
      failure: saveUpscaleErrorResult({
        provider,
        model,
        status: 400,
        startTime,
        error: `Unsupported Stability AI upscale model: ${model}. Use fast, conservative or creative.`,
      }),
    };
  }

  const token = credentials.apiKey || credentials.accessToken;
  if (!token) {
    return {
      failure: saveUpscaleErrorResult({
        provider,
        model,
        status: 401,
        startTime,
        error: "Missing Stability AI API key",
      }),
    };
  }

  const source = extractUpscaleSourceImage(body);
  if (!source) {
    return {
      failure: saveUpscaleErrorResult({
        provider,
        model,
        status: 400,
        startTime,
        error: `Stability AI upscale model ${model} requires a source image`,
      }),
    };
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (PROMPT_REQUIRED.has(model) && !prompt) {
    return {
      failure: saveUpscaleErrorResult({
        provider,
        model,
        status: 400,
        startTime,
        error:
          `Stability AI "${model}" upscale requires a prompt describing the image. ` +
          `Use the "fast" model for a prompt-free 4x upscale.`,
      }),
    };
  }

  const outputFormat = normalizeOutputFormat(body.output_format ?? body.format);
  const creativity = CREATIVITY_RANGES[model]
    ? mapCreativity(body, CREATIVITY_RANGES[model]!)
    : null;

  const requestSummary: Record<string, unknown> = { model, output_format: outputFormat };
  if (prompt) requestSummary.prompt = prompt;
  if (creativity !== null) requestSummary.creativity = creativity;

  return { endpoint, token, source, prompt, outputFormat, creativity, requestSummary };
}

function buildUpscaleForm(
  imageSource: UpscaleImageSource,
  body: Record<string, unknown>,
  outputFormat: string,
  prompt: string,
  creativity: number | null
) {
  const formData = new FormData();
  formData.append(
    "image",
    new Blob([toBlobBytes(imageSource.buffer)], { type: imageSource.contentType || "image/png" }),
    "image"
  );
  formData.append("output_format", outputFormat);
  if (prompt) formData.append("prompt", prompt);
  if (typeof body.negative_prompt === "string" && body.negative_prompt.trim()) {
    formData.append("negative_prompt", body.negative_prompt.trim());
  }
  if (creativity !== null) formData.append("creativity", String(creativity));
  if (body.seed !== undefined && body.seed !== null && String(body.seed).trim()) {
    formData.append("seed", String(body.seed));
  }
  if (typeof body.style_preset === "string" && body.style_preset.trim()) {
    formData.append("style_preset", body.style_preset.trim());
  }

  return formData;
}

function readUpscaleResult(
  finalPayload: Record<string, unknown>,
  context: {
    provider: string;
    model: string;
    startTime: number;
    requestSummary: Record<string, unknown>;
    body: Record<string, unknown>;
    outputFormat: string;
    creativity: number | null;
  }
): UpscaleHandlerResult {
  const { provider, model, startTime, requestSummary, body, outputFormat, creativity } = context;
  const finishReason = String(finalPayload.finish_reason ?? "").toUpperCase();
  if (finishReason === "CONTENT_FILTERED") {
    return saveUpscaleErrorResult({
      provider,
      model,
      status: 400,
      startTime,
      error: "Stability AI filtered the upscale result (CONTENT_FILTERED)",
      requestBody: requestSummary,
    });
  }

  const base64 = typeof finalPayload.image === "string" ? finalPayload.image : "";
  if (!base64) {
    return saveUpscaleErrorResult({
      provider,
      model,
      status: 502,
      startTime,
      error: "Stability AI upscale returned no image",
      requestBody: requestSummary,
    });
  }

  // Validate the base64 shape before allocating the decoded buffer, then require a
  // complete container of the requested output_format. The url mime comes from that
  // detection, so a truncated prefix or another format is not billed as an image.
  const image = takeValidStabilityImage(base64, outputFormat);
  if (!image) {
    return saveUpscaleErrorResult({
      provider,
      model,
      status: 502,
      startTime,
      error: "Stability AI upscale returned an image that is not valid",
      requestBody: requestSummary,
    });
  }
  return saveUpscaleSuccessResult({
    provider,
    model,
    startTime,
    requestBody: requestSummary,
    images: [
      buildUpscaleImageEntry({
        buffer: image.buffer,
        contentType: image.contentType,
        responseFormat: body.response_format,
      }),
    ],
    meta: {
      provider,
      model,
      factor: 4,
      ...(creativity !== null ? { creativity } : {}),
      ...(finalPayload.seed !== undefined ? { seed: finalPayload.seed } : {}),
    },
  });
}

function saveUpscaleException(
  err: unknown,
  context: {
    provider: string;
    model: string;
    startTime: number;
    requestSummary: Record<string, unknown>;
    log?: UpscaleLogger;
    signal?: AbortSignal | null;
  }
): UpscaleHandlerResult {
  const { provider, model, startTime, requestSummary, log, signal } = context;
  const errorText = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
  log?.error?.("IMAGE", `${provider} stability upscale exception: ${errorText}`);
  return saveUpscaleErrorResult({
    provider,
    model,
    // A client disconnect ends the poll (the provider job keeps running upstream).
    status: signal?.aborted ? 499 : 502,
    startTime,
    error: `Image upscale provider error: ${errorText}`,
    requestBody: requestSummary,
  });
}

export async function handleStabilityImageUpscale({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  fetchImpl = fetch,
  signal = null,
}: StabilityRequest): Promise<UpscaleHandlerResult> {
  const startTime = Date.now();
  const prepared = prepareUpscale(model, provider, body, credentials, startTime);
  if (Object.hasOwn(prepared, "failure")) return prepared.failure;
  const { endpoint, token, source, prompt, outputFormat, creativity, requestSummary } = prepared;
  try {
    const imageSource = await resolveUpscaleImageSource(source);

    const formData = buildUpscaleForm(imageSource, body, outputFormat, prompt, creativity);
    log?.info?.(
      "IMAGE",
      `${provider}/${model} (stability upscale)` +
        (creativity !== null ? ` | creativity=${creativity}` : "") +
        ` | output=${outputFormat}`
    );

    const baseUrl = providerConfig.baseUrl.replace(/\/$/, "");
    const response = await fetchImpl(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!response.ok) {
      const errorText = sanitizeErrorMessage(await response.text().catch(() => ""));
      log?.error?.(
        "IMAGE",
        `${provider} stability upscale error ${response.status}: ${errorText.slice(0, 200)}`
      );
      return saveUpscaleErrorResult({
        provider,
        model,
        status: response.status,
        startTime,
        error: errorText || `HTTP ${response.status}`,
        requestBody: requestSummary,
      });
    }

    const payload = (await response.json().catch(() => ({}))) as Record<string, unknown>;

    let finalPayload = payload;
    if (ASYNC_MODELS.has(model) && typeof payload.id === "string" && payload.id) {
      finalPayload = await pollStabilityResult({
        baseUrl,
        token,
        id: payload.id,
        timeoutMs: normalizePositiveNumber(body.timeout_ms, DEFAULT_RESULT_TIMEOUT_MS),
        fetchImpl,
        log,
        signal,
      });
    }

    return readUpscaleResult(finalPayload, {
      provider,
      model,
      startTime,
      requestSummary,
      body,
      outputFormat,
      creativity,
    });
  } catch (err) {
    return saveUpscaleException(err, { provider, model, startTime, requestSummary, log, signal });
  }
}

/** Poll `GET /v2beta/results/{id}` until the async creative upscale finishes. */
async function pollStabilityResult(opts: {
  baseUrl: string;
  token: string;
  id: string;
  timeoutMs: number;
  fetchImpl: typeof fetch;
  log?: UpscaleLogger;
  signal?: AbortSignal | null;
}): Promise<Record<string, unknown>> {
  const deadline = Date.now() + opts.timeoutMs;
  let attempt = 0;

  while (Date.now() < deadline) {
    if (opts.signal?.aborted) throw new Error("Request aborted");
    attempt += 1;
    const response = await opts.fetchImpl(
      `${opts.baseUrl}/v2beta/results/${encodeURIComponent(opts.id)}`,
      {
        ...(opts.signal ? { signal: opts.signal } : {}),
        method: "GET",
        headers: { Accept: "application/json", Authorization: `Bearer ${opts.token}` },
      }
    );

    if (response.status === 202) {
      opts.log?.info?.("IMAGE", `stability creative upscale pending #${attempt}`);
      await sleep(RESULT_POLL_INTERVAL_MS, opts.signal);
      continue;
    }

    if (!response.ok) {
      const text = sanitizeErrorMessage(await response.text().catch(() => ""));
      if (response.status === 429 || response.status >= 500) {
        await sleep(RESULT_POLL_INTERVAL_MS, opts.signal);
        continue;
      }
      throw new Error(
        `Stability AI upscale result failed (${response.status}): ${text.slice(0, 300)}`
      );
    }

    return (await response.json().catch(() => ({}))) as Record<string, unknown>;
  }

  throw new Error("Stability AI creative upscale timed out");
}

function normalizeOutputFormat(value: unknown): string {
  const raw = String(value ?? "")
    .trim()
    .toLowerCase();
  if (raw === "jpg") return "jpeg";
  return ALLOWED_OUTPUT_FORMATS.includes(raw) ? raw : "png";
}

/**
 * Map the API's 0-100 % creativity onto the model's documented float range.
 * An explicit in-range float (`creativity: 0.4`) is passed through untouched so
 * power users keep exact control.
 */
function mapCreativity(
  body: Record<string, unknown>,
  range: { min: number; max: number; fallback: number }
): number {
  const raw = body.creativity ?? body.creativity_percent ?? body.creativityPercent;
  if (raw === undefined || raw === null || String(raw).trim() === "") return range.fallback;

  const n = typeof raw === "number" ? raw : Number(String(raw).replace("%", "").trim());
  if (!Number.isFinite(n)) return range.fallback;

  // Values that already look like a native Stability creativity float (< 1 and not a
  // whole percent) are honored as-is, clamped to the documented range.
  if (n > 0 && n < 1) return round2(Math.max(range.min, Math.min(range.max, n)));

  const percent = Math.max(0, Math.min(100, n));
  return round2(range.min + ((range.max - range.min) * percent) / 100);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function normalizePositiveNumber(value: unknown, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

async function sleep(ms: number, signal?: AbortSignal | null): Promise<void> {
  await sharedSleep(ms, signal);
}
