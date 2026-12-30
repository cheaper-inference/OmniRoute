import { z } from "zod";
import {
  parseImageEditControls,
  type ImageEditControls,
} from "@omniroute/open-sse/handlers/imageGeneration/editControls.ts";
import { getImageModelEntry, parseImageModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import { isMinimaxH3 } from "@omniroute/open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts";
import type { ComboRecord } from "@/domain/persistence/comboRepositories";
import { getComboByName } from "@/lib/db/combos";
import { getCachedSettings } from "@/lib/db/readCache";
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

type JsonEditBody = z.infer<typeof ImageEditJsonSchema>;

export interface EditBody {
  data: FormData | JsonEditBody;
  byteLength: number;
  model: string | null;
  combo: ComboRecord | null;
}

export class EditComboLookupError extends Error {}

function h3Target(body: EditBody): EditInput["h3"] {
  if (body.combo) return;
  const { data } = body;
  const multipart = data instanceof FormData;
  if (!multipart && data.image_ref !== undefined) return;
  const { provider, model } = parseImageModel(body.model);
  if (!isMinimaxH3(provider, model)) return;
  if (body.byteLength > 64 * 1024 * 1024) throw new RequestBodyTooLargeError(64 * 1024 * 1024);
  return { provider, model, multipart };
}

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

function readH3MultipartOptions(formData: FormData): Record<string, string> | null {
  const options: Record<string, string> = Object.create(null);
  for (const [name, value] of formData) {
    if (name === "image" || name === "image[]") continue;
    if (Object.hasOwn(options, name) || typeof value !== "string") return null;
    options[name] = value;
  }
  return options;
}

function formText(formData: FormData, name: string): string | null {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : null;
}

async function readMultipartImage(
  formData: FormData,
  model: string | null,
  h3: EditInput["h3"]
): Promise<EditInput | null> {
  const options = h3 ? readH3MultipartOptions(formData) : await readMultipartOptions(formData);
  if (!options) return null;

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
    prompt: formText(formData, "prompt") ?? "",
    model,
    size: formText(formData, "size"),
    responseFormat: formText(formData, "response_format"),
    imageBytes: firstImage?.bytes ?? null,
    imageMime: firstImage?.mime ?? null,
    images,
    imageInputCount: imageEntries.length,
    hasMask,
    imageRef: refs.length > 1 ? refs : refs[0],
    hasImageRefConflict: refs.length > 0 && (imageEntries.length > 0 || hasMask),
  };
}

async function readJsonImage(
  data: JsonEditBody,
  h3: EditInput["h3"],
  signal: AbortSignal
): Promise<EditInput> {
  const { image_ref: imageRef, ...options } = data;
  const hasMask = Object.hasOwn(options, "mask") || Object.hasOwn(options, "mask_url");
  const controls = parseImageEditControls(options);
  // MiniMax resolves URLs and mm_file IDs itself. Never prefetch them, or
  // any reference accompanying a Leonardo image_ref (including conflicts).
  if (imageRef !== undefined || h3) {
    const fields = extractImageEditInputFromJson({
      ...options,
      image: undefined,
      images: undefined,
    });
    if (imageRef !== undefined) {
      return {
        ...fields,
        controls,
        imageRef,
        hasImageRefConflict:
          Object.hasOwn(options, "image") || Object.hasOwn(options, "images") || hasMask,
        hasMask,
      };
    }
    return { ...fields, h3, options, controls, hasMask };
  }
  // Only registered hosted Codex models opt into the larger prefetch bound.
  const resolved = await resolveRemoteImageEditReferences(options, {
    signal,
    maxReferences: hostedCodexReferenceLimit(options.model),
  });
  return { ...extractImageEditInputFromJson(resolved), options, controls, hasMask };
}

async function decodeEditBody(
  rawBody: Uint8Array<ArrayBuffer>,
  contentType: string
): Promise<EditBody["data"] | null> {
  try {
    if (contentType.includes("multipart/form-data")) {
      return await new Response(rawBody, { headers: { "content-type": contentType } }).formData();
    }
    if (contentType.includes("application/json")) {
      const parsed = ImageEditJsonSchema.safeParse(
        JSON.parse(new TextDecoder().decode(rawBody)) as unknown
      );
      if (parsed.success) return parsed.data;
      log.warn("IMAGE", "Invalid JSON edit body shape");
    }
  } catch {
    log.warn("IMAGE", "Invalid image edit body");
  }
  return null;
}

/** Resolve the exact name once, before choosing how to interpret reference images. */
export async function readEditBody(request: Request): Promise<EditBody | null> {
  const contentType = request.headers.get("content-type") || "";
  let bodySizeSettings: Record<string, unknown> | undefined;
  try {
    bodySizeSettings = await getCachedSettings();
  } catch {
    bodySizeSettings = undefined;
  }
  const bodySizeLimit = getBodySizeLimit("/api/v1/images/edits", bodySizeSettings);
  const rawBody = await readRequestBodyWithLimit(request, bodySizeLimit);
  const data = await decodeEditBody(rawBody, contentType);
  if (!data) return null;
  const model = data instanceof FormData ? formText(data, "model") : data.model?.trim() || null;
  try {
    const combo = model ? await getComboByName(model) : null;
    return { data, model, combo, byteLength: rawBody.byteLength };
  } catch (cause) {
    throw new EditComboLookupError("Failed to resolve combo", { cause });
  }
}

/** The route may authorize a stored combo before resolving its remote references. */
export async function readEditInput(
  request: Request,
  decoded?: EditBody
): Promise<EditInput | null> {
  const body = decoded ?? (await readEditBody(request));
  if (!body) return null;
  const h3 = h3Target(body);
  try {
    return body.data instanceof FormData
      ? await readMultipartImage(body.data, body.model, h3)
      : await readJsonImage(body.data, h3, request.signal);
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) throw error;
    log.warn("IMAGE", "Invalid image edit input");
    return null;
  }
}
