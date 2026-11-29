import { saveCallLog } from "../../imageResult.ts";
import { sleep } from "../../../utils/sleep.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import {
  UPSTREAM_MEDIA_LIMITS,
  downloadUpstreamMedia,
  upstreamMediaErrorText,
} from "../../../utils/remoteMediaFetch.ts";

const DEFAULT_ASPECT = "4:3";
const KNOWN_ASPECTS = new Set([
  "1:1",
  "4:3",
  "3:4",
  "3:2",
  "2:3",
  "5:4",
  "4:5",
  "16:9",
  "9:16",
  "21:9",
]);

/** Map OpenAI `size` / `aspect_ratio` into Higgsfield aspect_ratio values. */
export function resolveHiggsfieldAspectRatio(body: {
  size?: unknown;
  aspect_ratio?: unknown;
}): string {
  const direct =
    typeof body.aspect_ratio === "string"
      ? body.aspect_ratio.trim().toLowerCase()
      : typeof body.size === "string" && body.size.includes(":")
        ? body.size.trim().toLowerCase()
        : "";
  if (direct && KNOWN_ASPECTS.has(direct)) return direct;

  const size = typeof body.size === "string" ? body.size.trim().toLowerCase() : "";
  const match = size.match(/^(\d+)x(\d+)$/i);
  if (!match) return DEFAULT_ASPECT;
  const w = Number(match[1]);
  const h = Number(match[2]);
  if (!(w > 0 && h > 0)) return DEFAULT_ASPECT;
  const ratio = w / h;
  if (ratio >= 2.0) return "21:9";
  if (ratio >= 1.6) return "16:9";
  if (ratio >= 1.4) return "3:2";
  if (ratio >= 1.15) return "4:3";
  if (ratio >= 0.88) return "1:1";
  if (ratio >= 0.7) return "3:4";
  if (ratio >= 0.6) return "2:3";
  return "9:16";
}

/** Strip accidental Bearer/Key prefixes so stored cred can be raw KEY_ID:KEY_SECRET. */
export function normalizeHiggsfieldApiKey(raw: string): string {
  let s = String(raw || "").trim();
  for (const prefix of ["Bearer ", "bearer ", "Key ", "key "]) {
    if (s.startsWith(prefix)) s = s.slice(prefix.length).trim();
  }
  return s;
}

function soulResolution(quality: unknown): "720p" | "1080p" {
  const q = typeof quality === "string" ? quality.trim().toLowerCase() : "";
  if (q === "hd" || q === "high" || q === "1080p" || q === "2k" || q === "4k") return "1080p";
  return "720p";
}

function collectImageSources(body: Record<string, unknown>): string[] {
  const out: string[] = [];
  const push = (v: unknown) => {
    if (typeof v === "string" && v.trim()) out.push(v.trim());
  };
  push(body.image);
  push(body.image_url);
  if (Array.isArray(body.image_urls)) {
    for (const item of body.image_urls) push(item);
  }
  if (Array.isArray(body.images)) {
    for (const item of body.images) {
      if (typeof item === "string") push(item);
      else if (
        item &&
        typeof item === "object" &&
        typeof (item as { url?: unknown }).url === "string"
      ) {
        push((item as { url: string }).url);
      }
    }
  }
  return out;
}

/** Build the JSON body POSTed to `https://api.higgsfield.ai/<slug>`. */
export function buildHiggsfieldImagePayload(
  slug: string,
  body: Record<string, unknown>
): Record<string, unknown> {
  const prompt = typeof body.prompt === "string" ? body.prompt : String(body.prompt ?? "");
  const aspectRatio = resolveHiggsfieldAspectRatio(body);
  const imgSources = collectImageSources(body);

  if (slug.startsWith("bytedance/seedream/")) {
    const payload: Record<string, unknown> = {
      prompt,
      aspect_ratio: aspectRatio,
      resolution: "2K",
    };
    if (imgSources.length > 0) {
      payload.image_urls = imgSources.slice(0, 10);
    }
    return payload;
  }

  if (slug.startsWith("higgsfield-ai/soul/")) {
    const payload: Record<string, unknown> = {
      prompt,
      aspect_ratio: aspectRatio,
      resolution: soulResolution(body.quality),
    };
    if (slug.includes("image-to-image") && imgSources.length > 0) {
      payload.image_url = imgSources[0];
    } else {
      payload.num_images = 1;
    }
    return payload;
  }

  const payload: Record<string, unknown> = {
    prompt,
    num_images: 1,
    aspect_ratio: aspectRatio,
  };
  if (imgSources.length > 1) payload.image_urls = imgSources;
  else if (imgSources.length === 1) payload.image_url = imgSources[0];
  return payload;
}

function authHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Key ${token}`,
    Accept: "application/json",
  };
}

function statusMessage(status: {
  error?: unknown;
  detail?: unknown;
  request_id?: unknown;
}): string {
  const err = typeof status.error === "string" ? status.error.trim() : "";
  const detail = typeof status.detail === "string" ? status.detail.trim() : "";
  return err || detail || "upstream generation failed";
}

export async function handleHiggsfieldImageGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  pollIntervalMs = 2000,
}) {
  const startTime = Date.now();
  const token = normalizeHiggsfieldApiKey(credentials?.apiKey || "");
  const prompt = typeof body.prompt === "string" ? body.prompt : String(body.prompt ?? "");
  const slug = String(model || "higgsfield-ai/soul/standard").replace(/^\/+/, "");
  const baseUrl = String(providerConfig.baseUrl || "https://api.higgsfield.ai").replace(/\/$/, "");
  const statusBase = String(providerConfig.statusUrl || `${baseUrl}/requests`).replace(/\/$/, "");

  if (log) {
    log.info("IMAGE", `${provider}/${slug} (higgsfield) | prompt: "${prompt.slice(0, 60)}..."`);
  }

  try {
    if (!token) {
      return {
        success: false,
        status: 401,
        error: "Higgsfield API key required (KEY_ID:KEY_SECRET)",
      };
    }
    if (!prompt.trim()) {
      return { success: false, status: 400, error: "prompt is required" };
    }

    const submitUrl = `${baseUrl}/${slug}`;
    const payload = buildHiggsfieldImagePayload(slug, body);
    const res = await fetch(submitUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders(token) },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errorText = await res.text();
      saveCallLog({
        method: "POST",
        path: "/v1/images/generations",
        status: res.status,
        model: `${provider}/${slug}`,
        provider,
        duration: Date.now() - startTime,
        error: errorText.slice(0, 500),
      }).catch(() => {});
      return { success: false, status: res.status, error: errorText };
    }

    const submitted = await res.json();
    const requestId = String(submitted.request_id || "").trim();
    let statusUrl = String(submitted.status_url || "").trim();
    if (!statusUrl && requestId) {
      statusUrl = `${statusBase}/${encodeURIComponent(requestId)}/status`;
    }
    if (!statusUrl) {
      return {
        success: false,
        status: 502,
        error: "Higgsfield response missing request_id and status_url",
      };
    }

    const initialStatus = String(submitted.status || "").toLowerCase();
    if (initialStatus === "completed" || initialStatus === "succeeded") {
      const imgUrl = submitted.images?.[0]?.url;
      if (imgUrl) {
        return await finishWithImage({
          imgUrl,
          provider,
          model: slug,
          startTime,
        });
      }
    }
    if (
      initialStatus === "failed" ||
      initialStatus === "nsfw" ||
      initialStatus === "canceled" ||
      initialStatus === "cancelled"
    ) {
      const msg = statusMessage(submitted);
      saveCallLog({
        method: "POST",
        path: "/v1/images/generations",
        status: 502,
        model: `${provider}/${slug}`,
        provider,
        duration: Date.now() - startTime,
        error: msg,
      }).catch(() => {});
      return { success: false, status: 502, error: `Higgsfield request failed: ${msg}` };
    }

    const deadline = Date.now() + 600_000;
    let interval = Math.max(0, pollIntervalMs);
    while (Date.now() < deadline) {
      await sleep(interval);
      if (interval < 5000) interval = Math.min(5000, interval + 500);

      const statusRes = await fetch(statusUrl, { headers: authHeaders(token) });
      if (statusRes.status >= 500) continue;
      if (!statusRes.ok) {
        const errorText = await statusRes.text();
        return {
          success: false,
          status: statusRes.status,
          error: `Higgsfield status poll failed: ${errorText.slice(0, 500)}`,
        };
      }
      const status = await statusRes.json();
      const st = String(status.status || "").toLowerCase();
      if (st === "completed" || st === "succeeded") {
        const imgUrl = status.images?.[0]?.url;
        if (!imgUrl) {
          return {
            success: false,
            status: 502,
            error: `Higgsfield job ${requestId || "unknown"} completed without image output`,
          };
        }
        return await finishWithImage({
          imgUrl,
          provider,
          model: slug,
          startTime,
        });
      }
      if (st === "failed" || st === "nsfw" || st === "canceled" || st === "cancelled") {
        const msg = statusMessage(status);
        saveCallLog({
          method: "POST",
          path: "/v1/images/generations",
          status: 502,
          model: `${provider}/${slug}`,
          provider,
          duration: Date.now() - startTime,
          error: msg,
        }).catch(() => {});
        return { success: false, status: 502, error: `Higgsfield request failed: ${msg}` };
      }
    }

    saveCallLog({
      method: "POST",
      path: "/v1/images/generations",
      status: 504,
      model: `${provider}/${slug}`,
      provider,
      duration: Date.now() - startTime,
      error: "Higgsfield image generation timed out",
    }).catch(() => {});
    return { success: false, status: 504, error: "Higgsfield image generation timed out" };
  } catch (err) {
    if (log) log.error("IMAGE", `${provider} higgsfield error: ${(err as Error).message}`);
    saveCallLog({
      method: "POST",
      path: "/v1/images/generations",
      status: 502,
      model: `${provider}/${slug}`,
      provider,
      duration: Date.now() - startTime,
      error: sanitizeErrorMessage((err as Error).message || err),
    }).catch(() => {});
    return {
      success: false,
      status: 502,
      error: `Image provider error: ${sanitizeErrorMessage((err as Error).message || err)}`,
    };
  }
}

async function finishWithImage({
  imgUrl,
  provider,
  model,
  startTime,
}: {
  imgUrl: string;
  provider: string;
  model: string;
  startTime: number;
}) {
  let buf: Buffer;
  try {
    ({ buffer: buf } = await downloadUpstreamMedia(imgUrl, UPSTREAM_MEDIA_LIMITS.image));
  } catch (err) {
    return {
      success: false,
      status: 502,
      error: `Failed to download image: ${sanitizeErrorMessage(upstreamMediaErrorText(err))}`,
    };
  }
  saveCallLog({
    method: "POST",
    path: "/v1/images/generations",
    status: 200,
    model: `${provider}/${model}`,
    provider,
    duration: Date.now() - startTime,
  }).catch(() => {});
  return {
    success: true,
    data: {
      created: Math.floor(Date.now() / 1000),
      data: [{ b64_json: buf.toString("base64") }],
    },
  };
}
