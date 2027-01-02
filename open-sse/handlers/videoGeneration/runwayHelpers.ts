import {
  UPSTREAM_MEDIA_LIMITS,
  downloadUpstreamMedia,
  upstreamMediaErrorText,
} from "../../utils/remoteMediaFetch.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";

// Generated videos are fetched from URLs the provider returns, so they go through the
// upstream-media policy (HTTPS, public hosts only, pinned when direct, bounded size and time).
export async function downloadResultVideo(
  url: string,
  signal?: AbortSignal | null,
  maxBytes: number = UPSTREAM_MEDIA_LIMITS.video.maxBytes
) {
  const { buffer } = await downloadUpstreamMedia(url, {
    maxBytes,
    timeoutMs: UPSTREAM_MEDIA_LIMITS.video.timeoutMs,
    signal,
  });
  return buffer;
}

/** Client-facing text for a failed result-video download. */
export function resultVideoErrorText(err: unknown): string {
  return `Failed to download video: ${sanitizeErrorMessage(upstreamMediaErrorText(err))}`;
}

type RunwayFields = Record<string, unknown>;
type RunwayVideo = { url: string; format: "mp4" } | { b64_json: string; format: "mp4" };

function isFields(value: unknown): value is RunwayFields {
  return value !== null && typeof value === "object";
}

function isList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function resolveRunwayPromptImage(body: RunwayFields): string | object | null {
  const options = isFields(body.provider_options) ? body.provider_options : undefined;
  const directCandidates = [
    body.promptImage,
    body.prompt_image,
    body.image,
    body.image_url,
    body.imageUrl,
    options?.promptImage,
    options?.prompt_image,
  ];

  for (const candidate of directCandidates) {
    if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
    if (candidate && typeof candidate === "object") return candidate;
  }

  const arrayCandidates = [
    body.imageUrls,
    body.image_urls,
    options?.imageUrls,
    options?.image_urls,
  ];
  for (const candidate of arrayCandidates) {
    if (isList(candidate) && candidate.length > 0) return candidate;
  }

  return null;
}

export function resolveRunwayRatio(body: RunwayFields): "1280:720" | "720:1280" {
  const aspectRatio = typeof body.aspect_ratio === "string" ? body.aspect_ratio : body.aspectRatio;
  if (aspectRatio === "1280:720" || aspectRatio === "720:1280") return aspectRatio;
  if (aspectRatio === "16:9") return "1280:720";
  if (aspectRatio === "9:16") return "720:1280";

  const size = typeof body.size === "string" ? body.size : "";
  const [widthRaw, heightRaw] = size.split("x");
  const width = Number(widthRaw);
  const height = Number(heightRaw);
  if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
    return width >= height ? "1280:720" : "720:1280";
  }

  return "1280:720";
}

export function resolveRunwayDuration(body: RunwayFields): number {
  if (isFiniteNumber(body.duration)) return clampRunwayDuration(body.duration);
  if (isFiniteNumber(body.frames) && isFiniteNumber(body.fps) && body.fps > 0) {
    return clampRunwayDuration(body.frames / body.fps);
  }
  return 5;
}

function clampRunwayDuration(value: number): number {
  const duration = Math.round(value);
  if (!Number.isFinite(duration)) return 5;
  return Math.min(10, Math.max(2, duration));
}

function extractRunwayOutputUrls(task: unknown): string[] {
  if (!isFields(task)) return [];
  const rawOutput = isList(task.output) ? task.output : isList(task.result) ? task.result : [];
  return rawOutput
    .map((entry) => {
      if (typeof entry === "string") return entry;
      if (!isFields(entry)) return null;
      return entry.url || entry.uri || entry.videoUrl || entry.video_url || null;
    })
    .filter((value): value is string => typeof value === "string" && value.length > 0);
}

export function extractRunwayFailureMessage(task: unknown): string | null {
  if (!isFields(task)) return null;
  const directCandidates = [
    task.failure,
    task.failureReason,
    task.error,
    task.errorMessage,
    task.message,
  ];
  for (const candidate of directCandidates) {
    if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
  }
  if (isFields(task.failure)) {
    const nestedCandidates = [
      task.failure.message,
      task.failure.reason,
      task.failure.error,
      task.failure.code,
    ];
    for (const candidate of nestedCandidates) {
      if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
    }
  }
  return null;
}

export async function normalizeRunwayVideoResult(
  task: unknown,
  body: RunwayFields,
  signal: AbortSignal | null = null
): Promise<RunwayVideo[]> {
  const urls = extractRunwayOutputUrls(task);
  if (urls.length === 0) {
    throw new Error(
      `Runway task completed without output URLs: ${JSON.stringify(task).slice(0, 400)}`
    );
  }
  if (body.response_format === "url") return urls.map((url) => ({ url, format: "mp4" }));

  // One byte budget for all outputs, so a task listing many URLs stays under the video cap.
  let remainingBytes: number = UPSTREAM_MEDIA_LIMITS.video.maxBytes;
  const videos: RunwayVideo[] = [];
  for (const url of urls) {
    let video: Buffer;
    try {
      video = await downloadResultVideo(url, signal, remainingBytes);
    } catch (err: unknown) {
      throw new Error(`Runway output fetch failed (${upstreamMediaErrorText(err)})`);
    }
    remainingBytes -= video.length;
    videos.push({ b64_json: video.toString("base64"), format: "mp4" });
  }
  return videos;
}
