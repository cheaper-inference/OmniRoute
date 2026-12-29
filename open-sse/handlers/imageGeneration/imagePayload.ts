/**
 * Shared image-payload helpers for the /v1/images/generations dispatcher
 * (imageGeneration.ts) and its extracted providers. Lives apart from the
 * dispatcher so providers never import back into it (that cycle hid real
 * init-order coupling); the dispatcher re-exports everything here.
 */
import { fetchUntrustedRemoteImage } from "../../utils/remoteMediaFetch.ts";

const FAL_PRESET_SIZES = {
  "1024x1024": "square_hd",
  "512x512": "square",
  "1792x1024": "landscape_16_9",
  "1024x1792": "portrait_16_9",
  "1024x768": "landscape_4_3",
  "768x1024": "portrait_4_3",
  "1536x1024": "landscape_3_2",
  "1024x1536": "portrait_3_2",
  "576x1024": "portrait_16_9",
  "1024x576": "landscape_16_9",
};

function pushUniqueImageUrl(candidate: unknown, imageUrls: string[], seen: Set<string>): void {
  if (typeof candidate !== "string") return;
  const trimmed = candidate.trim();
  if (!trimmed || seen.has(trimmed)) return;
  seen.add(trimmed);
  imageUrls.push(trimmed);
}

function collectImageUrlList(list: unknown, imageUrls: string[], seen: Set<string>): void {
  if (!Array.isArray(list)) return;
  for (const candidate of list) pushUniqueImageUrl(candidate, imageUrls, seen);
}

function collectMessageImageUrls(messages: unknown, imageUrls: string[], seen: Set<string>): void {
  if (!Array.isArray(messages)) return;
  for (const message of messages) {
    if (!Array.isArray(message?.content)) continue;
    for (const part of message.content) {
      if (part?.type === "image_url") {
        pushUniqueImageUrl(part?.image_url?.url, imageUrls, seen);
      }
    }
  }
}

function readMaskUrl(body): string | null {
  if (typeof body?.mask_url === "string") return body.mask_url;
  if (typeof body?.mask === "string") return body.mask;
  return null;
}

export function extractImageInputs(body) {
  const imageUrls: string[] = [];
  const seen = new Set<string>();

  pushUniqueImageUrl(body?.image_url, imageUrls, seen);
  pushUniqueImageUrl(body?.image, imageUrls, seen);
  collectImageUrlList(body?.imageUrls, imageUrls, seen);
  collectImageUrlList(body?.image_urls, imageUrls, seen);
  collectMessageImageUrls(body?.messages, imageUrls, seen);

  return {
    imageUrl: imageUrls[0] || null,
    imageUrls,
    maskUrl: readMaskUrl(body),
  };
}

export async function resolveImageSource(source, signal?: AbortSignal) {
  if (typeof source !== "string" || source.trim().length === 0) {
    throw new Error("Invalid image source");
  }

  const trimmed = source.trim();
  const dataUriMatch = /^data:([^;]+);base64,(.+)$/i.exec(trimmed);
  if (dataUriMatch) {
    const [, contentType, base64] = dataUriMatch;
    return {
      buffer: Buffer.from(base64, "base64"),
      base64,
      contentType,
    };
  }

  if (isHttpUrl(trimmed)) {
    // Caller-input URL — public-only + DNS-pinned policy lives in fetchUntrustedRemoteImage.
    const remoteImage = await fetchUntrustedRemoteImage(trimmed, { signal });
    return {
      buffer: remoteImage.buffer,
      base64: remoteImage.buffer.toString("base64"),
      contentType: remoteImage.contentType,
    };
  }

  return {
    buffer: Buffer.from(trimmed, "base64"),
    base64: trimmed,
    contentType: "application/octet-stream",
  };
}

export function parseSizeToDimensions(size, fallback = 1024) {
  if (typeof size !== "string" || !size.includes("x")) {
    return { width: fallback, height: fallback };
  }

  const [widthRaw, heightRaw] = size.split("x");
  const width = Number(widthRaw);
  const height = Number(heightRaw);
  return {
    width: Number.isFinite(width) && width > 0 ? width : fallback,
    height: Number.isFinite(height) && height > 0 ? height : fallback,
  };
}

export function normalizeRequestedImageFormat(
  body,
  fallback = "png",
  allowedFormats = ["jpeg", "png", "webp"]
) {
  const formatCandidate =
    typeof body?.output_format === "string"
      ? body.output_format.toLowerCase()
      : typeof body?.response_format === "string" &&
          !["url", "b64_json"].includes(body.response_format.toLowerCase())
        ? body.response_format.toLowerCase()
        : fallback;

  if (allowedFormats.includes(formatCandidate)) {
    return formatCandidate;
  }

  return fallback;
}

export function mapFalImageSize(size, fallback = "square_hd") {
  if (typeof size !== "string") return fallback;
  if (FAL_PRESET_SIZES[size]) return FAL_PRESET_SIZES[size];
  if (size.includes("x")) {
    const { width, height } = parseSizeToDimensions(size, 1024);
    return { width, height };
  }
  return fallback;
}

function appendProviderCandidates(candidates: unknown[], list: unknown): void {
  if (!Array.isArray(list)) return;
  for (const item of list) {
    if (item !== undefined && item !== null) candidates.push(item);
  }
}

function collectProviderImageCandidates(payload) {
  const candidates = [];
  if (!payload) return candidates;
  appendProviderCandidates(candidates, payload.data);
  appendProviderCandidates(candidates, payload.images);
  if (payload.image) candidates.push({ b64_json: payload.image });
  if (payload.url) candidates.push({ url: payload.url });
  if (payload.sample) candidates.push({ url: payload.sample });
  const result = payload.result;
  if (result?.sample) candidates.push({ url: result.sample });
  appendProviderCandidates(candidates, result?.images);
  return candidates;
}

export async function normalizeProviderImagePayload(
  payload,
  body,
  log,
  defaultFormat,
  signal?: AbortSignal
) {
  const candidates = collectProviderImageCandidates(payload);
  const normalized = [];
  for (const candidate of candidates) {
    const item = await normalizeProviderImageCandidate(candidate, body, defaultFormat, signal);
    if (item) normalized.push(item);
  }

  if (normalized.length === 0 && log) {
    log.warn(
      "IMAGE",
      `Provider returned no recognizable image payload: ${JSON.stringify(payload).slice(0, 240)}`
    );
  }

  return normalized;
}

function readProviderImageCandidate(candidate) {
  let url = null;
  let b64 = null;

  if (typeof candidate === "string") {
    const dataUriMatch = /^data:[^;]+;base64,(.+)$/i.exec(candidate);
    if (dataUriMatch) {
      b64 = dataUriMatch[1];
    } else if (isHttpUrl(candidate)) {
      url = candidate;
    } else {
      b64 = candidate;
    }
  } else if (candidate && typeof candidate === "object") {
    url =
      firstString(candidate.url, candidate.image_url, candidate.sample, candidate.file_url) || null;
    b64 =
      firstString(candidate.b64_json, candidate.image, candidate.base64, candidate.data) || null;
  }
  return { url, b64 };
}

async function normalizeProviderImageCandidate(
  candidate,
  body,
  defaultFormat,
  signal?: AbortSignal
) {
  const wantsBase64 = body?.response_format === "b64_json" || defaultFormat === "b64_json";
  let { url, b64 } = readProviderImageCandidate(candidate);

  if (wantsBase64 && !b64 && url) {
    b64 = (await resolveImageSource(url, signal)).base64;
  }

  if (url && !wantsBase64) {
    return { url, revised_prompt: body?.prompt };
  }

  if (b64) {
    return { b64_json: b64, revised_prompt: body?.prompt };
  }

  if (url) {
    return { url, revised_prompt: body?.prompt };
  }

  return null;
}

function firstString(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.length > 0) return value;
  }
  return null;
}

export function isHttpUrl(value) {
  return typeof value === "string" && /^https?:\/\//i.test(value);
}

// The image_generation hosted tool accepts { "auto" | "low" | "medium" | "high" }
// for `quality`. Legacy image clients often send "standard" / "hd". Map those values
// so OpenWebUI's quality dropdown doesn't silently get rejected upstream.
export function mapLegacyImageQualityToImageTool(value: string): string {
  const normalized = value.toLowerCase();
  if (normalized === "standard") return "medium";
  if (normalized === "hd") return "high";
  return normalized;
}
