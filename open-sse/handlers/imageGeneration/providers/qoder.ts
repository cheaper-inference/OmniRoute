import { z } from "zod";

import { parseAndValidatePublicUrl } from "@/shared/network/outboundUrlGuard";

import {
  QODER_IMAGE_MODEL,
  QODER_IMAGE_PROVIDER,
} from "../../../config/providers/registry/qoder/imageModels.ts";
import { getQoderImagePat, QODER_IMAGE_PAT_REQUIRED } from "../../../services/qoderCapabilities.ts";
import {
  archiveQoderImageSession,
  createQoderImageSession,
  deleteQoderImageUpload,
  getQoderArtifactUrl,
  mountQoderImage,
  QoderCloudError,
  sendQoderImagePrompt,
  uploadQoderImage,
  waitForQoderImage,
} from "../../../services/qoderCloudAgents.ts";
import { sniffCursorImageFormat } from "../../../utils/cursorImages.ts";
import {
  fetchUntrustedRemoteImage,
  UPSTREAM_MEDIA_LIMITS,
} from "../../../utils/remoteMediaFetch.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { saveImageErrorResult, saveImageSuccessResult } from "../../imageResult.ts";

const MAX_REFERENCE_BYTES = 5 * 1024 * 1024;
const MAX_REFERENCES = 3;
const inputString = z.string().trim().min(1);
const imageSource = z.union([
  inputString,
  z
    .object({
      image_url: z.union([
        inputString,
        z.object({ url: inputString }).transform((value) => value.url),
      ]),
    })
    .transform((value) => value.image_url),
  z.object({ url: inputString }).transform((value) => value.url),
  z.object({ b64_json: inputString }).transform((value) => value.b64_json),
  z.object({ data: inputString }).transform((value) => value.data),
]);
const references = z.union([imageSource, z.array(imageSource).max(MAX_REFERENCES)]).nullish();
const imageRequest = z.object({
  prompt: z
    .string()
    .max(4000)
    .refine((prompt) => prompt.trim().length > 0, "Prompt is required"),
  n: z
    .union([
      z.number(),
      z
        .string()
        .regex(/^[1-4]$/)
        .transform(Number),
    ])
    .pipe(z.number().int().min(1).max(4))
    .default(1),
  size: z.string().nullish(),
  aspect_ratio: z.string().nullish(),
  response_format: z.enum(["url", "b64_json"]).default("url"),
  image: references,
  image_url: references,
  images: references,
  imageUrls: references,
  image_urls: references,
  reference_image: references,
  reference_images: references,
});

function resolveSize(size?: string, ratio?: string): string {
  const sizes = QODER_IMAGE_PROVIDER.supportedSizes;
  const explicit = size?.trim().toLowerCase();
  const ratioMatch = ratio?.trim().match(/^(\d{1,2})\s*:\s*(\d{1,2})$/);
  if (!ratioMatch && explicit && sizes.includes(explicit)) return explicit;
  const dimensions = ratioMatch ?? explicit?.match(/^(\d{1,5})x(\d{1,5})$/);
  const width = Number(dimensions?.[1]);
  const height = Number(dimensions?.[2]);
  if (!(width > 0 && height > 0)) return sizes[0];
  const aspect = Math.log(width / height);
  const distance = (entry: string) => {
    const [w, h] = entry.split("x").map(Number);
    return Math.abs(Math.log(w / h) - aspect);
  };
  return sizes.reduce((closest, next) => (distance(next) < distance(closest) ? next : closest));
}

async function referenceBytes(input: string, signal: AbortSignal): Promise<Buffer> {
  if (/^https?:\/\//i.test(input)) {
    return (await fetchUntrustedRemoteImage(input, { maxBytes: MAX_REFERENCE_BYTES, signal }))
      .buffer;
  }
  const base64 = input.replace(/^data:image\/[\w.+-]+;base64,/i, "").replace(/\s/g, "");
  if (
    base64.length > 4 * Math.ceil(MAX_REFERENCE_BYTES / 3) ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)
  ) {
    throw new Error("Invalid base64 or image exceeds size limit");
  }
  return Buffer.from(base64, "base64");
}

async function readReference(input: string, signal: AbortSignal) {
  let buffer: Buffer;
  try {
    buffer = await referenceBytes(input, signal);
  } catch {
    signal.throwIfAborted();
    throw new QoderCloudError(
      400,
      "Qoder references must be readable PNG, JPEG or WebP images of at most 5 MiB"
    );
  }
  const format = sniffCursorImageFormat(buffer);
  if (!format || format === "gif" || buffer.length > MAX_REFERENCE_BYTES) {
    throw new QoderCloudError(
      400,
      "Qoder references must be PNG, JPEG or WebP images of at most 5 MiB"
    );
  }
  return { bytes: Uint8Array.from(buffer), format };
}

type Upload = { id: string; path: string };
type ImageResult = { url: string } | { b64_json: string };
type ImageLog = { warn?: (scope: string, message: string) => void };

function imageInstructions(prompt: string, size: string, uploads: Upload[]) {
  return [
    "Use ImageGen to generate one image, then deliver it with DeliverArtifacts.",
    `ImageGen size: ${size}`,
    ...(uploads.length
      ? [`ImageGen reference paths: ${JSON.stringify(uploads.map((file) => file.path))}`]
      : []),
    "Pass the following image prompt to the tool verbatim:",
    prompt,
  ].join("\n");
}

async function readArtifact(
  url: string,
  format: "url" | "b64_json",
  signal: AbortSignal
): Promise<ImageResult> {
  try {
    const address = parseAndValidatePublicUrl(url);
    if (address.protocol !== "https:") throw new Error("Invalid artifact protocol");
    if (format === "url") return { url: address.href };
    const { buffer } = await fetchUntrustedRemoteImage(address, {
      ...UPSTREAM_MEDIA_LIMITS.image,
      enforceHttps: true,
      signal,
    });
    const imageFormat = sniffCursorImageFormat(buffer);
    if (!imageFormat || imageFormat === "gif") throw new Error("Invalid artifact type");
    return { b64_json: buffer.toString("base64") };
  } catch {
    signal.throwIfAborted();
    throw new QoderCloudError(502, "Qoder returned an unreadable image artifact");
  }
}

async function generateImage({
  pat,
  signal,
  uploads,
  prompt,
  size,
  format,
  onSubmit,
  log,
}: {
  pat: string;
  signal: AbortSignal;
  uploads: Upload[];
  prompt: string;
  size: string;
  format: "url" | "b64_json";
  onSubmit: () => void;
  log?: ImageLog;
}) {
  const session = await createQoderImageSession(pat, signal);
  try {
    signal.throwIfAborted();
    for (const file of uploads) await mountQoderImage(pat, session, file.id, file.path, signal);
    signal.throwIfAborted();
    onSubmit();
    await sendQoderImagePrompt(pat, session, imageInstructions(prompt, size, uploads), signal);
    const { fileId, credits } = await waitForQoderImage(pat, session, signal);
    const url = await getQoderArtifactUrl(pat, fileId, signal);
    return { image: await readArtifact(url, format, signal), credits };
  } finally {
    await archiveQoderImageSession(pat, session).catch(() => {
      log?.warn?.("IMAGE", "Could not archive Qoder ImageGen session");
    });
  }
}

function resolveFailure(error: unknown, signal: AbortSignal, submitted: boolean) {
  if (signal.aborted) return { status: 499, error: "Qoder image request cancelled" };
  if (error instanceof QoderCloudError) {
    // A post-submit 401 must not trigger a fresh image request on another account.
    return {
      status: submitted && error.status === 401 ? 502 : error.status,
      error: sanitizeErrorMessage(error),
    };
  }
  if (error instanceof Error && error.name === "TimeoutError") {
    return { status: 504, error: "Qoder Cloud Agents request timed out" };
  }
  return { status: 502, error: "Qoder Cloud Agents request failed" };
}

function parseImageRequest(body: unknown) {
  const parsed = imageRequest.safeParse(body);
  if (!parsed.success) {
    const { path, message } = parsed.error.issues[0];
    throw new QoderCloudError(400, `Invalid Qoder image request (${path.join(".")}): ${message}`);
  }
  const { prompt, n, size, aspect_ratio, response_format, ...sources } = parsed.data;
  const references = [...new Set(Object.values(sources).flatMap((value) => value ?? []))];
  if (references.length > MAX_REFERENCES) {
    throw new QoderCloudError(
      400,
      `Qoder ImageGen supports at most ${MAX_REFERENCES} reference images`
    );
  }
  return { prompt, n, size: resolveSize(size, aspect_ratio), format: response_format, references };
}

export async function handleQoderImageGeneration({
  model,
  body,
  credentials,
  signal: caller,
  log,
}: {
  model: string;
  body: unknown;
  credentials: Parameters<typeof getQoderImagePat>[0];
  signal?: AbortSignal | null;
  log?: ImageLog;
}) {
  const context = { provider: "qoder", model, startTime: Date.now() };
  const signal = caller ?? new AbortController().signal;
  const uploads: Upload[] = [];
  let submitted = false;
  try {
    signal.throwIfAborted();
    if (model !== QODER_IMAGE_MODEL)
      throw new QoderCloudError(400, "Unsupported Qoder image model");
    const pat = getQoderImagePat(credentials);
    if (!pat) throw new QoderCloudError(403, QODER_IMAGE_PAT_REQUIRED);
    const { prompt, n, size, format, references } = parseImageRequest(body);
    const inputs = await Promise.all(references.map((source) => readReference(source, signal)));

    try {
      for (const [index, input] of inputs.entries()) {
        signal.throwIfAborted();
        const filename = `input-${index + 1}.${input.format === "jpeg" ? "jpg" : input.format}`;
        const id = await uploadQoderImage(pat, input.bytes, `image/${input.format}`, filename);
        uploads.push({ id, path: `/data/inputs/${filename}` });
      }
      const images: ImageResult[] = [];
      let credits: number | undefined;
      for (let i = 0; i < n; i++) {
        const result = await generateImage({
          pat,
          signal,
          uploads,
          prompt,
          size,
          format,
          onSubmit: () => {
            submitted = true;
          },
          log,
        });
        images.push(result.image);
        if (result.credits !== undefined) credits = (credits ?? 0) + result.credits;
      }
      const usage = credits === undefined ? undefined : { provider_credits: credits };
      const responseBody = usage ? { qoder_credits: usage.provider_credits } : undefined;
      return { ...saveImageSuccessResult({ ...context, images, responseBody }), usage };
    } finally {
      const cleanup = await Promise.allSettled(
        uploads.map(({ id }) => deleteQoderImageUpload(pat, id))
      );
      if (cleanup.some((item) => item.status === "rejected")) {
        log?.warn?.("IMAGE", "Could not delete a Qoder ImageGen reference upload");
      }
    }
  } catch (error) {
    return saveImageErrorResult({ ...context, ...resolveFailure(error, signal, submitted) });
  }
}
