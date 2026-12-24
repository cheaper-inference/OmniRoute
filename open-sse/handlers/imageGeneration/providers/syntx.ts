/**
 * SYNTX.ai (unofficial) image generation — POST /api/v1/design/generate.
 *
 * Chat completions stay on SyntxExecutor. This handler only serves
 * /v1/images/generations and /v1/images/edits.
 */
import { saveImageErrorResult, saveImageSuccessResult } from "../../imageGeneration.ts";
import {
  SyntxMediaError,
  decodeDataUrlBounded,
  fetchSyntxMediaBytes,
  firstMediaUrl,
  mapSyntxImageRequestSettings,
  resolveSyntxMediaTarget,
  resolveSyntxToken,
  runSyntxImageGeneration,
  uploadSyntxMediaFile,
} from "../../../services/syntxMedia.ts";
import { looksLikeJwt } from "../../../services/syntxAuth.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { inheritImageDispatchFallbackClassification } from "../fallbackClassification.ts";

type ImageBody = Record<string, unknown> & {
  prompt?: unknown;
  n?: unknown;
  size?: unknown;
  quality?: unknown;
  resolution?: unknown;
  aspect_ratio?: unknown;
  image?: unknown;
  image_url?: unknown;
  image_urls?: unknown;
  images?: unknown;
  response_format?: unknown;
  timeout_ms?: unknown;
};

function collectStringUrls(value: unknown, into: string[]): void {
  if (typeof value === "string" && value.trim()) {
    into.push(value.trim());
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStringUrls(item, into);
  }
}

function extractReferenceImages(body: ImageBody): string[] {
  const urls: string[] = [];
  collectStringUrls(body.image_url, urls);
  collectStringUrls(body.image_urls, urls);
  collectStringUrls(body.image, urls);
  collectStringUrls(body.images, urls);
  return [...new Set(urls)];
}

async function uploadOneImageRef(
  token: string,
  ref: string,
  fetchImpl: typeof fetch
): Promise<string | null> {
  if (ref.startsWith("https://r2.syntx.ai/") || /^https?:\/\//i.test(ref)) return ref;
  if (!ref.startsWith("data:")) return null;
  const decoded = decodeDataUrlBounded(ref);
  if (!decoded || decoded.bytes.byteLength === 0) {
    throw new SyntxMediaError("Could not decode image reference for SYNTX image generation", 400);
  }
  const ext =
    decoded.mime.includes("jpeg") || decoded.mime.includes("jpg")
      ? "jpg"
      : decoded.mime.includes("webp")
        ? "webp"
        : "png";
  const uploaded = await uploadSyntxMediaFile({
    token,
    bytes: decoded.bytes,
    filename: `reference.${ext}`,
    mimeType: decoded.mime,
    fetchImpl,
  });
  if (!uploaded) throw new SyntxMediaError("SYNTX rejected the image reference upload", 502);
  return uploaded;
}

async function collectUploadedImageRefs(
  token: string,
  body: ImageBody,
  fetchImpl: typeof fetch
): Promise<string[]> {
  const uploaded: string[] = [];
  for (const ref of extractReferenceImages(body)) {
    const url = await uploadOneImageRef(token, ref, fetchImpl);
    if (url) uploaded.push(url);
  }
  return uploaded;
}

async function imagesFromUrls(
  urls: string[],
  wantsBase64: boolean,
  signal: AbortSignal | null
): Promise<Array<Record<string, unknown>>> {
  const images: Array<Record<string, unknown>> = [];
  for (const url of urls) {
    if (wantsBase64) {
      const fetched = await fetchSyntxMediaBytes(url, { signal });
      images.push({ b64_json: fetched.bytes.toString("base64") });
    } else {
      images.push({ url });
    }
  }
  return images;
}

async function runSyntxImageJob(options: {
  token: string;
  model: string;
  provider: string;
  body: ImageBody;
  prompt: string;
  startTime: number;
  log?: { info?: (...args: unknown[]) => void; error?: (...args: unknown[]) => void };
  fetchImpl: typeof fetch;
  signal?: AbortSignal | null;
}) {
  const uploaded = await collectUploadedImageRefs(options.token, options.body, options.fetchImpl);
  const { aiName, modelType } = resolveSyntxMediaTarget(options.model, "image");
  const settings = mapSyntxImageRequestSettings(
    aiName,
    modelType,
    options.body as Record<string, unknown>
  );
  if (uploaded.length > 0) settings.image_url = uploaded;
  const result = await runSyntxImageGeneration({
    token: options.token,
    model: options.model,
    prompt: options.prompt,
    settings,
    timeoutMs: typeof options.body.timeout_ms === "number" ? options.body.timeout_ms : undefined,
    fetchImpl: options.fetchImpl,
  });
  const urls = result.media.map((item) => item.url).filter(Boolean);
  if (urls.length === 0) {
    const fallback = firstMediaUrl(result, "image");
    if (!fallback) {
      return saveImageErrorResult({
        provider: options.provider,
        model: options.model,
        status: 502,
        startTime: options.startTime,
        error: "SYNTX image generation completed without an image URL",
      });
    }
    urls.push(fallback);
  }
  const images = await imagesFromUrls(
    urls,
    String(options.body.response_format || "").toLowerCase() === "b64_json",
    options.signal ?? null
  );
  options.log?.info?.("IMAGE", `SYNTX generated ${images.length} image(s) via ${options.model}`);
  return saveImageSuccessResult({
    provider: options.provider,
    model: options.model,
    startTime: options.startTime,
    images,
  });
}

export async function handleSyntxImageGeneration({
  model,
  provider,
  body,
  credentials,
  log,
  fetchImpl = fetch,
  signal = null,
}: {
  model: string;
  provider: string;
  providerConfig?: { baseUrl?: string };
  body: ImageBody;
  credentials: {
    apiKey?: string;
    accessToken?: string;
    providerSpecificData?: unknown;
  };
  log?: { info?: (...args: unknown[]) => void; error?: (...args: unknown[]) => void };
  fetchImpl?: typeof fetch;
  signal?: AbortSignal | null;
}) {
  const startTime = Date.now();
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) {
    return saveImageErrorResult({
      provider,
      model,
      status: 400,
      startTime,
      error: "Prompt is required for SYNTX image generation",
    });
  }
  const token = resolveSyntxToken({
    apiKey: credentials?.apiKey,
    accessToken: credentials?.accessToken,
    providerSpecificData: credentials?.providerSpecificData,
  });
  if (!looksLikeJwt(token)) {
    return {
      ...saveImageErrorResult({
        provider,
        model,
        status: 401,
        startTime,
        error: "Missing SYNTX JWT — paste the Authorization Bearer token from syntx.ai",
      }),
      submissionState: "not-submitted" as const,
    };
  }
  try {
    return await runSyntxImageJob({
      token,
      model,
      provider,
      body,
      prompt,
      startTime,
      log,
      fetchImpl,
      signal,
    });
  } catch (error) {
    const status = error instanceof SyntxMediaError ? error.status : 502;
    const message = sanitizeErrorMessage(error instanceof Error ? error.message : error);
    log?.error?.("IMAGE", `SYNTX image generation failed: ${message}`);
    return inheritImageDispatchFallbackClassification(
      error,
      saveImageErrorResult({
        provider,
        model,
        status,
        startTime,
        error: message || "SYNTX image generation failed",
      })
    );
  }
}
