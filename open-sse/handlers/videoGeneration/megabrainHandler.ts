/**
 * MegaBrain (getmegabrain.com) video generation: map → queue → poll → URLs.
 *
 * The queue API is shared with images and speech (../mediaGeneration/megabrain.ts). A start
 * frame (`image`, `image_url`, `start_image`…), an end frame (`end_image`, `last_frame`) and
 * reference images (`reference_images`, `image_urls`) go to the fields the model takes them in,
 * as URLs or data URIs. The call is recorded through the dispatcher's injected recorder, as
 * job presets are. Paid from the account's MegaBrain credits.
 */

import type { RecordVideoJobCall, VideoJobResult } from "./job.ts";
import { megabrainFailure, runMegabrainJob } from "../mediaGeneration/megabrain.ts";
import { clampVideoPollIntervalMs, clampPollTimeoutMs } from "../../utils/pollBounds.ts";

type Body = Record<string, unknown>;

function firstImage(body: Body, keys: readonly string[]): string[] {
  for (const key of keys) {
    const value = body[key];
    if (typeof value === "string" && value.trim()) return [value.trim()];
  }
  return [];
}

function imageList(body: Body, keys: readonly string[]): string[] {
  const list: string[] = [];
  for (const key of keys) {
    const value = body[key];
    if (!Array.isArray(value)) continue;
    for (const item of value) if (typeof item === "string" && item.trim()) list.push(item.trim());
  }
  return [...new Set(list)];
}

const START_FRAME_KEYS = [
  "start_image",
  "first_frame",
  "image",
  "image_url",
  "imageUrl",
  "prompt_image",
  "promptImage",
];
const END_FRAME_KEYS = ["end_image", "last_frame", "end_image_url", "lastFrame"];
const REFERENCE_KEYS = ["reference_images", "references", "image_urls", "imageUrls"];

async function toVideoItems(urls: string[], wantsBase64: boolean, signal?: AbortSignal | null) {
  if (!wantsBase64) return urls.map((url) => ({ url, format: "mp4" }));
  const items = [];
  for (const url of urls) {
    const response = await fetch(url, { signal: signal ?? undefined });
    if (!response.ok) throw new Error(`MegaBrain file download failed (${response.status})`);
    const b64 = Buffer.from(await response.arrayBuffer()).toString("base64");
    items.push({ b64_json: b64, format: "mp4" });
  }
  return items;
}

async function runVideoJob({ model, body, credentials, log, signal }): Promise<VideoJobResult> {
  try {
    log?.info?.("VIDEO", `megabrain/${model} | submitting`);
    const result = await runMegabrainJob({
      model,
      body,
      images: {
        start: firstImage(body, START_FRAME_KEYS),
        end: firstImage(body, END_FRAME_KEYS),
        references: imageList(body, REFERENCE_KEYS),
      },
      credentials,
      timeoutMs: clampPollTimeoutMs(body.timeout_ms, 900_000),
      pollIntervalMs: clampVideoPollIntervalMs(body.poll_interval_ms, 5000),
      log,
      signal,
    });
    if (result.ok === false) return { success: false, status: result.status, error: result.error };
    const data = await toVideoItems(result.urls, body.response_format === "b64_json", signal);
    return { success: true, data: { created: Math.floor(Date.now() / 1000), data } };
  } catch (err) {
    const failure = megabrainFailure(err, signal);
    log?.error?.("VIDEO", `megabrain error: ${failure.error}`);
    return { success: false, status: failure.status, error: failure.error };
  }
}

export async function handleMegabrainVideoGeneration({
  model,
  provider,
  body,
  credentials,
  log,
  signal = null,
  recordCall,
}: {
  model: string;
  provider: string;
  providerConfig?: { baseUrl: string };
  body: Body;
  credentials: unknown;
  log?: {
    info?: (tag: string, msg: string) => void;
    error?: (tag: string, msg: string) => void;
  } | null;
  signal?: AbortSignal | null;
  /** Usage/call-log recorder injected by the dispatcher; the job is not recorded without it. */
  recordCall?: RecordVideoJobCall;
}): Promise<VideoJobResult> {
  const startTime = Date.now();
  const result = await runVideoJob({ model, body, credentials, log, signal });
  // A recording failure must never turn a finished generation into an error.
  try {
    await recordCall?.({ provider, model, result, durationMs: Date.now() - startTime });
  } catch {
    // ignored: the generation's own result is what the caller needs
  }
  return result;
}
