import { z } from "zod";
import {
  parseImageEditControls,
  type ImageEditControls,
} from "@omniroute/open-sse/handlers/imageGeneration/editControls.ts";
import { getCachedSettings } from "@/lib/db/readCache";
import { getImageModelEntry, parseImageModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import { isMinimaxH3 } from "@omniroute/open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts";
import {
  MAX_CODEX_IMAGE_EDIT_REFERENCES,
  extractImageEditInputFromJson,
  resolveRemoteImageEditReferences,
} from "@/lib/images/imageRouteModel";
import {
  getBodySizeLimit,
  readRequestBodyWithLimit,
  RequestBodyTooLargeError,
} from "@/shared/middleware/bodySizeGuard";
import * as log from "@/sse/utils/logger";

export interface EditInput {
  h3?: { provider: string; model: string; multipart: boolean };
  controls: ImageEditControls;
  options?: Record<string, unknown>;
  prompt: string;
  model: string | null;
  size: string | null;
  responseFormat: string | null;
  imageBytes: Buffer | null;
  imageMime: string | null;
  images: Array<{ bytes: Buffer; mime: string }>;
  imageInputCount: number;
  hasMask: boolean;
  imageRef?: unknown;
  hasImageRefConflict?: boolean;
}

function h3Target(id: string | undefined, length: number, multipart: boolean) {
  const { provider, model } = parseImageModel(id?.trim());
  if (!isMinimaxH3(provider, model)) return;
  if (length > 64 * 1024 * 1024) throw new RequestBodyTooLargeError(64 * 1024 * 1024);
  return { provider, model, multipart };
}

const ImageEditJsonSchema = z
  .object({
    prompt: z.string().optional(),
    model: z.string().optional(),
    size: z.string().optional(),
    response_format: z.string().optional(),
    image_ref: z.unknown().optional(),
    image: z.unknown().optional(),
    images: z.array(z.unknown()).optional(),
  })
  .passthrough();

/** Keep larger prefetch only for a registered hosted Codex model, never GPT Image. */
function hostedCodexReferenceLimit(model: string | undefined): number | undefined {
  if (!model) return undefined;
  const entry = getImageModelEntry(model);
  return entry?.provider === "codex" && !/^gpt-image-/i.test(entry.model)
    ? MAX_CODEX_IMAGE_EDIT_REFERENCES
    : undefined;
}

async function readMultipartOptions(formData: FormData): Promise<Record<string, unknown>> {
  const options: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (key === "image" || key === "image[]" || key === "image_ref") continue;
    if (typeof value === "string") {
      if (
        [
          "n",
          "num_images",
          "seed",
          "sync_mode",
          "enable_thinking",
          "enable_safety_checker",
          "output_compression",
          "frame_count",
          "frame_duration_ms",
          "fal_input",
          "provider",
          "image_size",
        ].includes(key)
      ) {
        try {
          options[key] = JSON.parse(value);
        } catch {
          options[key] = value;
        }
      } else options[key] = value;
    } else if (key === "mask") {
      options.mask = `data:${value.type || "image/png"};base64,${Buffer.from(await value.arrayBuffer()).toString("base64")}`;
    }
  }
  return options;
}

async function readMultipartImageFiles(
  entries: FormDataEntryValue[]
): Promise<EditInput["images"]> {
  const images: EditInput["images"] = [];
  for (const entry of entries) {
    if (typeof entry === "string") continue;
    const bytes = Buffer.from(await entry.arrayBuffer());
    if (bytes.length === 0) continue;
    images.push({ bytes, mime: entry.type || "image/png" });
  }
  return images;
}

function readMultipartControls(formData: FormData): ImageEditControls {
  return parseImageEditControls({
    quality: formData.get("quality") ?? undefined,
    background: formData.get("background") ?? undefined,
  });
}

async function readMultipartImage(formData: FormData, length: number): Promise<EditInput | null> {
  const promptRaw = formData.get("prompt");
  const prompt = typeof promptRaw === "string" ? promptRaw.trim() : "";
  const modelRaw = formData.get("model");
  const model = typeof modelRaw === "string" ? modelRaw.trim() : null;
  const h3 = h3Target(model, length, true);
  const options: Record<string, unknown> = h3
    ? Object.create(null)
    : await readMultipartOptions(formData);
  if (h3) {
    for (const [name, value] of formData) {
      if (name === "image" || name === "image[]") continue;
      if (Object.hasOwn(options, name) || typeof value !== "string") return null;
      options[name] = value;
    }
  }
  const sizeRaw = formData.get("size");
  const size = typeof sizeRaw === "string" ? sizeRaw.trim() : null;
  const respRaw = formData.get("response_format");
  const responseFormat = typeof respRaw === "string" ? respRaw.trim() : null;

  // Count every candidate so malformed or excess references cannot disappear during parsing.
  const imageEntries = Array.from(formData.entries())
    .filter(([key]) => key === "image" || key === "image[]")
    .map(([, value]) => value);
  const refs = formData.getAll("image_ref");
  const hasMask = formData.has("mask") || formData.has("mask_url");
  const images = refs.length ? [] : await readMultipartImageFiles(imageEntries);
  const firstImage = images[0] ?? null;
  return {
    h3,
    options,
    controls: readMultipartControls(formData),
    prompt,
    model,
    size,
    responseFormat,
    imageBytes: firstImage?.bytes ?? null,
    imageMime: firstImage?.mime ?? null,
    images,
    imageInputCount: imageEntries.length,
    hasMask,
    imageRef: refs.length > 1 ? refs : refs[0],
    hasImageRefConflict: refs.length > 0 && (imageEntries.length > 0 || hasMask),
  };
}

/** Read a bounded multipart or JSON edit body without dropping mask presence. */
export async function readEditInput(request: Request): Promise<EditInput | null> {
  const contentType = request.headers.get("content-type") || "";
  let bodySizeSettings: Record<string, unknown> | undefined;
  try {
    bodySizeSettings = await getCachedSettings();
  } catch {
    bodySizeSettings = undefined;
  }
  const bodySizeLimit = getBodySizeLimit("/api/v1/images/edits", bodySizeSettings);
  const rawBody = await readRequestBodyWithLimit(request, bodySizeLimit);
  if (contentType.includes("multipart/form-data")) {
    try {
      const formData = await new Response(rawBody, {
        headers: { "content-type": contentType },
      }).formData();
      return await readMultipartImage(formData, rawBody.byteLength);
    } catch (error) {
      if (error instanceof RequestBodyTooLargeError) throw error;
      log.warn("IMAGE", "Invalid multipart edit body");
      return null;
    }
  }
  if (contentType.includes("application/json")) {
    try {
      const parsed = ImageEditJsonSchema.safeParse(
        JSON.parse(new TextDecoder("utf-8").decode(rawBody)) as unknown
      );
      if (!parsed.success) {
        log.warn("IMAGE", "Invalid JSON edit body shape");
        return null;
      }
      const { image_ref: imageRef, ...options } = parsed.data;
      const hasMask = Object.hasOwn(options, "mask") || Object.hasOwn(options, "mask_url");
      // Do not resolve any image URLs when image_ref is present, even if the request is invalid.
      if (imageRef !== undefined) {
        return {
          ...extractImageEditInputFromJson({ ...options, image: undefined, images: undefined }),
          controls: parseImageEditControls(options),
          imageRef,
          hasImageRefConflict:
            Object.hasOwn(options, "image") || Object.hasOwn(options, "images") || hasMask,
          hasMask,
        };
      }
      // MiniMax consumes references itself. Do not prefetch URLs on the gateway
      // (especially before checking caller permissions) or discard mm_file IDs.
      const h3 = h3Target(parsed.data.model, rawBody.byteLength, false);
      if (h3)
        return {
          h3,
          model: parsed.data.model,
          prompt: parsed.data.prompt?.trim() ?? "",
          options: parsed.data,
          controls: parseImageEditControls(parsed.data),
          size: null,
          responseFormat: null,
          imageBytes: null,
          imageMime: null,
          images: [],
          imageInputCount: 0,
          hasMask: Object.hasOwn(parsed.data, "mask") || Object.hasOwn(parsed.data, "mask_url"),
        };
      // Before model routing, only registered hosted Codex models opt in to
      // 128 remote references. GPT Image and unresolved combos keep the
      // conservative 16-reference prefetch guard.
      const hostedMaxReferences = hostedCodexReferenceLimit(options.model);
      const resolved = await resolveRemoteImageEditReferences(options, {
        signal: request.signal,
        maxReferences: hostedMaxReferences,
      });
      const extracted = extractImageEditInputFromJson(resolved);
      return extracted
        ? {
            ...extracted,
            options,
            controls: parseImageEditControls(options),
            hasMask,
          }
        : null;
    } catch (error) {
      if (error instanceof RequestBodyTooLargeError) throw error;
      log.warn("IMAGE", "Invalid JSON edit body");
      return null;
    }
  }
  return null;
}
