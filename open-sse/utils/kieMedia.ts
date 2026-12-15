import type {
  KieMediaContract,
  KieMediaField,
} from "../config/providers/registry/kie/mediaInputs.ts";
import { isJsonObject, type JsonObject } from "./kieTask.ts";

/**
 * KIE's File Upload API (docs.kie.ai/file-upload-api/quickstart) lives on its
 * own host. Base64 upload: docs.kie.ai/file-upload-api/upload-file-base-64.
 * Uploaded files are deleted by KIE after 24 hours, which is longer than any
 * task OmniRoute polls for.
 */
export const KIE_FILE_UPLOAD_BASE_URL = "https://kieai.redpandaai.co";
const KIE_UPLOAD_PATH = "omniroute/inputs";

export interface KieMediaSources {
  images: string[];
  lastFrame: string[];
  mask: string[];
  videos: string[];
  audio: string[];
}

type FetchLike = typeof fetch;

function pushSource(target: string[], value: unknown): void {
  const items = Array.isArray(value) ? value : [value];
  for (const item of items) {
    const raw =
      typeof item === "string"
        ? item
        : isJsonObject(item) && typeof item.url === "string"
          ? item.url
          : isJsonObject(item) &&
              isJsonObject(item.image_url) &&
              typeof item.image_url.url === "string"
            ? item.image_url.url
            : null;
    const trimmed = raw?.trim();
    if (!trimmed || target.includes(trimmed)) continue;
    if (/^https?:\/\//i.test(trimmed) || /^data:[^;,]+;base64,/i.test(trimmed)) {
      target.push(trimmed);
    }
  }
}

/**
 * Collect every source picture, frame, mask, video and audio clip a caller can
 * send in an OpenAI-style body. Only public http(s) URLs and base64 data URLs
 * are kept; data URLs are uploaded to KIE before the task is created.
 */
export function collectKieMediaSources(body: JsonObject): KieMediaSources {
  const sources: KieMediaSources = { images: [], lastFrame: [], mask: [], videos: [], audio: [] };

  for (const key of [
    "image",
    "image_url",
    "image_urls",
    "imageUrls",
    "images",
    "first_frame",
    "first_frame_url",
    "start_image",
    "input_reference",
    "reference_images",
  ]) {
    pushSource(sources.images, body[key]);
  }
  if (Array.isArray(body.messages)) {
    for (const message of body.messages) {
      if (!isJsonObject(message) || !Array.isArray(message.content)) continue;
      for (const part of message.content) {
        if (isJsonObject(part) && part.type === "image_url") pushSource(sources.images, part);
      }
    }
  }
  // /v1/images/edits hands over uploaded files as bytes.
  if (Array.isArray(body.referenceImages)) {
    for (const ref of body.referenceImages) {
      if (!isJsonObject(ref) || !Buffer.isBuffer(ref.bytes)) continue;
      const mime = typeof ref.mime === "string" && ref.mime ? ref.mime : "image/png";
      pushSource(sources.images, `data:${mime};base64,${ref.bytes.toString("base64")}`);
    }
  }

  for (const key of ["last_frame", "last_frame_url", "end_image", "end_image_url"]) {
    pushSource(sources.lastFrame, body[key]);
  }
  for (const key of ["mask", "mask_url"]) pushSource(sources.mask, body[key]);
  for (const key of ["video", "video_url", "video_urls", "reference_video_urls"]) {
    pushSource(sources.videos, body[key]);
  }
  for (const key of ["audio", "audio_url", "audio_urls", "reference_audio_urls"]) {
    pushSource(sources.audio, body[key]);
  }
  return sources;
}

function extensionForMime(mime: string): string {
  const sub = mime.split("/")[1]?.split(/[+;]/)[0]?.toLowerCase() || "bin";
  return sub === "jpeg" ? "jpg" : sub.replace(/[^a-z0-9]/g, "") || "bin";
}

/** Upload one base64 data URL to KIE and return its download URL. */
export async function uploadKieDataUrl(
  dataUrl: string,
  token: string,
  fetchImpl: FetchLike = fetch
): Promise<string> {
  const mime = /^data:([^;,]+);base64,/i.exec(dataUrl)?.[1] || "application/octet-stream";
  const fileName = `omniroute-${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${extensionForMime(mime)}`;
  const res = await fetchImpl(`${KIE_FILE_UPLOAD_BASE_URL}/api/file-base64-upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ base64Data: dataUrl, uploadPath: KIE_UPLOAD_PATH, fileName }),
  });
  const data = (await res.json().catch(() => null)) as unknown;
  const record = isJsonObject(data) ? data : {};
  const result = isJsonObject(record.data) ? record.data : {};
  const url = result.downloadUrl ?? result.fileUrl;
  if (!res.ok || record.success === false || typeof url !== "string" || !url) {
    const msg = typeof record.msg === "string" ? record.msg : `status ${res.status}`;
    throw Object.assign(new Error(`KIE file upload failed: ${msg}`), {
      status: res.ok ? 502 : res.status,
    });
  }
  return url;
}

async function toPublicUrls(urls: string[], token: string, fetchImpl: FetchLike) {
  const out: string[] = [];
  for (const url of urls) {
    out.push(/^data:/i.test(url) ? await uploadKieDataUrl(url, token, fetchImpl) : url);
  }
  return out;
}

function assign(input: JsonObject, spec: KieMediaField | undefined, urls: string[]): void {
  if (!spec || urls.length === 0) return;
  if (spec.shape === "string") {
    input[spec.field] = urls[0];
  } else {
    input[spec.field] = typeof spec.max === "number" ? urls.slice(0, spec.max) : urls;
  }
}

/**
 * Build the documented `input.*` media fields for one KIE model. When the model
 * has a separate last-frame field the second picture becomes the last frame;
 * when the frames share one array (Kling 3.0, Veo 3.1) an explicit last frame
 * is appended after the first frame.
 */
export async function buildKieMediaInput(
  contract: KieMediaContract | undefined,
  sources: KieMediaSources,
  token: string,
  fetchImpl: FetchLike = fetch
): Promise<JsonObject> {
  const input: JsonObject = {};
  if (!contract) return input;

  let images = sources.images;
  let lastFrame = sources.lastFrame;
  if (contract.images && contract.lastFrame && lastFrame.length === 0 && images.length > 1) {
    lastFrame = images.slice(1, 2);
    images = images.slice(0, 1);
  } else if (contract.images && !contract.lastFrame && lastFrame.length > 0) {
    images = [...images.slice(0, 1), ...lastFrame];
  }

  const limit = (spec: KieMediaField | undefined, urls: string[]) =>
    !spec
      ? []
      : spec.shape === "string"
        ? urls.slice(0, 1)
        : urls.slice(0, spec.max ?? urls.length);

  assign(
    input,
    contract.images,
    await toPublicUrls(limit(contract.images, images), token, fetchImpl)
  );
  assign(
    input,
    contract.lastFrame,
    await toPublicUrls(limit(contract.lastFrame, lastFrame), token, fetchImpl)
  );
  assign(
    input,
    contract.mask,
    await toPublicUrls(limit(contract.mask, sources.mask), token, fetchImpl)
  );
  assign(
    input,
    contract.videos,
    await toPublicUrls(limit(contract.videos, sources.videos), token, fetchImpl)
  );
  assign(
    input,
    contract.audio,
    await toPublicUrls(limit(contract.audio, sources.audio), token, fetchImpl)
  );
  return input;
}

/** Caller-supplied `input` object: documented model options passed through as-is. */
export function callerKieInput(body: JsonObject): JsonObject {
  return isJsonObject(body.input) ? body.input : {};
}
