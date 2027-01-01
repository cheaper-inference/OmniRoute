import { z } from "zod";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { resolveRequestedImageCount } from "../imageGeneration/fanOut.ts";
import { extractImageInputs } from "../imageGeneration/imagePayload.ts";
import {
  KieMediaError,
  readKieOptions,
  readKiePhoto,
  readKieSource,
  resolveKieSourceLinks,
} from "./source.ts";

interface KieImageSpec {
  /** Request field the model reads its photo from. */
  field: "image_url" | "image_urls" | "image_input" | "input_urls" | "inputImage";
  /** Photo limit of a list field. Absent: the field takes one link as text. */
  listMax?: number;
  maxPhotoMib: number;
  /** The model edits inside a mask and requires `mask_url`. */
  mask?: true;
  /** The model has its own image count (`n`), whose KIE default is not one image. */
  countMax?: number;
  /** Options a caller may set through `input`. Absent: `input` stays unread. */
  options?: z.ZodType<Record<string, unknown>>;
}

const seed = z.number().int().optional();
const flag = z.boolean().optional();
const negativePrompt = (max: number) => z.string().max(max).optional();
const between = (min: number, max: number) => z.number().min(min).max(max).optional();
const oneOf = (...values: string[]) => z.enum(values).optional();

const QWEN_SIZES = [
  "square",
  "square_hd",
  "portrait_4_3",
  "portrait_16_9",
  "landscape_4_3",
  "landscape_16_9",
];
const nanoBananaOptions = z.strictObject({
  resolution: oneOf("1K", "2K", "4K"),
  output_format: oneOf("png", "jpg"),
});
const flux2Spec: KieImageSpec = {
  field: "input_urls",
  listMax: 8,
  maxPhotoMib: 10,
  options: z.strictObject({ resolution: z.enum(["1K", "2K"]).default("1K") }),
};
const wanSpec: KieImageSpec = {
  field: "input_urls",
  listMax: 9,
  maxPhotoMib: 10,
  countMax: 4,
  options: z.strictObject({ resolution: oneOf("1K", "2K"), seed }),
};
const kontextSpec: KieImageSpec = { field: "inputImage", maxPhotoMib: 10 };

/**
 * How each KIE image model takes a source photo, keyed by OmniRoute's catalog id. Fields, limits
 * and options were read on each model's page under https://docs.kie.ai/market on 2026-12-30; an
 * option with a default is required by the page, and the default is its cheapest value.
 * A model that is absent takes no photo in its documentation (text-to-image) or has no page.
 */
const KIE_IMAGE_SPECS: ReadonlyMap<string, KieImageSpec> = new Map<string, KieImageSpec>([
  [
    "seedream/4.5-edit",
    {
      field: "image_urls",
      listMax: 14,
      maxPhotoMib: 30,
      options: z.strictObject({ quality: z.enum(["basic", "high"]).default("basic") }),
    },
  ],
  [
    "seedream/5.0-lite-image-to-image",
    {
      field: "image_urls",
      listMax: 14,
      maxPhotoMib: 30,
      options: z.strictObject({
        quality: z.enum(["basic", "high", "ultra"]).default("basic"),
        output_format: oneOf("png", "jpeg"),
      }),
    },
  ],
  [
    "google-imagen/nano-banana-edit",
    {
      field: "image_urls",
      listMax: 10,
      maxPhotoMib: 10,
      options: z.strictObject({ output_format: oneOf("png", "jpeg") }),
    },
  ],
  [
    "google-imagen/nano-banana-2",
    { field: "image_input", listMax: 14, maxPhotoMib: 30, options: nanoBananaOptions },
  ],
  [
    "google-imagen/nano-banana-pro",
    { field: "image_input", listMax: 8, maxPhotoMib: 30, options: nanoBananaOptions },
  ],
  ["flux/2-pro-image-to-image", flux2Spec],
  ["flux/2-image-to-image", flux2Spec],
  ["flux/kontext", kontextSpec],
  ["flux/kontext-max", kontextSpec],
  [
    "grok-imagine/image-to-image",
    { field: "image_urls", listMax: 5, maxPhotoMib: 10, options: z.strictObject({}) },
  ],
  [
    "gpt/gpt-image-1.5-image-to-image",
    {
      field: "input_urls",
      listMax: 16,
      maxPhotoMib: 10,
      options: z.strictObject({ quality: z.enum(["medium", "high"]).default("medium") }),
    },
  ],
  [
    "gpt/gpt-image-2-image-to-image",
    {
      field: "input_urls",
      listMax: 16,
      maxPhotoMib: 10,
      options: z.strictObject({
        resolution: oneOf("1K", "2K", "4K"),
        background: oneOf("transparent", "opaque", "auto"),
      }),
    },
  ],
  [
    "ideogram/v3-edit",
    {
      field: "image_url",
      maxPhotoMib: 10,
      mask: true,
      options: z.strictObject({
        rendering_speed: oneOf("TURBO", "BALANCED", "QUALITY"),
        expand_prompt: flag,
        seed,
      }),
    },
  ],
  [
    "ideogram/v3-remix",
    {
      field: "image_url",
      maxPhotoMib: 10,
      options: z.strictObject({
        rendering_speed: oneOf("TURBO", "BALANCED", "QUALITY"),
        style: oneOf("AUTO", "GENERAL", "REALISTIC", "DESIGN"),
        expand_prompt: flag,
        image_size: oneOf(...QWEN_SIZES),
        seed,
        strength: between(0.01, 1),
        negative_prompt: negativePrompt(5000),
      }),
    },
  ],
  // No page on docs.kie.ai: it keeps the field it has always received, and `input` stays unread.
  ["ideogram/v3-reframe", { field: "image_url", maxPhotoMib: 10 }],
  [
    "qwen/image-to-image",
    {
      field: "image_url",
      maxPhotoMib: 10,
      options: z.strictObject({
        strength: between(0, 1),
        output_format: oneOf("png", "jpeg"),
        acceleration: oneOf("none", "regular", "high"),
        negative_prompt: negativePrompt(500),
        seed,
        num_inference_steps: between(2, 250),
        guidance_scale: between(0, 20),
      }),
    },
  ],
  [
    "qwen/image-edit",
    {
      field: "image_url",
      maxPhotoMib: 10,
      options: z.strictObject({
        image_size: oneOf(...QWEN_SIZES),
        output_format: oneOf("png", "jpeg"),
        acceleration: oneOf("none", "regular", "high"),
        negative_prompt: negativePrompt(500),
        seed,
        num_inference_steps: between(2, 49),
        guidance_scale: between(0, 20),
      }),
    },
  ],
  [
    "qwen2/image-edit",
    {
      field: "image_url",
      maxPhotoMib: 10,
      options: z.strictObject({
        image_size: oneOf("1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9", "21:9"),
        output_format: oneOf("png", "jpeg"),
        seed,
      }),
    },
  ],
  ["wan/2.7-image", wanSpec],
  ["wan/2.7-image-pro", wanSpec],
]);

/** What an image edit may carry for this KIE model; null when it takes no photo. */
export function getKieImageEditSupport(
  model: string | null
): { maxPhotos: number; mask: boolean } | null {
  const spec = model ? KIE_IMAGE_SPECS.get(model) : undefined;
  return spec ? { maxPhotos: spec.listMax ?? 1, mask: spec.mask === true } : null;
}

/** Why this model would refuse the photos, mask or `input` of an edit; null when it takes them. */
export function findKieImageEditRefusal(
  model: string,
  photos: Buffer[],
  options: { mask?: unknown; mask_url?: unknown; input?: unknown }
): string | null {
  const spec = KIE_IMAGE_SPECS.get(model);
  if (!spec) return null;
  try {
    for (const photo of photos) readKiePhoto(photo, spec.maxPhotoMib);
    const { maskUrl } = extractImageInputs(options);
    if (spec.mask && maskUrl) readKieSource(maskUrl, spec.maxPhotoMib);
    if (spec.options) readKieOptions(spec.options, options.input, model, "input");
    return null;
  } catch (error) {
    if (error instanceof KieMediaError) return sanitizeErrorMessage(error.message);
    throw error;
  }
}

export interface KieImageRequest {
  /** OmniRoute catalog id, without the `kie/` prefix. */
  model: string;
  body: Record<string, unknown>;
  token: string;
  signal?: AbortSignal | null;
}

function pickPhotos(spec: KieImageSpec, imageUrls: string[], model: string): string[] {
  // A one-photo field keeps using the first photo, as it did before.
  if (!spec.listMax) return imageUrls.slice(0, 1);
  if (imageUrls.length > spec.listMax) {
    throw new KieMediaError(`KIE model ${model} accepts at most ${spec.listMax} source photos`);
  }
  return imageUrls;
}

function pickMask(spec: KieImageSpec, maskUrl: string | null, model: string): string[] {
  if (!spec.mask) return [];
  if (!maskUrl) throw new KieMediaError(`KIE model ${model} requires a mask`);
  return [maskUrl];
}

async function buildImageFields(
  spec: KieImageSpec,
  { model, body, token, signal }: KieImageRequest
): Promise<Record<string, unknown>> {
  const { imageUrls, maskUrl } = extractImageInputs(body);
  const photos = pickPhotos(spec, imageUrls, model);
  const mask = pickMask(spec, maskUrl, model);
  const options = spec.options ? readKieOptions(spec.options, body.input, model, "input") : {};
  const count = spec.countMax
    ? { n: Math.min(resolveRequestedImageCount(body.n), spec.countMax) }
    : {};
  const links = await resolveKieSourceLinks([...photos, ...mask], {
    token,
    signal,
    maxPhotoMib: spec.maxPhotoMib,
  });
  const photoLinks = links.slice(0, photos.length);
  return {
    ...options,
    ...count,
    [spec.field]: spec.listMax ? photoLinks : photoLinks[0],
    ...(mask.length > 0 ? { mask_url: links[photos.length] } : {}),
  };
}

/**
 * The fields a source photo adds to a KIE image request. Empty without a photo, so a text-only
 * request leaves exactly as before. A refusal comes back with its status instead of throwing.
 */
export async function resolveKieImageFields(
  request: KieImageRequest
): Promise<{ fields: Record<string, unknown> } | { status: number; error: string }> {
  const { imageUrl } = extractImageInputs(request.body);
  if (!imageUrl) return { fields: {} };
  const spec = KIE_IMAGE_SPECS.get(request.model);
  // Text-to-image models keep the field they have always received.
  if (!spec) return { fields: { image_url: imageUrl } };
  try {
    return { fields: await buildImageFields(spec, request) };
  } catch (error) {
    if (error instanceof KieMediaError) {
      return { status: error.status, error: sanitizeErrorMessage(error.message) };
    }
    throw error;
  }
}
